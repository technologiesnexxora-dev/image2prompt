# AI Prompt Vision

**Live Demo:** A Vercel deployment link will be available here after you deploy.

An application that lets users upload an image and instantly generate rich, detailed prompts for AI art, creative writing, and content ideation, built with the Google Gemini API.

![AI Prompt Vision Screenshot](https://storage.googleapis.com/aistudio-project-files/32335472-3580-482d-868c-9fd88d8b6e76/c234b3de-c4b7-4a00-94e4-b772023d5396)

---

## Key Features

-   **Image-to-Prompt Generation**: Upload any image to get a high-quality, creative prompt.
-   **Multiple Prompt Styles**: Choose between `Technical`, `Artistic`, `Poetic`, and `JSON` formats to match your creative needs.
-   **Advanced Customization**: Refine your output with optional `Subject` and `Negative Prompt` inputs.
-   **Local History & Daily Limits**: Your prompt history is saved in your browser, with a limit of up to 5 prompts per day.
-   **Premium UI/UX**: A responsive, mobile-first dark theme with smooth animations powered by Framer Motion.
-   **One-Click Actions**: Easily copy prompts to your clipboard or download them as `.txt` or `.json` files.
-   **End-to-End Tested**: Core user flows are validated with Playwright to ensure reliability.

## Tech Stack

-   **Frontend**: React, TypeScript
-   **AI**: Google Gemini API (`gemini-2.5-flash`)
-   **Build Tool**: Vite
-   **Styling**: Tailwind CSS
-   **Animation**: Framer Motion
-   **Testing**: Playwright for End-to-End tests
-   **Deployment**: Vercel

---

## Local Setup

To run this project on your local machine, follow these steps.

**Prerequisites:**
-   [Node.js](https://nodejs.org/) (v18 or later recommended)
-   [npm](https://www.npmjs.com/)
-   A Google Gemini API Key

**1. Clone the repository:**
```bash
git clone https://github.com/YOUR_USERNAME/ai-prompt-vision.git
cd ai-prompt-vision
```

**2. Install dependencies:**
```bash
npm install
```

**3. Configure Environment Variables:**
Create a file named `.env` in the root of your project. This file will hold your API key securely on your local machine.
```
API_KEY="your_gemini_api_key_here"
```
The project's `.gitignore` file is already configured to ignore `.env` files, so you won't accidentally commit your secrets.

**4. Run the local development server:**
```bash
npm run dev
```
The application will be available at `http://localhost:5173`.

---

## Deployment to Vercel

Follow these instructions to deploy the application securely to Vercel.

**Step 1: Push Your Code to GitHub**

1.  Create a new repository on [GitHub](https://github.com/new).
2.  Initialize a git repository in your local project folder and push your code.

**Step 2: Create and Configure Vercel Project**

1.  **Sign up** or **log in** to [Vercel](https://vercel.com/).
2.  From your dashboard, click **Add New... > Project**.
3.  **Import** the GitHub repository you just created.
4.  **Project Settings:**
    - Vercel will automatically detect that this is a **Vite** project and configure the build settings for you. The **Framework Preset** should be set to `Vite`.
    ![Vercel Framework Preset](https://storage.googleapis.com/aistudio-project-files/32335472-3580-482d-868c-9fd88d8b6e76/226d40f8-e160-4965-bbd4-1a3b95a828bd)
5.  **Configure Environment Variables:**
    -   Expand the **Environment Variables** section.
    -   Add your Gemini API Key. This will be securely available to your application during the build process.
        -   **Name:** `API_KEY`
        -   **Value:** Paste your Gemini API Key here.
    ![Vercel Environment Variables](https://storage.googleapis.com/aistudio-project-files/32335472-3580-482d-868c-9fd88d8b6e76/01ddf416-0925-4c07-b3c0-3f9abf72ddb3)

6.  Click **Deploy**. Vercel will now build and deploy your site.

Your application is now live, secure, and ready to use!