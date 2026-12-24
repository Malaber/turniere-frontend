import {AppPage} from '../js/components/AppPage';

export default function App() {
    return <AppPage title="Dein Turnier. Dein Team." description="Verfolge Turniere, Spielpläne und dein Lieblingsteam mit turnie.re auf Android, iPhone und iPad.">
        <h2>turnie.re für Android, iPhone und iPad</h2>
        <p>Verfolge dein Turnier vom ersten Spiel bis zum Finale. Öffne ein öffentliches Turnier
            oder gib den Turniercode beziehungsweise Link ein. Ein Konto brauchst du dafür nicht.</p>
        <h2>Alles Wichtige im Blick</h2>
        <ul>
            <li>Spielpläne, Ergebnisse und Gruppentabellen ansehen.</li>
            <li>Dein Lieblingsteam wählen und direkt zum nächsten Spielfeld oder zur Gruppentabelle springen.</li>
            <li>Den Weg eines Teams durch die Playoffs verfolgen.</li>
            <li>Während der Nutzung automatisch aktualisierte Ergebnisse erhalten.</li>
            <li>Ohne Verbindung den zuletzt geladenen Stand lesen — mit Hinweis auf den Offline-Modus.</li>
            <li>Zwischen hellem, dunklem und Systemdesign wählen.</li>
        </ul>
        <p>Spielst du selbst mit? Bei unterstützten Turnieren kannst du dich mit einem bestehenden
            Konto anmelden und den Spielstand für dein Team vorschlagen. Die Turnierleitung
            entscheidet weiterhin, wann das Spiel endet.</p>
        <p>Für Android ab Version 8 sowie iPhone und iPad ab iOS beziehungsweise iPadOS 17.
            Die Veröffentlichung bei Google Play und im App Store wird vorbereitet.</p>
        <p><a href="/list">Turniere im Browser entdecken</a> · <a href="/support">Hilfe zur App</a> · <a href="/app-privacy">App-Datenschutz</a></p>
    </AppPage>;
}
