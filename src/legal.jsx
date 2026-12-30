import { useEffect, useState } from "react";
import logo from "./assets/img/logo.png";

const NAV = [
    ["Accueil", "#top"],
    ["Coupons", "#coupons"],
    ["Montante", "#montante"],
    ["VIP", "#vip"],
    ["Résultats", "#resultats"],
    ["Tarifs", "#tarifs"],
    ["Bot", "#bot"],
];

const SOCIALS = [
    { name: "Facebook", icon: "bi-facebook", href: "https://www.facebook.com" },
    { name: "Instagram", icon: "bi-instagram", href: "https://www.instagram.com" },
    { name: "TikTok", icon: "bi-tiktok", href: "https://www.tiktok.com" },
    { name: "WhatsApp", icon: "bi-whatsapp", href: "https://www.whatsapp.com" },
];

function LegalHeader({ theme, onToggleTheme }) {
    const [menu, setMenu] = useState(false);

    return (
        <header className="head">
            <a className="logo" href="#top" aria-label="Alphaprono, accueil">
                <img src={logo} alt="Alphaprono" />
            </a>
            <nav className={menu ? "nav open" : "nav"}>
                {NAV.map(([label, href]) => (
                    <a key={label} href={href} onClick={() => setMenu(false)}>{label}</a>
                ))}
            </nav>
            <a className="btn ghost sm login" href="#connexion">Connexion</a>
            <button
                type="button"
                className="themebtn"
                onClick={onToggleTheme}
                aria-label={theme === "dark" ? "Passer en mode clair" : "Passer en mode sombre"}
            >
                {theme === "dark" ? "☀" : "☾"}
            </button>
            <button
                type="button"
                className="burger"
                aria-label="Menu"
                aria-expanded={menu}
                onClick={() => setMenu((open) => !open)}
            >
                ☰
            </button>
        </header>
    );
}

function LegalFooter() {
    return (
        <footer className="foot">
            <div className="wrap fgrid">
                <div>
                    <a className="logo" href="#top" aria-label="Alphaprono, accueil">
                        <img src={logo} alt="Alphaprono" />
                    </a>
                    <p className="muted">Pronostics sportifs analysés, coupons du jour et montante. Paiement Mobile Money.</p>
                    <div className="social-links" aria-label="Réseaux sociaux">
                        {SOCIALS.map((social) => (
                            <a key={social.name} href={social.href} aria-label={social.name} title={social.name}>
                                <i className={`bi ${social.icon}`} aria-hidden="true" />
                            </a>
                        ))}
                    </div>
                </div>
                <div>
                    <h4>Pronostics</h4>
                    <a href="#coupons">Coupons gratuits</a>
                    <a href="#vip-du-jour">Coupons VIP</a>
                    <a href="#montante">Montante</a>
                    <a href="#resultats">Résultats</a>
                </div>
                <div>
                    <h4>Aide</h4>
                    <a href="#faq">FAQ</a>
                    <a href="#contact">Contact</a>
                    <a href="#tarifs">Tarifs</a>
                </div>
                <div>
                    <h4>Légal</h4>
                    <a href="#cgu">CGU</a>
                    <a href="#mentions">Mentions légales</a>
                    <a href="#confidentialite">Confidentialité</a>
                    <a href="#jeu-responsable">Jeu responsable</a>
                </div>
            </div>
            <p className="wrap legal">
                <b>18+</b> Les jeux d’argent sont interdits aux mineurs. Ne misez jamais plus que ce que vous pouvez perdre : les pronostics ne garantissent aucun gain. © {new Date().getFullYear()} Alphaprono
            </p>
        </footer>
    );
}

function LegalSection({ id, eyebrow, title, children }) {
    return (
        <section className="legal-document-section" id={id}>
            <span className="social-eyebrow">{eyebrow}</span>
            <h2>{title}</h2>
            {children}
        </section>
    );
}

export function LegalPage({ theme = "light", onToggleTheme = () => {} }) {
    useEffect(() => {
        const hash = window.location.hash.slice(1);
        if (!hash) return;
        const frameId = window.requestAnimationFrame(() => {
            document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
        });
        return () => window.cancelAnimationFrame(frameId);
    }, []);

    return (
        <>
            <LegalHeader theme={theme} onToggleTheme={onToggleTheme} />
            <main className="legal-page" id="top">
                <div className="wrap legal-page-intro">
                    <span className="social-eyebrow">Informations légales</span>
                    <h1>Cadre d’utilisation d’Alphaprono</h1>
                    <p className="sub">
                        Ces documents expliquent les règles d’utilisation de la plateforme, la gestion des données,
                        les responsabilités liées aux pronostics et les mesures de jeu responsable.
                    </p>
                    <nav className="legal-page-nav" aria-label="Documents juridiques">
                        <a href="#cgu">CGU</a>
                        <a href="#mentions">Mentions légales</a>
                        <a href="#confidentialite">Confidentialité</a>
                        <a href="#jeu-responsable">Jeu responsable</a>
                    </nav>
                    <div className="legal-update">Dernière mise à jour : 30 décembre 2026</div>
                </div>

                <div className="wrap legal-document">
                    <LegalSection id="cgu" eyebrow="Conditions générales" title="Conditions générales d’utilisation">
                        <h3>1. Objet</h3>
                        <p>
                            Alphaprono est une plateforme de démonstration destinée à présenter des analyses sportives,
                            des coupons, des statistiques, des offres VIP et un assistant conversationnel. Les contenus
                            proposés sont informatifs et ne constituent ni un conseil financier ni une garantie de gain.
                        </p>
                        <h3>2. Accès et comptes</h3>
                        <p>
                            L’accès aux services peut nécessiter la création d’un compte. L’utilisateur s’engage à fournir
                            des informations exactes, à protéger ses identifiants et à informer Alphaprono en cas d’utilisation
                            non autorisée. Toute personne doit avoir atteint l’âge légal applicable avant d’utiliser les services.
                        </p>
                        <h3>3. Pronostics et résultats</h3>
                        <p>
                            Les pronostics sont des analyses susceptibles d’être erronées. Les événements sportifs restent
                            imprévisibles et aucun résultat, gain ou retour sur mise n’est garanti. Les coupons perdus restent
                            affichés afin de présenter un historique transparent.
                        </p>
                        <h3>4. Pass VIP et paiements</h3>
                        <p>
                            Les pass permettent d’accéder aux contenus définis lors de la commande. Les paiements présentés
                            dans l’application peuvent être des simulations. Aucun paiement réel ne doit être considéré comme
                            effectué tant que la plateforme n’indique pas clairement une confirmation provenant de l’opérateur.
                        </p>
                        <h3>5. Utilisation acceptable</h3>
                        <p>
                            Il est interdit de détourner la plateforme, d’usurper une identité, d’accéder illégalement à des
                            données, de publier du contenu frauduleux ou de perturber le fonctionnement des services.
                        </p>
                        <h3>6. Responsabilité</h3>
                        <p>
                            Alphaprono met tout en œuvre pour assurer la disponibilité et l’exactitude des contenus, mais ne
                            garantit pas leur exhaustivité ni l’absence d’interruption. L’utilisateur reste seul responsable
                            de ses décisions de jeu et des sommes qu’il choisit d’engager.
                        </p>
                        <h3>7. Propriété intellectuelle</h3>
                        <p>
                            Les éléments graphiques, textes, logos, interfaces et contenus propres à Alphaprono sont protégés.
                            Toute reproduction ou exploitation non autorisée est interdite, sous réserve des droits attachés
                            aux contenus appartenant à leurs auteurs ou partenaires.
                        </p>
                        <h3>8. Modification et droit applicable</h3>
                        <p>
                            Les présentes conditions peuvent être mises à jour pour refléter l’évolution du service ou des
                            obligations applicables. Le droit applicable et le tribunal compétent devront être complétés selon
                            le pays d’exploitation et la structure juridique réelle du projet.
                        </p>
                    </LegalSection>

                    <LegalSection id="mentions" eyebrow="Identification" title="Mentions légales">
                        <div className="legal-alert">
                            <strong>Informations à compléter avant mise en ligne</strong>
                            <p>
                                La raison sociale, l’adresse, les coordonnées de l’éditeur, le responsable de publication,
                                les informations d’immatriculation, l’hébergeur et les éventuelles licences doivent être
                                renseignés avec des données vérifiées.
                            </p>
                        </div>
                        <h3>Éditeur du site</h3>
                        <p>
                            Nom commercial : Alphaprono. Cette dénomination est utilisée dans l’interface actuelle du projet.
                            Les informations légales complètes de la structure éditrice doivent être insérées ici.
                        </p>
                        <h3>Responsable de publication</h3>
                        <p>Nom et qualité du responsable : à compléter.</p>
                        <h3>Adresse et contact</h3>
                        <p>
                            Adresse postale : à compléter. Adresse électronique de contact : à compléter.
                            Le projet présente actuellement une section d’assistance et des réseaux sociaux, sans adresse
                            de contact vérifiée.
                        </p>
                        <h3>Hébergement</h3>
                        <p>
                            Nom de l’hébergeur, adresse, téléphone et autres informations contractuelles : à compléter
                            lorsque le service d’hébergement définitif sera choisi.
                        </p>
                        <h3>Contenus tiers et partenaires</h3>
                        <p>
                            Les marques, logos et contenus appartenant aux bookmakers partenaires restent la propriété
                            de leurs titulaires. L’affichage de ces éléments ne signifie pas automatiquement que Alphaprono
                            est autorisé à les utiliser ou affilié à ces opérateurs.
                        </p>
                    </LegalSection>

                    <LegalSection id="confidentialite" eyebrow="Données personnelles" title="Politique de confidentialité">
                        <h3>1. Responsable du traitement</h3>
                        <p>
                            Le responsable du traitement est la structure éditrice d’Alphaprono. Ses coordonnées devront être
                            complétées dans les mentions légales avant toute collecte de données.
                        </p>
                        <h3>2. Données susceptibles d’être collectées</h3>
                        <p>
                            Selon les fonctionnalités utilisées, Alphaprono peut être amené à traiter une adresse électronique,
                            un numéro de téléphone, un mot de passe sous forme sécurisée, un identifiant de compte, une image
                            envoyée pour vérification, les informations de transaction et les données techniques nécessaires
                            au fonctionnement du site.
                        </p>
                        <h3>3. Finalités</h3>
                        <ul>
                            <li>gestion des comptes et des demandes d’assistance ;</li>
                            <li>simulation ou traitement des paiements et activation des pass ;</li>
                            <li>vérification de certains éléments liés aux comptes partenaires ;</li>
                            <li>sécurisation, prévention des abus et amélioration du service ;</li>
                            <li>respect des obligations légales applicables.</li>
                        </ul>
                        <h3>4. Conservation</h3>
                        <p>
                            Les données ne doivent être conservées que pendant la durée nécessaire à leurs finalités, puis
                            supprimées ou anonymisées conformément aux obligations applicables. Les durées précises doivent
                            être définies lorsque les traitements réels seront en place.
                        </p>
                        <h3>5. Destinataires et sous-traitants</h3>
                        <p>
                            Certaines données peuvent être communiquées aux opérateurs techniques indispensables au service,
                            aux prestataires de paiement ou aux autorités lorsque la loi l’exige. Les partenaires concernés
                            doivent être identifiés et leurs engagements vérifiés.
                        </p>
                        <h3>6. Sécurité</h3>
                        <p>
                            Des mesures techniques et organisationnelles appropriées doivent être mises en place pour protéger
                            les données contre l’accès non autorisé, la perte ou la divulgation. Aucun système ne peut toutefois
                            garantir une sécurité absolue.
                        </p>
                        <h3>7. Vos droits</h3>
                        <p>
                            Selon le droit applicable, vous pouvez demander l’accès, la rectification, l’effacement, la
                            limitation ou la portabilité de vos données, ainsi que vous opposer à certains traitements.
                            Vous pouvez aussi retirer un consentement lorsque celui-ci constitue la base du traitement.
                        </p>
                        <h3>8. Cookies et stockage local</h3>
                        <p>
                            Le projet utilise actuellement le stockage local pour mémoriser le thème choisi et la confirmation
                            de majorité. Tout outil de mesure d’audience ou cookie supplémentaire devra faire l’objet d’une
                            information adaptée et, le cas échéant, d’un consentement.
                        </p>
                    </LegalSection>

                    <LegalSection id="jeu-responsable" eyebrow="Protection des utilisateurs" title="Jeu responsable">
                        <div className="legal-warning">
                            <strong>Réservé aux personnes majeures</strong>
                            <p>
                                Les services présentés sont destinés aux personnes ayant atteint l’âge légal applicable.
                                Toute personne mineure doit quitter la plateforme.
                            </p>
                        </div>
                        <h3>Les paris comportent des risques</h3>
                        <p>
                            Les paris sportifs peuvent entraîner des pertes financières. Aucun pronostic n’est certain,
                            aucun système n’est infaillible et les gains ne doivent jamais être considérés comme garantis.
                        </p>
                        <h3>Fixer des limites</h3>
                        <ul>
                            <li>ne misez que de l’argent dont vous pouvez vous passer ;</li>
                            <li>définissez un budget avant de jouer et respectez-le ;</li>
                            <li>ne cherchez pas à récupérer une perte en augmentant les mises ;</li>
                            <li>faites des pauses et évitez de jouer sous stress ou sous l’influence de l’alcool ;</li>
                            <li>ne considérez jamais les paris comme une source de revenu.</li>
                        </ul>
                        <h3>Signaux d’alerte</h3>
                        <p>
                            Jouer plus longtemps ou plus souvent que prévu, emprunter de l’argent, cacher ses dépenses,
                            négliger ses obligations ou ressentir une forte anxiété à l’idée d’arrêter peuvent signaler
                            une pratique problématique.
                        </p>
                        <h3>Pause et assistance</h3>
                        <p>
                            Si vous pensez perdre le contrôle, interrompez immédiatement toute activité de jeu et sollicitez
                            une personne de confiance. Des outils d’autolimitation, d’exclusion ou de pause doivent être
                            proposés lorsque les fonctionnalités de jeu réel sont disponibles.
                        </p>
                        <h3>Aide spécialisée</h3>
                        <p>
                            Les coordonnées des organismes locaux d’aide doivent être ajoutées ici selon le pays dans lequel
                            Alphaprono sera proposé. Vous pouvez aussi contacter les services publics ou les professionnels
                            de santé compétents dans votre région.
                        </p>
                    </LegalSection>
                </div>
            </main>
            <LegalFooter />
        </>
    );
}
