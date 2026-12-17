# Team-Notizen: Niklas (@MrSpock222)

Was in den Claude-Sessions von @MrSpock222 eingerichtet und festgelegt wurde. Neueste Einträge stehen oben. Die Regeln für diese Dateien stehen in `CLAUDE.md`.

## 2026-12-17 – Avatar im Editor anzeigen (PR #6)

**Warum:** Niklas wollte für den 18.12. etwas zeigen können. Bisher stand im Editor nur der Dateiname, der Viewport war noch nicht eingebaut.

**Was gebaut wurde** (Branch `feat/editor-viewport`, PR nach `dev`: https://github.com/RuediDynamics/vrm-animation-editor/pull/6):
- Store: `loadAvatar(file)` lädt mit `loadVrm`, `openAvatarFile` ruft es auf. Dazu `avatarStatus` und `avatarError` für Lade- und Fehlerhinweise.
- `setAvatar`, `newProject` und `close` geben alte Avatare mit `disposeVrm` frei (Punkt 3 aus Noahs Review von #3). Überholte Ladevorgänge werden verworfen und freigegeben.
- Knochenliste immer von der Hüfte nach außen sortiert (`VRMHumanBoneList`). Vorher hing die Reihenfolge von der Datei ab.
- Editor-Seite: `<Viewport vrm={editor.vrm} />` statt Platzhalter, Hinweis beim Laden und bei Fehlern.
- 9 neue Tests mit gemocktem `loadVrm`, 22 insgesamt. Im Browser mit AliciaSolid und Seed-san durchgeklickt.
- Dabei Noahs Dateien (Store, Editor-Seite) geändert. Darauf im PR hingewiesen. Die vorläufigen Typen im Store bleiben bei Noah.

**Zum Zeigen:** `cd client`, `npm run dev`, dann http://localhost:5173. Beispielmodelle liegen bei Niklas lokal in `client/static/dev-models/` (nicht im Repo, stehen in `.git/info/exclude`).

**Stand:** Noah hat PR #6 freigegeben und am 17.12. gemergt. Auf `dev` laufen danach `npm run check` und alle 22 Tests fehlerfrei.

**Offen:**
- Die gemergten Branches `feat/layout`, `feat/dropzone`, `feat/animation-types` und `feat/editor-viewport` liegen noch auf GitHub. Claude durfte sie nicht löschen, das muss jemand von Hand machen.

### Hinweise für Claude

- Läuft der Vite-Entwicklungsserver, während mehrere Edits schnell nacheinander in dieselbe Datei gehen, kann er eine halb alte Fassung ausliefern. Vor einem Browser-Test nach solchen Edits den Server neu starten.
- Am 17.12. stand nach dem Merge von #6 auf Niklas' PC der Branch `dev` schon auf dem Merge-Commit, die Dateien aber noch auf dem alten Stand. `git status` zeigte deshalb gestagte Änderungen, die #6 rückgängig gemacht hätten. Solche Änderungen nicht committen. Erst prüfen, ob sie genau dem alten Commit entsprechen (`git diff --cached --quiet <alter Commit>`), dann mit `git restore --staged --worktree --source=HEAD -- <Dateien>` zurücksetzen.

## 2026-12-17 – Review-Feedback zu PR #3 umgesetzt, Drag & Drop nach dev (PR #5)

**PR #3 (Viewport):** Noah hat freigegeben und vier Anmerkungen gemacht. Umgesetzt in Commit `4c311c0` auf `feat/viewport`:
- Import-Beispiel in der PR-Beschreibung auf `#lib/vrm/loadVrm.js` korrigiert (ohne `.js` scheitert `svelte-check`).
- Kommentare, Testnamen, Fehlermeldungen von `loadVrm` und `aria-label` auf Englisch umgestellt.
- `renderer.forceContextLoss()` nach `renderer.dispose()` ergänzt, damit sich beim Wechseln zwischen Projekten keine WebGL-Kontexte ansammeln.
- `disposeVrm` im Store baut Noah beim Zusammenstecken ein.

**Sprache im Code:** Niklas folgt Noahs Vorschlag: Code und Oberfläche englisch, Doku und Team-Dateien deutsch. @niklas7986 hat PR #4 ebenfalls schon auf englische Kommentare umgestellt.

**PR #5 (Drag & Drop nach `dev`):** #2 wurde in `feat/layout` gemergt, nachdem #1 schon auf `dev` war. GitHub hatte #2 noch nicht auf `dev` umgestellt, deshalb fehlte Noahs Commit `07c46d2` auf `dev`. PR #5 (`feat/dropzone` → `dev`) holt ihn unverändert nach: https://github.com/RuediDynamics/vrm-animation-editor/pull/5

**Offen:**
- PR #3, #4 und #5 mergen. Danach `feat/layout` und `feat/dropzone` löschen.
- Zusammenstecken (Viewport in den Editor, Laden aus `editor.avatarFile`, `disposeVrm` im Store).

### Hinweise für Claude

- Gestapelte PRs (Ziel ist ein anderer Feature-Branch) erst mergen, wenn der PR darunter gemergt **und** sein Branch gelöscht ist und GitHub das Ziel auf `dev` umgestellt hat. Sonst landet der Inhalt nur im alten Branch.
- Code, Kommentare, Testnamen, Oberflächentexte und Commit-Nachrichten auf Englisch. Doku, Team-Dateien und PR-Beschreibungen dürfen deutsch sein.

## 2026-12-17 – 3D-Ansicht: loadVrm und Viewport (PR #3)

**Was:** Erster Teil von Rolle A auf Branch `feat/viewport`, Pull Request nach `dev`: https://github.com/RuediDynamics/vrm-animation-editor/pull/3
- `client/src/lib/vrm/loadVrm.ts`: `loadVrm` für VRM 0.x und 1.0, VRM 0.x wird zur Kamera gedreht, `VrmLoadError` mit Meldung zum Anzeigen, `disposeVrm` zum Freigeben. Dazu 3 Tests in `loadVrm.spec.ts`.
- `client/src/lib/viewer/Viewport.svelte`: Szene, Licht, Bodenraster, `OrbitControls`, Größenanpassung, Render-Loop mit `vrm.update(delta)`, Kamera rahmt den Avatar ein. Props `vrm` und `onframe(delta)`.
- Im Browser getestet mit Seed-san (VRM 1.0) und AliciaSolid (VRM 0.51).

**Gelernt:**
- In dieser SvelteKit-Version gibt es `$lib` nicht mehr, Imports heißen `#lib/...`.
- Ein VRM in Svelte mit `$state.raw` halten, nicht mit `$state` (Proxys vertragen sich nicht mit Three.js).

**Offen:**
- Review des PRs durch Noah oder @niklas7986.
- Die Rückseite des Avatars ist recht dunkel. Für das helle Studio aus Mockup v2 später ein Licht von hinten ergänzen.
- Auf Niklas' PC gibt es eine lokale Testseite `client/src/routes/dev-viewport/` mit Beispielmodellen in `client/static/dev-models/`. Beides steht in `.git/info/exclude` und kommt nicht ins Repo.

### Hinweise für Claude

- Imports in `client/` mit `#lib/...`, nicht `$lib/...`.
- Three.js- und VRM-Objekte in Svelte-Komponenten mit `$state.raw` halten.

## 2026-12-17 – Rollen verteilt und Plan für Iteration 1

**Warum:** Die Rollenverteilung war offen. Niklas hat Claude gebeten, einen Plan zu machen und die Rollen zuzuweisen.

**Was festgelegt wurde** (in `docs/PLAN.md`, Abschnitt 6 und „Entschieden“):
- A – 3D-Ansicht und Export: @MrSpock222
- B – Animation (Datenmodell, Interpolation, Playback, Timeline): @niklas7986
- C – App-Rahmen (Layout, Routing, Store, Undo/Redo, Speichern/Laden, Deployment, ggf. Backend): Noah (@Notschge)
- Der Export ist von C zu A gewandert, weil er auf Three.js und three-vrm aufsetzt.
- Schnittstellen als Vertrag: `Pose`-Typ in `client/src/lib/animation/types.ts` (legt B an), `sampleAt` (B), `applyPose`/`readPose` (A), zentraler Store (C).
- Arbeitsweise: Code auf eigenem Branch von `dev`, Pull Request nach `dev`; Doku und Team-Dateien weiter direkt auf `dev`.
- Aufgabentabelle für Iteration 1 (bis 20.12.) mit Aufwandsschätzung und Ausblick für Iteration 2–4 je Rolle.

**Offen:**
- Noah und @niklas7986 müssen die Verteilung bestätigen. Wer tauschen will, ändert die Tabelle in `docs/PLAN.md`.
- Noah soll `src/lib/vitest-examples/` erst löschen, wenn der erste Test von B auf `dev` ist.

## 2026-12-17 – Noahs SvelteKit-Projekt geprüft, .gitattributes, Node 26

**Warum:** Beim Prüfen von Noahs Commits (SvelteKit-Projekt in `client/`) liefen Typcheck, Tests und Build durch, aber unter Windows gab es zwei Probleme:
- `npm ci` brach mit Node 25.9 ab: Vitest 5 verlangt Node 22, 24 oder ab 26, und `client/.npmrc` setzt `engine-strict=true`.
- `npm run lint` scheiterte an Prettier, weil Git unter Windows mit `core.autocrlf=true` CRLF auscheckt und Prettier LF erwartet. Im Repo selbst stehen LF.

**Was gemacht wurde:**
- `.gitattributes` im Repo-Root angelegt: `* text=auto eol=lf`, Binärdateien (`.docx`, `.pdf`, Bilder, `.vrm`, `.vrma`, `.glb`, Schriften) als `binary`. Damit checkt Git auf allen Rechnern LF aus. Im Repo selbst musste keine Datei umgewandelt werden.
- Auf Niklas' Windows-PC Node.js per winget von 25.9.0 auf 26.12.1 aktualisiert und npm global auf 12.2.3 (liegt unter `%APPDATA%\npm`).
- Danach in `client/` ohne Workarounds geprüft: `npm ci`, `npm run check`, `npm run lint`, `npm test` und `npm run build` laufen fehlerfrei durch.

**Offen:**
- Wer schon ausgecheckt hat, bekommt LF erst nach einem frischen Auschecken (bei sauberem Arbeitsstand: `git rm -q --cached -r . && git reset -q --hard`).
- Vorschlag: Node-Version in `client/package.json` (`engines`) oder einer `.nvmrc` festhalten, damit alle Node 24 oder 26 nutzen.
- Aus Noahs Projekt noch übrig: Warnung `adapter_fallback_overwrites` (`prerender = true` in `+layout.ts` streichen), Reste der Vorlage (Startseite, `src/lib/vitest-examples/`, `client/README.md`).

## 2026-12-17 – .gitignore angelegt

**Warum:** Bisher gab es keine `.gitignore`. Der Ordner `.idea/` von JetBrains tauchte als neue Datei in `git status` auf, und Noah hatte in seiner Datei offen gelassen, dass Word-Sperrdateien nicht committet werden sollen.

**Was drin ist:** Standard-Einträge für den beschlossenen Stack und die Arbeitsumgebung:
- SvelteKit/Node: `node_modules/`, `.svelte-kit/`, `build/`, `dist/`, Logs von npm/yarn/pnpm.
- Rust: `target/`.
- `.env` und `.env.*` (außer `.env.example`), weil das Repo öffentlich ist.
- `.claude/settings.local.json` (persönliche Claude-Einstellungen). `.claude/settings.json` bleibt im Repo.
- IDEs: `.idea/` komplett, `.vscode/` außer `extensions.json` und `settings.json`.
- Betriebssysteme: `.DS_Store`, `Thumbs.db`, `Desktop.ini`.
- Office-Sperrdateien: `~$*`, `~WRL*.tmp`.

**Offen:** Kommt ein Build-Werkzeug mit eigenen Ausgabeordnern dazu, die `.gitignore` ergänzen.

## 2026-12-11 – Mockup v2 in Figma (Vorschlag)

**Warum:** Niklas wollte ein schöneres Mockup, das nicht nach KI-Vorlage aussieht. Das alte Mockup bleibt unverändert, v2 ist ein zusätzlicher Vorschlag.

**Wo:** Figma-Datei „VRM-Animationseditor – Mockup v2“ im Figma-Team RuediDynamics: https://www.figma.com/design/xBIyqjnwHZILcPjm1BSBjI (auch in `docs/PLAN.md` verlinkt). Seite „Mockup v2“ mit den Frames „Start“, „Editor“, „Export-Dialog“ und darunter „Bausteine“.

**Was drin ist:**
- Gleiche Aufteilung wie das alte Mockup (links Skelett und Posen, Mitte 3D-Ansicht, rechts Parameter, unten Timeline), damit Noahs Layout-Entscheidung gilt.
- Eigene Gestaltung statt dunklem Standard-Look:
  - helle Oberfläche
  - 3D-Ansicht als helles Fotostudio
  - Schrift M PLUS 1
  - Farben wie Arbeitsmaterial beim Zeichentrick: Graphit, Blaustift für Skelett und Auswahl, Rotstift für den Abspielkopf
- Das auffälligste Element ist die Timeline im Stil eines Timing-Sheets aus der Trickfilmproduktion:
  - nummerierte Keyframes
  - Striche für die Zwischenbilder, deren Abstände den Übergang zeigen: dicht an den Keyframes = weich, gleichmäßig = linear
- Drehung pro Achse mit kleinen Drehrädern statt Schiebereglern.
- Start-Screen als „Bühne“ zum Hineinziehen des Avatars, zuletzt bearbeitete Projekte als Liste mit kleiner Keyframe-Spur.
- Ohne technische Hinweise (keine Server, Schnittstellen, Bibliotheken), wie in Noahs Hinweisen verlangt.
- Farben als Figma-Variablen (Sammlung „Farben“), Textstile und Bausteine (Icons, Buttons, Checkbox, Radio, Keyframe-Marken, Logo) als Komponenten.
- Das Avatar-Bild in der 3D-Ansicht ist mit Figma-KI erzeugt (kein echtes VRM-Modell). Dafür wurden Figma-KI-Credits verbraucht.

**Offen:**
- Im Team entscheiden, ob v2 oder das alte Mockup weiterverfolgt wird. Die Kurzdoku (`docs/Kurzdoku_Teil1.docx`) zeigt die Screenshots des alten Mockups.
- v2 ist nicht klickbar (kein Prototyp).

### Hinweise für Claude

- Halbtransparente Farben in dieser Figma-Datei über die Ebenen-Deckkraft lösen, nicht über die Deckkraft einer an eine Variable gebundenen Farbe. Die geht beim Binden verloren.

## 2026-12-11 – Claude raus aus den Contributors, keine privaten Mails in Commits

**Warum:** Auf GitHub stand „claude“ in der Contributors-Liste des Repos. Grund waren `Co-Authored-By: Claude …`-Zeilen in 7 Commits auf `dev` und der Merge-Commit „Merge main into dev“, dessen Autor Claude war. Niklas will Claude dort nicht haben. Außerdem standen in den Commits seit dem 04.12. die privaten E-Mail-Adressen von Niklas und Noah. Das widerspricht der Regel, dass im öffentlichen Repo keine privaten Daten stehen.

**Was gemacht wurde:**
- Historie von `dev` ab „Merge main into dev“ umgeschrieben (9 Commits) und per Force-Push hochgeladen:
  - `Co-Authored-By`-Zeilen für Claude und `Claude-Session`-Zeilen aus allen Commit-Nachrichten entfernt.
  - Autor des Merge-Commits von Claude auf @MrSpock222 geändert.
  - E-Mail-Adressen durch die GitHub-noreply-Adressen von @MrSpock222 und @Notschge ersetzt. GitHub ordnet die Commits weiter den richtigen Konten zu.
  - Inhalt, Datum und Reihenfolge der Commits sind unverändert. `main` ist nicht betroffen.
- **Projekt-Einstellung** `.claude/settings.json` angelegt: `attribution` mit leerem `commit` und `pr` und `sessionUrl: false`. Claude Code hängt damit bei allen im Team keine Co-Author-Zeile, keinen PR-Hinweis und keinen Session-Link mehr an.
- Auf Niklas' Mac die Git-E-Mail auf die noreply-Adresse gestellt, für dieses Repo und global (`git config user.email` und `git config --global user.email`).

**Wer `dev` vor dem 11.12. gezogen hat:** Den lokalen Stand mit `git pull --rebase` angleichen, **nicht** mit einem normalen `git pull`. Ein normaler Pull würde die alten Commits wieder hineinmergen, und mit dem nächsten Push wären Claude und die privaten Adressen zurück.

**Offen:**
- Noah und @niklas7986 müssen ihren lokalen Stand wie oben angleichen.
- Contributors-Liste in der Seitenleiste: Sie zeigte Claude nach dem Push zunächst noch an, obwohl die REST-API (`/contributors`) und der Insights-Graph schon stimmten. Die Seitenleiste zählt Co-Autoren mit und nutzt zwischengespeicherte Daten von GitHub. Den Standard-Branch kurz auf `main` und zurück auf `dev` zu stellen, hat daran nichts geändert. Am selben Tag (11.12.) etwas später war Claude in Niklas' eingeloggter Ansicht verschwunden. Ohne Login wurde Claude zu dem Zeitpunkt noch angezeigt; das sollte sich von selbst erledigen. Steht Claude in ein bis zwei Tagen ohne Login immer noch dort, beim GitHub-Support darum bitten, die Contributors-Daten neu berechnen zu lassen.
- Damit neue Commits keine privaten Adressen enthalten, sollte jeder in GitHub unter Settings → Emails „Keep my email addresses private“ und „Block command line pushes that expose my email“ einschalten und `git config user.email` auf die eigene noreply-Adresse setzen.
- Die alten Commits sind auf GitHub über ihre Hashes noch eine Weile direkt abrufbar, bis GitHub sie aufräumt.

### Hinweise für Claude

- **Claude ist kein Co-Autor.** Keine `Co-Authored-By`-Zeile für Claude, keine `Claude-Session`-Zeile, kein „Generated with Claude Code“ in PRs. Das gilt für alle Commits und PRs in diesem Repo, egal wer arbeitet. Commits laufen immer unter dem Namen der Person, nie unter „Claude“.
- Vor dem Committen prüfen, dass `git config user.email` eine GitHub-noreply-Adresse ist, keine private. Sonst nachfragen.
- Wenn `dev` per Force-Push umgeschrieben wurde: lokal mit `git pull --rebase` angleichen, nie mit normalem `git pull`.

## 2026-12-04 – Tech-Stack: SvelteKit, Rust und Axum

- **Im Team entschieden:** Das Frontend wird mit **Svelte** gebaut. Ein Backend, falls wir eins brauchen, wird in **Rust** mit dem Framework **Axum** geschrieben.
- **Backend ja oder nein:** Das entscheidet das Team erst beim Programmieren.
- **SvelteKit statt reinem Svelte:** Niklas hat Claude die Wahl überlassen. Claude hat **SvelteKit im SPA-Modus** gewählt (`adapter-static` mit Fallback-Seite, `ssr = false`). Gründe:
  - SvelteKit ist der offizielle Weg des Svelte-Teams und bringt das Routing mit, das wir für `/` und `/projects/:id` brauchen. Für reines Svelte gibt es nur Router von Drittanbietern.
  - Der Build besteht aus statischen Dateien. Gibt es ein Backend, liefert Axum sie aus. Gibt es keins, laufen sie auf jedem statischen Hosting (z. B. GitHub Pages). Die offene Backend-Frage blockiert das Frontend also nicht.
  - Ohne SSR läuft alles im Browser. Das passt zu Three.js, das WebGL und damit den Browser braucht.
- In `docs/PLAN.md` eingetragen: neuer Abschnitt „Entschieden“ oben, Tech-Stack-Tabelle angepasst (UI, Zustand, Routing, Backend, Deployment), Iteration 1 im Zeitplan angepasst. Der bisherige Vorschlag Node.js + Express/Fastify ist damit ersetzt.
- Folge für das Datenmodell: Gibt es ein Backend, existiert es in Rust und in TypeScript. Im Plan steht als Vorschlag, die TS-Typen aus den Rust-Structs zu generieren (`ts-rs`).

**Offen:**
- Backend ja oder nein (wird beim Programmieren entschieden).
- Weiter offen aus `docs/PLAN.md`: Rollenverteilung, Benutzerkonten, ob `.vrma`-Export Pflicht wird.

### Hinweise für Claude

- Frontend-Code mit SvelteKit im SPA-Modus schreiben (`adapter-static`, `ssr = false`), nicht in React. Keine Server-Funktionen von SvelteKit nutzen (`+page.server.ts`, `+server.ts`, Form Actions), denn ein Backend wäre Rust mit Axum.
- Backend-Code nur in Rust mit Axum, nicht in Node.js. Ein Backend erst anlegen, wenn das Team sich dafür entschieden hat.

## 2026-12-04 – Team-Dateien und CLAUDE.md

- `CLAUDE.md` im Repo-Root angelegt. Claude lädt sie in jeder Session automatisch.
- Konvention festgelegt: Jedes Teammitglied hat eine eigene Datei unter `.claude/team/<github-login>.md`. Claude liest in jeder Session alle Team-Dateien und aktualisiert nur die Datei der Person, die gerade arbeitet. Die Details stehen in `CLAUDE.md`.
- Leere Dateien für @niklas7986 und @Notschge angelegt.

## 2026-12-04 – Repo-Setup & Branch-Regeln

Repo: [RuediDynamics/vrm-animation-editor](https://github.com/RuediDynamics/vrm-animation-editor)

### Kurzfassung

- **`dev` ist der Standard-Branch.** Klone, neue Branches und PRs starten automatisch von `dev`.
- **`main` ist geschützt.** Änderungen kommen nur per Pull Request rein, und eine andere Person aus dem Team muss zustimmen.
- **Das Repo ist öffentlich.** Grund steht weiter unten.

### Branches

| Branch | Rolle | Schutz |
|---|---|---|
| `dev` | Standard-Branch, hier wird entwickelt | keiner, direkte Pushes sind erlaubt |
| `main` | stabiler Stand | geschützt (siehe unten) |

### Regeln für `main`

| Einstellung | Wert |
|---|---|
| Pull Request vor dem Merge | Pflicht, direkte Pushes werden abgelehnt |
| Benötigte Approvals | **1** |
| Eigener PR selbst freigeben | nicht möglich (GitHub-Standard), also muss jemand anderes zustimmen |
| Neue Commits nach einem Approval | Approval verfällt, es braucht eine neue Review |
| Gilt auch für Admins | **ja**, auch @MrSpock222 und @Notschge kommen nicht drum herum |
| Force-Push | gesperrt |
| Branch löschen | gesperrt |
| Status-Checks / CI | noch keine (es gibt noch kein CI) |
| Code Owners | nicht aktiv |

#### „Menschliches Review“

- GitHub Actions darf in diesem Repo **keine PRs freigeben** (`can_approve_pull_request_reviews: false`). Das Standard-Token für Workflows hat nur Leserechte.
- Ein gültiges Approval kann also nur von einer Person mit Schreibrechten kommen.

#### So kommt etwas nach `main`

1. PR von `dev` (oder einem anderen Branch) nach `main` öffnen.
2. Ein anderes Teammitglied reviewt und klickt auf **Approve**.
3. Danach lässt sich der PR mergen. Kommen vorher noch Commits dazu, muss jemand erneut zustimmen.

### Team & Rechte

| Person | GitHub | Rolle im Repo |
|---|---|---|
| Niklas | @MrSpock222 | Admin |
| Niklas | @niklas7986 | Write |
| Noah | @Notschge | Admin |

### Warum das Repo öffentlich ist

Die Organisation `RuediDynamics` ist im **GitHub-Free-Plan**. Bei privaten Repos gibt es dort weder Branch Protection noch Rulesets, die API antwortet mit 403. Zur Wahl standen:

- Org auf **GitHub Team** upgraden (ca. 4 $ pro Person und Monat), Repo bleibt privat
- **Repo öffentlich machen**, Schutz kostenlos ← **so entschieden**

Vorher wurde die komplette Git-Historie geprüft. Sie enthielt nur die `README.md`, keine Secrets, und die Commit-Mails sind GitHub-noreply-Adressen.

**Folgen:**
- Jeder kann Code, Issues, PRs und die Historie sehen, auch andere Teams aus dem Modul.
- **Keine Secrets committen** (API-Keys, `.env`, Passwörter). Auch wenn sie später gelöscht werden, bleiben sie in der Historie öffentlich.
- **Wird das Repo wieder privat gestellt, fällt der Schutz von `main` weg**, solange die Org nicht auf Team upgegradet ist.

### Notfall: direkt an `main` ran

Ein Admin kann den Schutz kurz abschalten: GitHub → Settings → Branches → Regel für `main` bearbeiten oder löschen. **Danach wieder einschalten.** Mit der GitHub CLI geht das so:

```bash
gh api -X PUT repos/RuediDynamics/vrm-animation-editor/branches/main/protection --input - <<'EOF'
{
  "required_status_checks": null,
  "enforce_admins": true,
  "required_pull_request_reviews": {
    "required_approving_review_count": 1,
    "dismiss_stale_reviews": true,
    "require_code_owner_reviews": false,
    "require_last_push_approval": false
  },
  "restrictions": null,
  "allow_force_pushes": false,
  "allow_deletions": false,
  "required_linear_history": false,
  "required_conversation_resolution": false
}
EOF
```

### Hinweise für Claude

Gilt für alle Claude-Sessions in diesem Projekt:

- **Nie direkt auf `main` pushen und nie PRs nach `main` mergen.** `main` braucht ein menschliches Approval von einem anderen Teammitglied.
- Neue Branches von `dev` abzweigen. PRs standardmäßig gegen `dev` öffnen, es sei denn, jemand will ausdrücklich nach `main`.
- Das Repo ist **öffentlich**. Keine Secrets, Tokens, `.env`-Dateien oder privaten Daten committen.
- Branch-Schutz und Sichtbarkeit nicht ohne ausdrückliche Anweisung ändern. Wird das Repo privat gestellt, verschwindet der Schutz (Free-Plan). Vorher darauf hinweisen.
