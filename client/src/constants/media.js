import api from "../assets/api.png";
import covidTracker from "../assets/covidTracker.png";

// Firebase Storage stopped serving files for Spark-plan projects, so the image URLs saved in
// Firestore 404/402. These sources are tried first; the Firestore URL stays as a later fallback.
const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";
const icon = (slug) => `${DEVICON}/${slug}/${slug}-original.svg`;

const TECH_LOGOS = [
  [/react native/i, icon("react")],
  [/next/i, icon("nextjs")],
  [/react/i, icon("react")],
  [/redux/i, icon("redux")],
  [/mobx/i, icon("mobx")],
  [/node/i, icon("nodejs")],
  [/express/i, icon("express")],
  [/mongo/i, icon("mongodb")],
  [/firebase/i, icon("firebase")],
  [/scss|sass/i, icon("sass")],
  [/^css/i, icon("css3")],
  [/html/i, icon("html5")],
  [/typescript/i, icon("typescript")],
  [/javascript|^js$/i, icon("javascript")],
  [/c\+\+|cpp/i, icon("cplusplus")],
  [/git/i, icon("git")],
  [/^api/i, api],
];

export const techLogo = (name = "") => (TECH_LOGOS.find(([re]) => re.test(name.trim())) || [])[1];

// Project screenshot fallbacks (none that show a profile photo).
const PROJECT_COVERS = [
  [/covid/i, covidTracker],
];

export const projectCover = (title = "") => (PROJECT_COVERS.find(([re]) => re.test(title)) || [])[1];
