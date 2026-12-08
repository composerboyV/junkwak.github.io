// English card index for en/index.html. Keep ids and categories in step with ../projects.js.
// "detailLang": "ko" marks cards whose detail page is only in Korean so far.
const projects = [
  {
    "id": "mirai",
    "category": "ai",
    "appIcon": "../assets/hackathon-tokyo/event-logo-icon.png",
    "appIconAlt": "42 Asia Hackathon 2026 in Tokyo logo",
    "title": "42 Asia Hackathon 2026 in Tokyo",
    "award": "Tokyo · 3rd place",
    "subtitle": "Team Mirai 未来 · 4 AI agents",
    "period": "Nov 9 — 11, 2026 · 42 hours",
    "description": "AI agents for the French Chamber of Commerce and Industry in Japan (CCIFJ). They support staff with member inquiries, event recommendations, business matching and member-demand analysis, and help member organizations and members with their activities.",
    "tags": [
      "AI Agent",
      "LLM",
      "Node.js",
      "Azure"
    ],
    "role": "Platform & infra / A3·A4 agents",
    "url": "../projects/mirai/en/"
  },
  {
    "id": "stoolcare",
    "category": "work",
    "title": "Stool Care",
    "subtitle": "Stool & meal logging · Healthcare",
    "period": "Oct 2025 — Present",
    "description": "A healthcare app for logging stool and meals with photos, then checking the analysis results and past records.",
    "tags": [
      "Flutter",
      "Dart",
      "NestJS",
      "PostgreSQL"
    ],
    "role": "App & backend / Operations",
    "url": "../projects/stoolcare/",
    "detailLang": "ko",
    "appIcon": "../assets/app-icons/stoolcare.jpg",
    "appIconAlt": "Stool Care app icon"
  },
  {
    "id": "fecal-qa",
    "category": "work",
    "title": "Fecal Scanner",
    "subtitle": "Stool photo analysis · Record history",
    "period": "Oct 2025 — Present",
    "description": "An app for photographing a stool sample, checking the AI analysis result, and looking back at earlier records.",
    "tags": [
      "Flutter",
      "Dart",
      "Go",
      "Firebase"
    ],
    "role": "Maintenance / QA / App development",
    "url": "../projects/fecal-qa/",
    "detailLang": "ko",
    "appIcon": "../assets/app-icons/fecal-scanner.jpg",
    "appIconAlt": "Fecal Scanner app icon"
  },
  {
    "id": "fecal-m",
    "category": "work",
    "title": "Fecal Scanner-M",
    "status": "Clinical trial plan approved",
    "subtitle": "Class 2 digital medical device · Stool photo analysis",
    "period": "Mar 2026 — Present",
    "description": "Medical device software that analyzes stool photos from patients with ulcerative colitis to show disease activity. Clinicians can review each patient's results and test history on the web.",
    "tags": [
      "Flutter",
      "Go",
      "FastAPI",
      "GCP"
    ],
    "role": "Development / Security verification",
    "url": "../projects/fecal-m/",
    "detailLang": "ko",
    "appIcon": "../assets/app-icons/fecal-scanner-m.png",
    "appIconAlt": "Fecal Scanner-M app icon"
  },
  {
    "id": "hackathon",
    "category": "ai",
    "icon": "📑",
    "title": "BidScope · Public tender review agent",
    "subtitle": "Public tender RFP review · AI agents by field",
    "period": "Sep 2026 — Oct 2026",
    "description": "An AI agent that reads public tender notices on Korea's national procurement portal for you and checks whether each condition matches your company. Every condition is shown with the original notice text and the company's evidence side by side.",
    "tags": [
      "Python",
      "FastAPI",
      "React",
      "Mistral AI"
    ],
    "role": "Deep-analysis agent / Planning & development",
    "url": "../projects/hackathon/",
    "detailLang": "ko"
  },
  {
    "id": "admin",
    "category": "work",
    "icon": "🖥️",
    "title": "Admin web for each service",
    "subtitle": "Stool Care · Fecal Scanner · Fecal Scanner-M",
    "period": "Mar 2026 — Nov 2026",
    "description": "Admin web tools where operators and clinicians of the three services work with user records and test photos. The focus was on checking admin access and limiting what each person can see on the server side.",
    "tags": [
      "React",
      "Next.js",
      "NestJS",
      "Firebase"
    ],
    "role": "Admin web / Access control",
    "url": "../projects/admin/",
    "detailLang": "ko"
  },
  {
    "id": "band",
    "category": "personal",
    "icon": "🎸",
    "title": "WE ARE BAND · 42 BAND · 악사모",
    "subtitle": "Sheet music, song picks & schedules for bands",
    "period": "Jul 2026 — Dec 2026",
    "description": "A website where band members suggest songs, share sheet music and videos, and check rehearsal schedules.",
    "tags": [
      "Next.js",
      "Supabase",
      "PostgreSQL",
      "Vercel"
    ],
    "role": "Web development · Deployment",
    "url": "../projects/band/",
    "detailLang": "ko"
  },
  {
    "id": "coupang",
    "category": "personal",
    "icon": "🚚",
    "title": "Coupang Order Viewer",
    "subtitle": "Desktop tool built on order emails",
    "period": "May 2026 — Jun 2026",
    "description": "A Windows app that gathers order and shipping details from Coupang order emails so you can review them and save them to Excel.",
    "tags": [
      "C#",
      ".NET 8",
      "WPF",
      "MVVM"
    ],
    "role": "Desktop app",
    "url": "../projects/coupang/",
    "detailLang": "ko"
  },
  {
    "id": "webserver",
    "category": "study",
    "icon": "🌐",
    "title": "C++ HTTP/1.1 server",
    "subtitle": "HTTP request handling · CGI",
    "period": "May 2025 — Sep 2025",
    "description": "A C++ web server that handles HTTP requests and returns the output of Python and PHP programs as responses.",
    "tags": [
      "C++98",
      "Linux",
      "epoll",
      "CGI"
    ],
    "role": "Vice team lead / CGI",
    "url": "../projects/webserver/",
    "detailLang": "ko"
  },
  {
    "id": "raycasting",
    "category": "study",
    "icon": "🧊",
    "title": "3D graphics in C",
    "subtitle": "2D → 3D raycasting",
    "period": "Mar 2025 — Apr 2025",
    "description": "A raycasting program that shows a 2D map as a first-person 3D view. You can move around the map and turn your view.",
    "tags": [
      "C",
      "MiniLibX",
      "DDA",
      "Raycasting"
    ],
    "role": "Graphics",
    "url": "../projects/raycasting/",
    "detailLang": "ko"
  },
  {
    "id": "minishell",
    "category": "study",
    "icon": "⌨️",
    "title": "Minishell",
    "subtitle": "A Unix shell",
    "period": "Nov 2024 — Dec 2024",
    "description": "A Unix shell that runs commands and supports pipes and input/output redirection.",
    "tags": [
      "C",
      "Unix",
      "readline",
      "Process"
    ],
    "role": "Shell development",
    "url": "../projects/minishell/",
    "detailLang": "ko"
  }
];
