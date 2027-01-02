import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { BotPage } from "./bot";
import { LegalPage } from "./legal";
import { Dashboard } from "./dashboard";
import "bootstrap-icons/font/bootstrap-icons.css";
import logo from "./assets/img/logo.png";
import melbetLogo from "./assets/img/melbet.jpeg";
import paripesaLogo from "./assets/img/paripesa.jpeg";
import ticketImage from "./assets/img/tikets.jpeg";
import winwinLogo from "./assets/img/winwin.png";
import oneXBetLogo from "./assets/img/1xbet.png";
import "./style.css";

const DATA = {
    banner: "Offre de fin d’année : réductions sur les pass VIP jusqu’au 31 décembre.",
    stats: { rate: 66, published: 101, avgOdds: 8.06 },
    proofs: [1, 2, 3, 4].map((number) => ({ src: ticketImage, label: `Ticket validé ${number}` })),
    partners: [
        { name: "Melbet", logo: melbetLogo, bonus: "200 % au 1er dépôt", code: "EL101X", url: "#" },
        { name: "1xBet", logo: oneXBetLogo, bonus: "200 % au 1er dépôt", code: "EL101X", url: "#" },
        { name: "WinWinBet", logo: winwinLogo, bonus: "200 % au 1er dépôt", code: "EL101X", url: "#" },
        { name: "Paripesa", logo: paripesaLogo, bonus: "200 % au 1er dépôt", code: "EL101X", url: "#" },
    ],
    plans: [
        { id: "jour", name: "Pass Jour", price: 2000, old: 2500, per: "24 h", perks: ["Tous les coupons VIP du jour", "Sans engagement"] },
        { id: "semaine", name: "Pass Semaine", price: 10000, old: 15000, per: "7 jours", popular: true, perks: ["Coupons VIP 7 j/7", "Accès à la montante", "Espace VIP"] },
        { id: "quinzaine", name: "Pass 2 semaines", price: 18000, per: "14 jours", perks: ["Coupons VIP 7 j/7", "Montante complète", "Cotes plus élevées"] },
        { id: "mois", name: "Pass Mois", price: 30000, per: "30 jours", perks: ["Accès VIP complet", "Montante incluse", "Meilleur prix par jour"] },
    ],
};

const MONTANTE_DEPART = 2000;
const MONTANTE_STAGES = [
    { cote: 1.45, statut: "gagne", match: "Équipe A – Équipe B", choix: "Plus de 1,5 but" },
    { cote: 1.6, statut: "encours", match: "Équipe C – Équipe D", choix: "Victoire Équipe C" },
    { statut: "avenir" },
    { statut: "avenir" },
    { statut: "avenir" },
    { statut: "avenir" },
    { statut: "avenir" },
];
const MONTANTE_STATUS = { gagne: "Gagnée", perdu: "Perdue", encours: "En cours", avenir: "À venir" };

const NAV = [["Accueil", "#top"], ["Coupons", "#coupons"], ["Montante", "#montante"], ["VIP", "#vip"], ["Résultats", "#resultats"], ["Tarifs", "#tarifs"], ["Bot", "#bot"]];
const VIP_COUPONS = [
    { sport: "Football", image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=720&q=80" },
    { sport: "Basketball", image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=720&q=80" },
    { sport: "Tennis", image: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=720&q=80" },
    { sport: "Football", image: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=720&q=80" },
];
const SOCIALS = [
    { name: "Facebook", icon: "bi-facebook", href: "https://www.facebook.com" },
    { name: "Instagram", icon: "bi-instagram", href: "https://www.instagram.com" },
    { name: "TikTok", icon: "bi-tiktok", href: "https://www.tiktok.com" },
    { name: "WhatsApp", icon: "bi-whatsapp", href: "https://www.whatsapp.com" },
];
const FAQ = [
    ["Comment fonctionne le paiement ?", "Vous choisissez une offre, saisissez votre numéro Mobile Money puis validez la demande sur votre téléphone avec votre code secret. L’accès VIP s’active dès que l’opérateur confirme."],
    ["Je n’ai pas reçu la demande de paiement.", "Vérifiez les validations en attente auprès de votre opérateur. Si vous avez été débité sans activation, écrivez-nous avec la référence du paiement : on active l’accès à la main."],
    ["Les pronostics sont-ils garantis ?", "Non, aucun pronostic ne l’est. Nous publions tous nos résultats, gagnés comme perdus, pour que vous jugiez sur pièces."],
    ["Comment installer l’application ?", "Sur Android, touchez « Installer » dans le menu du navigateur. Sur iPhone, touchez Partager puis « Sur l’écran d’accueil »."],
];
const SPORT_LABELS = { football: "Football", basket: "Basket", tennis: "Tennis" };
const COUPON_STATUS = { upcoming: "À venir", live: "En cours", won: "Gagné", lost: "Perdu" };
const COUPON_FIXTURES = [
    { id: "a1", dayOffset: 0, sport: "football", access: "free", status: "live", time: "15:30", title: "Un seul match, un seul pari", picks: [["Sporting Colline – Union Rivière", "Les deux équipes marquent", "Oui", 1.72]], analysis: "Deux défenses qui encaissent régulièrement et deux attaques qui trouvent le chemin du but.", code: "AP-9D3QX" },
    { id: "a2", dayOffset: 0, sport: "football", access: "free", status: "upcoming", time: "17:00", title: "Double chance du soir", picks: [["Étoile du Nord – Racing Savane", "Double chance", "1X", 1.32], ["Olympique Littoral – FC Plateau", "Plus de 1,5 buts", "Oui", 1.38]], analysis: "Deux équipes à domicile invaincues depuis six rencontres : marchés prudents, cote basse assumée.", code: "AP-4F7K2" },
    { id: "a3", dayOffset: 0, sport: "football", access: "vip", status: "upcoming", time: "18:45", title: "Combiné à trois sélections", picks: [["AS Horizon – Athletic Delta", "Résultat", "Victoire domicile", 1.9], ["Étoile du Nord – FC Plateau", "Plus de 2,5 buts", "Oui", 1.85], ["Racing Savane – Union Rivière", "Double chance", "X2", 1.4]], analysis: "Forme récente, absences et historique des confrontations.", code: "AP-VIP81" },
    { id: "a4", dayOffset: 0, sport: "football", access: "vip", status: "upcoming", time: "20:00", title: "Deux sélections, cote moyenne", picks: [["Olympique Littoral – AS Horizon", "Résultat", "Nul", 3.1], ["Athletic Delta – Sporting Colline", "Moins de 3,5 buts", "Oui", 1.45]], analysis: "Rencontres fermées. Le nul est la sélection la plus risquée du coupon.", code: "AP-VIP82" },
    { id: "a5", dayOffset: 0, sport: "basket", access: "free", status: "upcoming", time: "19:00", title: "Total de points", picks: [["Dunkers Capitale – Aigles du Port", "Total de points", "Plus de 158,5", 1.85]], analysis: "Rythme élevé des deux côtés, peu de défense sur les transitions.", code: "AP-B77A1" },
    { id: "a6", dayOffset: 0, sport: "tennis", access: "vip", status: "upcoming", time: "14:00", title: "Vainqueur du match", picks: [["Joueur A – Joueur B", "Vainqueur", "Joueur A", 1.55]], analysis: "Surface favorable et historique direct nettement en faveur du joueur A.", code: "AP-VIP84" },
    { id: "b1", dayOffset: -1, sport: "football", access: "free", status: "won", time: "16:00", title: "Les deux équipes marquent", picks: [["AS Horizon – Racing Savane", "Les deux équipes marquent", "Oui", 1.8]], analysis: "Match ouvert comme prévu.", code: "AP-H1A22" },
    { id: "b2", dayOffset: -1, sport: "football", access: "vip", status: "lost", time: "21:00", title: "Résultat sec", picks: [["Sporting Colline – Étoile du Nord", "Résultat", "Victoire domicile", 2.2]], analysis: "Perdu : une expulsion dès la 30e minute a changé le match. Ça arrive, et ça reste affiché.", code: "AP-VH102" },
    { id: "c1", dayOffset: 1, sport: "football", access: "vip", status: "upcoming", time: "20:45", title: "Combiné à deux sélections", picks: [["FC Plateau – Athletic Delta", "Résultat", "Victoire domicile", 1.75], ["Étoile du Nord – Union Rivière", "Moins de 3,5 buts", "Oui", 1.4]], analysis: "Analyse du combiné réservée aux abonnés.", code: "AP-VD201" },
];
const UNIT_PRICE = 2000;
const ADMIN_EMAIL = "betb285@gmail.com";
const ADMIN_PASSWORD = "Alpha123";

const fcfa = (amount) => amount == null ? "—" : `${amount.toLocaleString("fr-FR").replace(/\u202f/g, " ")} FCFA`;

function getCouponDay(offset) {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() + offset);
    return {
        date,
        label: offset === 0 ? "Aujourd’hui" : offset === -1 ? "Hier" : offset === 1 ? "Demain" : date.toLocaleDateString("fr-FR", { weekday: "short" }),
        shortDate: date.toLocaleDateString("fr-FR", { day: "numeric", month: "short" }),
        longDate: date.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }),
    };
}

function getTotalOdds(picks) {
    return picks.reduce((total, pick) => total * pick[3], 1);
}

function useBrowserState(key, initialValue) {
    const [value, setValue] = useState(() => {
        try {
            const saved = localStorage.getItem(key);
            return saved ? JSON.parse(saved) : initialValue;
        } catch {
            return initialValue;
        }
    });
    useEffect(() => {
        try { localStorage.setItem(key, JSON.stringify(value)); } catch { }
    }, [key, value]);
    return [value, setValue];
}

function calculateMontante(etapes) {
    let mise = MONTANTE_DEPART;
    return etapes.map((etape, index) => {
        const gain = Number.isFinite(etape.cote) ? mise * etape.cote : null;
        const ligne = { ...etape, n: index + 1, mise, gain };
        if (gain != null) mise = gain;
        return ligne;
    });
}

function CouponPage({ coupons, dayOffset, setDayOffset, sport, setSport, vipActive, unlockedCoupons, onBuy, onCopy, copied }) {
    const activeDay = getCouponDay(dayOffset);
    const selectedDay = coupons.filter((coupon) => coupon.dayOffset === dayOffset);
    const visibleCoupons = selectedDay.filter((coupon) => sport === "all" || coupon.sport === sport);
    const openCount = selectedDay.filter((coupon) => coupon.access === "free" || vipActive || unlockedCoupons.includes(coupon.id)).length;
    const lockedCount = selectedDay.length - openCount;
    const groups = Object.keys(SPORT_LABELS).map((key) => ({ key, items: visibleCoupons.filter((coupon) => coupon.sport === key) })).filter((group) => group.items.length);

    return <div className="wrap coupon-page">
        <h1 className="h2">Coupons du {activeDay.longDate}</h1>
        <p className="sub">Parcours les sélections par date et par sport. Les résultats restent visibles, gagnés comme perdus.</p>
        <div className="coupon-days" role="group" aria-label="Choisir le jour">
            {[-2, -1, 0, 1, 2].map((offset) => {
                const day = getCouponDay(offset);
                const count = coupons.filter((coupon) => coupon.dayOffset === offset).length;
                return <button className="coupon-day" key={offset} type="button" aria-pressed={dayOffset === offset} onClick={() => setDayOffset(offset)}><b>{day.label}</b><small>{day.shortDate}</small><i>{count}</i></button>;
            })}
        </div>
        <div className="coupon-filters" role="group" aria-label="Filtrer par sport">
            {[["all", "Tous les sports"], ...Object.entries(SPORT_LABELS)].map(([key, label]) => {
                const count = key === "all" ? selectedDay.length : selectedDay.filter((coupon) => coupon.sport === key).length;
                return <button className="coupon-filter" key={key} type="button" aria-pressed={sport === key} onClick={() => setSport(key)}>{label} <span>{count}</span></button>;
            })}
        </div>
        {lockedCount > 0 && dayOffset >= 0 && <div className="coupon-banner"><p><strong>Le Pass Jour ouvre les {lockedCount} coupons VIP de cette journée.</strong><span> Débloque les sélections et leurs analyses complètes.</span></p><button className="btn sm" type="button" onClick={() => onBuy({ type: "plan", planId: "jour" })}>Voir le Pass Jour</button></div>}
        {visibleCoupons.length === 0 ? <div className="coupon-empty"><h2>Aucun coupon à afficher</h2><p>{selectedDay.length ? "Aucun coupon pour ce sport à cette date." : "Aucun coupon publié pour ce jour. Essaie une autre date."}</p><button className="btn ghost sm" type="button" onClick={() => { setSport("all"); if (!selectedDay.length) setDayOffset(0); }}>Réinitialiser les filtres</button></div> : groups.map((group) => <section className="coupon-group" key={group.key}><h2>{SPORT_LABELS[group.key]} <span>{group.items.length}</span></h2><div className="coupon-grid">{group.items.map((coupon) => {
            const isOpen = coupon.access === "free" || vipActive || unlockedCoupons.includes(coupon.id);
            const totalOdds = getTotalOdds(coupon.picks);
            return <article className={`coupon-ticket${coupon.access === "vip" ? " is-vip" : ""}`} key={coupon.id}>
                <div className="coupon-ticket-main">
                    <div className="coupon-ticket-head"><span className={`coupon-badge ${coupon.access}`}>{coupon.access === "vip" ? "VIP" : "Gratuit"}</span><span className={`coupon-status ${coupon.status}`}>{COUPON_STATUS[coupon.status]}</span><span className="coupon-time">{coupon.time}</span></div>
                    <h3>{isOpen ? coupon.title : `Coupon VIP, ${coupon.picks.length} sélection${coupon.picks.length > 1 ? "s" : ""}`}</h3>
                    {isOpen ? <>
                        <ul className="coupon-picks">{coupon.picks.map(([match, market, selection, odds]) => <li key={`${match}-${market}`}><div><b>{match}</b><small>{market} : {selection}</small></div><strong>{odds.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong></li>)}</ul>
                        <details className="coupon-analysis"><summary>Lire l’analyse</summary><p>{coupon.analysis}</p></details>
                    </> : <div className="coupon-locked"><p><i className="bi bi-lock-fill" aria-hidden="true" />Les sélections et l’analyse sont réservées aux abonnés VIP.</p><div aria-hidden="true"><i /><i /><i /></div></div>}
                </div>
                <aside className="coupon-ticket-side">{isOpen ? <><div><small>Cote totale</small><strong className="coupon-total-odds">{totalOdds.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong></div><div><small>Code du coupon</small><button className="coupon-code" type="button" onClick={() => onCopy(coupon.code)}><b>{coupon.code}</b><span>{copied === coupon.code ? "Copié" : "Copier"}</span></button></div></> : <><small>Coup d’envoi vers {coupon.time}</small><button className="btn gold sm" type="button" onClick={() => onBuy({ type: "unit", couponId: coupon.id })}>Débloquer · {fcfa(UNIT_PRICE)}</button></>}</aside>
            </article>;
        })}</div></section>)}
        <p className="coupon-demo-note">Données de démonstration : ces équipes et sélections sont fictives. Aucun gain n’est garanti.</p>
    </div>;
}

function AnimatedProgress({ value }) {
    const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
        const frameId = window.requestAnimationFrame(() => setDisplayValue(value));
        return () => window.cancelAnimationFrame(frameId);
    }, [value]);

    return <div className="bar" role="progressbar" aria-label="Étapes validées de la montante" aria-valuenow={value} aria-valuemin="0" aria-valuemax="100"><i style={{ width: `${displayValue}%` }} /></div>;
}

function MontantePage({ stages }) {
    const [vip, setVip] = useState(false);
    const lignes = calculateMontante(stages);
    const gagnees = lignes.filter((ligne) => ligne.statut === "gagne");
    const capital = lignes.some((ligne) => ligne.statut === "perdu") ? 0 : gagnees.at(-1)?.gain ?? MONTANTE_DEPART;
    const objectif = lignes.every((ligne) => ligne.gain != null) ? lignes.at(-1).gain : null;
    const progression = Math.round((gagnees.length / lignes.length) * 100);

    return <div className="montante-page" id="montante">
        <section className="montante-hero">
            <div>
                <span className="montante-eyebrow">Suivi étape par étape</span>
                <h1>Montante de décembre</h1>
                <p>Une mise de départ de {fcfa(MONTANTE_DEPART)}, puis le gain de chaque étape est rejoué sur la suivante.</p>
            </div>
        </section>
        <section className="wrap montante-content" aria-label="Suivi de la montante">
            <div className="card monte montante-summary">
                <div className="split2"><div><small>Capital actuel</small><span className="montante-count"><CountUp value={capital} suffix=" FCFA" /></span></div><div><small>Objectif total</small>{objectif == null ? <b className="big">À définir</b> : <span className="montante-count"><CountUp value={objectif} suffix=" FCFA" /></span>}</div></div>
                <AnimatedProgress value={progression} />
                <p className="muted">{gagnees.length} étape{gagnees.length === 1 ? "" : "s"} validée{gagnees.length === 1 ? "" : "s"} sur {lignes.length} · Départ {fcfa(MONTANTE_DEPART)}</p>
            </div>
            <ol className="montante-stages">{lignes.map((ligne) => <li className={`montante-stage ${ligne.statut}`} key={ligne.n}>
                <span className="montante-num">{ligne.statut === "gagne" ? <i className="bi bi-check-lg" aria-label="Gagnée" /> : ligne.n}</span>
                <div className="montante-match">
                    <strong>{ligne.statut === "avenir" ? "Bientôt disponible" : ligne.statut === "encours" && !vip ? <><i className="bi bi-lock-fill" aria-hidden="true" /> Sélection VIP</> : ligne.match}</strong>
                    <small>{ligne.statut === "avenir" ? "Publiée après l’étape précédente" : ligne.statut === "encours" && !vip ? `Cote ${ligne.cote.toFixed(2)} · en cours` : `${ligne.choix} · cote ${ligne.cote.toFixed(2)} · ${MONTANTE_STATUS[ligne.statut]}`}</small>
                </div>
                {ligne.gain != null && <div className="montante-values"><b>{fcfa(ligne.gain)}</b><small>Mise {fcfa(ligne.mise)}</small></div>}
            </li>)}</ol>
            <button className="btn" type="button" aria-expanded={vip} onClick={() => setVip((visible) => !visible)}>{vip ? "Masquer la sélection" : "Débloquer avec le pass VIP (démo)"}</button>
            <p className="warn montante-warning">Une seule étape perdue et tout le capital de la montante disparaît. Aucun gain n’est garanti. Réservé aux 18 ans et plus : ne misez que ce que vous pouvez perdre.</p>
        </section>
    </div>;
}

function VipPage({ onBuy, plans }) {
    const dailyPass = plans[0];
    const breakEven = Math.floor(dailyPass.price / UNIT_PRICE) + 1;

    return <div className="wrap vip-page">
        <h1 className="h2">Espace VIP</h1>
        <p className="sub">Les coupons VIP ouvrent les sélections et leurs analyses. Choisis la durée qui correspond à ta façon de suivre les matchs.</p>
        <section className="vip-page-section" aria-labelledby="vip-plans-title"><h2 id="vip-plans-title">Choisis ta formule</h2><div className="vip-plan-list">{plans.map((plan) => {
            const days = plan.id === "jour" ? 1 : plan.id === "semaine" ? 7 : plan.id === "quinzaine" ? 14 : 30;
            const saving = plan.old ? plan.old - plan.price : 0;
            const discount = plan.old ? Math.round((saving / plan.old) * 100) : 0;
            return <article className={`vip-plan${plan.popular ? " recommended" : ""}`} key={plan.id}>
                <div><h3>{plan.name}</h3><p className="muted">{plan.per}</p>{plan.popular && <span className="vip-plan-tag">Recommandé</span>}{plan.old && <span className="vip-plan-tag">Offre spéciale</span>}</div>
                <ul>{plan.perks.map((perk) => <li key={perk}>{perk}</li>)}</ul>
                <div className="vip-plan-buy"><p className="vip-plan-price">{plan.old && <><s>{fcfa(plan.old)}</s><em>−{discount} %</em></>}<strong>{fcfa(plan.price)}</strong></p><p className="muted">{days > 1 ? `Soit ${fcfa(Math.round(plan.price / days))} par jour` : "Pour la journée"}{saving ? ` · Économie ${fcfa(saving)}` : ""}</p><button className={`btn sm${plan.popular ? " gold" : ""}`} type="button" onClick={() => onBuy({ type: "plan", planId: plan.id })}>Choisir le {plan.name}</button></div>
            </article>;
        })}</div>
            <div className="vip-unit-offer"><p><strong>Un seul coupon t’intéresse ?</strong> Débloque un coupon VIP à l’unité pour {fcfa(UNIT_PRICE)}. Dès {breakEven} coupons ouverts dans la journée, le Pass Jour revient moins cher.</p><a className="btn ghost sm" href="#coupons">Choisir un coupon</a></div>
        </section>
        <section className="vip-page-section" aria-labelledby="vip-steps-title"><h2 id="vip-steps-title">Comment ça marche</h2><ol className="steps"><li><b>Choisis une formule</b><span>Un pass pour plusieurs jours ou un coupon à l’unité.</span></li><li><b>Paie par Mobile Money</b><span>Saisis ton numéro et choisis ton opérateur.</span></li><li><b>Ouvre tes coupons</b><span>Les sélections VIP s’affichent après confirmation.</span></li></ol></section>
        <section className="vip-page-section vip-page-faq"><h2>Questions fréquentes</h2>{FAQ.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</section>
        <aside className="vip-responsible"><b aria-hidden="true">18+</b><p>Les paris sportifs sont réservés aux personnes majeures. Un pronostic est une analyse, jamais une garantie de gain. Ne mise que ce que tu peux te permettre de perdre.</p></aside>
    </div>;
}

function getDateInfo() {
    const date = new Date();
    return {
        today: date.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" }),
        year: date.getFullYear(),
    };
}

function CountUp({ value, decimals = 0, suffix = "" }) {
    const [current, setCurrent] = useState(0);
    const valueRef = useRef(null);

    useEffect(() => {
        const element = valueRef.current;
        if (!element) return undefined;

        let frameId;
        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            observer.disconnect();

            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                setCurrent(value);
                return;
            }

            const start = performance.now();
            const duration = 1400;
            const animate = (time) => {
                const progress = Math.min((time - start) / duration, 1);
                const eased = 1 - (1 - progress) ** 3;
                setCurrent(Number((value * eased).toFixed(decimals)));
                if (progress < 1) frameId = requestAnimationFrame(animate);
            };
            frameId = requestAnimationFrame(animate);
        }, { threshold: 0.4 });

        observer.observe(element);
        return () => {
            observer.disconnect();
            cancelAnimationFrame(frameId);
        };
    }, [decimals, value]);

    return <b ref={valueRef} aria-label={`${value.toFixed(decimals)}${suffix}`}>{current.toFixed(decimals)}{suffix}</b>;
}

function AuthPage({ isSignup, message, onSubmit }) {
    return <section className="auth-page wrap" aria-labelledby="auth-title">
        <form className="auth-form" onSubmit={onSubmit}>
            <span className="social-eyebrow">Espace membre</span>
            <h1 id="auth-title" className="h2">{isSignup ? "Créer un compte" : "Connexion"}</h1>
            <p className="sub">{isSignup ? "Renseignez vos coordonnées pour créer votre espace." : "Connectez-vous à votre espace Alphaprono."}</p>
            <label htmlFor="auth-email">Email<input id="auth-email" name="email" type="email" autoComplete="email" required /></label>
            {isSignup && <label htmlFor="auth-phone">Numéro de téléphone<input id="auth-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required /></label>}
            <label htmlFor="auth-password">{isSignup ? "Créer un mot de passe" : "Mot de passe"}<input id="auth-password" name="password" type="password" autoComplete={isSignup ? "new-password" : "current-password"} minLength={isSignup ? 8 : undefined} required /><small>{isSignup ? "8 caractères minimum" : ""}</small></label>
            <button className="btn" type="submit">{isSignup ? "Créer mon compte" : "Se connecter"}</button>
            {message && <p className="auth-message" role="status">{message}</p>}
            <p className="auth-switch">{isSignup ? "Vous avez déjà un compte ?" : "Pas encore de compte ?"} <a href={isSignup ? "#connexion" : "#inscription"}>{isSignup ? "Connectez-vous ici" : "Cliquez ici pour en créer un"}</a></p>
        </form>
    </section>;
}

export function Alphaprono() {
    const [bannerOpen, setBannerOpen] = useState(true);
    const [menu, setMenu] = useState(false);
    const [currentHash, setCurrentHash] = useState(() => window.location.hash);
    const [couponDayOffset, setCouponDayOffset] = useState(0);
    const [couponSport, setCouponSport] = useState("all");
    const [vipActive, setVipActive] = useState(false);
    const [unlockedCoupons, setUnlockedCoupons] = useState([]);
    const [coupons, setCoupons] = useBrowserState("ap_coupons", COUPON_FIXTURES);
    const [montanteStages, setMontanteStages] = useBrowserState("ap_montante_stages", MONTANTE_STAGES);
    const [plans, setPlans] = useBrowserState("ap_plans", DATA.plans);
    const [authUser, setAuthUser] = useState(() => {
        try { return JSON.parse(localStorage.getItem("ap_admin_session") || "null"); } catch { return null; }
    });
    const [paymentOffer, setPaymentOffer] = useState(null);
    const [paymentPhone, setPaymentPhone] = useState("");
    const [authMessage, setAuthMessage] = useState("");
    const [selectedProof, setSelectedProof] = useState(null);
    const proofsRef = useRef(null);
    const [adult, setAdult] = useState(() => {
        try { return localStorage.getItem("ap_18") === "1"; } catch { return false; }
    });
    const [copied, setCopied] = useState("");
    const [theme, setTheme] = useState(() => {
        try {
            const savedTheme = localStorage.getItem("ap_theme");
            if (savedTheme === "dark" || savedTheme === "light") return savedTheme;
        } catch { }
        return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    });

    const toggleTheme = () => {
        const nextTheme = theme === "dark" ? "light" : "dark";
        setTheme(nextTheme);
        try { localStorage.setItem("ap_theme", nextTheme); } catch { }
    };
    const confirmAge = () => {
        try { localStorage.setItem("ap_18", "1"); } catch { }
        setAdult(true);
    };
    const copy = async (code) => {
        try {
            await navigator.clipboard.writeText(code);
            setCopied(code);
            window.setTimeout(() => setCopied(""), 1800);
        } catch { }
    };

    const [dateInfo, setDateInfo] = useState(() => getDateInfo());
    const todayCoupons = coupons.filter((coupon) => coupon.dayOffset === 0);
    const settledCoupons = coupons.filter((coupon) => coupon.status === "won" || coupon.status === "lost");
    const stats = {
        rate: settledCoupons.length ? Math.round((settledCoupons.filter((coupon) => coupon.status === "won").length / settledCoupons.length) * 100) : 0,
        published: coupons.length,
        avgOdds: settledCoupons.length ? settledCoupons.reduce((sum, coupon) => sum + getTotalOdds(coupon.picks), 0) / settledCoupons.length : 0,
    };

    const beginPayment = (offer) => {
        setPaymentOffer(offer);
        setPaymentPhone("");
    };

    const completePayment = (event) => {
        event.preventDefault();
        if (paymentOffer?.type === "unit") {
            setUnlockedCoupons((current) => [...new Set([...current, paymentOffer.couponId])]);
        } else if (paymentOffer?.type === "plan") {
            setVipActive(true);
        }
        setPaymentOffer(null);
    };

    const submitAuth = (event) => {
        event.preventDefault();
        if (currentHash === "#inscription") {
            setAuthMessage("La création de compte n’est pas activée. Utilisez le compte administrateur pour vous connecter.");
            return;
        }
        const form = new FormData(event.currentTarget);
        const email = String(form.get("email") || "").trim().toLowerCase();
        const password = String(form.get("password") || "");
        if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
            setAuthMessage("Email ou mot de passe incorrect.");
            return;
        }
        const user = { email };
        setAuthUser(user);
        try { localStorage.setItem("ap_admin_session", JSON.stringify(user)); } catch { }
        setAuthMessage("");
        window.location.hash = "#dashboard";
    };

    const logout = () => {
        setAuthUser(null);
        try { localStorage.removeItem("ap_admin_session"); } catch { }
        setAuthMessage("");
        window.location.hash = "#connexion";
    };

    useEffect(() => {
        const syncHash = () => setCurrentHash(window.location.hash);
        window.addEventListener("hashchange", syncHash);
        return () => window.removeEventListener("hashchange", syncHash);
    }, []);

    useEffect(() => {
        if (currentHash === "#dashboard" && !authUser) window.location.hash = "#connexion";
    }, [authUser, currentHash]);

    useEffect(() => {
        if (!paymentOffer && !selectedProof) return undefined;
        const closeOnEscape = (event) => {
            if (event.key === "Escape") {
                setPaymentOffer(null);
                setSelectedProof(null);
            }
        };
        window.addEventListener("keydown", closeOnEscape);
        return () => window.removeEventListener("keydown", closeOnEscape);
    }, [paymentOffer, selectedProof]);

    useEffect(() => {
        if (!currentHash || ["#top", "#bot", "#coupons", "#montante", "#vip"].includes(currentHash)) return undefined;
        const frameId = window.requestAnimationFrame(() => {
            document.getElementById(currentHash.slice(1))?.scrollIntoView({ behavior: "smooth" });
        });
        return () => window.cancelAnimationFrame(frameId);
    }, [currentHash]);

    useEffect(() => {
        const timer = window.setInterval(() => setDateInfo(getDateInfo()), 60_000);
        return () => window.clearInterval(timer);
    }, []);

    if (currentHash === "#bot") {
        return (
            <div className="ap" data-theme={theme || undefined}>
                <BotPage
                    botUrl="whatsapp.com"
                    theme={theme}
                    onToggleTheme={toggleTheme}
                />
            </div>
        );
    }

    if (["#cgu", "#mentions", "#confidentialite", "#jeu-responsable"].includes(currentHash)) {
        return (
            <div className="ap" data-theme={theme || undefined}>
                <LegalPage theme={theme} onToggleTheme={toggleTheme} />
            </div>
        );
    }

    if (currentHash === "#dashboard" && authUser) {
        return <div className="ap" data-theme={theme || undefined}><Dashboard email={authUser.email} coupons={coupons} setCoupons={setCoupons} stages={montanteStages} setStages={setMontanteStages} plans={plans} setPlans={setPlans} onLogout={logout} /></div>;
    }

    return (
        <div className="ap" id="top" data-theme={theme || undefined}>
            {bannerOpen && <div className="banner"><span>{DATA.banner}</span><button aria-label="Fermer l’annonce" onClick={() => setBannerOpen(false)}>×</button></div>}

            <header className="head">
                <a className="logo" href="#top" aria-label="Alphaprono, accueil"><img src={logo} alt="Alphaprono" /></a>
                <nav className={menu ? "nav open" : "nav"}>
                    {NAV.map(([label, href]) => <a key={label} href={href} aria-current={currentHash === href ? "page" : undefined} onClick={() => setMenu(false)}>{label}</a>)}
                </nav>
                {authUser ? <a className="btn ghost sm login" href="#dashboard">Tableau de bord</a> : <a className="btn ghost sm login" href="#connexion" onClick={() => setAuthMessage("")}>Connexion</a>}
                <button className="themebtn" onClick={toggleTheme} aria-label={theme === "dark" ? "Passer en mode clair" : "Passer en mode sombre"}>{theme === "dark" ? "☀" : "☾"}</button>
                <button className="burger" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>☰</button>
            </header>

            <main>
                {currentHash === "#connexion" || currentHash === "#inscription" ? <AuthPage isSignup={currentHash === "#inscription"} message={authMessage} onSubmit={submitAuth} /> : currentHash === "#coupons" ? <CouponPage coupons={coupons} dayOffset={couponDayOffset} setDayOffset={setCouponDayOffset} sport={couponSport} setSport={setCouponSport} vipActive={vipActive} unlockedCoupons={unlockedCoupons} onBuy={beginPayment} onCopy={copy} copied={copied} /> : currentHash === "#vip" ? <VipPage onBuy={beginPayment} plans={plans} /> : currentHash === "#montante" ? <MontantePage stages={montanteStages} /> : <>
                    <section className="hero wrap">
                        <div>
                            <h1>Des pronostics qu’on peut vérifier.</h1>
                            <p className="lead">Analyses football, basket et tennis, publiées chaque jour. Tous nos résultats restent visibles, gagnés comme perdus. Paiement Mobile Money, accès VIP activé dès la confirmation.</p>
                            <div className="row"><a className="btn" href="#coupons">Voir les coupons du jour</a><a className="btn ghost" href="#vip">Passer en VIP</a></div>
                        </div>
                        <aside className="today"><small>Sélection du jour · {dateInfo.today}</small><h2>Le prochain coup d’envoi approche.</h2><p>Les analyses apparaissent ici dès leur publication.</p><a className="btn sm" href="#coupons">Voir les coupons</a></aside>
                    </section>

                    <section className="wrap">
                        <h2 className="h2">Vos pronostics, au même endroit</h2><p className="sub">Du premier coupon gratuit à la montante, choisissez comment suivre les matchs.</p>
                        <div className="grid3">
                            {[["Analyses gratuites", "Les sélections du jour en accès libre.", "#coupons"], ["Espace VIP", "Les analyses réservées aux abonnés, avec le pass de votre choix.", "#tarifs"], ["La montante", "Le capital et le résultat de chaque étape, suivis à part.", "#montante"]].map(([title, description, href]) => <a key={title} className="card link" href={href}><h3>{title}</h3><p>{description}</p><span>Découvrir</span></a>)}
                        </div>
                    </section>

                    <section className="wrap" id="coupons">
                        <h2 className="h2">Coupons gratuits du jour</h2>
                        <div className="coupon-preview"><div><b>{todayCoupons.length} coupons disponibles aujourd’hui</b><span>{todayCoupons.filter((coupon) => coupon.access === "vip").length} sélections réservées aux membres VIP</span></div><a className="btn sm" href="#coupons">Parcourir les coupons</a></div>
                    </section>

                    <section className="wrap partners-section">
                        <h2 className="h2">Nos bookmakers partenaires</h2><p className="sub">Offres de bienvenue et accès directs. Les conditions de chaque bookmaker s’appliquent.</p>
                        <div className="featured-bonus">
                            <div className="bonus-icon" aria-hidden="true">✦</div>
                            <div className="featured-copy"><small>OFFRE DE BIENVENUE</small><h3>200 % de bonus sur le premier dépôt</h3><p>Code à utiliser : <strong>EL101X</strong>. Conditions du bookmaker applicables.</p></div>
                            <div className="featured-code"><small>CODE PROMO</small><code>EL101X</code><button onClick={() => copy("EL101X")}>{copied === "EL101X" ? "Copié" : "Copier"}</button></div>
                        </div>
                        <div className="partner-grid">{DATA.partners.map((partner) => <article className="partner-card" key={partner.name}>
                            <div className="partner-logo"><img src={partner.logo} alt={partner.name} loading="lazy" /></div>
                            <h3>{partner.name}</h3>
                            <div className="partner-offer"><small>BONUS DE BIENVENUE</small><strong>{partner.bonus}</strong><span>Code : <b>{partner.code}</b></span><small>Conditions du bookmaker applicables</small></div>
                            <div className="partner-actions"><button onClick={() => copy(partner.code)}>{copied === partner.code ? "Copié" : "Copier le code"}</button><a href={partner.url} rel="sponsored noopener" target="_blank">Accéder au site</a></div>
                        </article>)}</div>
                    </section>

                    <section className="wrap split" id="resultats">
                        <div><h2 className="h2">Des résultats à consulter, pas des promesses</h2><p className="sub">Les coupons perdus restent dans l’historique. Regardez le bilan des 30 derniers jours avant de choisir.</p><a className="btn ghost" href="#resultats">Consulter l’historique</a></div>
                        <div className="stats"><div><CountUp value={stats.rate} suffix="%" /><span>réussite 30 j</span></div><div><CountUp value={stats.published} /><span>coupons publiés</span></div><div><CountUp value={stats.avgOdds} decimals={2} /><span>cote moyenne</span></div><p>Calculé à partir de l’historique public, coupons gagnés et perdus.</p></div>
                    </section>

                    <section className="wrap vip-section" id="vip-du-jour">
                        <h2 className="h2">Espace VIP du jour</h2><p className="sub">Les analyses du jour, réservées aux membres VIP.</p>
                        <div className="vip-grid">{VIP_COUPONS.map((coupon, index) => <article className="vip-card" key={`${coupon.sport}-${index}`}>
                            <div className="vip-image"><img src={coupon.image} alt="" loading="lazy" /><span className="vip-state">VIP en cours</span><span className="vip-lock" aria-hidden="true"><i className="bi bi-lock-fill" /></span></div>
                            <div className="vip-content"><small className="vip-date">{dateInfo.today}</small><span className="vip-sport">{coupon.sport}</span><h3>Coupon bookmaker</h3><p className="vip-restricted">Contenu réservé aux VIP</p><p className="vip-locked">Analyse verrouillée</p><a className="btn sm" href="#vip">Découvrir les formules VIP</a></div>
                        </article>)}</div>
                    </section>

                    <section className="wrap">
                        <div className="proofs-heading"><div><h2 className="h2">Tickets validés</h2><p className="sub">Quelques preuves de tickets acceptés.</p></div><div className="proof-controls"><button type="button" aria-label="Tickets précédents" onClick={() => proofsRef.current?.scrollBy({ left: -240, behavior: "smooth" })}><i className="bi bi-chevron-left" aria-hidden="true" /></button><button type="button" aria-label="Tickets suivants" onClick={() => proofsRef.current?.scrollBy({ left: 240, behavior: "smooth" })}><i className="bi bi-chevron-right" aria-hidden="true" /></button></div></div>
                        <div className="proofs" ref={proofsRef}>{DATA.proofs.map((proof, index) => <button className="proof-item" key={`${proof.label}-${index}`} type="button" onClick={() => setSelectedProof(proof)} aria-label={`Agrandir ${proof.label || `le ticket ${index + 1}`}`}><img src={proof.src} alt={proof.label || `Ticket ${index + 1}`} loading="lazy" /><span>{proof.label}</span></button>)}</div>
                    </section>

                    <section className="wrap" id="tarifs">
                        <h2 className="h2">Votre pass, votre rythme</h2><p className="sub">À la journée ou sur plusieurs semaines. Comparez avant de choisir.</p>
                        <div className="plans">{plans.map((plan) => <div key={plan.id} className={`card plan${plan.popular ? " pop" : ""}`}>{plan.popular && <em>Le plus choisi</em>}<h3>{plan.name}</h3><div className="price"><b>{fcfa(plan.price)}</b> <span>/ {plan.per}</span></div>{plan.old && <p className="muted"><s>{fcfa(plan.old)}</s> · vous économisez {fcfa(plan.old - plan.price)}</p>}<ul>{plan.perks.map((perk) => <li key={perk}>{perk}</li>)}</ul><button className="btn sm" type="button" onClick={() => beginPayment({ type: "plan", planId: plan.id })}>Choisir ce pass</button></div>)}</div>
                    </section>

                    <section className="wrap"><h2 className="h2">Activer le VIP en 3 étapes</h2><ol className="steps"><li><b>Choisissez un pass</b><span>Jour, semaine ou mois.</span></li><li><b>Saisissez votre numéro</b><span>Puis votre opérateur Mobile Money.</span></li><li><b>Validez sur le téléphone</b><span>L’accès s’ouvre après la confirmation de l’opérateur.</span></li></ol></section>

                    <section className="wrap faq" id="faq"><h2 className="h2">Avant de commencer</h2>{FAQ.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</section>

                    <section className="wrap social-cta-wrap"><div className="social-cta"><div className="social-cta-intro"><span className="social-eyebrow">Restons connectés</span><h2>Le prochain rendez-vous se prépare ici.</h2><p>Retrouvez LE10MONDIAL sur nos réseaux et gardez nos analyses à portée de main.</p></div><div className="social-cta-content"><span className="social-eyebrow">Chaque jour</span><h3>Ne ratez plus aucun coupon</h3><p>Coupons du jour, résultats et analyses : rejoignez la communauté LE10MONDIAL sur WhatsApp et TikTok.</p><div className="social-cta-links"><a href="#"><i className="bi bi-whatsapp" aria-hidden="true" /><span><b>Rejoindre la chaîne</b><small>Coupons et résultats en direct</small></span><i className="bi bi-arrow-up-right" aria-hidden="true" /></a><a href="#"><i className="bi bi-tiktok" aria-hidden="true" /><span><b>Voir nos vidéos</b><small>@le10mondial6 · analyses en vidéo</small></span><i className="bi bi-arrow-up-right" aria-hidden="true" /></a></div></div></div></section>
                </>}
            </main>

            <footer className="foot"><div className="wrap fgrid"><div><a className="logo" href="#top" aria-label="Alphaprono, accueil"><img src={logo} alt="Alphaprono" /></a><p className="muted">Pronostics sportifs analysés, coupons du jour et montante. Paiement Mobile Money.</p><div className="social-links" aria-label="Réseaux sociaux">{SOCIALS.map((social) => <a key={social.name} href={social.href} aria-label={social.name} title={social.name}><i className={`bi ${social.icon}`} aria-hidden="true" /></a>)}</div></div><div><h4>Pronostics</h4><a href="#coupons">Coupons gratuits</a><a href="#vip-du-jour">Coupons VIP</a><a href="#montante">Montante</a><a href="#resultats">Résultats</a></div><div><h4>Aide</h4><a href="#faq">FAQ</a><a href="#contact">Contact</a><a href="#tarifs">Tarifs</a></div><div><h4>Légal</h4><a href="#cgu">CGU</a><a href="#mentions">Mentions légales</a><a href="#confidentialite">Confidentialité</a><a href="#jeu-responsable">Jeu responsable</a></div></div><p className="wrap legal"><b>18+</b> Les jeux d’argent sont interdits aux mineurs. Ne misez jamais plus que ce que vous pouvez perdre : les pronostics ne garantissent aucun gain. © {dateInfo.year} Alphaprono</p></footer>

            {paymentOffer && <div className="notice-overlay" role="presentation" onClick={(event) => { if (event.target === event.currentTarget) setPaymentOffer(null); }}><form className="notice-modal payment-modal" role="dialog" aria-modal="true" aria-labelledby="payment-title" onSubmit={completePayment}><button className="notice-close" type="button" aria-label="Fermer" onClick={() => setPaymentOffer(null)}><i className="bi bi-x-lg" aria-hidden="true" /></button><div className="notice-icon"><i className="bi bi-phone" aria-hidden="true" /></div><span className="social-eyebrow">Paiement de démonstration</span><h2 id="payment-title">{paymentOffer.type === "unit" ? "Débloquer un coupon VIP" : `Activer ${plans.find((plan) => plan.id === paymentOffer.planId)?.name}`}</h2><label htmlFor="payment-phone">Numéro Mobile Money<input id="payment-phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="6XX XX XX XX" minLength="8" required value={paymentPhone} onChange={(event) => setPaymentPhone(event.target.value)} /></label><p className="payment-note">Aucun paiement réel n’est effectué. Cette simulation ouvre les coupons pour tester le parcours.</p><button className="btn" type="submit">Simuler le paiement</button></form></div>}

            {selectedProof && <div className="notice-overlay ticket-overlay" role="presentation" onClick={(event) => { if (event.target === event.currentTarget) setSelectedProof(null); }}><div className="ticket-modal" role="dialog" aria-modal="true" aria-labelledby="ticket-modal-title"><div className="ticket-modal-heading"><div><span className="social-eyebrow">Ticket validé</span><h2 id="ticket-modal-title">{selectedProof.label}</h2></div><button className="notice-close" type="button" aria-label="Fermer l’image" onClick={() => setSelectedProof(null)}><i className="bi bi-x-lg" aria-hidden="true" /></button></div><img className="ticket-preview" src={selectedProof.src} alt={selectedProof.label} /></div></div>}

            {!adult && <div className="gate" role="dialog" aria-modal="true" aria-labelledby="gate-title"><div className="card"><h2 id="gate-title">Réservé aux majeurs</h2><p>Ce site parle de paris sportifs. Confirmez que vous avez 18 ans ou plus pour continuer.</p><div className="row"><button className="btn" onClick={confirmAge}>J’ai 18 ans ou plus</button><a className="btn ghost" href="https://www.google.com">Quitter</a></div></div></div>}
        </div>
    );
}

createRoot(document.getElementById("root")).render(<Alphaprono />);
