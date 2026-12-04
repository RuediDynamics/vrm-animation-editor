# Team-Notizen: Noah (@Notschge)

Was in den Claude-Sessions von @Notschge eingerichtet und festgelegt wurde. Neueste Einträge stehen oben. Die Regeln für diese Dateien stehen in `CLAUDE.md`.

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
