# JClient Projektplan

## Ziele
- Moderner Minecraft PvP- und Utility-Client mit integriertem Launcher.
- Fokus auf Flüssigkeit, Neon-Design und One-Click-Mod/Resource-Pack-Installation.
- Support für Windows, Online-Marktplatz ohne Benutzerkonto, monolithisches Backend.

## Technologie-Stack
- **Launcher:** Tauri + React/TypeScript (Rust Backend, leichte Desktop-App)
- **In-Game Client:** Java + Fabric API (Performance-Optimierung, Mod-Support)
- **Backend:** Monolithisches Service (Node.js/Express oder Spring Boot) für Friend-System & Update-Check
- **OS:** Windows (offiziell unterstützt)

## Architekturdetails
### Launcher UI & Animationen
- Deep Dark Mode Theme mit anpassbaren Neon-Akzenten.
- Fluid-Animationen: Slide-In-Menus, Hover-Scale-Effekte, dynamische Spinner.
- Hintergrund: Langsam panender Minecraft-Landschaft mit Shader-Unterstützung + Frosted-Glass-Effekt.
- 3D-Skin-Preview auf Dashboard zur Vorschau von Cosmetics.

### One-Click Installer (Mod/Resource-Pack/Shader Marketplace)
- Einsehbarer Markt mit Thumbnails, Kurzbeschreibungen und Kompatibilitätsprüfungen.
- Automatischer Download & Installation in korrekte Minecraft-Verzeichnisse:
  1. ZIP-Datei herunterladen → temporäres Entpacken.
  2. Prüfen von `fabric.mod.json` / Resource-Pack-Metadata.
  3. Verschieben in `mods/`, `resourcepacks/` bzw. `shaderpacks/`.
  4. Aufräumen temporärer Dateien.
  5. Optional: Update-Check gegen Remote-Repository.

### In-Game GUI & Module
- Drag‑&‑Drop HUD-Editor.
- Module: Keystrokes, CPS-Counter, FPS, Ping, Potion‑Status, Armor‑Status, ToggleSprint, Zoom.
- Performance‑Optimierung: FPS-Boost, Memory-Management, schnelles World‑Loading.
- Freundesystem: In‑Session Overlay‑Chat, cross‑Server Kompatibilität, persistent via Backend.

### Backend Service
- Monolithisch für einfache Bereitstellung.
- Endpunkte:Friend‑Lookup, Marketplace‑Updates, Auth‑Check (optional).
- Deployment: Docker‑Image, leicht in Cloud (z. B. Azure) zu starten.

## Implementierungsphasen
1. **Launcher UI** – Grundgerüst, Theme, Animationen, 3D‑Skin‑Preview.
2. **Marketplace** – UI, Download/Install Logik, Kompatibilitätsprüfungen.
3. **Launcher Core** – One‑Click‑Installations‑Engine, Update‑Mechanismus.
4. **In‑Game Client** – Module‑Framework, HUD‑Editor, Performance‑Optimierungen.
5. **Backend Service** – Friend‑System, API‑Endpunkte, Deployment.
6. **Tests & Optimierung** – Integration, Stress‑Tests, Bug‑Fixes.

## Risiken & Maßnahmen
- **Performance‑Bottlenecks:** Frühzeitige Benchmarks, GPU‑Optimierung für Animationen.
- **Kompatibilitäts‑Probleme:** Umfassende Mod‑Metadata‑Prüfung, Fallback‑Installation.
- **Backend‑Ausfälle:** Redundante Server‑Standorte, Graceful‑Degradation.

## Offene Fragen
- Welche zusätzlichen Module sollen im ersten Release enthalten sein?
- Soll das Backend SSL/TLS-Zertifikatenutzen für sichere Kommunikation?