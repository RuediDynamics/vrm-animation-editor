# Team-Notizen: Noah (@Notschge)

Was in den Claude-Sessions von @Notschge eingerichtet und festgelegt wurde. Neueste Einträge stehen oben. Die Regeln für diese Dateien stehen in `CLAUDE.md`.

## 2026-12-17 – Reviews #3 und #4, Merge #5, `npm run dev` im Repo-Root

- **Reviews:** PR #3 (Viewport, @MrSpock222) und PR #4 (Typen, @niklas7986) von Noah freigegeben, mit Anmerkungen. Niklas hat alle vier Punkte zu #3 umgesetzt. Für #4 geprüft: Die Typen aus `client/src/lib/animation/types.ts` ersetzen die vorläufigen Typen im Store ohne Änderung (zusammen mit `feat/dropzone` getestet).
- **Sprache im Code:** Noahs Vorschlag aus dem Review gilt jetzt im Team (so auch in `mrspock222.md`): Code und Oberfläche englisch, Doku, Team-Dateien und PR-Beschreibungen deutsch.
- **Merges:** #1, #2 (versehentlich nur in `feat/layout`) und #3 hat @MrSpock222 gemergt, #4 und #5 Noah. #5 holt die Dropzone nach `dev`. Alle fünf PRs sind damit auf `dev`.
- **Hinweis:** Merges über die GitHub-Weboberfläche tragen als Namen den vollen GitHub-Profilnamen (E-Mail bleibt die noreply-Adresse).
- **`npm run dev` im Repo-Root** scheiterte, weil dort keine `package.json` lag. Neu: `package.json` im Root, die `dev`, `build`, `preview`, `check`, `lint`, `format` und `test` per `npm --prefix client` an `client/` weiterreicht. Abschnitt „Starten“ in `README.md` ergänzt. Branch `chore/root-scripts`.
- **Gut zu wissen:** Vite 8 startet pro Projekt nur einen Dev-Server („Found another Vite dev process …“). Läuft schon einer, zuerst den alten beenden.

**Offen:**
- Alte Branches `feat/layout`, `feat/dropzone`, `feat/viewport`, `feat/animation-types` auf GitHub löschen.
- Zusammenstecken (Viewport in den Editor, Laden aus `editor.avatarFile`, `disposeVrm` im Store, vorläufige Typen durch Import ersetzen).

## 2026-12-17 – Drag & Drop für `.vrm` auf der Startseite (Branch `feat/dropzone`)

**Warum:** Noahs Teil vom Zusammenstecken in Iteration 1: Datei auf der Startseite annehmen und den Editor öffnen. Laden und Anzeigen des Avatars macht A (@MrSpock222).

**Was gebaut wurde** (Branch `feat/dropzone`, abgezweigt von `feat/layout`, deshalb erst nach dessen PR mergen):
- **Store** (`client/src/lib/state/editor.svelte.ts`): neues Feld `avatarFile` (gewählte `.vrm`-Datei, `$state.raw`), Methode `openAvatarFile(file)` (prüft die Endung, legt ein Projekt mit dem Dateinamen ohne `.vrm` als Namen an, gibt die ID zurück oder `null`), Hilfsfunktionen `isVrmFile` und `projectNameFromFile`. `newProject` und `close` setzen Avatar-Datei und `vrm` zurück. Tests ergänzt (10 insgesamt).
- **Komponente** `client/src/lib/components/start/AvatarDropzone.svelte`: Datei hineinziehen oder per „Choose file“ wählen, nur `.vrm` (Prüfung über die Endung), Fehlermeldung bei anderen Dateien, Hervorhebung beim Ziehen.
- **Startseite:** Dropzone öffnet nach dem Ablegen direkt den Editor. Darunter ein Link „Open the editor without an avatar“, damit man den Editor auch ohne Datei ansehen kann.
- **Editor:** Die graue 3D-Fläche zeigt vorerst den Dateinamen des Avatars.
- `npm run check`, `npm run lint`, `npm test` und `npm run build` laufen fehlerfrei.

**Offen:**
- **Übergabe an A:** Der Viewport von A liest `editor.avatarFile`, lädt daraus mit `loadVrm` die VRM und ruft `editor.setAvatar(vrm)` auf. Danach füllt sich die Skelett-Liste von selbst.
- Kein Größenlimit für Dateien (im Plan unter Risiken erwähnt). Ergänzen, wenn große Dateien Probleme machen.
- Nach dem Neuladen ist die Datei weg (wird erst mit Speichern/Autosave gelöst).
- Beispiel-Avatare auf der Startseite (laut Mockup) fehlen noch.

## 2026-12-17 – Rolle C: Store, Layout und Routen (Branch `feat/layout`)

**Warum:** Rollen sind seit 17.12. verteilt (`docs/PLAN.md`, Abschnitt 6). Noah hat Rolle C (App-Rahmen) und hat damit die Iteration-1-Aufgaben „Store“, „Aufräumen“ und „Layout mit Routen“.

**Was gebaut wurde** (Branch `feat/layout`, PR nach `dev`):
- **Zentraler Store** `client/src/lib/state/editor.svelte.ts` (Svelte-5-Runes, Klasse `EditorState`, Instanz `editor`): Projekt (`project`), Avatar (`vrm`, als `$state.raw`, damit Svelte das Three.js-Objekt nicht in Proxys packt), gewählter Knochen (`selectedBone`), Zeit (`currentTime`), abgeleitete Knochenliste (`bones`). Methoden `newProject`, `setAvatar`, `selectBone`, `setTime` (begrenzt auf 0 bis Projektlänge), `close`. Tests in `editor.spec.ts`.
- **Vorläufige Typen** (`AnimationProject`, `Track`, `Keyframe`, `Quat`, `SavedPose`) stehen nach `PLAN.md` Abschnitt 4 im Store, weil `client/src/lib/animation/types.ts` von B noch fehlt. Diese Datei hat Noah bewusst nicht angelegt, um B nicht in die Quere zu kommen.
- **Routen:** `/` (Startseite mit Platzhalter für Drag & Drop, Button „New project“) und `/projects/[id]` (Editor). Ohne gespeicherte Projekte ist ein Projekt nur bis zum Neuladen offen, danach zeigt der Editor „This project is not open.“ mit Link zur Startseite.
- **Editor-Layout nach Mockup** als CSS-Grid: oben Werkzeugleiste, links Skelett und Posen, Mitte Platz für den Viewport, rechts Parameter, unten Timeline. Unter 900 px Breite stehen die Bereiche untereinander. Jeder Bereich ist eine eigene Komponente in `client/src/lib/components/editor/` (`Toolbar`, `SkeletonPanel`, `ParameterPanel`, `TimelinePanel`), damit A und B ihre Teile ändern können, ohne dieselbe Datei anzufassen. Die Skelett-Liste zeigt schon die Knochen aus `editor.bones` und setzt per Klick `selectedBone`.
- **Gestaltung:** neutrale Farben als CSS-Variablen in `client/src/app.css`, weil noch offen ist, ob altes Mockup oder Mockup v2.
- **Aufgeräumt:** `prerender = true` aus `+layout.ts` gestrichen (Build jetzt ohne Warnung), Startseite der Vorlage ersetzt, `client/README.md` durch eigene Anleitung ersetzt. `src/lib/vitest-examples/` bleibt wie vereinbart, bis Bs erster Test auf `dev` ist.
- **Sprache im Code:** Kommentare, Testnamen, Oberflächentexte, `client/README.md` und Commit-Nachrichten auf Englisch (auf Noahs Wunsch). Die Seite hat `lang="en"`. Team-Dateien und `docs/` bleiben deutsch.
- **Hinweis für alle:** `#lib`-Importe von TypeScript-Dateien brauchen die Endung `.js` (z. B. `#lib/state/editor.svelte.js`), sonst findet `svelte-check` sie nicht.
- `npm run check`, `npm run lint`, `npm test` und `npm run build` laufen fehlerfrei. Im Browser durchgeklickt wurde es noch nicht.

**Offen:**
- Vorläufige Typen im Store durch Import aus `#lib/animation/types.js` ersetzen, sobald B sie gepusht hat.
- Viewport von A an der markierten Stelle in `routes/projects/[id]/+page.svelte` einsetzen und `editor.setAvatar(vrm)` aufrufen (Zusammenstecken, „alle“).
- Drag & Drop auf der Startseite ist nur ein Platzhalter.
- Gestaltung: altes Mockup oder Mockup v2 im Team entscheiden, dann die Variablen in `app.css` anpassen.

## 2026-12-17 – SvelteKit-Projekt in `client/`, Git-E-Mail korrigiert, Push

- **SvelteKit-Projekt** liegt jetzt in `client/` (Commit „SvelteKit-Projekt in client/ angelegt“). Es enthält `adapter-static`, TypeScript, ESLint, Prettier und Vitest. Die Svelte-Konfiguration steht in `client/vite.config.ts`, eine `svelte.config.js` gibt es nicht. `client/src/routes/+layout.ts` setzt `prerender = true`.
- **Adapter geändert** (Commit „changed adapter“): `adapter({ fallback: 'index.html' })` ist jetzt `adapter()`, also ohne Fallback-Seite.
- **Private E-Mail aus den Commits entfernt.** Die drei Commits vom 17.12. (Merge von `origin/dev`, SvelteKit-Projekt, Adapter) hatten Noahs private Adresse als Autor und Committer. Sie wurden vor dem Push lokal per `git filter-branch` auf die GitHub-noreply-Adresse umgeschrieben. Inhalt, Datum und Reihenfolge sind unverändert. `origin/dev` wurde nicht umgeschrieben, ein Force-Push war nicht nötig.
- **`git config user.email` auf dem Linux-Rechner** steht jetzt im Repo und global auf Noahs noreply-Adresse. Damit ist der offene Punkt vom 11.12. erledigt.
- **SPA-Modus wiederhergestellt** (nach Hinweis aus einer anderen Claude-Session): Der Commit „changed adapter“ hatte die Fallback-Seite entfernt. Das widersprach der Team-Entscheidung vom 04.12. (`mrspock222.md`: `adapter-static` mit Fallback-Seite, `ssr = false`). Jetzt steht in `client/vite.config.ts` wieder `adapter({ fallback: 'index.html' })`, und `client/src/routes/+layout.ts` enthält zusätzlich `export const ssr = false;`. Der Import war schon `@sveltejs/adapter-static`, `npx sv add` war deshalb nicht nötig. `npm run build` läuft durch.
- **`.gitignore` geprüft:** `client/node_modules/`, `client/.svelte-kit/`, `client/build/`, `.idea/` (WebStorm-Einstellungen) und `.claude/settings.local.json` werden schon ignoriert, durch die Root-`.gitignore` und `client/.gitignore`. Keine dieser Dateien ist eingecheckt.

**Offen:**
- Beim Build warnt SvelteKit `adapter_fallback_overwrites`: Wegen `prerender = true` in `+layout.ts` wird `build/index.html` erst vorgerendert und dann von der Fallback-Seite überschrieben. Ohne SSR sind beide Dateien eine leere Hülle, die Warnung schadet also nicht. Sie verschwindet, wenn `prerender = true` entfernt wird.
- Lokaler Sicherungs-Branch `backup/dev-vor-mailfix` (alter Stand mit privater Adresse) nur lokal, nie pushen. Kann gelöscht werden.

## 2026-12-11 – Kurzdoku: letzte Fassung und PDF

- **Von Noah in Word noch einmal überarbeitet** (`docs/Kurzdoku_Teil1.docx`):
  - Die beiden Zeilen unter dem Titel sind gestrichen („Kurzdoku zum Mock-Up · Abgabe Teil 1“ und die Zeile mit Modul, Semester, Aufgabe, Team und Datum).
  - Semester und Team (nur Vornamen) stehen jetzt in einer Kopfzeile. Die Fußzeile zeigt nur noch die Seitenzahl.
  - „Typischer Ablauf:“ heißt jetzt „Ablauf:“.
  - Die drei Screenshots sind unverändert.
- **PDF-Fassung** als `docs/Kurzdoku.pdf` ergänzt (3 Seiten A4, gleicher Stand wie die Word-Datei).
- **Vor dem Push geprüft:** In Word-Datei und PDF stehen keine Nachnamen, Matrikelnummern oder E-Mail-Adressen, und in den Metadaten steht kein Autor. Die Word-Option „Persönliche Informationen beim Speichern entfernen“ ist weiter eingeschaltet.
- Der Commit wurde wieder per Einzelbefehl mit der GitHub-noreply-Adresse erstellt, ohne `Co-Authored-By`-Zeile.

**Offen:**
- `git config --global user.email` steht auf dem Linux-Rechner weiter auf einer privaten Adresse (siehe Eintrag darunter).
- Nachnamen und ggf. Matrikelnummern weiterhin nur in der Abgabe-Kopie ergänzen, nicht im Repo.

## 2026-12-11 – Zweiter Rechner: lokalen `dev` an die umgeschriebene Historie angeglichen

- **Ausgangslage:** Auf Noahs Linux-Rechner stand `dev` noch auf der alten Historie (Klon vom 05.12.), dazu ein nie gepushter Commit vom 05.12. („Add team Figma mockup link and notes“). Ein normales `git pull` hat einen Merge mit der umgeschriebenen Historie begonnen: Konflikte in `docs/PLAN.md`, `.claude/team/notschge.md` und `.claude/team/mrspock222.md`.
- **Merge abgebrochen, nicht aufgelöst.** Ein Merge hätte die 7 alten Commits mit den `Co-Authored-By`-Zeilen und den privaten E-Mail-Adressen zurück nach `dev` gebracht (siehe `mrspock222.md`, 11.12.). Die alten Commits waren inhaltlich identisch mit den umgeschriebenen, neu war nur der eine Commit vom 05.12.
- **Stattdessen:** lokalen `dev` auf `origin/dev` gesetzt und den Commit vom 05.12. darauf neu angewendet, mit GitHub-noreply-Adresse, ohne `Co-Authored-By`-Zeile, Datum unverändert.
- **Konflikte dabei aufgelöst:**
  - `docs/PLAN.md` nennt jetzt alle vier Mockup-Links: Figma-Team-Datei, älterer Entwurf in Noahs Drafts, klickbare Browser-Version, Mockup v2.
  - In dieser Datei bleiben beide Einträge erhalten (11.12. Kurzdoku, 05.12. UI-Mockup).
  - `mrspock222.md` ist unverändert der Stand von `origin/dev`.

**Offen:**
- Auf dem Linux-Rechner steht `git config --global user.email` noch auf einer privaten Adresse. Die Commits dieser Session wurden nur per Einzelbefehl mit der noreply-Adresse erstellt. Noah muss die Einstellung dort noch umstellen.
- Die GitHub CLI (`gh`) ist auf dem Linux-Rechner nicht installiert. Wer arbeitet, wurde über `git config user.name` bestimmt.

## 2026-12-11 – Kurzdoku für Abgabe Teil 1 (Word)

- **Kurzdoku** als `docs/Kurzdoku_Teil1.docx` erstellt: zunächst 4 Seiten A4, Abschnitt 1 „Projektidee“ (Thema, Idee, Zielgruppe, Funktionen, Abgrenzung, typischer Ablauf) und Abschnitt 2 „Das Mock-Up“ (Bausteine und Farben, dann je Screen ein Screenshot mit Beschreibung: Start / Import, Editor, Export-Dialog).
- **Ohne Technik.** Die Aufgabenstellung verlangt für Mock-Up und Kurzdoku ausdrücklich „KEINE TECHNIK“ und höchstens 3–4 Seiten. Tech-Stack, Architektur, Datenmodell, Zeitplan und Risiken stehen deshalb nicht in der Kurzdoku. Das weicht bewusst von der Gliederung in `docs/PLAN.md`, Abschnitt 8, ab, die noch Architektur und Tech-Stack vorsah.
- **Screenshots** stammen aus der Figma-Datei „VRM-Animationseditor – UI-Mockup“ (https://www.figma.com/design/a7t2Oq0KUqKs4wHZmGV0rY), Stand 11.12.2026. Diese Datei ist seit dem 11.12. auch oben in `docs/PLAN.md` verlinkt (der Link stammt aus dem Commit vom 05.12., der erst jetzt gepusht wurde); gegenüber dem älteren Entwurf enthält sie zusätzlich einen Frame „Komponenten“ (Icons, Button, Baum-Eintrag, Rotations-Slider, Checkbox, Keyframe-Raute, Projekt-Karte).
- **Technische Hinweise aus dem Mock-Up entfernt** (in Figma, auf Wunsch von Noah): die Fußnote „Projekte liegen auf dem Server (REST-API) …“ auf der Startseite, die Quaternion-Zeile und der technische Knochenname `rightUpperArm` in der Parameter-Leiste (Editor und Export-Screen). Im Export-Dialog heißt es statt „Läuft mit three-vrm und VRM-fähigen Apps“ jetzt „Läuft in VRM-fähigen Apps“; der Dialog wurde danach wieder vertikal zentriert. Der Stand davor ist in der Figma-Versionshistorie als „Vor dem Entfernen der technischen Hinweise“ gesichert. Die Screenshots in der Kurzdoku zeigen den bereinigten Stand.
- Die Word-Datei wurde per Skript erzeugt (python-docx), das Skript liegt nicht im Repo. Änderungen direkt in Word vornehmen.
- **Commits ohne Claude als Co-Autor.** Noah will keine `Co-Authored-By`-Zeile für Claude. Die Zeile wurde aus dem ersten Kurzdoku-Commit entfernt. Kurz danach hat @MrSpock222 die gesamte Historie von `dev` umgeschrieben (siehe `mrspock222.md`, 11.12.); die Kurzdoku-Commits heißen seitdem `7252b06` und `43ffe86`.
- **Von Noah in Word überarbeitet.** Noah hat den Text gekürzt; die Kurzdoku hat jetzt 3 Seiten. Gestrichen sind unter anderem der Absatz „Bausteine und Farben“, die Beschreibung zu Screen 1, „Zusammenspiel der Bereiche“ und die Einzelheiten zum Export-Dialog. Die Tabelle der Editor-Bereiche ist geblieben.
- **Keine Personennamen in den Datei-Metadaten.** Word hatte beim Speichern den Namen des Word-Kontos als „Zuletzt geändert von“ eingetragen. Der Eintrag ist durch „Team VRM-Animationseditor“ ersetzt, und im Dokument ist die Word-Option „Persönliche Informationen beim Speichern entfernen“ eingeschaltet, damit der Name bei späteren Speichervorgängen nicht zurückkommt.
- **Git auf Noahs Rechner:** lokalen `dev` auf die umgeschriebene Historie gesetzt (`git reset --keep origin/dev`, Inhalt identisch). `git config --global user.email` steht jetzt auf Noahs GitHub-noreply-Adresse.

**Offen:**
- In der Kurzdoku stehen nur die Vornamen des Teams. Nachnamen und ggf. Matrikelnummern fehlen. Nur in der Abgabe-Kopie ergänzen, nicht ins öffentliche Repo committen.
- Abgabe in ILIAS (Fr., 11.12.2026, 23:59) macht das Team selbst.
- Word-Sperrdateien (`docs/~$*.docx`, `docs/~WRL*.tmp`) nicht committen. Eine `.gitignore` gibt es noch nicht.

### Hinweise für Claude

- Die Kurzdoku für Teil 1 bleibt ohne Technik (keine Frameworks, keine Architektur, kein Datenmodell) und bei höchstens 4 Seiten.
- Auch das Mock-Up bleibt ohne Technik: keine Hinweise auf Server, Schnittstellen, Bibliotheken oder interne Bezeichner in den Screens.
- In Commits von Noah (@Notschge) keine `Co-Authored-By`-Zeile für Claude anhängen.

## 2026-12-05 – UI-Mockup im Figma-Team RuediDynamics

- Neue Figma-Datei **„VRM-Animationseditor – UI-Mockup“** im Team **RuediDynamics** angelegt (nicht mehr in Noahs Drafts), damit alle im Team sie sehen. Link steht oben in `docs/PLAN.md`.
- Inhalt auf der Seite „Mockup“, alles im dunklen Editor-Look, 1440 × 900:
  - **01 Start / Import:** Dropzone für `.vrm`, Beispiel-Avatare, Liste „Zuletzt bearbeitet“ mit Projekt-Karten.
  - **02 Editor:** Layout wie in `docs/PLAN.md` Abschnitt 5: oben Werkzeugleiste, links Skelett-Baum und Pose-Bibliothek, Mitte 3D-Ansicht mit Rotations-Gizmo am gewählten Knochen, rechts Parameter (Rotation X/Y/Z, Position nur Hüfte, Optionen, Keyframe), unten Timeline mit Spuren pro Knochen, Keyframe-Rauten und Abspielkopf.
  - **03 Export-Dialog:** Format (VRMA empfohlen, GLB, `.vanim`, Video als Kann-Feature), Bereich, Dateiname, Optionen.
  - **Komponenten** (unter den Screens): Icons, Button, Baum-Eintrag, Rotations-Slider, Checkbox, Keyframe-Raute, Projekt-Karte. Farben liegen als Variablen in der Sammlung „VRM Editor / Farben“.
- Der Avatar in der 3D-Ansicht ist nur eine Platzhalter-Figur, kein echter VRM-Render.

**Offen:**
- Im Figma-Team RuediDynamics hat Noah nur einen **View-Seat**, ist aber Admin. Das Anlegen und Bearbeiten hat trotzdem funktioniert. Ob die anderen bearbeiten können, hängt von ihren Seats ab.
- Die Slider-Griffe stehen bei X/Y/Z an derselben Stelle, weil sich Positionen in Komponenten-Instanzen nicht überschreiben lassen.
- Der ältere Entwurf in Noahs Drafts bleibt bestehen. Ob er gelöscht wird, entscheidet Noah.

## 2026-12-04 – Projektplan und Mockup (Entwurf für Abgabe Teil 1)

- **Projektplan** als `docs/PLAN.md` angelegt: Vorgehen, Muss-/Soll-Anforderungen, Tech-Stack-Vorschlag, Datenmodell-Skizze, REST-API-Skizze, Oberfläche, Arbeitsteilung, Zeitplan bis 20.01.2027, Gliederung der Kurzdoku, Risiken. Alles darin ist ein **Vorschlag**, nichts davon ist im Team beschlossen.
- **Webapplikation** ausdrücklich festgehalten (Abschnitt 1a): läuft im Browser über eine URL, Single-Page-App plus schlankes Backend mit REST-API (Vorschlag: Node.js + Express/Fastify, SQLite). Grund: Das Modul heißt „Webapplikationen“, Speichern/Laden soll geräteunabhängig funktionieren. Rückfalloption ohne Backend steht im Plan.
- **Mockup** mit drei Screens erstellt: Start/Import, Editor, Export-Dialog.
  - Editor-Layout auf Wunsch von Noah: links Hierarchie (Skelett, Pose-Bibliothek), Mitte 3D-Ansicht, **rechts eine feste Parameter-Leiste** (Rotation X/Y/Z, Position nur Hüfte, Optionen), **unten nur Timeline und Keyframe-Werkzeuge** (Abspielen, Keyframe setzen/löschen/springen, Interpolation).
  - Figma-Datei „VRM-Animationseditor – Mockup“ in Noahs Figma-Drafts (Link in `docs/PLAN.md`). Die Screens sind einfache Ebenen ohne Komponenten/Variablen und nicht klickbar.
  - Zusätzlich eine klickbare Browser-Version als Claude-Artifact (Link in `docs/PLAN.md`).

**Offen:**
- Figma-Datei und Artifact sind noch privat. Zum Mitarbeiten muss Noah sie teilen.
- Im Team zu entscheiden: React oder Svelte, Backend ja/nein (Vorgabe des Moduls klären), Benutzerkonten nötig?, Rollenverteilung, ob `.vrma`-Export Pflicht wird.
