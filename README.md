# CVCraft AI Resume Builder

CVCraft is an AI-powered resume builder that helps users create professional resumes by improving their professional summaries, work experience descriptions, and skills using artificial intelligence.

**Live Demo:** https://cvcraft-resume.vercel.app/

## Features

- **AI Summary Improvement:** Enhance professional summaries while preserving the original meaning.
- **AI Experience Improvement:** Improve work experience descriptions with clearer, more professional language.
- **AI Skills Organization:** Organize and format skills into professional categories.
- **Live Resume Preview:** View resume changes as you edit.
- **PDF Export:** Download your completed resume as a PDF.
- **Restore Original:** Recover the original professional summary after AI improvement.
- **Responsive Design:** Use the application on desktop and mobile devices.
- **Clear All Fields:** Reset the resume form and start again.

## Technologies Used

- React
- TypeScript
- Vite
- CSS
- Node.js
- Express
- Google Gemini API
- Vercel
- GitHub

## Getting Started

### Prerequisites

- Node.js
- npm
- A Google Gemini API key

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/meklit-tadele/cvcraft.git
   ```

2. Navigate into the project:

   ```bash
   cd cvcraft
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file in the project root and add your Gemini API key:

   ```env
   GEMINI_API_KEY=your_api_key_here
   ```

5. Start the local development server:

   ```bash
   npm run dev
   ```

6. In a separate terminal, start the backend:

   ```bash
   npm run server
   ```

Open the local address displayed by Vite in your browser.

## Environment Variables

| Variable | Description |
|---|---|
| `GEMINI_API_KEY` | Google Gemini API key used for AI-powered resume improvements |

**Security:** Never commit your `.env` file or expose your API key publicly.

## Production

CVCraft is deployed using Vercel. The production application uses serverless API functions and a securely configured environment variable.

## Project Purpose

CVCraft was developed as a software engineering portfolio project to explore frontend development, backend integration, AI-powered features, and deployment of a full-stack web application.

## Author

**Meklit Tadele**

GitHub: [meklit-tadele](https://github.com/meklit-tadele)

---

*Built with React, TypeScript, and Google Gemini AI.*
## Screenshots

### Homepage
![CVCraft Homepage](CVCraft1.PNG)

### Resume Builder
![CVCraft Resume Builder](CVCraft2.PNG)

### Additional Features
![CVCraft Features](CVCraft3.PNG)

### AI Features
![CVCraft AI Features](CVCraft4.PNG)

### Resume Preview
![CVCraft Preview](CVCraft5.PNG)
