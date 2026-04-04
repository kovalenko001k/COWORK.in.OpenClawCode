# NUMEN OpenCode — Езотерична платформа нового покоління

**Зірки говорять. Ти — слухаєш.**

Перша українська езотерична платформа, що об'єднує точність астрономічної науки, глибину психологічного аналізу та тепло живого спілкування.

---

## 📋 Про проект

NUMEN OpenCode — це преміальний вебзастосунок для самопізнання, що надає:

- 🌙 **Натальна карта** — точний астрологічний розрахунок через Swiss Ephemeris
- 🔢 **Нумерологія** — Квадрат Піфагора та Матриця Долі
- 🎴 **Таро** — розклади з AI-інтерпретацією
- 🤖 **ARKANA** — живий AI-консультант на базі Claude
- 🌍 **13 мов** — повна локалізація

---

## 🏗️ Архітектура проекту

```
numen-opencode/
├── frontend/          # Next.js 14 + TypeScript + Tailwind
├── backend/           # Python FastAPI + pyswisseph
├── shared/            # Спільні типи та константи
└── docs/              # Документація
```

---

## 🚀 Технічний стек

### Frontend
- **Next.js 14** — App Router, SSR, PWA
- **TypeScript** — Strict mode
- **Tailwind CSS** — Styling
- **Framer Motion** — Анімації
- **next-intl** — i18n (13 мов)
- **NextAuth.js** — Авторизація

### Backend
- **Python FastAPI** — REST API
- **pyswisseph** — Swiss Ephemeris (астрологія)
- **LangChain** — AI інтеграція
- **Prisma ORM** — PostgreSQL
- **Pydantic** — Валідація

### AI
- **Claude API** — ARKANA AI-консультант
- **FAISS/pgvector** — RAG база знань

---

## 📦 Встановлення

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

---

## 🔑 Змінні середовища

### Frontend (.env.local)

```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-here
NEXT_PUBLIC_API_URL=http://localhost:8000
ANTHROPIC_API_KEY=your-claude-api-key
```

### Backend (.env)

```env
DATABASE_URL=postgresql://user:password@localhost:5432/numen
ANTHROPIC_API_KEY=your-claude-api-key
STRIPE_SECRET_KEY=your-stripe-key
LIQPAY_PUBLIC_KEY=your-liqpay-key
LIQPAY_PRIVATE_KEY=your-liqpay-secret
```

---

## 📚 Документація

- [Архітектура](docs/ARCHITECTURE.md)
- [API документація](docs/API.md)
- [Етап 1 — MVP](docs/STAGE1.md)
- [Етап 2 — Продукт](docs/STAGE2.md)

---

## 📄 Ліцензія

© 2026 NUMEN OpenCode. Всі права захищені.

---

**NUMEN OpenCode — Твій шлях. Твій час. Твій Numen.**
