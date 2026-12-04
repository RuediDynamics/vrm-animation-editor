# Team-Notizen: Niklas (@MrSpock222)

Was in den Claude-Sessions von @MrSpock222 eingerichtet und festgelegt wurde. Neueste Einträge stehen oben. Die Regeln für diese Dateien stehen in `CLAUDE.md`.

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
