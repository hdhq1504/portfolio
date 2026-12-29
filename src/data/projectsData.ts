import type { Detail } from "@/components/Closeup";

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  tags: string[];
  year: string;
  category: string;
  /** Record cover, drawn by scripts/generate-covers.mjs. */
  cover: string;
  /** Colour of the empty top third of the cover, where the title sits. */
  coverTone: "black" | "white";
  /** The one colour of the project, always next to black. */
  color: string;
  /** Backdrop of the project page. CC0 photos from StockSnap, blurred. */
  gradient: string;
  image: string;
  /** Points of interest in `image`. */
  details: Detail[];
  screen: { src: string; caption: string };
  phone: string;
  link: string;
  liveUrl?: string;
  features: string[];
  challenges?: string[];
  role?: string;
  duration?: string;
}

export const projects: Project[] = [
  {
    id: "huit-social-credits",
    title: "HUIT Social Credits",
    description:
      "A web application for managing community service activities and the credits students earn from them, with face-recognition attendance, approval workflows and automated email reminders.",
    longDescription: `HUIT Social Credits is a bachelor's thesis in Information Technology at Ho Chi Minh City University of Industry and Trade, completed as a team project in which I worked as a full-stack developer. It is a web application for managing the community service activities students take part in and the credits they earn from them.

The system covers the full process, from creating and approving activities to recording attendance and reviewing credits. Attendance is taken through face recognition on a webcam, which replaces the manual roll call. The frontend is built with React, and the backend with Node.js, Express and PostgreSQL.`,
    tags: ["ReactJS", "Node.js", "Express", "PostgreSQL", "Prisma"],
    year: "2025",
    category: "Bachelor's Thesis",
    cover: "/covers/huit-social-credits.svg",
    coverTone: "black",
    color: "var(--color-orange)",
    gradient: "/gradients/huit.webp",
    image: "/projects/huit-home.webp",
    details: [
      {
        text: "Students can search activities by name, location or credit group.",
        x: 30,
        y: 58,
        zoom: 1.7,
      },
      {
        text: "Activities, attendance and feedback remain accessible from the header.",
        x: 72,
        y: 5,
        zoom: 1.9,
      },
      {
        text: "Featured activities, selected by the management board, appear below the search.",
        x: 50,
        y: 80,
        zoom: 1.6,
      },
    ],
    screen: { src: "/projects/huit-login.webp", caption: "Sign-in page" },
    phone: "/projects/huit-mobile.webp",
    link: "https://github.com/hdhq1504/huit-social-credits",
    liveUrl: "https://huit-social-credits.vercel.app",
    features: [
      "Attendance by face recognition",
      "Approval workflow for activities",
      "Role-based access for students, lecturers and administrators",
      "Automated email reminders for students short of credits",
      "Installable as a progressive web app",
    ],
    challenges: [
      "Maintaining face recognition accuracy in varied lighting conditions",
      "Designing a scalable database schema for role-based access",
      "Optimizing the delivery of real-time notifications",
    ],
    role: "Full-stack Developer",
    duration: "6 months",
  },
  {
    id: "note-taking-app",
    title: "Note Taking App",
    description:
      "A collaborative workspace for writing and organizing documents, with real-time editing, nested pages, full-text search and role-based permissions.",
    longDescription: `Note Taking App is a collaborative workspace for writing and organizing documents. Pages can be nested inside one another, in a structure similar to Notion's, so that related documents stay together.

Several people can edit the same document in real time, while role-based permissions determine who has access. Documents can be found through full-text search, and deleted ones can be recovered. The application is built with Next.js and TypeScript, with Convex for data and Clerk for authentication.`,
    tags: ["Next.js", "TypeScript", "Convex", "Clerk"],
    year: "2026",
    category: "Personal Project",
    cover: "/covers/note-taking-app.svg",
    coverTone: "white",
    color: "var(--color-green)",
    gradient: "/gradients/note-taking-app.webp",
    image: "/projects/note-taking-app.webp",
    details: [
      {
        text: "The heading states the purpose of the application, and a single button leads into it.",
        x: 50,
        y: 32,
        zoom: 1.6,
      },
      {
        text: "Users can switch between the light and dark themes from the corner.",
        x: 97,
        y: 5,
        zoom: 2.8,
      },
      {
        text: "The illustrations remain black and white in both themes.",
        x: 48,
        y: 75,
        zoom: 1.7,
      },
    ],
    screen: {
      src: "/projects/note-taking-app-dark.webp",
      caption: "Dark theme",
    },
    phone: "/projects/note-taking-app-mobile.webp",
    link: "https://github.com/hdhq1504/note-taking",
    liveUrl: "https://jotion-note-taking-eta.vercel.app",
    features: [
      "Real-time collaborative editing",
      "Nested document structure",
      "Full-text search",
      "Role-based permissions",
      "Recovery of deleted documents",
    ],
    role: "Full-stack Developer",
    duration: "3 months",
  },
  {
    id: "nextalk",
    title: "NexTalk",
    description:
      "A real-time chat application with user authentication, live messaging, online status and message history, designed for both desktop and mobile.",
    longDescription: `NexTalk is a real-time chat application that I designed and developed independently, from the user interface to the backend. The interface is built for both desktop and mobile.

Messages are exchanged in real time over WebSocket. The application also provides user authentication, online status and message history.`,
    tags: ["ReactJS", "Node.js", "Express", "RESTful API"],
    year: "2026",
    category: "Personal Project",
    cover: "/covers/nextalk.svg",
    coverTone: "black",
    color: "var(--color-purple)",
    gradient: "/gradients/nextalk.webp",
    image: "/projects/nextalk.webp",
    details: [
      {
        text: "Users sign in with an email address and a password.",
        x: 25,
        y: 46,
        zoom: 2,
      },
      {
        text: "The password can be revealed before it is submitted.",
        x: 28,
        y: 56,
        zoom: 2.6,
      },
      {
        text: "New users can reach the sign-up page from a link below the button.",
        x: 25,
        y: 71,
        zoom: 2.4,
      },
    ],
    screen: { src: "/projects/nextalk-signup.webp", caption: "Sign-up page" },
    phone: "/projects/nextalk-mobile.webp",
    link: "https://github.com/hdhq1504/nextalk",
    liveUrl: "https://nextalk-frontend.vercel.app",
    features: [
      "Real-time messaging over WebSocket",
      "User authentication",
      "Online and offline status",
      "Message history",
    ],
    role: "Full-stack Developer",
    duration: "2 months",
  },
];

export function getProjectById(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}
