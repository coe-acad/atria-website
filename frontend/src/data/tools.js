// Fallback data, used when the backend API is unreachable.
// Keep in sync with backend/config/tools.json.
export const FALLBACK_TOOLS = [
  {
    id: "course-copilot",
    name: "Course Copilot",
    tagline: "AI course creation for educators",
    description:
      "Course Copilot is an AI-powered course creation assistant for educators. It helps you design a complete course from your own materials — from curriculum and lecture plans to assessments — and then grades your students' answer sheets for you, with scores and feedback you can review, edit and export.",
    url: "https://course-copilot.atriauniversity.ai/login",
    video: "/videos/course-copilot.mp4",
    poster: "/videos/course-copilot-poster.png",
    duration: "1:29",
    accent: "purple",
    status: "live",
  },
  {
    id: "rehit",
    name: "ReHit",
    tagline: "Quiz yourself. Beat your score.",
    description:
      "Test what you know with quick quizzes. Answer questions, get your score instantly, and hit retry to beat your last attempt — the fastest way to find your weak spots before an exam does.",
    url: "https://rehit.atriauniversity.ai/",
    video: "/videos/rehit.mp4",
    poster: "/videos/rehit-poster.png",
    duration: "1:31",
    accent: "gold",
    status: "live",
  },
  {
    id: "checkpoint",
    name: "Checkpoint",
    tagline: "Run a live test with your class",
    description:
      "Checkpoint is a simple way to run a test with your class. Share one link, students type their name, and everyone starts together. You watch the answers arrive live and see who's struggling while the test is still on.",
    url: "https://checkpoint.atriauniversity.ai/",
    accent: "teal",
    status: "live",
    // Kept in the data but not shown on the home page. Remove to bring back.
    hidden: true,
  },
  {
    id: "viva-bot",
    name: "Viva Bot",
    tagline: "Practice your viva with AI",
    description:
      "An AI examiner for viva practice. Viva Bot asks you questions on your subject, follows up on your answers, and gives instant feedback — so the real viva feels like a rerun.",
    url: "https://www.convoed.com/teacher/classes",
    note: "Faculty must first be added to the AU account by the admin before they can log in.",
    accent: "blue",
    status: "live",
    // Kept in the data but not shown on the home page. Remove to bring back.
    hidden: true,
  },
];
