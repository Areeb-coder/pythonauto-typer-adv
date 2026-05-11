# Graph Report - PythonAuto Typer  (2026-05-11)

## Corpus Check
- 47 files · ~11,079 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 271 nodes · 541 edges · 18 communities (11 shown, 7 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 0|Community 0]]
- [[_COMMUNITY_Community 1|Community 1]]
- [[_COMMUNITY_Community 2|Community 2]]
- [[_COMMUNITY_Community 3|Community 3]]
- [[_COMMUNITY_Community 4|Community 4]]
- [[_COMMUNITY_Community 5|Community 5]]
- [[_COMMUNITY_Community 6|Community 6]]
- [[_COMMUNITY_Community 7|Community 7]]
- [[_COMMUNITY_Community 8|Community 8]]
- [[_COMMUNITY_Community 9|Community 9]]
- [[_COMMUNITY_Community 10|Community 10]]
- [[_COMMUNITY_Community 11|Community 11]]
- [[_COMMUNITY_Community 12|Community 12]]
- [[_COMMUNITY_Community 13|Community 13]]
- [[_COMMUNITY_Community 14|Community 14]]
- [[_COMMUNITY_Community 15|Community 15]]

## God Nodes (most connected - your core abstractions)
1. `useStore` - 29 edges
2. `Button` - 14 edges
3. `Badge()` - 13 edges
4. `2. Web Dashboard` - 13 edges
5. `Card` - 12 edges
6. `cn()` - 12 edges
7. `LoggingManager` - 12 edges
8. `CardContent` - 10 edges
9. `useSocket()` - 10 edges
10. `useSocket()` - 10 edges

## Surprising Connections (you probably didn't know these)
- `ConsolePage()` --calls--> `useStore`  [EXTRACTED]
  apps/web/src/app/dashboard/console/page.tsx → apps/web/src/hooks/useStore.ts
- `DevicesPage()` --calls--> `useStore`  [EXTRACTED]
  apps/web/src/app/dashboard/devices/page.tsx → apps/web/src/hooks/useStore.ts
- `MacrosPage()` --calls--> `useStore`  [EXTRACTED]
  apps/web/src/app/dashboard/macros/page.tsx → apps/web/src/hooks/useStore.ts
- `start()` --calls--> `connectDB()`  [EXTRACTED]
  apps/backend/src/index.ts → apps/backend/src/database.ts
- `DashboardPage()` --calls--> `useStore`  [EXTRACTED]
  apps/web/src/app/dashboard/page.tsx → apps/web/src/hooks/useStore.ts

## Communities (18 total, 7 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.1
Nodes (29): suggestions, categoryData, data, typingSpeedData, data, stats, DevicesPage(), ApiResponse (+21 more)

### Community 1 - "Community 1"
Cohesion: 0.07
Nodes (21): HealthSupervisor, LOG_DIR, logger, LoggingManager, PairingManager, ServiceManager, SettingsManager, StartupManager (+13 more)

### Community 2 - "Community 2"
Cohesion: 0.08
Nodes (31): geistMono, geistSans, metadata, CommandMenu(), ControllerContent(), ControllerPage(), MobileController(), LivePanel() (+23 more)

### Community 3 - "Community 3"
Cohesion: 0.1
Nodes (18): CommandDialog(), CommandEmpty(), CommandGroup(), CommandInput(), CommandItem(), CommandList(), CommandSeparator(), CommandShortcut() (+10 more)

### Community 4 - "Community 4"
Cohesion: 0.14
Nodes (14): menuItems, Sidebar(), ConsolePage(), initialLogs, LogEntry, cn(), ScrollArea, ScrollBar (+6 more)

### Community 5 - "Community 5"
Cohesion: 0.09
Nodes (23): 1. Backend, 2. Web Dashboard, 3. Desktop Engine, Architecture, code:bash (cd apps/backend), code:block10, code:block11, code:block12 (+15 more)

### Community 7 - "Community 7"
Cohesion: 0.53
Nodes (4): DeviceInfo, PairingSession, TypingCommand, TypingOptions

### Community 9 - "Community 9"
Cohesion: 0.33
Nodes (5): Types text using pyautogui with a small delay to ensure the target window is foc, Types text using pyautogui with a small delay to ensure the target window is foc, Handle termination signals gracefully., signal_handler(), type_text()

### Community 11 - "Community 11"
Cohesion: 0.4
Nodes (4): code:bash (npm run dev), Deploy on Vercel, Getting Started, Learn More

## Knowledge Gaps
- **68 isolated node(s):** `Types text using pyautogui with a small delay to ensure the target window is foc`, `fastify`, `pairingTokens`, `pairedDevices`, `interfaces` (+63 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useStore` connect `Community 2` to `Community 0`, `Community 3`, `Community 4`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Why does `Button` connect `Community 0` to `Community 2`, `Community 3`, `Community 4`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Why does `cn()` connect `Community 4` to `Community 0`, `Community 3`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **What connects `Types text using pyautogui with a small delay to ensure the target window is foc`, `fastify`, `pairingTokens` to the rest of the system?**
  _68 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.07 - nodes in this community are weakly interconnected._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._