# Projektplan – VRM-Animationseditor

Entwurf als Grundlage für die Kurzdoku (Abgabe Teil 1, 11.12.2026). Alles hier ist ein Vorschlag und im Team abzustimmen, außer den Punkten unter „Entschieden“.

Mockup in Figma (Team RuediDynamics, für alle im Team sichtbar): https://www.figma.com/design/a7t2Oq0KUqKs4wHZmGV0rY
Älterer Entwurf (Noahs Drafts, privat): https://www.figma.com/design/vragPYcAvTRJdsfhoQgdNO
Mockup (klickbar, Browser): https://claude.ai/artifact/QLNh7er3e3qfGpK2aP3an7
Mockup v2 in Figma (Vorschlag mit eigener, heller Gestaltung, gleiche Aufteilung): https://www.figma.com/design/xBIyqjnwHZILcPjm1BSBjI

## Entschieden

| Datum | Entscheidung |
|---|---|
| 04.12.2026 | Frontend mit **Svelte** |
| 04.12.2026 | **SvelteKit** im SPA-Modus (`adapter-static`, `ssr = false`), kein reines Svelte |
| 04.12.2026 | Backend in **Rust** mit **Axum**, falls wir eins brauchen |
| 04.12.2026 | Ob wir ein Backend brauchen, entscheiden wir erst beim Programmieren |
| 17.12.2026 | Rollen: A 3D-Ansicht @MrSpock222, B Animation @niklas7986, C App-Rahmen Noah (Details in Abschnitt 6) |

## 1. Vorgehen in Kürze

1. **Diese Woche (bis 11.12.):** Anforderungen festzurren, Tech-Stack wählen, Mockup verfeinern, Kurzdoku schreiben und abgeben.
2. **Danach in kleinen Iterationen bauen**, jede endet mit etwas Lauffähigem: erst Avatar anzeigen, dann Posen, dann Timeline, dann Speichern/Export.
3. **Ab ca. 15.01.:** Feature-Freeze, Bugfixing, Poster, Präsentation, Projektdoku.

## 1a. Webapplikation – was das für uns heißt

Das Ergebnis ist eine **Webapplikation**, keine Desktop-App und kein Blender-Plugin. Konkret:

- **Läuft im Browser über eine URL**, ohne Installation (aktuelle Chrome, Firefox, Edge; 3D über WebGL).
- **Client-Server-Architektur:** Frontend als Single-Page-App, dazu ein schlankes Backend mit REST-API, das Projekte (Animationen) und hochgeladene Avatare speichert. So ist „speichern und erneut laden“ geräteunabhängig – nicht nur als Datei-Download.
- **Routing mit eigenen URLs**, z. B. `/` (Start), `/projects/:id` (Editor). Ein Projekt lässt sich per Link wieder öffnen.
- **Responsives Layout** für Laptop- und Desktop-Breiten; auf schmalen Bildschirmen stapeln sich die Panels. Vollwertiges Bearbeiten am Handy ist kein Ziel.
- **Browser-APIs statt Betriebssystem:** Datei-Upload / Drag & Drop, Download per Blob, `IndexedDB` für Autosave und Offline-Zwischenstand.
- **Deployment:** öffentlich erreichbar für die Präsentation (Frontend + API auf einem Server bzw. per Docker).

Falls das Modul kein Backend verlangt, bleibt eine reine Client-App mit Datei-Download/-Upload als Rückfalloption – das Datenformat ist dasselbe.

## 2. Anforderungen

### Muss (aus der Aufgabenstellung)

| # | Anforderung | Umsetzungsidee |
|---|---|---|
| M1 | VRM-Avatar importieren | Datei-Upload / Drag & Drop, Laden mit `@pixiv/three-vrm` (VRM 0.x und 1.0) |
| M2 | Interaktive 3D-Ansicht | Three.js-Szene, `OrbitControls`, Licht, Bodenraster |
| M3 | Posen definieren | Knochen wählen (Liste oder Klick aufs Gelenk), drehen per Gizmo (`TransformControls`) und Slidern X/Y/Z |
| M4 | Bewegungsabläufe über Timeline + Keyframes | Keyframe = Zeitpunkt + Rotationen (Quaternions) der Humanoid-Knochen; Interpolation per Slerp |
| M5 | Animation abspielen | `THREE.AnimationMixer` mit `QuaternionKeyframeTrack` je Knochen; Play/Pause/Stop/Loop, Scrubbing |
| M6 | Speichern / erneut laden | Projekt als JSON über die REST-API speichern und laden (Projektliste auf der Startseite); zusätzlich Datei-Download/-Upload (`.vanim`) und Autosave in IndexedDB |
| M7 | Exportieren | `.vrma` (VRM Animation, Standard) – Alternativ/zusätzlich glTF/GLB mit Animationsclip |

### Soll / Kann (wenn Zeit bleibt)

- Undo/Redo
- Pose-Bibliothek (T-Pose, Winken, …) und eigene Posen speichern
- Pose spiegeln (links ↔ rechts)
- Gesichtsausdrücke (VRM Expressions wie `happy`, `blink`) als eigene Spur
- Onion Skinning (Geisterbild der Nachbar-Keyframes)
- Easing-Kurven pro Keyframe
- Video-Export der 3D-Ansicht (`MediaRecorder` → `.webm`)
- Import vorhandener `.vrma`-Animationen zum Weiterbearbeiten

### Nicht Teil der Aufgabe

Avatare erstellen oder verändern (Mesh, Texturen, Bone-Struktur).

## 3. Tech-Stack (Vorschlag)

| Bereich | Wahl | Begründung |
|---|---|---|
| Build | Vite + TypeScript | schneller Dev-Server, Typen helfen bei Three.js |
| 3D | Three.js + `@pixiv/three-vrm` + `@pixiv/three-vrm-animation` | De-facto-Standard für VRM im Web; normalisierte Humanoid-Knochen machen Posen modellunabhängig |
| UI | **Svelte** (entschieden 04.12.) | Panels, Timeline und Zustand sauber trennbar |
| Zustand | ein zentraler Store (Svelte-Stores/Runes oder eigener) | Grundlage für Undo/Redo und Speichern |
| Routing | **SvelteKit** im SPA-Modus: `adapter-static` mit Fallback-Seite, `ssr = false` (entschieden 04.12.) | eigene URLs für Start und Editor über dateibasiertes Routing; offizieller Weg des Svelte-Teams, für reines Svelte gibt es nur Router von Drittanbietern; der Build besteht aus statischen Dateien, die Axum ausliefern kann oder die ohne Backend auf jedem statischen Hosting laufen |
| Backend | **Rust + Axum**, falls ein Backend gebraucht wird (entschieden 04.12.) | Datenmodell gibt es dann in Rust und TypeScript, z. B. TS-Typen aus den Rust-Structs generieren (`ts-rs`) |
| Datenbank / Dateien | SQLite (Projekte als JSON-Spalte) + Ordner für hochgeladene `.vrm` | ohne eigenen DB-Server, reicht für den Umfang |
| Client-Speicher | IndexedDB | Autosave, Zwischenstand ohne Netz |
| Deployment | mit Backend: Docker-Image (Frontend-Build + API) auf einem Server, z. B. Hochschulserver, Render oder Railway; ohne Backend: statisches Hosting, z. B. GitHub Pages | Präsentation per Link |
| Qualität | ESLint, Prettier, Vitest für Interpolation/Dateiformat, ein paar API-Tests | |

### REST-API (Skizze)

| Methode | Pfad | Zweck |
|---|---|---|
| `GET` | `/api/projects` | Projektliste für die Startseite |
| `POST` | `/api/projects` | neues Projekt anlegen |
| `GET` / `PUT` / `DELETE` | `/api/projects/:id` | Projekt laden, speichern, löschen |
| `POST` | `/api/avatars` | `.vrm` hochladen (Multipart) |
| `GET` | `/api/avatars/:id` | `.vrm` zum Laden in die 3D-Ansicht |
| `GET` | `/api/projects/:id/export?format=vrma` | optional: Export serverseitig; sonst im Browser erzeugen |

Benutzerkonten sind **kein** Muss. Für die Präsentation reicht eine gemeinsame Projektliste; Login wäre ein Kann-Feature.

## 4. Datenmodell (Skizze)

```ts
type Quat = [number, number, number, number];

interface AnimationProject {
  version: 1;
  name: string;
  avatar: { id: string; fileName: string }; // Verweis auf den hochgeladenen Avatar (/api/avatars/:id)
  fps: number;                           // z. B. 30
  duration: number;                      // Sekunden
  tracks: Track[];
  poses: SavedPose[];                    // Pose-Bibliothek
}

interface Track {
  bone: VRMHumanBoneName;                // 'hips', 'rightUpperArm', …
  keyframes: { time: number; rotation: Quat; easing: 'linear' | 'easeInOut' | 'step' }[];
}

interface SavedPose { name: string; bones: Partial<Record<VRMHumanBoneName, Quat>> }
```

Zusätzlich für die Hüfte optional eine Positionsspur (Springen, Hinsetzen).

## 5. Oberfläche (siehe Mockup)

1. **Start / Import** (`/`) – `.vrm` per Drag & Drop hochladen, Beispiel-Avatare, Projektliste vom Server.
2. **Editor** (`/projects/:id`) – feste Aufteilung:
   - **oben:** Werkzeugleiste (Avatar wechseln, Speichern, Export, Undo/Redo)
   - **links:** Hierarchie – Skelett-Baum der Knochen (Tab „Ausdrücke“) und Pose-Bibliothek
   - **Mitte:** 3D-Ansicht mit Rotations-Gizmo am gewählten Gelenk
   - **rechts:** Parameter-Leiste des gewählten Knochens – Rotation X/Y/Z (lokal/global), Position (nur Hüfte), Optionen (symmetrisch bearbeiten, Gelenk-Grenzen, sperren), Zurücksetzen
   - **unten:** nur Timeline und Keyframe-Werkzeuge – Abspielen/Stopp/Schleife, Zeit, Länge, Keyframe setzen/löschen, vorheriger/nächster Keyframe, Interpolation, Spuren pro Knochen mit Keyframe-Rauten und Abspielkopf
3. **Export-Dialog** – Format wählen (Projekt, VRMA, GLB, Video), Bereich, Dateiname.

## 6. Arbeitsteilung

Festgelegt am 17.12.2026 (Vorschlag von Claude im Auftrag von @MrSpock222). Wer tauschen will, spricht es im Team ab und ändert die Tabelle.

| Rolle | Person | Schwerpunkt |
|---|---|---|
| A – 3D-Ansicht | Niklas (@MrSpock222) | VRM laden, Szene und Kamera, Knochen-Picking, Gizmo, Posen anwenden und zurücksetzen, Export (`.vrma` bzw. GLB) |
| B – Animation | Niklas (@niklas7986) | Datenmodell, Keyframes, Interpolation, Playback, Timeline-Komponente |
| C – App-Rahmen | Noah (@Notschge) | UI-Layout nach Mockup, Routing, zentraler Store, Undo/Redo, Speichern/Laden, Deployment, Backend (falls wir eins bauen) |

Begründung:
- **Noah → C:** Er hat das Layout im Mockup festgelegt und das SvelteKit-Projekt in `client/` aufgesetzt. Rahmen, Routing und Store bauen direkt darauf auf.
- **@MrSpock222 → A:** Die 3D-Ansicht ist der erste lauffähige Schritt, auf dem alles andere aufbaut. Der Export kommt zu A statt zu C, weil er wie die 3D-Ansicht auf Three.js und three-vrm aufsetzt. Das entlastet C.
- **@niklas7986 → B:** Datenmodell und Interpolation lassen sich ohne 3D-Ansicht und ohne Layout entwickeln und mit Vitest testen. So kann B sofort loslegen, ohne auf A oder C zu warten.

Alle: Code-Reviews per Pull Request, Doku-Abschnitte zum eigenen Teil, Poster gemeinsam.

### Schnittstellen zwischen den Rollen

Damit alle parallel arbeiten können, gelten diese Typen als Vertrag (Datei `client/src/lib/animation/types.ts`, legt B als Erstes an):

```ts
type Quat = [number, number, number, number];
type Pose = Partial<Record<VRMHumanBoneName, Quat>>; // Rotationen der normalisierten Humanoid-Knochen
```

- **C → alle:** Der Store hält Projekt, gewählten Knochen und aktuelle Zeit.
- **B → A:** `sampleAt(project, time): Pose` liefert die Pose zu einem Zeitpunkt.
- **A → B/C:** `applyPose(vrm, pose)` setzt eine Pose auf den Avatar; `readPose(vrm): Pose` liest die aktuelle Pose (für „Keyframe setzen“).

### Arbeitsweise

- Code auf einem eigenen Branch von `dev` (z. B. `feat/viewport`, `feat/interpolation`, `feat/layout`), Pull Request nach `dev`, eine andere Person schaut drüber.
- Kleine Änderungen an Doku und Team-Dateien dürfen weiter direkt auf `dev`.
- Vor jedem Push in `client/`: `npm run check`, `npm run lint`, `npm test`. Node 24 oder 26 (Vitest 5 läuft nicht mit Node 25).

### Iteration 1 (bis 20.12.): wer macht was

| Person | Aufgabe | Fertig, wenn … | Aufwand |
|---|---|---|---|
| @MrSpock222 (A) | `client/src/lib/vrm/loadVrm.ts`: `File` mit `GLTFLoader` und `VRMLoaderPlugin` laden, VRM 0.x drehen (`VRMUtils.rotateVRM0`) | eine VRM-0.x- und eine VRM-1.0-Datei laden ohne Fehler und schauen in die gleiche Richtung | 0,5–1 Std. |
| @MrSpock222 (A) | `client/src/lib/viewer/Viewport.svelte`: Szene, Kamera, `OrbitControls`, Licht, Bodenraster, Render-Loop mit `vrm.update(delta)`, Größenanpassung, Aufräumen beim Entfernen und beim Avatar-Wechsel | Avatar lässt sich drehen und zoomen, ein zweiter Avatar ersetzt den ersten sauber | 2–4 Std. |
| @niklas7986 (B) | `client/src/lib/animation/types.ts`: Datenmodell aus Abschnitt 4 plus `Pose` (siehe oben) | Typen sind gepusht, A und C können sie importieren | 0,5–1 Std. |
| @niklas7986 (B) | `client/src/lib/animation/interpolate.ts`: `sampleAt(project, time)` mit Slerp zwischen Keyframes, Easing `linear`/`easeInOut`/`step`, mit Vitest-Tests | Tests für vor dem ersten, zwischen zwei und nach dem letzten Keyframe laufen grün | 2–3 Std. |
| Noah (C) | Aufräumen: `prerender = true` aus `+layout.ts` streichen, `client/README.md` durch kurze eigene Anleitung ersetzen, Vorlagen-Startseite entfernen. `src/lib/vitest-examples/` erst löschen, wenn Bs erster Test auf `dev` ist (sonst bricht `npm test` mit „No test files found“ ab) | `npm run build` ohne Warnung | 0,5 Std. |
| Noah (C) | App-Layout nach Mockup mit leeren Bereichen (oben Werkzeugleiste, links Skelett/Posen, Mitte Platz für den Viewport, rechts Parameter, unten Timeline); Routen `/` und `/projects/[id]` | Seiten sind erreichbar, Bereiche stehen an der richtigen Stelle | 2–3 Std. |
| Noah (C) | Zentraler Store (`client/src/lib/state/editor.svelte.ts`, Svelte-5-Runes): Projekt, Avatar, gewählter Knochen, aktuelle Zeit | Store ist gepusht, A und B können lesen und schreiben | 1 Std. |
| alle | Zusammenstecken: Datei per Drag & Drop auf der Startseite → Editor mit Viewport und Knochenliste aus `vrm.humanoid` | `.vrm` reinziehen, Avatar drehen und zoomen, links stehen die Humanoid-Knochen | 1–2 Std. gemeinsam |

### Danach (Ausblick je Rolle)

| Iteration | A (@MrSpock222) | B (@niklas7986) | C (Noah) |
|---|---|---|---|
| 2: Posen (21.12.–03.01.) | Knochen-Picking per Klick, Gizmo (`TransformControls`), `applyPose`/`readPose`; **`.vrma`-Export früh prototypen** (Risiko, siehe Abschnitt 9) | Keyframe-Operationen im Datenmodell (setzen, verschieben, löschen), Tests | Parameter-Leiste rechts (Slider X/Y/Z an den Store), Pose-Bibliothek links, Undo/Redo |
| 3: Animation (04.–10.01.) | Pose aus `sampleAt` in jedem Frame anwenden, Leistung prüfen | Timeline-Komponente (Spuren, Rauten, Abspielkopf, Scrubbing), Play/Pause/Loop | Werkzeugleiste, Tastenkürzel; Entscheidung Backend ja/nein |
| 4: Daten (11.–15.01.) | Export `.vrma`/GLB fertig, Export-Dialog | Import vorhandener `.vrma` (Kann) | Speichern/Laden (Datei und IndexedDB, ggf. API), Projektliste, Deployment |

## 7. Zeitplan

| Zeitraum | Ziel | Ergebnis |
|---|---|---|
| 04.–11.12. | Konzept | Anforderungen, Stack, Mockup, **Kurzdoku abgeben (Fr. 11.12., 23:59)** |
| 12.–20.12. | Iteration 1: Grundgerüst | Repo-Struktur `client/` + `server/`, SvelteKit-Frontend, API-Grundgerüst (falls Backend), erstes Deployment, VRM laden und in 3D anzeigen, Knochenliste |
| 21.12.–03.01. | Iteration 2: Posen | Knochen wählen, Gizmo + Slider, Pose zurücksetzen/speichern (Feiertage einplanen) |
| 04.–10.01. | Iteration 3: Animation | Timeline, Keyframes setzen/verschieben/löschen, Playback mit Loop |
| 11.–15.01. | Iteration 4: Daten | Projekte und Avatare über die API speichern/laden, Projektliste, Autosave, Datei-Download, Export (.vrma bzw. GLB) |
| 16.–19.01. | Abschluss | Feature-Freeze, Bugfixes, Poster, Präsentation proben, Projektdoku |
| **20.01.** | Präsentation + **Abgabe Teil 2 (23:55)** | lauffähiges Artefakt, Poster, Doku + Sourcen |

## 8. Inhalt der Kurzdoku (Teil 1)

1. Team und Rollen
2. Ziel und Zielgruppe (wer animiert VRM-Avatare? VTuber, Indie-Games, Social VR)
3. Anforderungen (Muss / Soll) – Abschnitt 2
4. Geplante Architektur und Tech-Stack – Abschnitte 3 und 4
5. Mock-Up mit kurzer Erklärung je Screen – Screenshots aus dem Mockup
6. Zeitplan und Arbeitsteilung – Abschnitte 6 und 7
7. Risiken

## 9. Risiken

| Risiko | Gegenmaßnahme |
|---|---|
| Knochen-Rotationen unterscheiden sich zwischen VRM 0.x und 1.0 | nur mit normalisierten Humanoid-Knochen von three-vrm arbeiten |
| `.vrma`-Export aufwendig (kein fertiger Exporter) | früh prototypen; Fallback: GLB-Export über `GLTFExporter` + eigenes JSON |
| Gizmo-Bedienung fummelig | Slider als zweiter, präziser Weg; Pose-Vorlagen |
| Timeline-UI kostet viel Zeit | einfache Version zuerst (Keyframes nur pro Gesamtpose), Spuren pro Knochen danach |
| Große `.vrm`-Dateien (oft 10–50 MB) beim Upload | Größenlimit, Fortschrittsanzeige, Avatar im Browser cachen (IndexedDB) |
| Deployment klappt erst kurz vor der Präsentation | ab Iteration 1 automatisch deployen, nicht erst am Ende |
| WebGL-Leistung auf schwachen Laptops | Schatten/Antialiasing abschaltbar, Pixel-Ratio begrenzen |
| Feiertage / Prüfungsphase | Puffer in Iteration 2, Feature-Freeze am 15.01. |
