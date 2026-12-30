import { useEffect, useRef, useState } from "react";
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

function ChatMessage({ children, from = "bot" }) {
    return (
        <div className={`bot-message bot-message-${from}`}>
            {/* {from === "bot" && <span className="bot-avatar" aria-hidden="true">BR</span>} */}
            <div className="bot-message-bubble">{children}</div>
        </div>
    );
}

function SuggestedQuestions({ selectedQuestions, onSelect }) {
    return (
        <div className="bot-suggestions" aria-label="Questions suggérées">
            {SUGGESTED_QUESTIONS
                .filter(({ question }) => !selectedQuestions.includes(question))
                .map(({ question }) => (
                    <div className="bot-suggestion-item" key={question}>
                        <div className="bot-message bot-message-bot">
                            {/* <span className="bot-avatar" aria-hidden="true">BR</span> */}
                            <button
                                type="button"
                                className="bot-suggestion-button"
                                onClick={() => onSelect(question)}
                            >
                                {question}
                            </button>
                        </div>
                    </div>
                ))}
        </div>
    );
}

function PlatformSelector({ selectedPlatform, onSelect }) {
    const [expanded, setExpanded] = useState(false);

    return (
        <section className="bot-platforms" aria-labelledby="bot-platform-title">
            <div className="bot-section-heading">
                <h2 id="bot-platform-title">Plateformes &amp; code promo</h2>
                <button type="button" aria-expanded={expanded} onClick={() => setExpanded((open) => !open)}>
                    {expanded ? "Réduire" : "Afficher"}
                </button>
            </div>
            {expanded && (
                <>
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
                </>
            )}
        </section>
    );
}

function AccountVerification() {
    const [accountId, setAccountId] = useState("");
    const [capture, setCapture] = useState(null);
    const [previewUrl, setPreviewUrl] = useState("");

    useEffect(() => {
        if (!capture) {
            setPreviewUrl("");
            return undefined;
        }

        const url = URL.createObjectURL(capture);
        setPreviewUrl(url);
        return () => URL.revokeObjectURL(url);
    }, [capture]);

    return (
        <details className="bot-verification" close>
            <summary>
                <span className="bot-verification-icon" aria-hidden="true">✓</span>
                <span><strong>Vérification du compte</strong><small>Étape 1 sur 2</small></span>
                <i className="bi bi-chevron-up" aria-hidden="true" />
            </summary>
            <div className="bot-verification-content">
                <div className="bot-verification-steps" aria-label="Étapes de vérification">
                    <span className="active"><b>1</b> Inscription</span>
                    <span><b>2</b> Dépôt</span>
                </div>
                <div className="bot-verification-instruction">
                    <strong><i className="bi bi-card-text" aria-hidden="true" /> Ton inscription</strong>
                    <p>Quand tu crées ton compte, fais une capture de l’écran où tu vois le code R5BOT, juste avant de valider.</p>
                    <p>Après la création, note l’ID de ton compte visible dans ton profil.</p>
                    <div className="bot-example-capture" aria-label="Exemple de capture">
                        <span>R5BOT</span>
                        <i className="bi bi-phone" aria-hidden="true" />
                        <small>Exemple</small>
                    </div>
                </div>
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
                    <strong>{capture ? "Changer ma capture d'inscription" : "Ajouter ma capture d'inscription"}</strong>
                    <small>{capture ? "Capture sélectionnée" : "JPG ou PNG"}</small>
                    <input
                        type="file"
                        accept="image/jpeg,image/png"
                        onChange={(event) => setCapture(event.target.files?.[0] || null)}
                    />
                </label>
                {capture && (
                    <div className="bot-capture-preview">
                        <img src={previewUrl} alt={`Aperçu de ${capture.name}`} />
                        <span>
                            <strong>{capture.name}</strong>
                            <small>Capture sélectionnée</small>
                        </span>
                    </div>
                )}
                <button className="bot-verification-button" type="button" disabled={!accountId || !capture}>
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
    const chatScrollRef = useRef(null);

    const sendQuestion = (question) => {
        setMessages((current) => [...current, question]);
    };

    useEffect(() => {
        chatScrollRef.current?.scrollTo({
            top: chatScrollRef.current.scrollHeight,
            behavior: "smooth",
        });
    }, [messages]);

    return (
        <>
            <MainHeader theme={theme} onToggleTheme={onToggleTheme} />
            <main className="bot-page-shell">
                <section className="bot-chat" aria-label="Assistant Boss Ram">
                    <AssistantHeader />
                    <div className="bot-chat-scroll" ref={chatScrollRef} aria-live="polite">
                        <div className="bot-chat-body">
                            <ChatMessage>
                                Bonjour ! Je suis Boss Ram. Écris ta question ou choisis une suggestion ci-dessous.
                            </ChatMessage>

                            <SuggestedQuestions
                                selectedQuestions={messages}
                                onSelect={sendQuestion}
                            />
                            {messages.map((question, index) => (
                                <div className="bot-message-turn" key={`${question}-${index}`}>
                                    <UserMessage>{question}</UserMessage>
                                    <AnswerCard
                                        answer={SUGGESTED_QUESTIONS.find((item) => item.question === question)?.answer
                                            || "Bonjour ! Je suis Boss Ram. Je peux vous aider à comprendre les étapes liées aux plateformes partenaires, aux codes promo, à l’inscription et à la vérification du compte."}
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

                            <AccountVerification />
                        </div>
                    </div>
                    <div className="bot-composer-area">
                        <ChatComposer onSend={sendQuestion} />
                        <p>Réponses de démonstration — vérifiez les conditions auprès de la plateforme.</p>
                    </div>
                </section>
            </main>
        </>
    );
}
