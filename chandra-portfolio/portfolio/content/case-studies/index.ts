import { claudeVoice } from "./claude-voice";
import { groww } from "./groww";
import { lycheeAI } from "./lychee-ai";
import { zomato } from "./zomato";
import { snapmint } from "./snapmint";
import { dreamjob } from "./dreamjob";
import { insideTheGita } from "./inside-the-gita";
import { CaseStudy } from "./types";

// Order controls display order on /projects and the homepage.
// Live products lead (Lychee AI, then Inside the GITA); case studies follow newest first.
export const caseStudies: CaseStudy[] = [lycheeAI, insideTheGita, claudeVoice, groww, zomato, snapmint, dreamjob];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
export * from "./types";
