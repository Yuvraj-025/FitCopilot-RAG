# FitCopilot — AI Fitness & Nutrition RAG Assistant

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![LangChain](https://img.shields.io/badge/LangChain-1C3C3C?style=for-the-badge&logo=langchain&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)

An AI-powered conversational fitness and nutrition assistant for gym users and diet planning, built with **React + FastAPI + LangChain + ChromaDB + PostgreSQL**.

FitCopilot is a smart web app built for anyone who wants a fitness and nutrition assistant that actually feels personalized. Behind the scenes, it uses Retrieval-Augmented Generation (RAG) with LangChain and ChromaDB to dig up spot-on fitness advice from a curated set of sources. The backend relies on FastAPI and PostgreSQL. It takes care of things like user accounts, saving your chat history, and creating custom workout and meal plans in real time—thanks to the DeepSeek-V4-Flash LLM running on NVIDIA’s NIM service. Up front, you get a sleek, glassy React interface that’s easy to use. You can chat with the AI, build routines that fit your goals, check your macros, and organize your schedule—everything you need, all in one place.

---

## Features

- **Chat-based AI assistant** — RAG-powered responses grounded in curated fitness knowledge
- **Workout Plan Generator** — Structured weekly plans with sets, reps, rest periods
- **Meal Plan Generator** — Indian-friendly meal plans with calorie & macro breakdowns
- **Macro Calculator** — TDEE, BMR, protein targets
- **Indian Food Focus** — Dal, paneer, roti, soya chunks, and more
- **Supplement Guidance** — Whey, creatine, pre-workout, Indian brand comparisons
- **Weekly Schedule** — Combined workout + nutrition schedule view
- **Profile Memory** — Stores weight, height, goal, injuries for personalized responses

---

## Screenshots

### Login
![Login Screenshot](screenshots/1.png)

### Chat
![Chat Screenshot](screenshots/3.png)

### Profile
![Profile Screenshot](screenshots/2.png)

---

## Architecture

```
React Frontend ──► FastAPI Backend ──► LangChain RAG Chain ──► ChromaDB (Vector Store)
                        │                                            │
                        └────────────► PostgreSQL ◄─────────────────┘
```

---

## Quick Start

### Prerequisites
- Python 3.12+
- Node.js 20+
- PostgreSQL 16 (or Docker)
- OpenAI API key

### 1. Clone and set up environment

```bash
cd backend
cp .env.example .env
# Edit .env and add your OPENAI_API_KEY
```

### 2. Start PostgreSQL (with Docker)

```bash
docker run -d \
  --name fitcopilot_pg \
  -e POSTGRES_USER=fituser \
  -e POSTGRES_PASSWORD=fitpass \
  -e POSTGRES_DB=fitcopilot \
  -p 5432:5432 \
  postgres:16-alpine
```

### 3. Install and run the backend

```bash
cd backend
pip install -r requirements.txt

# Run FastAPI server (tables auto-created on startup)
uvicorn app.main:app --reload --port 8000
```

### 4. Ingest the RAG knowledge base (run once)

```bash
cd backend
python -m app.rag.ingest
```

### 5. Install and run the frontend

```bash
cd frontend
npm install
npm run dev
# Open http://localhost:5173
```

---

## Docker (Full Stack)

```bash
# Set your OpenAI key
export OPENAI_API_KEY=sk-...

# Build and start everything
docker-compose up --build

# Ingest RAG data (first time only)
docker-compose exec backend python -m app.rag.ingest
```

Open: http://localhost:3000

---

## API Documentation

After starting the backend, visit: http://localhost:8000/docs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/users` | Create user |
| GET | `/users/{id}` | Get user + profile |
| PUT | `/users/{id}/profile` | Update profile |
| POST | `/chat` | Send message, get RAG response |
| GET | `/chat/{session_id}/history` | Chat history |
| POST | `/plans/workout` | Generate workout plan |
| POST | `/plans/meal` | Generate meal plan |
| GET | `/plans/{user_id}` | Get all plans |
| POST | `/schedule/generate` | Generate weekly schedule |

---

## RAG Knowledge Base

| File | Content |
|---|---|
| `data/nutrition.txt` | Macros, TDEE, bulking/cutting principles, meal timing |
| `data/exercises.txt` | 50+ exercises with muscles, sets/reps, form cues |
| `data/supplements.txt` | Whey, creatine, pre-workout, Indian brand comparisons |
| `data/indian_foods.txt` | 80+ Indian foods with macros, sample meal plans |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite + React Router |
| Styling | Vanilla CSS (dark glassmorphism design system) |
| Backend | FastAPI + SQLAlchemy (async) + Pydantic |
| LLM | Google Gemini 2.5 Flash |
| RAG | LangChain + ChromaDB |
| Embeddings | Google embedding-001 |
| Database | PostgreSQL 16 |
| Infrastructure | Docker + Docker Compose |

---

## Sample Queries to Try

- _"I'm 75kg, want to bulk. Give me a 4-day workout plan."_
- _"Suggest a high-protein vegetarian Indian meal plan for 2500 calories."_
- _"Compare creatine brands available in India under ₹1000."_
- _"I have a knee injury. What leg exercises can I still do?"_
- _"What should I eat before and after my workout?"_
