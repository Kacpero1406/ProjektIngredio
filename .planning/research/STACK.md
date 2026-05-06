# Technology Stack

**Project:** ProjektIngredio
**Researched:** 2024-05-22

## Recommended Stack

### Core Framework
| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| React | 19 | Frontend | Current project standard, leverages Concurrent Mode for smooth UI. |
| Node.js / Express | 22 (LTS) | Backend | High performance, familiar ecosystem for student projects. |
| MongoDB | 8.0 | Database | Flexible document schema for varied recipe structures. |

### AI Integration
| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| OpenAI SDK | 4.x | Recipe Generation | Supports **Structured Outputs** for 100% JSON reliability. |
| Zod | 3.x | Schema Validation | Synchronizes types between AI output and UI/Database. |

### Synchronization & Offline
| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| PouchDB / CouchDB | 9.x | Offline Sync | Automatic delta-sync and conflict resolution for the "fridge". |
| WebSockets (ws) | Latest | Real-time Updates | Instant updates across multiple household devices. |

### Kitchen UI/UX
| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| Picovoice | Latest | Wake Word Detection | Offline, low-latency "Hey Ingredio" command processing. |
| Web Speech API | Native | Speech-to-Text | Zero-cost integration for complex voice commands. |
| Tailwind CSS | 4.x | Styling | High-contrast utility classes for "Cooking Mode". |

## Alternatives Considered

| Category | Recommended | Alternative | Why Not |
|----------|-------------|-------------|---------|
| AI JSON | Structured Outputs | JSON Mode | JSON Mode does not guarantee schema adherence (100% vs ~90%). |
| State | PouchDB | Redux + Custom Sync | Custom sync is error-prone; PouchDB handles offline-first natively. |
| Styling | Tailwind | Material UI | Tailwind is easier to customize for extreme high-contrast accessibility. |

## Installation

```bash
# Core AI & Validation
npm install openai zod

# Offline Sync (Optional expansion)
npm install pouchdb-browser

# Voice (Conceptual)
npm install @picovoice/web-voice-processor
```

## Sources

- [OpenAI Structured Outputs Guide](https://platform.openai.com/docs/guides/structured-outputs)
- [PouchDB Offline-First Sync](https://pouchdb.com/guides/replication.html)
- [Picovoice Porcupine (Wake Word)](https://picovoice.ai/docs/porcupine/)
