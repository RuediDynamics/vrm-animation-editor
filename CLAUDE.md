# VRM-Animationseditor

Uni-Projekt im Modul Webapplikationen (WiSe 2026/27), 3er-Team. Aufgabe und Termine stehen in `README.md`.

## Team-Dateien: was jede Person mit Claude eingerichtet hat

Jedes Teammitglied hat eine eigene Datei unter `.claude/team/`. Darin steht, was in den eigenen Claude-Sessions eingerichtet, eingestellt und festgelegt wurde: Einstellungen, Regeln, Konventionen, Entscheidungen mit Begründung und offene Punkte.

| Person | GitHub | Datei |
|---|---|---|
| Niklas | @MrSpock222 | `.claude/team/mrspock222.md` |
| Niklas | @niklas7986 | `.claude/team/niklas7986.md` |
| Noah | @Notschge | `.claude/team/notschge.md` |

Alle Team-Dateien werden hier eingebunden und sind damit in jeder Session geladen:

@.claude/team/mrspock222.md
@.claude/team/niklas7986.md
@.claude/team/notschge.md

### Regeln für Claude

1. **Alle Team-Dateien auslesen.** Zu Beginn der Session `git fetch` ausführen. Gibt es auf `origin/dev` neuere Versionen der Team-Dateien, diese lesen (`git show origin/dev:.claude/team/<datei>`), bevor du etwas einrichtest oder entscheidest. Die Abschnitte „Hinweise für Claude“ gelten aus **allen** Dateien für alle.
2. **Herausfinden, wer gerade arbeitet:** `gh api user --jq .login`, als Fallback `git config user.name`. Passt der Login zu niemandem in der Tabelle, nachfragen.
3. **Nur die eigene Datei bearbeiten.** Nach jeder abgeschlossenen Aufgabe in der Datei der Person, die gerade arbeitet, einen Eintrag anlegen oder aktualisieren. Er hält fest, was eingerichtet oder festgelegt wurde, warum, und was offen ist. Neueste Einträge kommen oben hin, die Überschrift lautet `## JJJJ-MM-TT – Thema`. Nur Fakten aufnehmen, nichts erfinden. Die Dateien der anderen nicht ändern, dann gibt es keine Merge-Konflikte.
4. **Widersprüche melden.** Widerspricht eine Aufgabe einer Regel oder Entscheidung aus einer Team-Datei, darauf hinweisen, bevor du weitermachst.
5. **Committen und pushen.** Die Änderung an der eigenen Datei committen und pushen, nie direkt auf `main`. Am schnellsten sehen die anderen sie, wenn sie auf `dev` landet. Das Repo ist **öffentlich**: keine Secrets, Tokens, E-Mail-Adressen oder privaten Daten in die Dateien schreiben.
6. **Neues Teammitglied:** Zeile in die Tabelle oben eintragen, Datei unter `.claude/team/` anlegen und den `@`-Import ergänzen.
