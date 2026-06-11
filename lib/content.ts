// All visible copy for Decrypt. Hard rule: no em dashes, no en dashes.
// Use ·, /, commas, and "to" for ranges.

export const NAV_LINKS = [
  { label: "Work", href: "#proof" },
  { label: "How we work", href: "#how" },
  { label: "Studio", href: "#what" },
] as const;

export const PREMISE_POINTS = [
  {
    label: "The messy middle.",
    body: "Half built systems, undocumented code, deadlines that already slipped. We start there.",
  },
  {
    label: "The parts that must not break.",
    body: "Payments, auth, data. The flows where one bad edge case costs real money. We sweat those.",
  },
  {
    label: "The thing you cannot quite describe.",
    body: "You know how it should feel, not how to build it. We translate.",
  },
] as const;

export const SERVICES_BUILD = {
  group: "Build",
  items: [
    {
      label: "Web applications",
      body: "Fast, modern web apps that hold up under real traffic. Built on stacks your team can keep running.",
    },
    {
      label: "Mobile apps",
      body: "iOS and Android apps people keep on their home screen. Native feel, shared codebase, shipped fast.",
    },
    {
      label: "UI/UX design",
      body: "Interfaces that explain themselves. We design the whole experience, then build it pixel for pixel.",
    },
  ],
} as const;

export const SERVICES_PAYMENTS = {
  group: "Payments",
  items: [
    {
      label: "Payment apps",
      body: "Consumer and merchant payment apps, from first tap to settlement.",
    },
    {
      label: "Gateway integration",
      body: "Stripe, Adyen, Braintree, and the rest, wired in cleanly and tested for the cases that actually fail.",
    },
    {
      label: "Digital wallets",
      body: "Store value, send, receive, and pay. Wallet infrastructure built to clear compliance.",
    },
    {
      label: "Subscriptions and billing",
      body: "Plans, proration, invoices, retries, and dunning that do not leak revenue.",
    },
    {
      label: "Fraud and risk",
      body: "Detection, rules, and review tooling that stop bad transactions without punishing good ones.",
    },
    {
      label: "POS and terminal",
      body: "In store registers and terminals that stay in sync with everything online.",
    },
  ],
} as const;

export const PROCESS_STEPS = [
  {
    n: "01",
    label: "Intercept",
    body: "We start by listening. Goals, constraints, the systems already in place, the thing keeping you up at night. We map what actually needs to be true.",
  },
  {
    n: "02",
    label: "Decode",
    body: "We turn that into a plan you can read. Scope, architecture, and a clear path. No jargon wall, no fifty page deck.",
  },
  {
    n: "03",
    label: "Build",
    body: "We design and engineer in tight loops. You see real progress every week, not a black box that opens at the end.",
  },
  {
    n: "04",
    label: "Deploy",
    body: "We launch, watch it in production, and stay on after. You get the keys, the docs, and a team that picks up the phone.",
  },
] as const;

export const STATS = [
  { value: 184, suffix: "", label: "projects delivered" },
  { value: 76, suffix: "", label: "clients" },
  { value: 9, suffix: "", label: "years building" },
  { value: 2.4, prefix: "$", suffix: "B", label: "payments processed through systems we built", decimals: 1 },
] as const;

export const TESTIMONIALS = [
  {
    date: "Jan 2025",
    company: "Halcyon Labs",
    project: "Product redesign",
    quote:
      "They questioned everything, then rebuilt our product so it finally feels as smart as it is. Activation is up and support tickets are down.",
    person: "Sam Whitfield",
    role: "Head of Design",
  },
  {
    date: "May 2024",
    company: "Vela Pay",
    project: "Payment gateway and wallet",
    quote:
      "Plenty of teams say they do payments. Decrypt actually understood settlement, chargebacks, and compliance from day one. They shipped what our last two vendors could not.",
    person: "Priya Nair",
    role: "CTO",
  },
  {
    date: "Feb 2024",
    company: "Sandbar Health",
    project: "Patient intake, rebuilt",
    quote:
      "Decrypt took a process our patients dreaded and made it feel effortless. Intake time dropped by more than half in the first month.",
    person: "Dr. Lena Ortiz",
    role: "Head of Product",
  },
  {
    date: "Nov 2023",
    company: "Cactus and Co.",
    project: "Storefront and in store POS",
    quote:
      "Our online store and our register finally speak the same language. Sales, stock, and refunds all live in one place now.",
    person: "Tyler Brooks",
    role: "Founder",
  },
  {
    date: "Aug 2023",
    company: "Northpeak Logistics",
    project: "Fleet operations dashboard",
    quote:
      "We came in with a tangle of spreadsheets and legacy tools. They decoded all of it and gave us one clean system the whole team actually uses.",
    person: "Marcus Hale",
    role: "VP Operations",
  },
] as const;

export const FOOTER_COLUMNS = [
  {
    title: "Studio",
    links: [
      { label: "What we do", href: "#what" },
      { label: "How we work", href: "#how" },
      { label: "Proof", href: "#proof" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#premise" },
      { label: "Work", href: "#proof" },
      { label: "Careers", href: "#start" },
    ],
  },
  {
    title: "Start",
    links: [{ label: "Start a project", href: "#start" }],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "#start" },
      { label: "Terms", href: "#start" },
    ],
  },
] as const;

// Form options
export const NEED_OPTIONS = [
  "Web app",
  "Mobile app",
  "UI/UX design",
  "Payment app",
  "Payments integration",
  "Not sure yet",
] as const;

export const BUDGET_OPTIONS = [
  "Under $10k",
  "$10k to $50k",
  "$50k to $150k",
  "$150k+",
  "Not sure",
] as const;

export const TIMELINE_OPTIONS = [
  "ASAP",
  "1 to 3 months",
  "3 months or more",
  "Just exploring",
] as const;
