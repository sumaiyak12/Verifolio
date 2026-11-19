// AI ATS (Applicant Tracking System) Resume Analysis Engine

export const analyzeResumeAts = ({ resumeText, jobRole = "Full Stack Developer", targetKeywords = [] }) => {
  if (!resumeText || resumeText.length < 20) {
    return {
      atsScore: 45,
      formattingScore: 60,
      keywordMatchScore: 40,
      matchedKeywords: ["JavaScript", "HTML", "CSS"],
      missingKeywords: ["TypeScript", "Docker", "CI/CD", "Jest", "MongoDB"],
      formattingSuggestions: [
        "Use standard section headers like 'Experience', 'Education', 'Projects', and 'Skills'",
        "Ensure dates are formatted consistently (e.g. MMM YYYY)",
        "Avoid multi-column tables that ATS parsers fail to read"
      ],
      recommendations: [
        "Include quantitative metrics (e.g., 'Improved API latency by 35%')",
        "Add Docker and Cloud Deployment skills to match full-stack standards",
        "Add direct links to live GitHub repositories"
      ]
    };
  }

  const roleKeywords = {
    "Frontend Developer": ["React", "JavaScript", "TypeScript", "HTML5", "CSS3", "Redux", "Tailwind", "Next.js", "Jest", "Git"],
    "Backend Developer": ["Node.js", "Express", "MongoDB", "PostgreSQL", "REST APIs", "Docker", "Redis", "Microservices", "JWT", "Git"],
    "Full Stack Developer": ["React", "Node.js", "JavaScript", "TypeScript", "Express", "MongoDB", "REST APIs", "Docker", "Git", "CI/CD"]
  };

  const keywordsToCheck = targetKeywords.length > 0
    ? targetKeywords
    : (roleKeywords[jobRole] || roleKeywords["Full Stack Developer"]);

  const textLower = resumeText.toLowerCase();
  const matchedKeywords = [];
  const missingKeywords = [];

  keywordsToCheck.forEach(kw => {
    if (textLower.includes(kw.toLowerCase())) {
      matchedKeywords.push(kw);
    } else {
      missingKeywords.push(kw);
    }
  });

  const keywordMatchScore = Math.round((matchedKeywords.length / keywordsToCheck.length) * 100);
  const formattingScore = textLower.includes("education") && textLower.includes("experience") ? 90 : 70;
  const atsScore = Math.round(keywordMatchScore * 0.6 + formattingScore * 0.4);

  return {
    atsScore,
    formattingScore,
    keywordMatchScore,
    matchedKeywords,
    missingKeywords,
    formattingSuggestions: [
      "Keep font sizes consistent and use bullet points for experience items.",
      "Include a dedicated 'Technical Skills' section near the top.",
      "Ensure document contact info contains LinkedIn and Portfolio URLs."
    ],
    recommendations: missingKeywords.length > 0
      ? [
          `Incorporate missing keywords like ${missingKeywords.slice(0, 3).join(", ")} into project descriptions.`,
          "Quantify your impacts with metrics and stats in work achievements.",
          "Link your verified Verifolio digital passport URL in the contact section."
        ]
      : ["Your resume is highly optimized for ATS scanners for " + jobRole + "!"]
  };
};
