import { useEffect, useState } from "react";
import { getData } from "../firebase/functions";
import { COLLECTIONS, DOCUMENTS } from "../constants/firebase";
import { EXPERIENCE_OVERRIDES, PROJECT_ORDER, PROJECT_OVERRIDES } from "../constants/resume";

const clean = (s) => (typeof s === "string" ? s.trim() : s);

const startYear = (exp) => Number((String(exp.year).match(/\d{4}/) || [0])[0]);

const normalizeExperiences = (list) =>
  [...list]
    // Newest first, by the first year in the `year` label; fall back to `id`.
    .sort((a, b) => startYear(b) - startYear(a) || Number(a.id) - Number(b.id))
    .map((exp) => ({
      ...exp,
      works: (exp.works || []).map((w) => ({
        name: clean(w.name),
        company: clean(w.company || w.comapny),
        desc: clean(w.desc),
        points: w.points,
      })),
    }));

/** Applies each override to the first item it matches, or appends it when nothing matches. */
const applyOverrides = (items, overrides, matches) => {
  const out = [...items];
  overrides.forEach(({ match, ...data }) => {
    const i = out.findIndex((item) => matches(item, match));
    if (i >= 0) out[i] = { ...out[i], ...data };
    else out.push(data);
  });
  return out;
};

const expMatches = (exp, re) => (exp.works || []).some((w) => re.test((w.company || w.comapny || "").trim()));

const projectRank = (p) => {
  const i = PROJECT_ORDER.findIndex((re) => re.test(p.title));
  return i < 0 ? PROJECT_ORDER.length : i;
};

const normalizeProjects = (list) =>
  applyOverrides(list, PROJECT_OVERRIDES, (p, re) => re.test(p.title || ""))
    .map((p, index) => ({
      ...p,
      index,
      title: clean(p.title),
      description: clean(p.description),
      tags: (p.tags || []).filter((t) => t !== "All"),
    }))
    // Pinned projects first, everything else keeps its Firestore order.
    .sort((a, b) => projectRank(a) - projectRank(b) || a.index - b.index);

/** Loads every portfolio collection from Firestore once. */
export default function usePortfolioData() {
  const [state, setState] = useState({
    loading: true,
    skills: [],
    projects: [],
    experiences: [],
    abouts: [],
  });

  useEffect(() => {
    let alive = true;
    Promise.allSettled([
      getData(COLLECTIONS.skills, DOCUMENTS.techSkills),
      getData(COLLECTIONS.projects, DOCUMENTS.personalProjects),
      getData(COLLECTIONS.experiences, DOCUMENTS.techExperiences),
      getData(COLLECTIONS.about, DOCUMENTS.aboutItems),
    ]).then(([skills, projects, experiences, abouts]) => {
      if (!alive) return;
      const val = (r) => (r.status === "fulfilled" && Array.isArray(r.value) ? r.value : []);
      setState({
        loading: false,
        skills: val(skills).map((s) => ({ ...s, name: clean(s.name) })),
        projects: normalizeProjects(val(projects)),
        experiences: normalizeExperiences(applyOverrides(val(experiences), EXPERIENCE_OVERRIDES, expMatches)),
        abouts: val(abouts),
      });
    });
    return () => {
      alive = false;
    };
  }, []);

  return state;
}
