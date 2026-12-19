import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./style.css";

const DATA = {
    banner: "Offre de fin d’année : réductions sur les pass VIP jusqu’au 31 décembre.",
    stats: { rate: 66, published: 101, avgOdds: 8.06 },
    montante: { start: 5000, current: null, goal: null, step: 0, steps: 7 },
    coupons: [],
    proofs: [],
    partners: [
        { name: "Melbet", logoClass: "melbet", bonus: "200 % au 1er dépôt", code: "EL101X", url: "#" },
        { name: "1xBet", logoClass: "onexbet", bonus: "200 % au 1er dépôt", code: "EL101X", url: "#" },
        { name: "WinWinBet", logoClass: "winwin", bonus: "200 % au 1er dépôt", code: "EL101X", url: "#" },
        { name: "Paripesa", logoClass: "paripesa", bonus: "200 % au 1er dépôt", code: "EL101X", url: "#" },
    ],
    plans: [
        { id: "jour", name: "Pass Jour", price: 2000, old: 2500, per: "24 h", perks: ["Tous les coupons VIP du jour", "Sans engagement"] },
        { id: "semaine", name: "Pass Semaine", price: 10000, old: 15000, per: "7 jours", popular: true, perks: ["Coupons VIP 7 j/7", "Accès à la montante", "Espace VIP"] },
        { id: "quinzaine", name: "Pass 2 semaines", price: 18000, per: "14 jours", perks: ["Coupons VIP 7 j/7", "Montante complète", "Cotes plus élevées"] },
        { id: "mois", name: "Pass Mois", price: 30000, per: "30 jours", perks: ["Accès VIP complet", "Montante incluse", "Meilleur prix par jour"] },
    ],
};

const NAV = [["Accueil", "#top"], ["Coupons", "#coupons"], ["Montante", "#montante"], ["VIP", "#vip-du-jour"], ["Résultats", "#resultats"], ["Tarifs", "#tarifs"]];
const VIP_COUPONS = [
    { sport: "Football", image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=720&q=80" },
    { sport: "Basketball", image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=720&q=80" },
    { sport: "Tennis", image: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=720&q=80" },
    { sport: "Football", image: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=720&q=80" },
];
const SOCIALS = [
    { name: "Facebook", icon: "bi-facebook", href: "#facebook" },
    { name: "Instagram", icon: "bi-instagram", href: "#instagram" },
    { name: "TikTok", icon: "bi-tiktok", href: "#tiktok" },
    { name: "WhatsApp", icon: "bi-whatsapp", href: "#whatsapp" },
];
const FAQ = [
    ["Comment fonctionne le paiement ?", "Vous choisissez une offre, saisissez votre numéro Mobile Money puis validez la demande sur votre téléphone avec votre code secret. L’accès VIP s’active dès que l’opérateur confirme."],
    ["Je n’ai pas reçu la demande de paiement.", "Vérifiez les validations en attente auprès de votre opérateur. Si vous avez été débité sans activation, écrivez-nous avec la référence du paiement : on active l’accès à la main."],
    ["Les pronostics sont-ils garantis ?", "Non, aucun pronostic ne l’est. Nous publions tous nos résultats, gagnés comme perdus, pour que vous jugiez sur pièces."],
    ["Comment installer l’application ?", "Sur Android, touchez « Installer » dans le menu du navigateur. Sur iPhone, touchez Partager puis « Sur l’écran d’accueil »."],
];

const fcfa = (amount) => amount == null ? "—" : `${amount.toLocaleString("fr-FR").replace(/\u202f/g, " ")} FCFA`;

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

export function Alphaprono() {
    const [bannerOpen, setBannerOpen] = useState(true);
    const [menu, setMenu] = useState(false);
    const [adult, setAdult] = useState(() => {
        try { return localStorage.getItem("ap_18") === "1"; } catch { return false; }
    });
    const [copied, setCopied] = useState("");
    const [theme, setTheme] = useState(() => {
        try {
            const savedTheme = localStorage.getItem("ap_theme");
            if (savedTheme === "dark" || savedTheme === "light") return savedTheme;
        } catch {}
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

    const { stats, montante } = DATA;
    const [dateInfo, setDateInfo] = useState(() => getDateInfo());
    const pct = Math.round((montante.step / montante.steps) * 100);

    useEffect(() => {
        const timer = window.setInterval(() => setDateInfo(getDateInfo()), 60_000);
        return () => window.clearInterval(timer);
    }, []);

    return (
        <div className="ap" id="top" data-theme={theme || undefined}>
            {bannerOpen && <div className="banner"><span>{DATA.banner}</span><button aria-label="Fermer l’annonce" onClick={() => setBannerOpen(false)}>×</button></div>}

            <header className="head">
                <a className="logo" href="#top">Alpha<b>prono</b></a>
                <nav className={menu ? "nav open" : "nav"}>
                    {NAV.map(([label, href]) => <a key={label} href={href} onClick={() => setMenu(false)}>{label}</a>)}
                </nav>
                <a className="btn ghost sm login" href="#connexion">Connexion</a>
                <button className="themebtn" onClick={toggleTheme} aria-label={theme === "dark" ? "Passer en mode clair" : "Passer en mode sombre"}>{theme === "dark" ? "☀" : "☾"}</button>
                <button className="burger" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>☰</button>
            </header>

            <main>
                <section className="hero wrap">
                    <div>
                        <h1>Des pronostics qu’on peut vérifier.</h1>
                        <p className="lead">Analyses football, basket et tennis, publiées chaque jour. Tous nos résultats restent visibles, gagnés comme perdus. Paiement Mobile Money, accès VIP activé dès la confirmation.</p>
                        <div className="row"><a className="btn" href="#coupons">Voir les coupons du jour</a><a className="btn ghost" href="#tarifs">Passer en VIP</a></div>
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
                    {DATA.coupons.length === 0 ? <div className="card empty">Les coupons gratuits d’aujourd’hui ne sont pas encore publiés. Revenez après la mise en ligne des analyses.</div> : <div className="grid3">{DATA.coupons.map((coupon) => <div className="card" key={coupon.id}><small>{coupon.league}</small><h3>{coupon.match}</h3><p>{coupon.pick}</p><b className="odds">Cote {coupon.odds}</b></div>)}</div>}
                </section>

                <section className="wrap partners-section">
                    <h2 className="h2">Nos bookmakers partenaires</h2><p className="sub">Offres de bienvenue et accès directs. Les conditions de chaque bookmaker s’appliquent.</p>
                    <div className="featured-bonus">
                        <div className="bonus-icon" aria-hidden="true">✦</div>
                        <div className="featured-copy"><small>OFFRE DE BIENVENUE</small><h3>200 % de bonus sur le premier dépôt</h3><p>Code à utiliser : <strong>EL101X</strong>. Conditions du bookmaker applicables.</p></div>
                        <div className="featured-code"><small>CODE PROMO</small><code>EL101X</code><button onClick={() => copy("EL101X")}>{copied === "EL101X" ? "Copié" : "Copier"}</button></div>
                    </div>
                    <div className="partner-grid">{DATA.partners.map((partner) => <article className="partner-card" key={partner.name}>
                        <div className={`partner-logo ${partner.logoClass}`} aria-label={partner.name}>{partner.name}</div>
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
                        <div className="vip-image"><img src={coupon.image} alt="" loading="lazy" /><span className="vip-state">VIP en cours</span><span className="vip-lock" aria-hidden="true">🔒</span></div>
                        <div className="vip-content"><small className="vip-date">{dateInfo.today}</small><span className="vip-sport">{coupon.sport}</span><h3>Coupon bookmaker</h3><p className="vip-restricted">Contenu réservé aux VIP</p><p className="vip-locked">Analyse verrouillée</p><a className="btn sm" href="#tarifs">Débloquer l’accès VIP</a></div>
                    </article>)}</div>
                </section>

                <section className="wrap" id="montante">
                    <h2 className="h2">La montante</h2>
                    <div className="card monte"><div className="split2"><div><small>Capital actuel</small><b className="big">{fcfa(montante.current)}</b></div><div><small>Objectif</small><b className="big">{fcfa(montante.goal)}</b></div></div><div className="bar" role="progressbar" aria-label="Progression de la montante" aria-valuenow={pct} aria-valuemin="0" aria-valuemax="100"><i style={{ width: `${pct}%` }} /></div><p className="muted">Départ {fcfa(montante.start)} · {montante.step}/{montante.steps} étapes validées</p><p className="warn">Une étape perdue ramène le capital à zéro. Ne jouez que ce que vous pouvez perdre.</p></div>
                </section>

                <section className="wrap">
                    <h2 className="h2">Tickets validés</h2>
                    {DATA.proofs.length === 0 ? <div className="card empty">Ajoutez ici les captures de vos tickets réellement validés (champ <code>proofs</code>).</div> : <div className="proofs">{DATA.proofs.map((proof, index) => <a key={proof.src} href={proof.src} target="_blank" rel="noopener"><img src={proof.src} alt={proof.label || `Ticket ${index + 1}`} loading="lazy" /><span>{proof.label}</span></a>)}</div>}
                </section>

                <section className="wrap" id="tarifs">
                    <h2 className="h2">Votre pass, votre rythme</h2><p className="sub">À la journée ou sur plusieurs semaines. Comparez avant de choisir.</p>
                    <div className="plans">{DATA.plans.map((plan) => <div key={plan.id} className={`card plan${plan.popular ? " pop" : ""}`}>{plan.popular && <em>Le plus choisi</em>}<h3>{plan.name}</h3><div className="price"><b>{fcfa(plan.price)}</b> <span>/ {plan.per}</span></div>{plan.old && <p className="muted"><s>{fcfa(plan.old)}</s> · vous économisez {fcfa(plan.old - plan.price)}</p>}<ul>{plan.perks.map((perk) => <li key={perk}>{perk}</li>)}</ul><a className="btn sm" href={`#paiement-${plan.id}`}>Choisir ce pass</a></div>)}</div>
                </section>

                <section className="wrap"><h2 className="h2">Activer le VIP en 3 étapes</h2><ol className="steps"><li><b>Choisissez un pass</b><span>Jour, semaine ou mois.</span></li><li><b>Saisissez votre numéro</b><span>Puis votre opérateur Mobile Money.</span></li><li><b>Validez sur le téléphone</b><span>L’accès s’ouvre après la confirmation de l’opérateur.</span></li></ol></section>

                <section className="wrap faq" id="faq"><h2 className="h2">Avant de commencer</h2>{FAQ.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</section>

                <section className="wrap"><div className="card cta"><div><h2 className="h2">Recevez les coupons chaque jour</h2><p className="sub">Coupons, résultats et analyses sur nos canaux.</p></div><div className="row"><a className="btn" href="#whatsapp">Chaîne WhatsApp</a><a className="btn ghost" href="#tiktok">TikTok</a></div></div></section>
            </main>

            <footer className="foot"><div className="wrap fgrid"><div><a className="logo" href="#top">Alpha<b>prono</b></a><p className="muted">Pronostics sportifs analysés, coupons du jour et montante. Paiement Mobile Money.</p><div className="social-links" aria-label="Réseaux sociaux">{SOCIALS.map((social) => <a key={social.name} href={social.href} aria-label={social.name} title={social.name}><i className={`bi ${social.icon}`} aria-hidden="true" /></a>)}</div></div><div><h4>Pronostics</h4><a href="#coupons">Coupons gratuits</a><a href="#vip-du-jour">Coupons VIP</a><a href="#montante">Montante</a><a href="#resultats">Résultats</a></div><div><h4>Aide</h4><a href="#faq">FAQ</a><a href="#contact">Contact</a><a href="#tarifs">Tarifs</a></div><div><h4>Légal</h4><a href="#cgu">CGU</a><a href="#mentions">Mentions légales</a><a href="#confidentialite">Confidentialité</a><a href="#jeu-responsable">Jeu responsable</a></div></div><p className="wrap legal"><b>18+</b> Les jeux d’argent sont interdits aux mineurs. Ne misez jamais plus que ce que vous pouvez perdre : les pronostics ne garantissent aucun gain. © {dateInfo.year} Alphaprono</p></footer>

            {!adult && <div className="gate" role="dialog" aria-modal="true" aria-labelledby="gate-title"><div className="card"><h2 id="gate-title">Réservé aux majeurs</h2><p>Ce site parle de paris sportifs. Confirmez que vous avez 18 ans ou plus pour continuer.</p><div className="row"><button className="btn" onClick={confirmAge}>J’ai 18 ans ou plus</button><a className="btn ghost" href="https://www.google.com">Quitter</a></div></div></div>}
        </div>
    );
}

createRoot(document.getElementById("root")).render(<Alphaprono />);
