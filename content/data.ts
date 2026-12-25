// All site content lives here. Every claim is sourced from the resume, the
// Sprinklr internship report, the public GitHub repos/READMEs, or LeetCode's API.

export const profile = {
  name: "Rishiraj",
  fullName: "Rishiraj Chaudhary",
  role: "Software engineer, agentic AI & backend",
  email: "rishiraj17@gmail.com",
  github: "https://github.com/rishiraj-chaudhary",
  linkedin: "https://www.linkedin.com/in/rishiraj-chaudhary-7180551a6",
  leetcode: "https://leetcode.com/u/rishiraj617/",
  resume: "/Rishiraj_Resume.pdf",
  location: "Delhi, India",
  headline: ["I build AI systems", "that can show their work."],
  intro:
    "Final-year CSAI student at NSUT. I build agent pipelines and then measure whether they are right: an evaluation framework for a LangGraph multi-agent system at Sprinklr, an argument-reputation engine in VEIL, and a hallucination-detection study in TRIX.",
  about: [
    "I study Computer Science and AI at Netaji Subhas University of Technology, Delhi (CGPA 8.6). My work sits where backend engineering meets LLM systems: retrieval, tool-calling agents, queues, sockets, and the unglamorous part, deciding whether the output can be trusted.",
    "This summer I interned at Sprinklr in the IntuitionX AskAI+ team, building the evaluation harness for a production multi-agent system. My own projects follow the same instinct: VEIL traces every score back to a decision, ZENOVA gates an agent's write actions behind confirmation and a veto layer, and TRIX asks when a model's consistent answers are still wrong.",
    "Next, I join GoDaddy as an intern. I also solve algorithm problems daily: 2,241 on LeetCode and a 216-day streak.",
  ],
};

// Stated by Rishiraj. Role title and dates are not published here until he supplies them.
export const upcoming = { org: "GoDaddy", role: "Intern", status: "Upcoming" };

export const stats = [
  { value: "2,241", label: "LeetCode problems solved" },
  { value: "8.6", label: "CGPA, B.Tech CSAI" },
  { value: "1st", label: "Fintestico hackathon, 5,000+ teams" },
  { value: "11", label: "metrics in the Sprinklr evaluator" },
];

export type SkillGroup = { id: string; title: string; note: string; items: { name: string; proof: string }[] };

export const skills: SkillGroup[] = [
  {
    id: "lang", title: "Languages", note: "Daily drivers first.",
    items: [
      { name: "JavaScript", proof: "VEIL and ZENOVA, both full-stack (~1.6 MB and ~1.2 MB of JS)." },
      { name: "Python", proof: "Sprinklr evaluation pipelines; TRIX / RAMP reference implementation." },
      { name: "Java", proof: "Listed on resume." },
    ],
  },
  {
    id: "fe", title: "Frontend", note: "Enough to ship the whole product.",
    items: [
      { name: "React", proof: "VEIL (React 19) and ZENOVA frontends." },
      { name: "Tailwind CSS", proof: "VEIL and this site." },
      { name: "Zustand", proof: "State management in VEIL." },
      { name: "Socket.IO client", proof: "Live debates and collaborative playlists." },
    ],
  },
  {
    id: "be", title: "Backend", note: "Where most of my time goes.",
    items: [
      { name: "Node.js / Express", proof: "Both products: controllers, services, validators, middleware." },
      { name: "REST + WebSockets", proof: "Debate rooms, presence, live playlist sync." },
      { name: "JWT auth", proof: "VEIL: short-lived access token, rotating httpOnly refresh cookie." },
      { name: "Job queues", proof: "VEIL: MongoDB-backed queue with atomic claims and exponential backoff." },
      { name: "Testing", proof: "VEIL 149 tests; ZENOVA 85 backend tests + CI." },
    ],
  },
  {
    id: "db", title: "Databases", note: "Document store, plus vectors.",
    items: [
      { name: "MongoDB / Mongoose", proof: "Primary store in VEIL and ZENOVA." },
      { name: "Atlas Vector Search", proof: "VEIL: 384-d claim embeddings for reputation matching." },
      { name: "Elasticsearch + Kibana", proof: "Sprinklr internship tooling." },
    ],
  },
  {
    id: "ai", title: "AI / ML & agents", note: "The thread running through everything.",
    items: [
      { name: "LangGraph", proof: "Sprinklr system under test; VEIL sparring agent." },
      { name: "LLM-as-judge evals", proof: "11-metric weighted grader with hard-fail gates (Sprinklr)." },
      { name: "RAG / retrieval", proof: "VEIL: vector search → BM25 rerank → LLM rerank." },
      { name: "Tool-calling agents", proof: "ZENOVA assistant: auth, confirmation, veto layer, verifier." },
      { name: "Gemini, Groq, Whisper", proof: "ZENOVA (Gemini, Whisper); VEIL (Groq Llama 3.x)." },
      { name: "NLI + conformal methods", proof: "TRIX: DeBERTa NLI validation, conformal risk control." },
    ],
  },
  {
    id: "tools", title: "Tools & deployment", note: "",
    items: [
      { name: "Git / GitHub / GitLab", proof: "34 + 71 + 3 commits across the featured repos." },
      { name: "Vercel", proof: "VEIL is deployed on Vercel." },
      { name: "GitHub Actions CI", proof: "ZENOVA test pipeline." },
      { name: "Hoppscotch", proof: "API testing (resume)." },
    ],
  },
];

export type Project = {
  slug: string; name: string; tag: string; oneLiner: string; year: string;
  stack: string[]; github: string; live?: string; status?: string;
  problem: string; what: string; contribution: string;
  architecture: string[]; decisions: { title: string; body: string }[];
  numbers: { value: string; label: string }[]; limits: string[];
  figure?: { src: string; alt: string; caption: string; width: number; height: number };
};

export const projects: Project[] = [
  {
    slug: "veil", name: "VEIL", tag: "AI debate platform", year: "2026",
    oneLiner: "An AI-scored debate platform where every claim you make builds a permanent argument reputation.",
    stack: ["React 19", "Node/Express", "MongoDB Atlas", "Vector Search", "Groq (Llama 3.x)", "Socket.IO", "Zustand"],
    github: "https://github.com/rishiraj-chaudhary/VEIL", live: "https://veil-lvmb.vercel.app",
    problem: "Online arguments evaporate. Nothing records what you claimed, who challenged it, or whether it survived.",
    what: "Debates are structured and scored in real time. Each claim is extracted, embedded and stored in a claim graph; when someone rebuts it in a later debate the rebuttal is matched semantically, judged, and the claim's resilience score moves.",
    contribution: "Built the full stack: the claim-reputation engine, the AI pipelines, retrieval, the job queue, auth, real-time layer and the test suite.",
    architecture: [
      "React 19 + Zustand client over REST and Socket.IO",
      "Express: rateLimit → cors → validate → controller → service",
      "9 multi-node AI pipelines under services/graph (debate turn, fallacy, feed ranking, performance, perception, community health …)",
      "MongoDB Atlas with $vectorSearch; Groq for LLMs; HuggingFace all-MiniLM-L6-v2 for 384-d embeddings",
    ],
    decisions: [
      { title: "Every score is explainable", body: "Each graph threads a mutable state object and appends to a decisionTrace, so any score can be explained back to the user." },
      { title: "Retrieval degrades gracefully", body: "Atlas vector search, then in-process BM25 rerank, then LLM rerank. Each tier is the fallback for the one above, and embeddings are cached by content hash." },
      { title: "Scoring resists gaming", body: "Quality weights substance 40%, evidence 18%. 'Studies show' with no finding scores low, and padded transition words score worse than a bare assertion. Winners weigh argument quality 40%, rebuttals 30%, conduct 15%, votes 15%, so reasoning beats popularity." },
      { title: "Background work survives restarts", body: "A MongoDB-backed queue with atomic claims, retries and exponential backoff, instead of adding Redis as a hard dependency." },
    ],
    numbers: [
      { value: "9", label: "AI pipelines" }, { value: "149", label: "tests" },
      { value: "384-d", label: "claim embeddings" }, { value: "34", label: "commits" },
    ],
    limits: ["Vector search needs MongoDB Atlas; RAG disables itself locally.", "Scores come from LLMs and vary slightly between runs."],
  },
  {
    slug: "zenova", name: "ZENOVA", tag: "AI music wellbeing companion", year: "2025–26",
    oneLiner: "Describe how you feel, get songs chosen for that state with a reason for each, and track how music and mood relate.",
    stack: ["React", "Node/Express", "MongoDB", "Socket.IO", "Gemini", "Whisper", "Spotify API"],
    github: "https://github.com/rishiraj-chaudhary/ZENOVA", status: "Live demo is offline right now.",
    problem: "Finding music for a specific emotional state is hard, and wellbeing tools tend to be isolated, generic and unmeasured.",
    what: "Gemini reads mood from text or voice, recommendations resolve through Spotify with an explanation per song, and playlists sync live between people. Multi-week plans adapt from check-in history. It is explicitly not therapy: messages indicating self-harm return crisis contacts instead of recommendations.",
    contribution: "Built the full-stack product, including the tool-calling assistant, the adaptive plan engine, the real-time collaboration and the test suite.",
    architecture: [
      "React client; Express API in controller / service / model layers",
      "Socket.IO rooms for presence, invites, QR join and live playlist sync",
      "Gemini for mood detection and reflection; Whisper for voice; Spotify for resolution",
      "Gamification service: points, levels, badges, streaks, leaderboards",
    ],
    decisions: [
      { title: "An agent that can't act unchecked", body: "The assistant is tool-calling with authorization, a one-time confirmation for write actions, a safety layer with veto controls, and a verifier that checks numerical claims against tool outputs." },
      { title: "Adaptive plans from deterministic rules", body: "7 rules adjust sessions based on adherence, timing drift and measured progress, with causal insight from randomized controls and counterfactual baselines. Rules, not an LLM, make the adjustment." },
      { title: "Safety before recommendation", body: "Crisis detection runs first and returns region-aware helplines." },
      { title: "Privacy as a feature", body: "Consent gating plus data export and deletion." },
    ],
    numbers: [
      { value: "85", label: "backend tests + CI" }, { value: "7", label: "plan-adjustment rules" },
      { value: "71", label: "commits" }, { value: "3", label: "AI integrations" },
    ],
    limits: ["Spotify playback needs Premium; free accounts get previews or a YouTube fallback.", "No frontend test coverage; single instance, no cache layer."],
  },
  {
    slug: "trix", name: "TRIX / RAMP", tag: "BTP research implementation", year: "2026",
    oneLiner: "Detecting hallucinations that a model repeats consistently, by looking for interactions rather than disagreement.",
    stack: ["Python", "PyTorch", "Transformers", "DeBERTa NLI", "PopQA", "pytest"],
    github: "https://github.com/rishiraj-chaudhary/TRIX",
    problem: "Methods like semantic entropy catch models that waver. They miss errors a model makes consistently across prompt phrasings.",
    what: "Core idea: genuine knowledge is additive; hallucination is interaction. TRIX-L fits a robust model of claim, prompt and model effects and reads the residual interaction as a hallucination signal. RAMP probes claims with typed mutations (equivalence, negation, contrast, entailment) and fuses the verdicts under conformal risk control.",
    contribution: "Co-author of the BTP report (with Anant Bansal and Paawan Khurana; supervised by Prof. M. P. S. Bhatia, NSUT). The reference implementation lives in this repo: estimators, baselines, experiments and tests.",
    architecture: [
      "trix_l.py: median-polish fit with interaction energy and self-excess per claim",
      "ramp.py: Beta likelihoods, Dawid–Skene-style posterior, incoherence score",
      "fusion.py + conformal.py: logistic stacking and a risk-controlled flag threshold",
      "baselines.py: token probability, semantic entropy, cross-model disagreement, MetaQA",
    ],
    decisions: [
      { title: "Honest about the evidence", body: "A synthetic simulator checks the code but is labelled as not evidence for the hypotheses. Real results come only from a separate PopQA pilot." },
      { title: "Real pilot on a laptop", body: "Qwen2.5-0.5B generating, with SmolLM2-360M and LFM2-350M as probes. Weak models and fewer questions than the 7–9B plan, and the README says so." },
      { title: "Failure modes documented", body: "Misconceptions shared by every model leave no interaction, so every method scores them as correct." },
    ],
    numbers: [
      { value: "3", label: "pilot models" }, { value: "4+", label: "baselines" },
      { value: "13", label: "unit tests" }, { value: "8", label: "hypotheses, H1–H8" },
    ],
    limits: ["Pilot models are far smaller than the planned setup.", "Synthetic results validate code, not hypotheses."],
    figure: { src: "/trix-residuals.png", width: 2340, height: 660, alt: "Four heatmaps of TRIX-L residuals across eight prompt families and three models. Correct answers leave flat residuals; the confabulated answer Paris leaves large scattered residuals.", caption: "TRIX-L residuals from the PopQA pilot. Correct answers (left two) leave flat residuals; a consistent wrong answer (third) leaves a strong interaction signature." },
  },
];

export const experience = {
  org: "Sprinklr", team: "IntuitionX AskAI+", role: "Product Engineering Intern, Agentic AI Evaluation",
  period: "Jun – Jul 2026", dates: "1 Jun – 24 Jul 2026",
  summary: "Built the automated evaluation system for the Ads Causality Copilot, a LangGraph multi-agent system that explains why advertising metrics change.",
  points: [
    "Built an evaluation framework with ground-truth generation, LLM-as-a-judge and deterministic grading across 11 weighted metrics.",
    "Designed Python pipelines for synthetic test-case generation, regression testing, and offline and live agent-run evaluation, cutting validation from 6 minutes per case to near-zero.",
    "Added hard-fail gating so agent evaluation is reliable and reproducible.",
    "Mapped each of the 11 metrics to the component responsible, enabling targeted defect localisation and root-cause analysis.",
  ],
  tech: ["Python", "LangGraph", "Elasticsearch", "Kibana", "Prompt engineering"],
};

export const education = [
  { school: "Netaji Subhas University of Technology, Delhi", course: "B.Tech, Computer Science & AI", period: "2023 – present", score: "CGPA 8.6" },
  { school: "The Vivekanand School, Delhi", course: "Class XII (CBSE)", period: "2021 – 2023", score: "94.5%" },
  { school: "Delhi Public School, Greater Noida", course: "Class X (CBSE)", period: "2013 – 2021", score: "93%" },
];

export const achievements = [
  { title: "First place, Fintestico Hackathon", meta: "NSUT, Sept 2025", body: "Among 5,000+ registered teams." },
  { title: "JEE Main 2023", meta: "Dec 2022", body: "CRL 2975, 99.75 percentile." },
  { title: "Advanced DSA certification", meta: "Jan 2024", body: "" },
  { title: "Full-stack web development certification", meta: "Jan 2025", body: "" },
];
export const coursework = ["Operating Systems", "DBMS", "Object-Oriented Programming", "Artificial Intelligence"];

// LeetCode snapshot via leetcode.com/graphql, 25 Dec 2026. No contest rating exists for this account.
export const leetcode = {
  asOf: "25 Dec 2026", total: 2241, easy: 337, medium: 1454, hard: 450,
  rank: 1719, streak: 216, activeDays: 354, since: 2023,
  topics: [
    { name: "Dynamic Programming", n: 448 }, { name: "Hash Table", n: 513 }, { name: "Math", n: 386 },
    { name: "Greedy", n: 338 }, { name: "Binary Search", n: 221 }, { name: "DFS", n: 215 },
    { name: "BFS", n: 176 }, { name: "Bit Manipulation", n: 160 }, { name: "Graph Theory", n: 128 },
    { name: "Sliding Window", n: 116 }, { name: "Backtracking", n: 78 }, { name: "Union-Find", n: 76 },
  ],
};

// Fallback if the GitHub API is unreachable at build/revalidate time.
export const githubFallback = {
  publicRepos: 10,
  languages: { JavaScript: 2772686, HTML: 3137000, Python: 116330, CSS: 5856 } as Record<string, number>,
};

// Journey map: every stop is sourced from the resume or the Sprinklr report.
export const journey: { year: string; title: string; body: string; tag: string; org?: "godaddy" | "sprinklr" | "leetcode" }[] = [
  { year: "2013", title: "Delhi Public School", body: "Eight years at DPS Greater Noida, finishing Class X with 93%.", tag: "School" },
  { year: "2021", title: "The Vivekanand School", body: "Class XII, CBSE: 94.5%.", tag: "School" },
  { year: "Dec 2022", title: "JEE Main", body: "CRL 2975, 99.75 percentile.", tag: "Exam" },
  { year: "2023", title: "NSUT, Delhi", body: "Started B.Tech in Computer Science & AI. Also started solving on LeetCode this year.", tag: "University", org: "leetcode" },
  { year: "Jan 2024", title: "Advanced DSA", body: "Advanced DSA certification, with the LeetCode streak well underway.", tag: "Certification" },
  { year: "Jan 2025", title: "Full-stack web development", body: "Full-stack development certification. Then the first real products: ZENOVA, then VEIL.", tag: "Certification" },
  { year: "Sep 2025", title: "Fintestico Hackathon", body: "First place among 5,000+ registered teams, hosted at NSUT.", tag: "Win" },
  { year: "Jun 2026", title: "Sprinklr", body: "Product Engineering Intern in IntuitionX AskAI+. Built an 11-metric evaluation framework for a LangGraph multi-agent system.", tag: "Internship", org: "sprinklr" },
  { year: "Sep 2026", title: "TRIX / RAMP", body: "BTP report on detecting consistent hallucinations, with a reference implementation and a real PopQA pilot.", tag: "Research" },
  { year: "Dec 2026", title: "2,241 solved", body: "LeetCode count on 25 Dec 2026, with a 216-day streak.", tag: "Now", org: "leetcode" },
  { year: "Next", title: "GoDaddy", body: "Joining GoDaddy as an intern.", tag: "Upcoming internship", org: "godaddy" },
];
