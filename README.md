# ✨ Shreya Kumari | Personal Portfolio

Welcome to my personal portfolio repository! This project showcases my technical skills, projects, professional experience, academic background, achievements, and certifications.

Built using **Angular, TypeScript, HTML, CSS, and Python**, this portfolio is designed to provide an interactive and responsive experience while highlighting my journey as a developer and my interest in Artificial Intelligence and Machine Learning.

## 🌐 Live Demo

🚀 **Portfolio Website:** [Coming Soon – Link will be updated after deployment](#)

The live website link will be added here once the deployment is complete.

---

## 📌 About the Portfolio

This portfolio serves as a central platform to explore my technical journey, development experience, and projects.

It includes:
- A personal introduction and professional overview.
- Technical skills and technologies I work with.
- Featured software development and AI/ML projects.
- Internship and professional experience.
- Educational qualifications.
- Achievements and certifications.
- Contact information and social profiles.
- An interactive AI-powered Q&A assistant.

## ✨ Features

### 🏠 Home Section
- Personal introduction and professional profile.
- Interactive hero section.
- Quick navigation to important portfolio sections.
- Resume download option.

### 👩‍💻 About Me
- Professional introduction.
- Overview of technical interests and career goals.
- Background and development journey.

### 🛠️ Skills
- Programming languages.
- Frontend and backend technologies.
- Databases and development tools.
- AI, ML, and data-related technologies.

### 🚀 Projects
A collection of academic and personal projects demonstrating practical development and problem-solving skills.

Featured projects include:

| Project | Description |
|---|---|
| [Resume Analyzer and Job Matcher](https://github.com/Shreyasingh1709/Resume-Analyzer-and-Job-Matcher) | Analyzes resumes and matches candidates with relevant job opportunities. |
| [AI Data Analysis and Reporting Agent](https://github.com/Shreyasingh1709/Ai-Data-Analysis-and-Reporting-Agent) | AI-powered data analysis and automated reporting solution. |
| [Predictive Analysis using AI/ML](https://github.com/Shreyasingh1709/Implementation-of-AI-ML-for-predictive-analysis) | Implements AI/ML techniques for predictive analysis. |
| [Taalora – Dance School Management System](https://github.com/Shreyasingh1709/React-Frontend) | A React-based dance school management platform for academy discovery, student registration, class scheduling, attendance, and event management. |

**Taalora Live Demo:** [View Project](https://taalora-dance-school-management.netlify.app/)

### 💼 Experience
- Internship experience.
- Professional responsibilities and contributions.
- Practical exposure to software development and technology.

### 🎓 Education
- Academic qualifications.
- Educational timeline.

### 🏆 Achievements and Certifications
- Technical achievements.
- Professional certifications.
- Learning milestones.

### 📬 Contact
Visitors can connect with me through:
- Email
- LinkedIn
- GitHub
- WhatsApp
- Contact form

### 🤖 AI-Powered Portfolio Assistant

The portfolio includes an interactive Q&A assistant that allows visitors to learn more about my profile.

It provides two modes:

**1. Gemini AI Assistant**
- Uses Google's Gemini API.
- Generates conversational responses.
- Answers questions about my portfolio.

**2. Quick Assistant**
- Uses predefined portfolio knowledge and JavaScript functions.
- Provides fast responses to portfolio-related questions.
- Works without making an external AI API request.

The Gemini integration uses a Python FastAPI backend to securely communicate with the Gemini API.

---

## 🧰 Tech Stack

### Frontend
- Angular
- TypeScript
- HTML5
- CSS3
- JavaScript

### Backend
- Python
- FastAPI
- Uvicorn
- HTTPX
- Python-dotenv

### AI Integration
- Google Gemini API

### Tools and Platforms
- Visual Studio Code
- Git and GitHub
- Render

---

## 📁 Project Structure

```text
Portfolio/
│
├── public/
│   └── assets/
│       ├── Images
│       ├── Resume
│       ├── Certificates
│       └── Other Assets
│
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── about/
│   │   │   ├── contact/
│   │   │   ├── experience/
│   │   │   ├── home/
│   │   │   ├── navbar/
│   │   │   ├── projects/
│   │   │   ├── qna-assistant/
│   │   │   └── skills/
│   │   │
│   │   └── app.ts
│   │
│   ├── backend/
│   │   ├── main.py
│   │   ├── requirement.txt
│   │   └── .env (not committed)
│   │
│   └── styles.css
│
├── angular.json
├── package.json
├── README.md
└── .gitignore
```

---

## ⚙️ Run the Project Locally

### Prerequisites

Install the following:
- Node.js and npm
- Angular CLI
- Python 3
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Shreyasingh1709/Portfolio.git
cd Portfolio
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Run the Angular Application

```bash
ng serve
```

Open your browser:

```text
http://localhost:4200
```

### 4. Configure the Backend

Navigate to the backend directory:

```bash
cd src/backend
```

Install Python dependencies:

```bash
pip install -r requirement.txt
```

Create a `.env` file in the backend directory:

```env
GEMINI_API_KEY=your_gemini_api_key
```

**Important:** Replace the placeholder with your own Gemini API key. Never commit your `.env` file or expose API keys publicly.

### 5. Start the FastAPI Server

```bash
uvicorn main:app --reload
```

The backend will run locally at:

```text
http://127.0.0.1:8000
```

FastAPI interactive documentation:

```text
http://127.0.0.1:8000/docs
```

---

## ☁️ Deployment

The application uses separate hosting for its frontend and backend.

| Component | Platform | Status |
|---|---|---|
| Angular Frontend | Render Static Site | Coming Soon |
| Python FastAPI Backend | Render Web Service | Deployed |

**Backend URL:**  
https://portfolio-ai-backend-p5uy.onrender.com

**Portfolio URL:**  
Coming Soon – Will be updated after frontend deployment.

The backend requires the `GEMINI_API_KEY` environment variable to be configured securely in the hosting platform.

---

## 🔐 Security

- API keys are stored in environment variables.
- `.env` files are excluded from version control.
- Python cache files are excluded from version control.
- Sensitive personal documents are not intended to be published.

---

## 📬 Connect With Me

**Shreya Kumari**

- **GitHub:** [Shreyasingh1709](https://github.com/Shreyasingh1709)
- **LinkedIn:** [Connect with me](https://www.linkedin.com/in/shrey1709)
- **Email:** [shreyakumarisin1@gmail.com](mailto:shreyakumarisin1@gmail.com)
- **LeetCode:** [View Profile](https://leetcode.com/u/RAfWyKf0Qn/)
- **HackerRank:** [View Profile](https://www.hackerrank.com/profile/shreyakumarisin1)

---

## ⭐ Support

If you find this project interesting, feel free to explore the repository, check out my projects, and connect with me.

Thank you for visiting my portfolio!

**Made with ❤️ by Shreya Kumari**
