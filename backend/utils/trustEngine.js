// AI Trust Score Engine (0–100)
// Evaluates verified skills, projects, certificates, GitHub activity, achievements, and endorsements.

export const calculateTrustScore = ({ skills = [], projects = [], certificates = [], achievements = [], githubData = null, endorsements = [] }) => {
  let score = 0;
  const breakdown = {
    certificatesScore: 0,
    projectsScore: 0,
    skillsScore: 0,
    githubScore: 0,
    achievementsScore: 0,
    endorsementsScore: 0
  };

  // 1. Certificates (Max 25 pts)
  const verifiedCerts = certificates.filter(c => c.verified || c.fraudCheck?.status === "passed");
  breakdown.certificatesScore = Math.min(25, verifiedCerts.length * 8 + (certificates.length > 0 ? 5 : 0));
  score += breakdown.certificatesScore;

  // 2. Projects & Live Proof (Max 20 pts)
  const projectsWithLinks = projects.filter(p => p.repoUrl || p.liveUrl);
  breakdown.projectsScore = Math.min(20, projects.length * 5 + projectsWithLinks.length * 3);
  score += breakdown.projectsScore;

  // 3. Skills Coverage (Max 20 pts)
  const advancedSkills = skills.filter(s => s.level === "advanced");
  const intermediateSkills = skills.filter(s => s.level === "intermediate");
  breakdown.skillsScore = Math.min(20, skills.length * 2 + advancedSkills.length * 3 + intermediateSkills.length * 1.5);
  score += breakdown.skillsScore;

  // 4. GitHub Activity & Verification (Max 15 pts)
  if (githubData && githubData.publicRepos) {
    const repoPts = Math.min(8, githubData.publicRepos * 1.5);
    const starPts = Math.min(4, (githubData.stars || 0) * 0.5);
    const commitPts = githubData.totalCommits > 50 ? 3 : 1;
    breakdown.githubScore = Math.min(15, Math.round(repoPts + starPts + commitPts));
  } else {
    breakdown.githubScore = 5; // Default baseline for profile setup
  }
  score += breakdown.githubScore;

  // 5. Achievements Timeline (Max 10 pts)
  breakdown.achievementsScore = Math.min(10, achievements.length * 3);
  score += breakdown.achievementsScore;

  // 6. Skill Endorsements & Organization Verification (Max 10 pts)
  breakdown.endorsementsScore = Math.min(10, endorsements.length * 2.5);
  score += breakdown.endorsementsScore;

  const totalScore = Math.min(100, Math.round(score));

  let tier = "Unverified";
  if (totalScore >= 85) tier = "Platinum Tier (Top 5%)";
  else if (totalScore >= 70) tier = "Gold Verified";
  else if (totalScore >= 50) tier = "Silver Verified";
  else if (totalScore >= 30) tier = "Bronze Verified";

  return {
    score: totalScore,
    tier,
    breakdown
  };
};
