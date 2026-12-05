# Team-Notizen: Noah (@Notschge)

Was in den Claude-Sessions von @Notschge eingerichtet und festgelegt wurde. Neueste Einträge stehen oben. Die Regeln für diese Dateien stehen in `CLAUDE.md`.

## 2026-12-11 – Kurzdoku für Abgabe Teil 1 (Word)

- **Kurzdoku** als `docs/Kurzdoku_Teil1.docx` erstellt: zunächst 4 Seiten A4, Abschnitt 1 „Projektidee“ (Thema, Idee, Zielgruppe, Funktionen, Abgrenzung, typischer Ablauf) und Abschnitt 2 „Das Mock-Up“ (Bausteine und Farben, dann je Screen ein Screenshot mit Beschreibung: Start / Import, Editor, Export-Dialog).
- **Ohne Technik.** Die Aufgabenstellung verlangt für Mock-Up und Kurzdoku ausdrücklich „KEINE TECHNIK“ und höchstens 3–4 Seiten. Tech-Stack, Architektur, Datenmodell, Zeitplan und Risiken stehen deshalb nicht in der Kurzdoku. Das weicht bewusst von der Gliederung in `docs/PLAN.md`, Abschnitt 8, ab, die noch Architektur und Tech-Stack vorsah.
- **Screenshots** stammen aus der Figma-Datei „VRM-Animationseditor – UI-Mockup“ (https://www.figma.com/design/a7t2Oq0KUqKs4wHZmGV0rY), Stand 11.12.2026. Das ist eine andere Datei als die in `docs/PLAN.md` verlinkte; sie enthält zusätzlich einen Frame „Komponenten“ (Icons, Button, Baum-Eintrag, Rotations-Slider, Checkbox, Keyframe-Raute, Projekt-Karte).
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
