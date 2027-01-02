import { useState } from "react";

const STATUS_LABELS = { upcoming: "À venir", live: "En cours", won: "Gagné", lost: "Perdu" };
const SPORT_LABELS = { football: "Football", basket: "Basket", tennis: "Tennis" };

function couponToForm(coupon) {
    return {
        id: coupon?.id || `coupon-${Date.now()}`,
        dayOffset: String(coupon?.dayOffset ?? 0),
        sport: coupon?.sport || "football",
        access: coupon?.access || "free",
        status: coupon?.status || "upcoming",
        time: coupon?.time || "18:00",
        title: coupon?.title || "Nouveau coupon",
        analysis: coupon?.analysis || "",
        code: coupon?.code || "",
        picks: (coupon?.picks || [["Équipe A – Équipe B", "Résultat", "Victoire domicile", 1.5]])
            .map((pick) => pick.join(" | ")).join("\n"),
    };
}

function parsePicks(value) {
    return value.split("\n").map((line) => line.trim()).filter(Boolean).map((line) => {
        const [match, market, selection, odds] = line.split("|").map((part) => part.trim());
        return [match || "Match à définir", market || "Marché", selection || "Sélection", Number(odds) || 1];
    });
}

function Overview({ coupons, stages, plans, setTab }) {
    const today = coupons.filter((coupon) => coupon.dayOffset === 0);
    const completed = coupons.filter((coupon) => coupon.status === "won" || coupon.status === "lost");
    const won = coupons.filter((coupon) => coupon.status === "won").length;
    return <>
        <div className="dashboard-welcome"><div><span className="social-eyebrow">Vue d’ensemble</span><h2>Bonjour, voici votre activité.</h2><p>Les changements enregistrés ici mettent à jour les pages publiques de ce navigateur.</p></div><button className="btn sm" type="button" onClick={() => { setTab("coupons"); }}>Publier un coupon</button></div>
        <div className="dashboard-metrics">
            <article><span>Coupons aujourd’hui</span><strong>{today.length}</strong><small>{today.filter((item) => item.access === "vip").length} réservés VIP</small></article>
            <article><span>Coupons publiés</span><strong>{coupons.length}</strong><small>{coupons.filter((item) => item.status === "live" || item.status === "upcoming").length} en cours ou à venir</small></article>
            <article><span>Résultats renseignés</span><strong>{completed.length}</strong><small>{won} gagné{won === 1 ? "" : "s"} · {completed.length - won} perdu{completed.length - won === 1 ? "" : "s"}</small></article>
            <article><span>Étapes de la montante</span><strong>{stages.length}</strong><small>Départ à 2 000 FCFA</small></article>
        </div>
        <div className="dashboard-overview-grid">
            <section className="dashboard-panel"><div className="dashboard-panel-heading"><div><h3>Coupons récents</h3><p>Publiez et mettez à jour leurs résultats.</p></div><button className="text-button" type="button" onClick={() => setTab("coupons")}>Gérer les coupons <i className="bi bi-arrow-right" /></button></div>
                <div className="dashboard-table-wrap"><table className="dashboard-table"><thead><tr><th>Coupon</th><th>Sport</th><th>Statut</th></tr></thead><tbody>{coupons.slice(0, 5).map((coupon) => <tr key={coupon.id}><td><strong>{coupon.title}</strong><small>{coupon.dayOffset === 0 ? "Aujourd’hui" : coupon.dayOffset < 0 ? "Historique" : "À venir"} · {coupon.time}</small></td><td>{SPORT_LABELS[coupon.sport] || coupon.sport}</td><td><span className={`dashboard-status ${coupon.status}`}>{STATUS_LABELS[coupon.status]}</span></td></tr>)}</tbody></table></div>
            </section>
            <section className="dashboard-panel dashboard-shortcuts"><h3>Gestion du site</h3><p>Les outils qui alimentent les pages publiques.</p><button type="button" onClick={() => setTab("coupons")}><i className="bi bi-ticket-perforated" /><span><b>Coupons et résultats</b><small>Créer, modifier ou publier un résultat</small></span><i className="bi bi-chevron-right" /></button><button type="button" onClick={() => setTab("montante")}><i className="bi bi-graph-up-arrow" /><span><b>Montante</b><small>Modifier les étapes et les sélections</small></span><i className="bi bi-chevron-right" /></button><button type="button" onClick={() => setTab("plans")}><i className="bi bi-tags" /><span><b>Offres VIP</b><small>Mettre à jour les tarifs affichés</small></span><i className="bi bi-chevron-right" /></button><div className="dashboard-plan-summary"><span>Offre la plus populaire</span><b>{plans.find((plan) => plan.popular)?.name || plans[0]?.name}</b></div></section>
        </div>
    </>;
}

function CouponEditor({ coupon, onSave, onCancel }) {
    const [form, setForm] = useState(() => couponToForm(coupon));
    const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));
    const submit = (event) => {
        event.preventDefault();
        onSave({ ...form, dayOffset: Number(form.dayOffset), picks: parsePicks(form.picks) });
    };
    return <form className="dashboard-editor" onSubmit={submit}>
        <div className="dashboard-editor-heading"><div><span className="social-eyebrow">Publication</span><h3>{coupon ? "Modifier le coupon" : "Créer un coupon"}</h3></div><button className="icon-button" type="button" aria-label="Fermer" onClick={onCancel}><i className="bi bi-x-lg" /></button></div>
        <div className="dashboard-form-grid">
            <label>Titre<input required value={form.title} onChange={(event) => update("title", event.target.value)} /></label>
            <label>Sport<select value={form.sport} onChange={(event) => update("sport", event.target.value)}>{Object.entries(SPORT_LABELS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
            <label>Jour<select value={form.dayOffset} onChange={(event) => update("dayOffset", event.target.value)}><option value="-1">Hier</option><option value="0">Aujourd’hui</option><option value="1">Demain</option></select></label>
            <label>Heure<input type="time" value={form.time} onChange={(event) => update("time", event.target.value)} /></label>
            <label>Accès<select value={form.access} onChange={(event) => update("access", event.target.value)}><option value="free">Gratuit</option><option value="vip">VIP</option></select></label>
            <label>Résultat<select value={form.status} onChange={(event) => update("status", event.target.value)}>{Object.entries(STATUS_LABELS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
            <label className="dashboard-form-wide">Sélections <small>Une ligne par sélection : match | marché | choix | cote</small><textarea rows="4" required value={form.picks} onChange={(event) => update("picks", event.target.value)} /></label>
            <label className="dashboard-form-wide">Analyse<textarea rows="3" value={form.analysis} onChange={(event) => update("analysis", event.target.value)} /></label>
            <label>Code coupon<input value={form.code} onChange={(event) => update("code", event.target.value)} /></label>
        </div>
        <div className="dashboard-editor-actions"><button className="btn ghost sm" type="button" onClick={onCancel}>Annuler</button><button className="btn sm" type="submit">Enregistrer le coupon</button></div>
    </form>;
}

function CouponsManager({ coupons, setCoupons }) {
    const [editing, setEditing] = useState(undefined);
    const [filter, setFilter] = useState("all");
    const visibleCoupons = filter === "all" ? coupons : coupons.filter((coupon) => coupon.status === filter);
    const save = (coupon) => {
        setCoupons((current) => current.some((item) => item.id === coupon.id) ? current.map((item) => item.id === coupon.id ? coupon : item) : [coupon, ...current]);
        setEditing(undefined);
    };
    const remove = (id) => {
        if (window.confirm("Supprimer ce coupon ?")) setCoupons((current) => current.filter((coupon) => coupon.id !== id));
    };
    return <>
        <div className="dashboard-section-heading"><div><span className="social-eyebrow">Publications</span><h2>Coupons et résultats</h2><p>Les statuts gagnés et perdus apparaissent aussi dans l’historique public.</p></div><button className="btn sm" type="button" onClick={() => setEditing(null)}><i className="bi bi-plus-lg" /> Nouveau coupon</button></div>
        {editing !== undefined && <CouponEditor key={editing?.id || "new"} coupon={editing} onSave={save} onCancel={() => setEditing(undefined)} />}
        <div className="dashboard-panel"><div className="dashboard-toolbar"><div className="dashboard-tabs" role="group" aria-label="Filtrer les coupons">{[["all", "Tous"], ["upcoming", "À venir"], ["live", "En cours"], ["won", "Gagnés"], ["lost", "Perdus"]].map(([value, label]) => <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}>{label}</button>)}</div><span>{visibleCoupons.length} coupon{visibleCoupons.length === 1 ? "" : "s"}</span></div>
            <div className="dashboard-table-wrap"><table className="dashboard-table"><thead><tr><th>Coupon</th><th>Sport / accès</th><th>Statut</th><th>Actions</th></tr></thead><tbody>{visibleCoupons.map((coupon) => <tr key={coupon.id}><td><strong>{coupon.title}</strong><small>{coupon.picks.map((pick) => pick[0]).join(" · ")}</small></td><td>{SPORT_LABELS[coupon.sport] || coupon.sport}<small>{coupon.access === "vip" ? "VIP" : "Gratuit"} · {coupon.dayOffset === 0 ? "Aujourd’hui" : coupon.dayOffset < 0 ? "Hier" : "Demain"} {coupon.time}</small></td><td><span className={`dashboard-status ${coupon.status}`}>{STATUS_LABELS[coupon.status]}</span></td><td className="dashboard-row-actions"><button type="button" aria-label={`Modifier ${coupon.title}`} onClick={() => setEditing(coupon)}><i className="bi bi-pencil" /></button><button type="button" aria-label={`Supprimer ${coupon.title}`} onClick={() => remove(coupon.id)}><i className="bi bi-trash3" /></button></td></tr>)}</tbody></table>{visibleCoupons.length === 0 && <p className="dashboard-empty">Aucun coupon dans cette catégorie.</p>}</div>
        </div>
    </>;
}

function MontanteManager({ stages, setStages }) {
    const updateStage = (index, field, value) => setStages((current) => current.map((stage, i) => i === index ? { ...stage, [field]: field === "cote" ? Number(value) || undefined : value } : stage));
    return <>
        <div className="dashboard-section-heading"><div><span className="social-eyebrow">Suivi étape par étape</span><h2>Montante</h2><p>Les changements sont reflétés dans la page Montante du site.</p></div><button className="btn sm" type="button" onClick={() => setStages((current) => [...current, { statut: "avenir" }])}><i className="bi bi-plus-lg" /> Ajouter une étape</button></div>
        <div className="dashboard-stage-list">{stages.map((stage, index) => <article className="dashboard-stage" key={index}><span className={`dashboard-stage-number ${stage.statut}`}>{index + 1}</span><div className="dashboard-stage-fields"><label>Match<input value={stage.match || ""} placeholder="Bientôt disponible" onChange={(event) => updateStage(index, "match", event.target.value)} /></label><label>Sélection<input value={stage.choix || ""} placeholder="À renseigner" onChange={(event) => updateStage(index, "choix", event.target.value)} /></label><label>Cote<input type="number" min="1" step="0.01" value={stage.cote || ""} onChange={(event) => updateStage(index, "cote", event.target.value)} /></label><label>Statut<select value={stage.statut} onChange={(event) => updateStage(index, "statut", event.target.value)}><option value="avenir">À venir</option><option value="encours">En cours</option><option value="gagne">Gagnée</option><option value="perdu">Perdue</option></select></label></div>{stages.length > 1 && <button className="dashboard-delete-stage" type="button" aria-label={`Supprimer l’étape ${index + 1}`} onClick={() => setStages((current) => current.filter((_, i) => i !== index))}><i className="bi bi-trash3" /></button>}</article>)}</div>
        <p className="dashboard-hint"><i className="bi bi-info-circle" /> Le gain de chaque étape est calculé à partir de sa mise et de sa cote.</p>
    </>;
}

function PlansManager({ plans, setPlans }) {
    return <>
        <div className="dashboard-section-heading"><div><span className="social-eyebrow">Abonnements</span><h2>Offres VIP</h2><p>Modifiez les prix affichés sur la page des tarifs et dans l’espace VIP.</p></div></div>
        <div className="dashboard-plan-list">{plans.map((plan, index) => <article className="dashboard-plan" key={plan.id}><div><span className="social-eyebrow">{plan.per}</span><h3>{plan.name}</h3><p>{plan.perks.join(" · ")}</p></div><label>Prix en FCFA<input type="number" min="0" step="500" value={plan.price} onChange={(event) => setPlans((current) => current.map((item, i) => i === index ? { ...item, price: Number(event.target.value) || 0 } : item))} /></label>{plan.old && <label>Ancien prix<input type="number" min="0" step="500" value={plan.old} onChange={(event) => setPlans((current) => current.map((item, i) => i === index ? { ...item, old: Number(event.target.value) || 0 } : item))} /></label>}</article>)}</div>
    </>;
}

export function Dashboard({ email, coupons, setCoupons, stages, setStages, plans, setPlans, onLogout }) {
    const [tab, setTab] = useState("overview");
    const nav = [["overview", "Vue d’ensemble", "bi-grid-1x2"], ["coupons", "Coupons et résultats", "bi-ticket-perforated"], ["montante", "Montante", "bi-graph-up-arrow"], ["plans", "Offres VIP", "bi-tags"]];
    return <div className="dashboard-page">
        <aside className="dashboard-sidebar"><a className="dashboard-brand" href="#top"><span className="dashboard-brand-mark">A</span><span>Alphaprono<small>Administration</small></span></a><nav aria-label="Navigation du tableau de bord">{nav.map(([id, label, icon]) => <button key={id} type="button" className={tab === id ? "active" : ""} onClick={() => setTab(id)}><i className={`bi ${icon}`} /><span>{label}</span></button>)}</nav><div className="dashboard-sidebar-account"><span className="dashboard-avatar">{email.slice(0, 1).toUpperCase()}</span><span><b>Administrateur</b><small>{email}</small></span><button type="button" aria-label="Se déconnecter" title="Se déconnecter" onClick={onLogout}><i className="bi bi-box-arrow-right" /></button></div></aside>
        <main className="dashboard-main"><header className="dashboard-topbar"><a href="#top"><i className="bi bi-arrow-left" /> Voir le site</a><span><i className="bi bi-cloud-check" /> Enregistré sur cet appareil</span><button type="button" onClick={onLogout}>Déconnexion</button></header><div className="dashboard-content">{tab === "overview" ? <Overview coupons={coupons} stages={stages} plans={plans} setTab={setTab} /> : tab === "coupons" ? <CouponsManager coupons={coupons} setCoupons={setCoupons} /> : tab === "montante" ? <MontanteManager stages={stages} setStages={setStages} /> : <PlansManager plans={plans} setPlans={setPlans} />}</div></main>
    </div>;
}
