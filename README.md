# 🌿 Plant Paradise

### *Your AI-powered community for plant lovers*

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)](https://nextjs.org/) [![Firebase](https://img.shields.io/badge/Firebase-11-orange?style=for-the-badge&logo=firebase)](https://firebase.google.com/) [![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/) [![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3-38bdf8?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/) [![Genkit](https://img.shields.io/badge/Genkit_AI-1.20-green?style=for-the-badge)](https://firebase.google.com/docs/genkit)

**Plant Paradise** is a full-stack community platform that bridges the knowledge gap for Gen Z and urban gardeners — blending AI-powered plant care, social engagement features, and a local marketplace into one ecosystem.

---

## ✨ Features

### 🤖 AI-Powered Plant Care

- **AI Camera Scan** — Instantly identify plants and diagnose health issues from a photo using Google Gemini via Genkit
- **Smart Recommendations** — Personalised planting guides and care tips for beginners

### 🌱 Community

- Social feed for plant lovers to share photos, tips, and progress
- **Snapchat-style streaks** to keep your gardening routine consistent
- Fun, witty reminders (*"Don't be a succ-er — water your plant!"*)

### 🛒 Marketplace

- Buy and sell plants, seeds, fertilisers, and gardening supplies
- Bridges **Tier 1 and Tier 2 cities**, connecting local nursery owners with urban buyers
- Supports small vendors and individuals looking to sell plant-related materials

---

## 🛠 Tech Stack

| Layer | Technology |
| --- | --- |
| **Framework** | Next.js 15 (App Router, Turbopack) |
| **Language** | TypeScript 5 |
| **Backend / DB** | Firebase 11 (Firestore, Auth, Hosting) |
| **AI** | Google Genkit + `@genkit-ai/google-genai` (Gemini) |
| **UI Components** | Radix UI + shadcn/ui |
| **Styling** | Tailwind CSS 3 |
| **Forms** | React Hook Form + Zod |
| **Charts** | Recharts |
| **File Upload** | React Dropzone |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- Firebase project with Firestore & Authentication enabled
- Google AI API key (for Genkit / Gemini)

### 1. Clone the repository

```bash
git clone https://github.com/immukultiwari/PLANT-PARADISE-FIREBASE-.git
cd PLANT-PARADISE-FIREBASE-
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env.local` file in the root:

```env
# Firebase config
NEXT_PUBLIC_FIREBASE_API_KEY=your_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Google AI (Genkit)
GOOGLE_GENAI_API_KEY=your_google_ai_key
```

### 4. Run the development server

```bash
npm run dev
```

App runs at **http://localhost:9002**

### 5. Run the AI (Genkit) development server *(optional)*

```bash
npm run genkit:dev
```

---

## 📁 Project Structure

```
PLANT-PARADISE-FIREBASE-/
├── src/
│   ├── ai/           # Genkit AI flows & configuration
│   ├── app/          # Next.js App Router pages & layouts
│   ├── components/   # Reusable UI components (shadcn/ui based)
│   └── lib/          # Firebase config, utilities, types
├── docs/             # Project documentation
├── public/           # Static assets
├── apphosting.yaml   # Firebase App Hosting config
└── next.config.ts
```

---

## 📦 Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start dev server on port 9002 (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Lint with ESLint |
| `npm run typecheck` | TypeScript type checking |
| `npm run genkit:dev` | Start Genkit AI dev UI |
| `npm run genkit:watch` | Start Genkit AI dev UI (watch mode) |

---

## 🌍 Deployment

This project is configured for **Firebase App Hosting** (`apphosting.yaml`).

```bash
# Build for production
npm run build

# Deploy via Firebase CLI
firebase deploy
```

---

## 🤝 Contributing

Contributions, ideas, and feedback are welcome!

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

This project is open source. Feel free to use and adapt it.

---

Made with 🌱 by [Mukul Tiwari](https://github.com/immukultiwari)
