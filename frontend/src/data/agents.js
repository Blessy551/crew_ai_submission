/**
 * The ten agents in the inventory.
 *
 * Source of truth for every field that is filled in: the backend README in
 * this repository (routes table). Fields marked TODO are deliberately empty
 * and will be written in a later phase. Do not invent behaviour here.
 *
 * Shape:
 *   id          stable slug used for keys, anchors and future routes
 *   slot        1-based hotbar position
 *   route       FastAPI endpoint (POST, body { input }, response { output })
 *   name        project name from the README
 *   kind        'crew' | 'flow' (README "Built with" column)
 *   builtWith   short engineering summary, quoted from the README
 *   inputHint   what `input` should contain, from the README
 *   tagline     TODO: one-line pitch
 *   description TODO: longer write-up for the detail section
 *   item        TODO: block-style item illustration (src/assets/items/)
 *   accent      TODO: token name for the item's highlight colour
 */
export const agents = [
  {
    id: 'blog-post-writer',
    slot: 1,
    route: '/agent1',
    name: 'Blog post writer',
    kind: 'crew',
    builtWith: 'Crew: Researcher (DuckDuckGo search), Writer, Editor (FileWriterTool)',
    inputHint: 'A topic',
    tagline: null, // TODO
    description: null, // TODO
    item: null, // TODO
    accent: null, // TODO
  },
  {
    id: 'competitor-analysis',
    slot: 2,
    route: '/agent2',
    name: 'Competitor analysis',
    kind: 'crew',
    builtWith:
      'Hierarchical Crew with a manager LLM; sites scraped (ScrapeWebsiteTool) and news searched in parallel before the crew runs, FileWriterTool',
    inputHint: 'One or more http(s) URLs',
    tagline: null,
    description: null,
    item: null,
    accent: null,
  },
  {
    id: 'meeting-notes',
    slot: 3,
    route: '/agent3',
    name: 'Meeting notes',
    kind: 'crew',
    builtWith: 'Crew: FileReadTool, 3 parallel (async) analysts, Formatter (FileWriterTool)',
    inputHint: 'A meeting transcript',
    tagline: null,
    description: null,
    item: null,
    accent: null,
  },
  {
    id: 'data-report',
    slot: 4,
    route: '/agent4',
    name: 'Data report',
    kind: 'crew',
    builtWith:
      'Crew: custom CSV stats tool, structured (Pydantic) output, Analyst / Insight Writer / Reviewer',
    inputHint: 'CSV text with a header row and at least one data row',
    tagline: null,
    description: null,
    item: null,
    accent: null,
  },
  {
    id: 'customer-support',
    slot: 5,
    route: '/agent5',
    name: 'Customer support',
    kind: 'flow',
    builtWith: 'Flow: categorize → router → billing / access / other → resolve',
    inputHint: 'A customer message',
    tagline: null,
    description: null,
    item: null,
    accent: null,
  },
  {
    id: 'resume-screening',
    slot: 6,
    route: '/agent6',
    name: 'Resume screening',
    kind: 'flow',
    builtWith:
      'Flow: score 0–10 → router (≥7 shortlist, else rejection draft) → results saved to CSV',
    inputHint: 'RESUME: ... JOB DESCRIPTION: ... (job description optional)',
    tagline: null,
    description: null,
    item: null,
    accent: null,
  },
  {
    id: 'triage',
    slot: 7,
    route: '/agent7',
    name: 'Bug / feature / question triage',
    kind: 'flow',
    builtWith:
      'Flow: classify → router → bug / feature / answer crew (ScrapeWebsiteTool + search)',
    inputHint: 'A user report',
    tagline: null,
    description: null,
    item: null,
    accent: null,
  },
  {
    id: 'content-repurposing',
    slot: 8,
    route: '/agent8',
    name: 'Content repurposing',
    kind: 'flow',
    builtWith:
      'Flow: extract key points → LinkedIn, Twitter and newsletter crews in parallel → and_ publish pack',
    inputHint: 'Article text, or a bare URL',
    tagline: null,
    description: null,
    item: null,
    accent: null,
  },
  {
    id: 'lead-qualification',
    slot: 9,
    route: '/agent9',
    name: 'Lead qualification',
    kind: 'flow',
    builtWith:
      'Flow: capture → scrape/enrich → router hot / warm / cold → outreach / nurture / archive → log to CSV',
    inputHint: 'Company https://company-site.com',
    tagline: null,
    description: null,
    item: null,
    accent: null,
  },
  {
    id: 'approval-report',
    slot: 10,
    route: '/agent10',
    name: 'Approval report',
    kind: 'flow',
    builtWith:
      'Flow: research crew → writing crew → automated review → router approve / revise → publish',
    inputHint: 'A report topic',
    tagline: null,
    description: null,
    item: null,
    accent: null,
  },
]

export const AGENT_COUNT = agents.length
