
export interface PortfolioAnswer {
  keywords: string[];
  answer: string;
}

export const portfolioKnowledge: PortfolioAnswer[] = [

  // About
  {
    keywords: ['about', 'introduce', 'yourself', 'who are you'],
    answer: "I'm Shreya Kumari, a B.Tech Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning. I'm passionate about AI, Machine Learning, Generative AI, and building practical technology solutions."
  },

  // Education
  {
    keywords: ['education', 'college', 'university', 'degree', 'qualification'],
    answer: "I'm pursuing B.Tech in Computer Science and Engineering at Alliance University, Bangalore (2023–2027), with a CGPA of 8.94."
  },

  // Skills
  {
    keywords: ['skills', 'technical skills', 'programming', 'technologies'],
    answer: "My technical skills include Python, C, Artificial Intelligence, Machine Learning, Data Structures and Algorithms, Data Analysis, SQL, Figma, HTML, CSS, JavaScript, and React."
  },

  // AI and ML
  {
    keywords: ['artificial intelligence', 'machine learning', 'ai', 'ml', 'generative ai'],
    answer: "I'm particularly interested in Artificial Intelligence, Machine Learning, and Generative AI. I enjoy working with Python, NLP, RAG, and machine learning techniques to develop AI-driven applications."
  },

  // Projects
  {
    keywords: ['projects', 'project', 'github', 'portfolio projects'],
    answer: "I've worked on four major projects: Platform-independent Spam Detection API, Resume Analyzer and Job Matcher, AI Data Analysis and Reporting Agent, and Implementation of AI/ML for Predictive Analysis. You can explore them in the Projects section of my portfolio."
  },

  {
    keywords: ['spam detection', 'spam api'],
    answer: "My Platform-independent Spam Detection API is a project focused on identifying spam through an API that can be integrated across different platforms."
  },

  {
    keywords: ['resume analyzer', 'job matcher', 'resume'],
    answer: "My Resume Analyzer and Job Matcher project focuses on analyzing resumes and matching candidate profiles with job opportunities."
  },

  {
    keywords: ['data analysis agent', 'reporting agent'],
    answer: "My AI Data Analysis and Reporting Agent project focuses on using AI to support data analysis and automated reporting."
  },

  {
    keywords: ['predictive analysis', 'predictive analytics'],
    answer: "My predictive analysis project explores the implementation of Artificial Intelligence and Machine Learning techniques for predictive analysis."
  },

  // Internships
  {
    keywords: ['internship', 'internships', 'work experience', 'experience'],
    answer: "I've completed internships with Airkrit India Private Limited, Infosys Springboard Virtual Internship 6.0, and the AI for Sustainability Virtual Internship by 1M1B in collaboration with IBM SkillsBuild."
  },

  {
    keywords: ['infosys', 'loan eligibility'],
    answer: "During my Infosys Springboard Virtual Internship 6.0, I worked on an AI-Powered Loan Eligibility Advisory System featuring an AI chat interface, voice interaction, document verification, and PDF report generation."
  },

  {
    keywords: ['ibm', '1m1b', 'sustainability', 'ecoloop'],
    answer: "During the AI for Sustainability Virtual Internship by 1M1B and IBM SkillsBuild, I worked on EcoLoop, a smart waste management solution."
  },

  {
    keywords: ['airkrit', 'data analyst'],
    answer: "I worked as a Data Analyst Intern at Airkrit India Private Limited, gaining experience in data analysis and dashboard-related work."
  },

  // Achievements
  {
    keywords: ['achievements', 'hackathon', 'google hackathon'],
    answer: "My achievements include participating in Google India Girls Hackathon in 2023 and 2024, Infosys Springboard iAccelerate Women's Hackathon 2025, volunteering at Alliance One 3.0 CodeSangram, and contributing to the Alliance One 3.0 magazine."
  },

  // Certifications
  {
    keywords: ['certifications', 'certificates', 'nptel', 'microsoft', 'oracle'],
    answer: "My certifications include Microsoft Azure AI Foundation, Introduction to Database Systems by NPTEL, Introduction to Machine Learning by NPTEL, and AI Foundations Associate by Oracle."
  },

  // Contact
  {
    keywords: ['contact', 'email', 'reach', 'get in touch'],
    answer: "You can contact me using the contact form on my portfolio. You can also connect with me through LinkedIn or reach me by phone and WhatsApp."
  },

  {
    keywords: ['linkedin'],
    answer: "You can connect with me on LinkedIn: https://www.linkedin.com/in/shreya1709"
  },

  {
    keywords: ['github'],
    answer: "You can explore my projects and repositories on GitHub: https://github.com/Shreyasingh1709"
  },

  {
    keywords: ['leetcode'],
    answer: "You can visit my LeetCode profile: https://leetcode.com/u/RAfWyKf0Qn/"
  },

  {
    keywords: ['hackerrank'],
    answer: "You can visit my HackerRank profile: https://www.hackerrank.com/profile/shreyakumarisin1"
  }

];

export function findPortfolioAnswer(question: string): string {
  const normalizedQuestion = question.toLowerCase().trim();

  if (!normalizedQuestion) {
    return "Please enter a question about my portfolio.";
  }

  let bestMatch: PortfolioAnswer | null = null;
  let highestScore = 0;

  for (const item of portfolioKnowledge) {
    let score = 0;

    for (const keyword of item.keywords) {
      const normalizedKeyword = keyword.toLowerCase();

      if (normalizedQuestion.includes(normalizedKeyword)) {
        score += normalizedKeyword.includes(' ')
          ? 3
          : 1;
      }
    }

    if (score > highestScore) {
      highestScore = score;
      bestMatch = item;
    }
  }

  if (bestMatch && highestScore > 0) {
    return bestMatch.answer;
  }

  return "I'm currently designed to answer questions about Shreya's portfolio, including her education, skills, projects, internships, achievements, and certifications. Please ask me something related to these topics! 😊";
}
