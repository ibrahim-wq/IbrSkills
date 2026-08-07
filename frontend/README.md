# IbrSkills

A modern AI-powered learning platform for Mathematics, Physics, and Artificial Intelligence.

---

# Tech Stack

- Next.js 16
- React
- TypeScript
- Prisma ORM
- PostgreSQL
- NextAuth
- Tailwind CSS
- Lucide React

---

# Requirements

Install the following software:

- Git
- Node.js (Latest LTS)
- PostgreSQL
- pgAdmin (Optional)
- Visual Studio Code

---

# Clone Project

```bash
git clone https://github.com/ibrahim-wq/IbrSkills.git
```

Go into the frontend folder:

```bash
cd IbrSkills/frontend
```

---

# Install Dependencies

```bash
npm install
```

---

# Environment Variables

Create a `.env` file inside the frontend folder.

Example:

```env
DATABASE_URL="postgresql://USERNAME:PASSWORD@localhost:5432/ibrskills?schema=public"

AUTH_SECRET="YOUR_SECRET"

AUTH_URL="http://localhost:3000"
```

Replace the values with your own configuration.

---

# Prisma

Generate Prisma Client:

```bash
npx prisma generate
```

Apply migrations:

```bash
npx prisma migrate deploy
```

For development:

```bash
npx prisma migrate dev
```

Open Prisma Studio:

```bash
npx prisma studio
```

---

# Run Project

```bash
npm run dev
```

Open:

http://localhost:3000

---

# Build

```bash
npm run build
```

---

# Git Workflow

Check status:

```bash
git status
```

Stage changes:

```bash
git add .
```

Commit:

```bash
git commit -m "Meaningful commit message"
```

Push:

```bash
git push origin main
```

Pull latest changes:

```bash
git pull origin main
```

---

# Current Features

- Authentication
- Student Dashboard
- Subject System
- Level System
- Unit System
- Lesson System
- Quiz System
- XP System
- Level Progression
- Daily Goals
- Resume Learning
- Achievement System
- Progress Tracking

---

# Project Structure

```
frontend
│
├── app
├── components
├── lib
├── prisma
├── public
├── styles
├── auth.ts
├── proxy.ts
└── package.json
```

---

# Database

Database Name:

```
ibrskills
```

ORM:

```
Prisma
```

Database:

```
PostgreSQL
```

---

# Useful Commands

Start Development Server

```bash
npm run dev
```

Generate Prisma Client

```bash
npx prisma generate
```

Create Migration

```bash
npx prisma migrate dev
```

Open Prisma Studio

```bash
npx prisma studio
```

Build Project

```bash
npm run build
```

---

# Completed Milestones

- Foundation Setup
- Authentication
- Subjects
- Units
- Lessons
- Quiz System
- Progress Tracking
- XP & Levels
- Daily Goals
- Student Dashboard

---

# Upcoming Features

- Subject Progress Tracking
- Certificates
- Leaderboard
- AI Mentor
- Advanced Analytics
- Admin Dashboard
- Teacher Dashboard
- Notifications

---

# Repository

https://github.com/ibrahim-wq/IbrSkills

---

Created by:

Ibrahim