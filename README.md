# NEURA — AI Workspace That Remembers

> **Think. Remember. Plan. Continue.**

**Neura** is an AI workspace assistant that combines conversational intelligence, persistent memory, project awareness, agent-based workflows, and voice interaction in one unified environment.

Unlike a conventional chatbot that treats each conversation as an isolated session, Neura is being built to retain useful context, understand active projects, route requests through specialized AI agents, and help users continue work without repeatedly starting from zero.

> **Project Status:** In active development

---

## Project Overview

Neura was developed as an intelligent workspace that can remember previous interactions, understand project context, select appropriate AI agents, and generate responses through an orchestrated LangGraph workflow.

The current implementation focuses on:

- Persistent Memory using ChromaDB
- Project Awareness using structured project context
- Agent Routing for task-specific AI behavior
- Planner Agent for structured planning
- Voice Interaction through the frontend voice layer

---

## Why Neura?

Most AI chat systems are highly effective at answering individual prompts, but users often need to re-explain project background, previous decisions, current tasks, and preferences.

Neura addresses this through **continuity**.

```text
Traditional Chatbot
User Prompt → LLM → Response

Neura
User Prompt
    ↓
Retrieve Memory
    ↓
Retrieve Project Context
    ↓
Select Agent
    ↓
Execute Agent Workflow
    ↓
Generate Response
    ↓
Reflect on Interaction
    ↓
Evaluate & Store Useful Memory
```

---

## Key Features

### Persistent Memory
Neura uses a vector-based memory layer to retrieve relevant information from previous interactions.

It supports:
- semantic memory retrieval,
- contextual recall,
- reflection on new conversations,
- evaluation of what is worth storing,
- persistence across sessions.

### Project Awareness
Neura can load context related to the user's active project before generating a response, including recent discussions, project state, next steps, and prior decisions.

### Agent Routing
Neura contains an agent-selection layer that determines which AI capability should handle a request.

Current routing includes the **Planner Agent**. The architecture is designed to support future specialized agents such as Research, Memory, Project, Nutrition, and Task Execution agents.

### Planner Agent
The Planner Agent is implemented inside the LangGraph workflow and helps convert requests into structured next-step plans.

Current backend execution confirms:

```text
PROJECT CONTEXT NODE STARTED
PROJECT CONTEXT LOADED
SELECTED AGENT: planner
PLANNER AGENT RUNNING
PLAN CREATED
```

### Voice Interaction
Neura includes a voice interaction layer in the React frontend with:
- speech input,
- interim transcript handling,
- listening state,
- speaking state,
- AI response playback,
- stop-speaking controls.

### AI Workspace Interface
The frontend includes dedicated areas for:
- Think
- Projects
- Memory Atlas
- Agents
- Nutrition
- Settings

---

## Current LangGraph Workflow

```mermaid
flowchart TD
    A[User Message] --> B[Retrieve Memory]
    B --> C[Retrieve Project Context]
    C --> D[Select Agent]
    D --> E[Planner Agent]
    E --> F[Generate Response]
    F --> G[Reflect on Interaction]
    G --> H[Evaluate Memory]
    H --> I[Store Useful Memory]
    I --> J[Return Response]
```

---

## System Architecture

```mermaid
flowchart LR
    U[User] --> FE[React + Vite Frontend]
    FE --> API[FastAPI Backend]
    API --> LG[LangGraph Workflow]

    LG --> MEM[Memory Retrieval]
    LG --> PC[Project Context]
    LG --> AR[Agent Router]
    AR --> PA[Planner Agent]

    PA --> LLM[Groq LLM]
    LLM --> RESP[Response Generation]

    RESP --> REF[Reflection]
    REF --> EVAL[Memory Evaluation]

    MEM <--> CHROMA[(ChromaDB)]
    PC <--> DB[(SQLAlchemy Database)]

    EVAL --> CHROMA
    RESP --> FE
```

---

## Memory Lifecycle

```mermaid
flowchart TD
    A[New User Interaction] --> B[Retrieve Relevant Memories]
    B --> C[Use Memory During Response Generation]
    C --> D[Generate Response]
    D --> E[Reflect on Conversation]
    E --> F{Worth remembering?}
    F -- Yes --> G[Store or Update Memory]
    F -- No --> H[Discard]
    G --> I[(ChromaDB)]
```

---

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React |
| Frontend Build Tool | Vite |
| Styling | Tailwind CSS |
| Backend | FastAPI |
| LLM Integration | Groq |
| AI Workflow Orchestration | LangGraph |
| Vector Memory | ChromaDB |
| Database Layer | SQLAlchemy |
| API Style | REST |
| Voice Layer | Browser-based speech capabilities |
| Languages | Python, JavaScript / JSX |

---

## Frontend Structure

```text
frontend/src
├── components
│   ├── layout
│   │   ├── Sidebar.jsx
│   │   ├── TopBar.jsx
│   │   ├── WorkspaceLayout.jsx
│   │   └── MemoryPulse.jsx
│   │
│   ├── think
│   │   ├── Composer.jsx
│   │   └── ThinkingStream.jsx
│   │
│   ├── memory
│   └── voice
│
├── pages
│   ├── ThinkPage.jsx
│   ├── MemoryAtlasPage.jsx
│   ├── ProjectsPage.jsx
│   ├── AgentsPage.jsx
│   ├── NutritionPage.jsx
│   └── SettingsPage.jsx
```

---

## Backend Capabilities

The current backend includes:

- FastAPI application layer
- REST API routes
- Groq LLM integration
- ChromaDB memory retrieval
- SQLAlchemy persistence
- project context retrieval
- LangGraph orchestration
- agent routing
- Planner Agent
- response generation
- reflection
- memory evaluation

---

## Business Value

### Knowledge Continuity
Important context remains available across interactions instead of disappearing when a conversation ends.

### Reduced Repetition
Users spend less time repeatedly explaining project background, previous decisions, and working preferences.

### Faster Project Continuation
Project-aware context helps users resume work more quickly after interruptions or across sessions.

### AI-Assisted Planning
The Planner Agent can help convert open-ended requirements into structured next steps.

### Centralized AI Workspace
Neura brings conversations, project context, memory, planning, and voice into one workspace.

### Extensible Agent Architecture
The agent-routing architecture creates a foundation for future domain-specific assistants and enterprise workflows.

---

## Potential Enterprise Use Cases

Neura's architecture can potentially support:

- IT and technical knowledge assistance
- project management and next-step planning
- HR policy and internal knowledge support
- procurement and process assistance
- quality and operations knowledge retrieval
- management decision summaries
- enterprise knowledge management

These are potential future applications of the platform architecture and are not all implemented in the current version.

---

## Planned Specialized Mode — Neura Nutrition Coach

A future specialized mode under development is **Neura Nutrition Coach**.

The concept includes:
- meal logging,
- estimated calorie tracking,
- macro tracking,
- water tracking,
- daily summaries,
- habit monitoring,
- weekly progress reviews,
- personalized food preferences,
- strict-but-safe coaching behavior,
- voice-first interaction.

This capability is **planned / in progress** and is not a replacement for professional medical or dietetic advice.

---

## Current Status

### Implemented
- [x] FastAPI backend
- [x] Groq LLM integration
- [x] ChromaDB persistent memory
- [x] SQLAlchemy database integration
- [x] Project context retrieval
- [x] LangGraph workflow
- [x] Agent routing
- [x] Planner Agent
- [x] Response generation
- [x] Memory reflection
- [x] Memory evaluation
- [x] React + Vite frontend
- [x] Workspace navigation
- [x] Voice interaction foundation

### In Progress / Planned
- [ ] Advanced voice experience
- [ ] Agent runtime dashboard
- [ ] Expanded Memory Atlas
- [ ] Project command center
- [ ] Additional specialized agents
- [ ] Nutrition Coach
- [ ] Advanced automation workflows
- [ ] Enterprise integrations
- [ ] Multi-user / team capabilities
- [ ] Production hardening and deployment

---

## Roadmap

### Phase 1 — Core AI Workspace
Persistent memory, project awareness, LangGraph orchestration, Planner Agent, frontend workspace.

### Phase 2 — Agent Intelligence
Agent runtime visibility, additional agents, richer tool execution, and workflow monitoring.

### Phase 3 — Voice-First Interaction
Improved conversational voice UX and more natural voice workflows.

### Phase 4 — Specialized AI Modes
Nutrition Coach and other domain-specific modes.

### Phase 5 — Enterprise Expansion
Authentication hardening, team workspaces, integrations, observability, governance, and production deployment.

---

## Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/romaisa-0/Neura-AI-Workspace.git
cd Neura-AI-Workspace
```

### 2. Backend

Create a virtual environment:

```bash
python -m venv .venv
```

Windows:

```powershell
.\.venv\Scripts\Activate.ps1
```

Install dependencies using the project's backend dependency file:

```bash
pip install -r backend/requirements.txt
```

Create a local `.env` file with the required configuration such as the Groq API key and database settings.

Run the FastAPI backend from the appropriate backend directory:

```bash
uvicorn app.main:app --reload
```

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal.

---

## Environment & Security

Sensitive configuration is intentionally excluded from source control.

Do not commit:
- `.env`
- API keys
- virtual environments
- `node_modules`
- ChromaDB runtime data
- local database files
- temporary uploads

Use an `.env.example` file for safe configuration documentation.

---

## Screenshots

Add the latest polished screenshots here as the interface evolves.

Recommended screenshots:
1. Think Workspace
2. Projects
3. Memory Atlas
4. Agents
5. Voice Interface
6. Nutrition Coach

Example:

```markdown
![Neura Think Workspace](docs/screenshots/neura-think.png)
```

---

## Project Highlights

Neura demonstrates practical work across:

- Generative AI integration
- Agentic AI
- LangGraph orchestration
- Persistent memory
- Vector databases
- Context-aware AI systems
- FastAPI backend development
- React frontend development
- REST API integration
- Voice-enabled interfaces
- AI product architecture
- Enterprise-oriented solution design

---

## Author

**Romaisa Nisar**

Neura — AI Workspace That Remembers

---

## Note

Neura is an experimental and actively developing AI workspace. Features, architecture, and interfaces may change as the project progresses.
