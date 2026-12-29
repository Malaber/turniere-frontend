import {AppPage} from '../js/components/AppPage';

export default function App() {
    return <AppPage title="Dein Turnier. Dein Team." description="turnie.re für Android, iPhone und iPad: Turniere, Spielpläne, Ergebnisse und dein Lieblingsteam immer dabei.">
        <h2>turnie.re für Android, iPhone und iPad</h2>
        <p>Verfolge dein Turnier vom ersten Spiel bis zum Finale. Öffne ein öffentliches Turnier
            oder gib den Turniercode beziehungsweise Link ein. Ein Konto brauchst du dafür nicht.</p>
        <h2>Alles Wichtige im Blick</h2>
        <ul>
            <li>Spielpläne, Ergebnisse und Gruppentabellen ansehen.</li>
            <li>Ein Lieblingsteam pro Turnier merken und dessen Spiele verfolgen.</li>
            <li>Während der Nutzung automatisch aktualisierte Ergebnisse erhalten.</li>
            <li>Ohne Verbindung den zuletzt geladenen Stand lesen — mit Hinweis auf den Offline-Modus.</li>
            <li>Zwischen hellem, dunklem und Systemdesign wählen.</li>
        </ul>
        <p>Die App ist ein Zuschauer-Begleiter. Ergebnisse werden von den Veranstaltern gepflegt;
            eine Anmeldung oder Ergebniseingabe ist in der App nicht vorgesehen.</p>
        <p>Für iPhone und iPad ab iOS beziehungsweise iPadOS 17 sowie Android ab Version 8.
            Die Android-Version wird zunächst für einen geschlossenen Google-Play-Test vorbereitet.</p>
        <p><a href="/list">Turniere im Browser entdecken</a> · <a href="/support">Hilfe zur App</a> · <a href="/app-privacy">App-Datenschutz</a></p>
    </AppPage>;
}
