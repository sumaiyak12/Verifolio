export const ROLE_ROADMAPS = {
  "Frontend Developer": {
    required: ["HTML", "CSS", "JavaScript", "React", "TypeScript", "Next.js", "Testing", "Git"],
    resources: {
      "Next.js": "Build 2 SSR projects; official Next.js docs 'Learn' course",
      "Testing": "Learn Jest + React Testing Library; write tests for one existing project",
      "TypeScript": "Convert one JS project to TS incrementally"
    }
  },
  "Backend Developer": {
    required: ["Node.js", "Express", "MongoDB", "SQL", "REST APIs", "Docker", "Testing", "Git"],
    resources: {
      "Docker": "Containerize one existing backend project",
      "SQL": "Practice on a relational DB (Postgres) alongside MongoDB"
    }
  },
  "Full Stack Developer": {
    required: ["JavaScript", "React", "Node.js", "MongoDB", "REST APIs", "Git", "Deployment", "Testing"],
    resources: {
      "Deployment": "Deploy a full project on Render/Vercel + MongoDB Atlas"
    }
  }
};