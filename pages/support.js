import {AppPage} from '../js/components/AppPage';

export default function Support() {
    return <AppPage title="Hilfe zur App" description="Hilfe zu Turniercodes, Lieblingsteams, Ergebnissen und Offline-Nutzung der turnie.re App.">
        <h2>Ein Turnier öffnen</h2>
        <p>Wähle ein öffentliches Turnier auf der Startseite oder füge den Link beziehungsweise
            Turniercode des Veranstalters ein. Wird ein Code nicht gefunden, frage den Veranstalter
            nach dem direkten Link mit der numerischen Turnier-ID.</p>
        <h2>Mein Lieblingsteam</h2>
        <p>Öffne ein Turnier und wähle dein Team. Die App merkt sich ein Lieblingsteam je Turnier auf
            diesem Gerät. Du kannst deine Auswahl später ändern. Unter „Meine Turniere“ kannst du
            gespeicherte Turniere entfernen. Tippe auf Android auf den Papierkorb oder wische
            auf dem iPhone oder iPad nach links und wähle „Entfernen“.</p>
        <h2>Ergebnisse und Verbindung</h2>
        <p>Während die App aktiv ist, werden Ergebnisse regelmäßig abgerufen. Ziehe die Ansicht nach
            unten, um sie manuell zu aktualisieren. Ohne Verbindung zeigt die App den zuletzt
            gespeicherten Stand und einen Offline-Hinweis. Dieser Stand kann veraltet sein.</p>
        <h2>Spielstände vorschlagen</h2>
        <p>Melde dich in den Einstellungen mit deinem bestätigten Konto an. Öffne das Turnier
            und wähle in der Übersicht „Spielstand vorschlagen“. Fehlt die Option oder dein Spiel,
            frage die Turnierleitung, ob das Turnier Vorschläge unterstützt, dein Konto
            dem Team zugeordnet ist und das Spiel bereits läuft. Ein Lieblingsteam auszuwählen reicht dafür nicht aus.</p>
        <p>Gib die Punkte beider Teams ein. Bei übereinstimmenden Vorschlägen wird die Eingabe gesperrt.
            Der offizielle Spielstand aktualisiert sich nach der Synchronisierung. Für Korrekturen und
            das Beenden des Spiels ist die Turnierleitung zuständig.</p>
        <h2>Kontakt</h2>
        <p>Bei technischen Problemen schreibe an <a href="mailto:turniere@schaedler.rocks">turniere@schaedler.rocks</a>.
            Nenne bitte App-Version, Android- oder iOS-Version, Gerät, Turnierlink und die Schritte zum Problem.
            Sende keine Passwörter oder unnötigen personenbezogenen Daten.</p>
        <p><a href="/app-privacy">Datenschutz der App</a> · <a href="/privacy">Datenschutz der Website</a> · <a href="/imprint">Impressum</a></p>
    </AppPage>;
}
