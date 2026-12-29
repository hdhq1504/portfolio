export const site = {
  name: "Ho Duc Hoang Quan",
  role: "Developer",
  email: "hoquan15042004@gmail.com",
  github: "https://github.com/hdhq1504",
  location: "Ho Chi Minh City, Vietnam",
};

export const about =
  "I'm a developer in Ho Chi Minh City, currently at Salto Vietnam. I like taking a messy problem apart and putting it back together as something simple to use. I work on both the interface and the code behind it, and I want to get better at automating what people shouldn't have to do by hand.";

export interface Job {
  role: string;
  company: string;
  duration: string;
  /** Told as a chat: what someone would ask, and the answers. */
  thread: { question: string; answers: string[] }[];
}

export const experiences: Job[] = [
  {
    role: "Developer",
    company: "Salto Vietnam",
    duration: "Aug 2026 – Present",
    thread: [
      {
        question: "Where are you working now?",
        answers: ["At Salto Vietnam, as a Developer, since August 2026"],
      },
    ],
  },
  {
    role: "Frontend Developer",
    company: "LAZINET Applied Technology Company Limited",
    duration: "Jul 2025 – Sep 2025",
    thread: [
      {
        question: "What did you do at LAZINET?",
        answers: [
          "Built a real-time chat application together with a backend developer",
        ],
      },
      {
        question: "Which part was yours?",
        answers: [
          "Developed the user interface and integrated RESTful APIs for messaging",
          "Implemented real-time messaging, user authentication and message handling",
        ],
      },
      {
        question: "And how did the team work?",
        answers: [
          "Worked under mentor guidance and took part in product demo sessions",
        ],
      },
      {
        question: "What did you build it with?",
        answers: ["ReactJS, Node.js, Express and RESTful APIs"],
      },
    ],
  },
];

export const skillGroups = [
  { title: "Languages", skills: ["JavaScript", "TypeScript", "HTML5", "CSS3"] },
  { title: "Frontend", skills: ["ReactJS", "Next.js"] },
  { title: "Backend", skills: ["Laravel", "RESTful API"] },
  { title: "Database", skills: ["PostgreSQL", "SQL Server"] },
  { title: "Concepts", skills: ["OOP", "API Integration"] },
  { title: "Tools", skills: ["Git"] },
];

export const education = {
  degree: {
    title: "Bachelor's Degree, Information Technology",
    detail: "Ho Chi Minh City University of Industry and Trade (HUIT)",
    date: "2022 – 2026",
    gpa: 3.31,
    maxGpa: 4,
  },
  toeic: {
    title: "TOEIC",
    detail: "Listening 450, Reading 380",
    score: 830,
    maxScore: 990,
  },
  award: {
    title: "Student Scientific Research Competition",
    detail: "Research and innovation in information technology",
    date: "February 2025",
    prize: "Consolation Prize",
  },
};
