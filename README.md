# VRM-Animationseditor

Projekt im Modul **Webapplikationen (wap)**, WiSe 2026/27, Aufgabe B (3er-Team).

## Aufgabe

Entwicklung einer Webapplikation, mit der Animationen für bestehende VRM-Avatare erstellt, bearbeitet und abgespielt werden können.

- VRM-Avatare importieren und in einer interaktiven 3D-Ansicht darstellen
- Körperhaltungen (Posen) und Bewegungsabläufe über eine geeignete Benutzungsschnittstelle definieren
- Posen mittels Timeline und Keyframes zu Animationen zusammenführen
- Animationen speichern, erneut laden und exportieren

Nicht Teil der Aufgabe ist das Erstellen oder Verändern der Avatare selbst. Visuelle Gestaltung und technische Umsetzung sind dem Team freigestellt.

## Starten

Voraussetzung: Node.js 24 oder 26. Die App liegt in `client/`, die Befehle funktionieren aber auch im Repo-Root:

```sh
npm ci --prefix client   # einmalig: Abhängigkeiten installieren
npm run dev              # Entwicklungsserver auf http://localhost:5173/
```

Weitere Befehle (`build`, `check`, `lint`, `test`) stehen in `client/README.md`.

## Termine

| Datum | Meilenstein |
|---|---|
| Fr., 11.12.2026, 23:59 | Abgabe Teil 1: Kurzdoku inkl. Mock-Up (ILIAS) |
| Mi., 20.01.2027 | Finale Präsentation (lauffähiges Artefakt, Poster) |
| Mi., 20.01.2027, 23:55 | Abgabe Teil 2: Projektdokumentation und Sourcen (ILIAS) |

## Team

- Niklas (@MrSpock222)
- Noah (@notschge)
- Niklas (@niklas7986)
