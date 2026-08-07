# 🎓 IbrSkills

> A modern AI-powered Learning Management System (LMS) for Mathematics, Physics and Artificial Intelligence.

![Next.js](https://img.shields.io/badge/Next.js-16-black)
![React](https://img.shields.io/badge/React-19-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Prisma](https://img.shields.io/badge/Prisma-7-2D3748)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-17-blue)
![License](https://img.shields.io/badge/License-MIT-green)

---

# 📖 About

IbrSkills is a complete Learning Management System (LMS) built with modern web technologies.

The goal of the project is to create one platform where students can learn:

- Mathematics
- Physics
- Artificial Intelligence

The platform includes authentication, dashboards, quizzes, gamification, progress tracking, XP, levels, achievements and much more.

---

# ✨ Features

## Authentication

- Login System
- Protected Routes
- Session Management
- Role-based Authentication

---

## Learning System

- Subjects
- Levels
- Units
- Lessons
- Content Blocks
- Lesson Navigation

---

## Quiz System

- Multiple Choice Questions
- Instant Validation
- Score Calculation

---

## Gamification

- XP Rewards
- Level System
- Daily Goals
- Learning Streak
- Achievements
- Resume Learning

---

## Dashboard

- Student Dashboard
- XP Card
- Level Progress
- Daily Goal Card
- Learning Statistics
- Progress Tracking

---

# 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| Next.js 16 | Frontend |
| React | UI |
| TypeScript | Type Safety |
| Prisma ORM | Database ORM |
| PostgreSQL | Database |
| NextAuth | Authentication |
| Tailwind CSS | Styling |
| Lucide React | Icons |

---

# 📂 Project Structure

```text
frontend
│
├── app/
├── components/
├── lib/
├── prisma/
├── public/
├── auth.ts
├── proxy.ts
├── package.json
└── README.md
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/ibrahim-wq/IbrSkills.git
```

Go inside project

```bash
cd IbrSkills/frontend
```

Install packages

```bash
npm install
```

---

# 🔐 Environment Variables

Create a `.env` file.

Example:

```env
DATABASE_URL="postgresql://USERNAME:PASSWORD@localhost:5432/ibrskills?schema=public"

AUTH_SECRET="YOUR_SECRET"

AUTH_URL="http://localhost:3000"
```

---

# 🗄 Database Setup

Generate Prisma Client

```bash
npx prisma generate
```

Run Migrations

```bash
npx prisma migrate dev
```

Open Prisma Studio

```bash
npx prisma studio
```

---

# ▶️ Run Project

```bash
npm run dev
```

Open

```
http://localhost:3000
```

---

# 🏗 Build

```bash
npm run build
```

---

# 📦 Git Workflow

Check status

```bash
git status
```

Stage changes

```bash
git add .
```

Commit

```bash
git commit -m "Meaningful message"
```

Push

```bash
git push origin main
```

---

# 🚀 Completed Milestones

- ✅ Authentication
- ✅ Student Dashboard
- ✅ Subjects
- ✅ Levels
- ✅ Units
- ✅ Lessons
- ✅ Quiz System
- ✅ XP System
- ✅ Level Progression
- ✅ Daily Goals
- ✅ Achievements
- ✅ Resume Learning
- ✅ Progress Tracking

---

# 🔮 Upcoming Features

- Subject Progress Tracking
- Certificates
- Leaderboards
- AI Mentor
- Notifications
- Teacher Dashboard
- Admin Analytics
- Discussion System

---

# 👨‍💻 Author

**Ibrahim**

GitHub:

https://github.com/ibrahim-wq

---

# ⭐ Repository

If you like this project, don't forget to star the repository.