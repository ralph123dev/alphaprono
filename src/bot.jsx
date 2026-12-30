export function BotPage({ botUrl = "#" }) {
    return (
        <section className="wrap bot-page">
            <div className="bot-hero">
                <span className="social-eyebrow">Assistant Alphaprono</span>
                <h1 className="h2">Le bot est à votre service</h1>
                <p className="sub">
                    Accédez rapidement aux informations et aux services proposés par le bot.
                    Le lien d’ouverture est configuré depuis le composant utilisé dans main.jsx.
                </p>
                <a
                    className="btn"
                    href={botUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Ouvrir le bot
                </a>
            </div>

            <div className="grid3">
                <article className="card">
                    <h3>Suivi quotidien</h3>
                    <p>Retrouvez les informations utiles pour suivre les coupons et les résultats.</p>
                </article>
                <article className="card">
                    <h3>Accès rapide</h3>
                    <p>Ouvrez le bot dans un nouvel onglet sans quitter Alphaprono.</p>
                </article>
                <article className="card">
                    <h3>Disponible à tout moment</h3>
                    <p>Consultez le bot dès que vous souhaitez vérifier une information.</p>
                </article>
            </div>
        </section>
    );
}
