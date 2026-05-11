# Graph Report - .  (2026-05-10)

## Corpus Check
- Corpus is ~14,553 words - fits in a single context window. You may not need a graph.

## Summary
- 134 nodes · 195 edges · 8 communities detected
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output


## Input Scope
- Requested: auto
- Resolved: all (source: default-auto)
- Included files: 58 · Candidates: recursive
- Excluded: 0 untracked · 0 ignored · 0 sensitive · 0 missing committed
## God Nodes (most connected - your core abstractions)
1. `addLog()` - 8 edges
2. `TypingQueue` - 7 edges
3. `PairingManager` - 6 edges
4. `LoggingManager` - 5 edges
5. `HealthSupervisor` - 4 edges
6. `ServiceManager` - 4 edges
7. `SettingsManager` - 4 edges
8. `StartupManager` - 2 edges
9. `connect()` - 2 edges
10. `main()` - 2 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Communities

### Community 1 - "Community 1"
Cohesion: 0.22
Nodes (2): HealthSupervisor, StartupManager

### Community 2 - "Community 2"
Cohesion: 0.42
Nodes (8): addLog(), handleDisconnect(), handlePing(), handleReconnect(), onConnect(), onConnectError(), onDisconnect(), onPong()

### Community 7 - "Community 7"
Cohesion: 0.57
Nodes (1): TypingQueue

### Community 9 - "Community 9"
Cohesion: 0.33
Nodes (1): PairingManager

### Community 10 - "Community 10"
Cohesion: 0.4
Nodes (2): connect(), main()

### Community 14 - "Community 14"
Cohesion: 0.4
Nodes (1): LoggingManager

### Community 15 - "Community 15"
Cohesion: 0.5
Nodes (1): ServiceManager

### Community 16 - "Community 16"
Cohesion: 0.5
Nodes (1): SettingsManager

## Knowledge Gaps
- **Thin community `Community 1`** (2 nodes): `HealthSupervisor`, `StartupManager`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 7`** (1 nodes): `TypingQueue`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 9`** (1 nodes): `PairingManager`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 10`** (2 nodes): `connect()`, `main()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 14`** (1 nodes): `LoggingManager`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 15`** (1 nodes): `ServiceManager`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 16`** (1 nodes): `SettingsManager`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `TypingQueue` connect `Community 7` to `Community 1`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Why does `PairingManager` connect `Community 9` to `Community 1`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Why does `LoggingManager` connect `Community 14` to `Community 1`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._