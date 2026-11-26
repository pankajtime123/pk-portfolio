// Details from the resume (Pankaj_Resume_RN.pdf) layered over the Firestore data.
// Entries are matched to Firestore items by `match`; unmatched ones are added as new items.

export const PROJECT_ORDER = [/praceng/i, /silent capture/i, /college media/i];

export const PROJECT_OVERRIDES = [
  {
    match: /praceng/i,
    title: "Praceng | English Practice Partner",
    tags: ["React Native"],
    projectLink: "https://play.google.com/store/apps/details?id=com.praceng&pcampaignid=web_share",
    description:
      "Live on the Play Store: connects random online users for real-time English practice over audio/video calls, with an Agentic AI English tutor built on the Google Live API and low-latency audio streaming.",
    stack: ["React Native", "Socket.io", "WebRTC", "Redux Toolkit", "MongoDB", "Express", "Node.js"],
  },
  {
    match: /silent capture/i,
    title: "Silent Capture | Background Video Recorder",
    tags: ["React Native"],
    projectLink: "https://play.google.com/store/apps/details?id=com.silentcapture&pcampaignid=web_share",
    description:
      "Live on the Play Store: records video in the background using the Android native camera API. A custom Expo native module runs a Foreground Service so recording keeps going even when the app is backgrounded or killed, and you can watch your videos afterwards.",
    stack: ["React Native (Expo)", "Android Native Module", "Expo Modules API", "MobX"],
  },
  {
    match: /college media/i,
    title: "College Media | Student Social Platform",
    tags: ["React Js", "MERN Stack", "Web App"],
    projectLink: "https://stuco.netlify.app/",
    description:
      "A social platform for students, staff and teachers: profiles, posts with full CRUD, likes, follow/unfollow, JWT login and real-time chat.",
    stack: ["React.js", "Socket.io", "Redux", "MongoDB", "Express", "Node.js"],
  },
];

export const EXPERIENCE_OVERRIDES = [
  {
    match: /pronto/i,
    year: "Sep 2025 - Present",
    works: [
      {
        name: "SDE-2 (React Native)",
        company: "Pronto · Quick Commerce",
        points: [
          "Re-architected the legacy codebase into a scalable, high-performance React Native architecture across the Consumer and Partner apps.",
          "Led end-to-end development of the Consumer and Partner apps, from high-concurrency support to Play Store & App Store releases.",
          "Built a real-time booking assignment system over WebSockets, handling latency, retries, reconnection and ordering edge cases.",
          "Developed a custom Expo native module that streams real-time partner location over WebSockets.",
          "Built a Foreground Service Expo module (foreground notifications + wake lock) to keep the Partner app live when backgrounded or the screen is off.",
          "Set up CI/CD with Expo EAS workflows for automated builds, OTA updates and distribution.",
          "Integrated AppsFlyer OneLink for deep linking and attribution, plus Sentry for crash and performance monitoring.",
        ],
      },
    ],
  },
  {
    match: /liquide/i,
    year: "Sep 2024 - Aug 2025",
    works: [
      {
        name: "SDE (React Native)",
        company: "Liquide · AI Finance Advisory Platform",
        points: [
          "Led end-to-end development of a finance app in React Native (Expo), shipped to the Play Store and App Store.",
          "Built dynamic forms with 10+ input types and real-time validation, cutting user errors by 25%.",
          "Added Amplitude analytics and deep linking, improving retention by 15%.",
          "Built virtualised swipeable stack cards with Reanimated, reaching 60 FPS and 30% faster renders.",
          "Implemented App Links, Universal Links, notifications and Sentry; ran EAS OTA and native update flows.",
        ],
      },
    ],
  },
  {
    match: /^stan/i,
    year: "Sep 2022 - Nov 2024",
    works: [
      {
        name: "SDE (Full time + Internship)",
        company: "Stan · Blockchain-based Fan Engagement Platform",
        points: [
          "Developed cross-platform React Native features for an app with 15M+ downloads.",
          "Designed an animated hexagon feature with Skia + Reanimated, boosting engagement by 47% and sales by 30%.",
          "Built a chat system for text, voice, image and video, with audio waveform displays.",
          "Worked on analytics, Crashlytics and PhonePe in-app purchases; migrated class components to hooks.",
          "Mentored interns on complex problems and scalable feature design.",
        ],
      },
    ],
  },
];
