// Articles. Body text uses "## " for headings, "- " for list items and blank lines between paragraphs.

export const posts = [
  {
    slug: "ai-native-is-not-a-feature-it-is-an-architectural-decision",
    title: "AI-native is not a feature. It is an architectural decision.",
    category: "AI and Innovation",
    date: "2026-08-10",
    excerpt:
      "Most organisations add AI to an unchanged workflow. An AI-native organisation redesigns the production architecture around it, with human expertise governing every output.",
    body: `There is a difference between an organisation that uses AI and an organisation that is built around it, and it is not a difference of tooling.

## Adding AI to an unchanged workflow
The common pattern is to keep the existing production line and insert a model into one of its steps. Drafting gets faster. Review does not. Approval does not. The bottleneck simply moves one step to the right, and the organisation concludes that AI did not deliver what was promised.

## Redesigning the line
An AI-native architecture asks a different question: given that generation is now cheap, where does the scarce human judgement belong? Usually not in producing the first draft. It belongs in specification, in review and in authorisation — the three places where being wrong is expensive.
- Specification becomes more detailed, because ambiguity is now the main source of error.
- Review becomes a first-class stage with its own owners, not a courtesy read.
- Authorisation becomes explicit and recorded, because an unattributed output cannot be defended.

## Why this matters in a regulated institution
In an unregulated setting, a plausible answer with no provenance is an inconvenience. In a ministry, a bank or an operator, it is a finding. The architectural decision is therefore not about which model to use; it is about where accountability sits once the model is in the loop.`,
  },
  {
    slug: "what-it-takes-to-digitalise-workforce-learning-at-national-scale",
    title: "What it takes to digitalise workforce learning at national scale",
    category: "Government Sector",
    date: "2026-08-03",
    excerpt:
      "The first question in large-scale workforce learning is structural, not technological: governance, content ownership, and the internal capability to sustain the ecosystem.",
    body: `Every large workforce-learning programme we have seen fail did so for the same reason, and it was never the platform.

## Three questions before the procurement
- Who owns the content after go-live, and do they have the capacity to maintain it?
- Who decides what is mandatory, and how is that decision recorded and revised?
- What evidence will the regulator or the board ask for, and can the system produce it without manual assembly?

None of those are answered by choosing a system. All of them determine whether the system is still in use in three years.

## Content ownership is the hardest of the three
A programme delivered as a fixed body of content begins decaying on the day it launches. The organisations that sustain theirs are the ones that took authoring capability as a deliverable, not as training thrown in at the end.`,
  },
  {
    slug: "regulatory-compliance-is-a-learning-problem-treat-it-like-one",
    title: "Regulatory compliance is a learning problem. Treat it like one.",
    category: "Financial Services",
    date: "2026-07-27",
    excerpt:
      "Documentation exercises produce workforces that pass tests. Scenario-based learning produces workforces that understand the risk they are managing.",
    body: `Compliance training is usually designed to be defensible rather than effective, and the two are not the same thing.

## The completion trap
A completion rate proves that a video was left playing. It does not prove that anyone would behave differently under pressure — which is the only thing the control was ever meant to achieve.

## What changes when scenarios replace modules
Scenario-based design puts the learner in the situation the policy exists for: the call that sounds legitimate, the exception the client is asking for, the shortcut that saves an afternoon. Measurement then shifts from attendance to decisions, and decisions are what a regulator is actually asking about.`,
  },
  {
    slug: "simulation-as-safety-infrastructure",
    title: "Simulation as safety infrastructure",
    category: "Energy and Industry",
    date: "2026-07-20",
    excerpt:
      "When the stakes are too high to practise in the field, the practice environment itself must be engineered with equal rigour.",
    body: `In a high-hazard operation, the scenarios that most need rehearsing are precisely the ones that cannot be rehearsed live. That is not an argument for simulation as a training aid; it is an argument for treating the simulator as part of the safety system.

## Fidelity is a safety requirement, not a production value
A simulated environment that behaves differently from the plant teaches the wrong reflex, and a wrong reflex rehearsed under pressure is worse than no rehearsal at all. Fidelity therefore has to be specified against the plant's own operating data, not against how convincing it looks in a demonstration.

## Standardisation across sites
The value compounds when every site rehearses the same scenario to the same standard. That is an engineering and governance problem long before it is a headset problem.`,
  },
  {
    slug: "the-first-question-is-never-which-lms",
    title: "The first question is never “which LMS?”",
    category: "Strategy and Advisory",
    date: "2026-07-13",
    excerpt:
      "Digital learning transformation starts with ecosystem architecture: what the ecosystem must look like in five years, and which decisions today enable or foreclose it.",
    body: `By the time a platform question reaches a shortlist, the decisions that actually determine the outcome have usually already been made by default.

## The decisions that come first
- What the learner record is, who owns it, and where it lives when a vendor changes.
- Which systems must agree on identity, and what happens when they disagree.
- What the organisation must be able to prove, to whom, and how often.

Answer those and the platform shortlist narrows on its own. Skip them and the platform becomes the architecture, which is how organisations end up rebuilding every four years.`,
  },
];
