import { useState } from "react";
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
    { name: "Facebook", icon: "bi-facebook", href: "#facebook" },
    { name: "Instagram", icon: "bi-instagram", href: "#instagram" },
    { name: "TikTok", icon: "bi-tiktok", href: "#tiktok" },
    { name: "WhatsApp", icon: "bi-whatsapp", href: "#whatsapp" },
];

const SUGGESTED_QUESTIONS = [
    {
        question: "Comment configurer le bot de Crash ?",
        answer: "Choisis la plateforme sur laquelle tu joues, ouvre le bot puis suis les étapes indiquées pour configurer Crash.",
    },
    {
        question: "Comment gagner à Apple of Fortune ?",
        answer: "Apple of Fortune reste un jeu de hasard. Suis les règles affichées par la plateforme et ne mise que ce que tu peux perdre.",
    },
    {
        question: "Comment gagner au Jeu des Dés ?",
        answer: "Le Jeu des Dés repose également sur le hasard. Vérifie les règles de la plateforme et utilise uniquement un budget raisonnable.",
    },
    {
        question: "Comment s'inscrire ?",
        answer: "Inscris-toi chez un bookmaker partenaire avec le code promo R5BOT, puis effectue un premier dépôt conforme aux conditions de la plateforme.",
    },
];

const PLATFORMS = [
    { name: "1XBET", short: "1X", tone: "blue" },
    { name: "MELBET", short: "M", tone: "yellow" },
    { name: "BETWINNER", short: "BW", tone: "green" },
];

function AssistantHeader({ status = "En ligne" }) {
    return (
        <header className="bot-header">
            <span className="bot-header-icon" aria-hidden="true">
                <i className="bi bi-stars" />
            </span>
            <div>
                <strong>Boss Ram</strong>
                <small><span className="bot-status-dot" />{status}</small>
            </div>
        </header>
    );
}

function MainHeader({ theme, onToggleTheme }) {
    const [menu, setMenu] = useState(false);
    const [currentHash] = useState(() => window.location.hash);

    return (
        <header className="head">
            <a className="logo" href="#top" aria-label="Alphaprono, accueil">
                <img src={logo} alt="Alphaprono" />
            </a>
            <nav className={menu ? "nav open" : "nav"}>
                {NAV.map(([label, href]) => (
                    <a
                        key={label}
                        href={href}
                        aria-current={currentHash === href ? "page" : undefined}
                        onClick={() => setMenu(false)}
                    >
                        {label}
                    </a>
                ))}
            </nav>
            <a className="btn ghost sm login" href="#connexion">Connexion</a>
            <button
                className="themebtn"
                onClick={onToggleTheme}
                aria-label={theme === "dark" ? "Passer en mode clair" : "Passer en mode sombre"}
            >
                {theme === "dark" ? "☀" : "☾"}
            </button>
            <button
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

function MainFooter() {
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

function ChatMessage({ children, from = "bot" }) {
    return (
        <div className={`bot-message bot-message-${from}`}>
            {/* {from === "bot" && <span className="bot-avatar" aria-hidden="true">BR</span>} */}
            <div className="bot-message-bubble">{children}</div>
        </div>
    );
}

function SuggestedQuestions() {
    const [openQuestion, setOpenQuestion] = useState("");

    return (
        <div className="bot-suggestions" aria-label="Questions suggérées">
            {SUGGESTED_QUESTIONS.map(({ question, answer }) => (
                <div className="bot-suggestion-item" key={question}>
                    <button
                        type="button"
                        aria-expanded={openQuestion === question}
                        onClick={() => setOpenQuestion((current) => current === question ? "" : question)}
                    >
                        {question}
                    </button>
                    {openQuestion === question && (
                        <AnswerCard question={question} answer={answer} />
                    )}
                </div>
            ))}
        </div>
    );
}

function PlatformSelector({ selectedPlatform, onSelect }) {
    return (
        <section className="bot-platforms" aria-labelledby="bot-platform-title">
            <div className="bot-section-heading">
                <h2 id="bot-platform-title">Plateformes &amp; code promo</h2>
                <button type="button" onClick={() => onSelect("")}>Réduire</button>
            </div>
            <div className="bot-platform-list">
                {PLATFORMS.map((platform) => (
                    <button
                        type="button"
                        className={selectedPlatform === platform.name ? "selected" : ""}
                        key={platform.name}
                        onClick={() => onSelect(platform.name)}
                    >
                        <span className={`bot-platform-logo ${platform.tone}`}>{platform.short}</span>
                        {platform.name}
                    </button>
                ))}
            </div>
            {selectedPlatform && (
                <p className="bot-selected-platform">
                    Plateforme sélectionnée : <strong>{selectedPlatform}</strong>
                </p>
            )}
        </section>
    );
}

function AccountVerification() {
    const [accountId, setAccountId] = useState("");
    const [fileName, setFileName] = useState("");

    return (
        <details className="bot-verification" open>
            <summary>
                <span className="bot-verification-icon" aria-hidden="true">✓</span>
                <span><strong>Vérification du compte</strong><small>Étape 1 sur 2</small></span>
                <i className="bi bi-chevron-up" aria-hidden="true" />
            </summary>
            <div className="bot-verification-content">
                <label htmlFor="bot-account-id">ID de ton compte</label>
                <input
                    id="bot-account-id"
                    value={accountId}
                    onChange={(event) => setAccountId(event.target.value)}
                    placeholder="Ex : 1331268109"
                    inputMode="numeric"
                />
                <label className="bot-upload">
                    <i className="bi bi-camera" aria-hidden="true" />
                    <strong>{fileName || "Ajouter ma capture d'inscription"}</strong>
                    <small>{fileName ? "Capture sélectionnée" : "JPG ou PNG"}</small>
                    <input
                        type="file"
                        accept="image/jpeg,image/png"
                        onChange={(event) => setFileName(event.target.files?.[0]?.name || "")}
                    />
                </label>
                <button className="bot-verification-button" type="button" disabled={!accountId || !fileName}>
                    Vérifier ma capture
                </button>
                <p className="bot-upload-note">
                    Ton image est utilisée uniquement pour vérifier ton compte.
                </p>
            </div>
        </details>
    );
}

function ChatComposer({ onSend }) {
    const [message, setMessage] = useState("");

    const submit = (event) => {
        event.preventDefault();
        const question = message.trim();
        if (!question) return;
        onSend(question);
        setMessage("");
    };

    return (
        <form className="bot-composer" onSubmit={submit}>
            <input
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Écris ta question..."
                aria-label="Écrire une question au bot"
            />
            <button type="submit" aria-label="Envoyer la question" disabled={!message.trim()}>
                <i className="bi bi-send-fill" aria-hidden="true" />
            </button>
        </form>
    );
}

function AnswerCard({ answer }) {
    return (
        <ChatMessage from="bot">
            <p>{answer}</p>
            <small>Réponse de démonstration.</small>
        </ChatMessage>
    );
}

function UserMessage({ children }) {
    return (
        <ChatMessage from="user">
            {children}
        </ChatMessage>
    );
}

export function BotPage({ botUrl = "#", theme = "light", onToggleTheme = () => {} }) {
    const [selectedPlatform, setSelectedPlatform] = useState("");
    const [messages, setMessages] = useState([]);

    const sendQuestion = (question) => {
        setMessages((current) => [...current, question]);
    };

    return (
        <>
            <MainHeader theme={theme} onToggleTheme={onToggleTheme} />
            <main className="bot-page-shell">
                <section className="bot-chat" aria-label="Assistant Boss Ram">
                <AssistantHeader />
                <div className="bot-chat-body">
                    <ChatMessage>
                        Bonjour ! Je suis Boss Ram. Écris ta question ou choisis une suggestion ci-dessous.
                    </ChatMessage>

                    <SuggestedQuestions />
                    {messages.map((question) => (
                        <div className="bot-message-turn" key={`${question}-${messages.indexOf(question)}`}>
                            <UserMessage>{question}</UserMessage>
                            <AnswerCard
                                answer="Bonjour ! Je suis Boss Ram. Je peux vous aider à comprendre les étapes liées aux plateformes partenaires, aux codes promo, à l’inscription et à la vérification du compte. Sélectionnez une plateforme ou consultez les questions proposées ci-dessous."
                            />
                        </div>
                    ))}

                    <div className="bot-promotions">
                        <span>R5BOT</span>
                        <a href={botUrl} target="_blank" rel="noopener noreferrer">
                            <i className="bi bi-whatsapp" aria-hidden="true" />
                            Mon WhatsApp
                        </a>
                    </div>

                    <PlatformSelector
                        selectedPlatform={selectedPlatform}
                        onSelect={setSelectedPlatform}
                    />

                    <ChatComposer onSend={sendQuestion} />
                    <AccountVerification />
                </div>
                </section>
            </main>
            <MainFooter />
        </>
    );
}
