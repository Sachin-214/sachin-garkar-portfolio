export interface ServiceCapability {
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  tools: string[];
  visualType: "bi" | "python" | "engineering" | "ai";
  capabilities: ServiceCapability[];
}

export interface ProjectCaseStudy {
  slug: string;
  number: string;
  category:
    | "Data & Business Intelligence"
    | "Development & Automation"
    | "Reporting & Data Engineering"
    | "AI-Driven Solutions";
  title: string;
  summary: string;
  statusNote: string;
  visualType: "logs" | "finance" | "rfm" | "ai-classification" | "sales-ops";
  overview: string;
  businessProblem: string;
  objective: string;
  datasetSource: string;
  tools: string[];
  methodology: {
    step: string;
    title: string;
    detail: string;
  }[];
  visualCaption: string;
  resultsPlaceholder: string[];
  deliverablesPlaceholder: string[];
  githubUrl: string | null;
  liveDemoUrl: string | null;
}

export interface ExperienceItem {
  id: string;
  order: string;
  company: string;
  role: string;
  context: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  focus: string;
}

export interface SkillGroup {
  group: string;
  skills: string[];
}

export interface InsightPost {
  slug: string;
  title: string;
  category:
    | "SQL"
    | "Python"
    | "Power BI"
    | "Data Analytics"
    | "Automation"
    | "Business Intelligence";
  readingTime: string;
  excerpt: string;
  isPlaceholder: true;
  sections: {
    number: string;
    heading: string;
    body: string;
  }[];
}

export const SITE_INFO = {
  name: "Sachin Garkar",
  monogram: "SG.",
  domain: "sachingarkar.cloud",
  url: "https://sachingarkar.cloud",
  tagline: "Data & Business Intelligence · Automation · Engineering",
  experienceYears: "4+ years",
  heroHeadline: "Making data work for better decisions.",
  heroIntro:
    "I'm Sachin Garkar — a data and technology professional with 4+ years of experience turning complex operational datasets into decision-ready reporting, automated workflows, and reliable business systems.",
  availability: "Open to impactful data & technology opportunities",
  email: "sachingarkar8890@gmail.com",
  linkedin: "https://www.linkedin.com/in/sachin-garkar-74a271151/",
  github: "https://github.com/Sachin-214",
  resumePath: "/Sachin_Garkar_Resume.pdf",
};

export const SERVICES: ServiceItem[] = [
  {
    id: "capability-bi",
    number: "01",
    title: "Data & Business Intelligence",
    shortTitle: "Data & Business Intelligence",
    tagline: "Transforming data into meaningful business insights.",
    summary:
      "Designing clear, executive-ready reporting layers and analytical models that unify fragmented operational tables into consistent business definitions.",
    tools: ["SQL", "Power BI", "Tableau", "Advanced Excel", "Data Visualization"],
    visualType: "bi",
    capabilities: [
      {
        title: "KPI & Executive Reporting",
        description:
          "Structured dashboards built around decision-making cadence rather than cluttered vanity metrics.",
      },
      {
        title: "SQL Analytical Modelling",
        description:
          "Multi-table joins, window functions, and clean aggregation layers tailored for reproducible analysis.",
      },
      {
        title: "Power BI & Tableau Architecture",
        description:
          "Interactive drill-downs, star-schema semantic models, and clear visual hierarchy for leadership teams.",
      },
      {
        title: "Financial & Operational Workbooks",
        description:
          "Structured Excel reporting models engineered to reduce manual formula fragility across recurring reviews.",
      },
      {
        title: "Metric Standardization",
        description:
          "Consistent business definitions across departments so stakeholders read from one shared truth.",
      },
      {
        title: "Exploratory Decision Analysis",
        description:
          "Deep-dive investigation into performance drivers, conversion bottlenecks, and regional variance.",
      },
    ],
  },
  {
    id: "capability-automation",
    number: "02",
    title: "Development & Automation",
    shortTitle: "Development & Automation",
    tagline: "Building applications and automating complex workflows.",
    summary:
      "Replacing repetitive manual spreadsheet and log-handling tasks with maintainable Python pipelines, structured parsing, and automated validation workflows.",
    tools: ["Python", "Pandas", "Regex", "Data Cleaning", "Data Automation"],
    visualType: "python",
    capabilities: [
      {
        title: "Pandas Data Transformation",
        description:
          "Programmatic reshaping, deduplication, and multi-source merging across large tabular datasets.",
      },
      {
        title: "Regex Pattern Extraction",
        description:
          "Reliable extraction of structured fields from unstructured logs, text exports, and legacy outputs.",
      },
      {
        title: "Automated Reporting Scripts",
        description:
          "Scheduled Python jobs that clean raw inputs, generate summary outputs, and surface exceptions early.",
      },
      {
        title: "Data Cleaning & Normalization",
        description:
          "Handling missing records, inconsistent schemas, date formats, and categorical anomalies systematically.",
      },
      {
        title: "Workflow Bottleneck Elimination",
        description:
          "Auditing recurring analyst workflows and converting manual multi-step exports into single-command runs.",
      },
      {
        title: "Maintainable Utility Tooling",
        description:
          "Modular, readable scripts with clear logging so teams can audit and maintain transformations easily.",
      },
    ],
  },
  {
    id: "capability-engineering",
    number: "03",
    title: "Reporting & Data Engineering",
    shortTitle: "Reporting & Data Engineering",
    tagline: "Creating reliable data pipelines and reporting systems.",
    summary:
      "Building dependable ETL workflows and Linux-based operational processing pipelines that enforce data integrity before information reaches reporting surfaces.",
    tools: ["ETL Workflows", "SQL", "Linux", "Data Cleaning", "Python"],
    visualType: "engineering",
    capabilities: [
      {
        title: "End-to-End ETL Workflows",
        description:
          "Extracting raw operational exports, applying deterministic business rules, and loading clean analytical tables.",
      },
      {
        title: "Data Quality & Validation Gates",
        description:
          "Automated schema checks, null-rate thresholds, and row-count reconciliation prior to report refreshes.",
      },
      {
        title: "Linux-Based Log & File Processing",
        description:
          "Command-line text processing, shell pipelines, and server-side monitoring automation in Linux environments.",
      },
      {
        title: "Structured Reporting Tables",
        description:
          "Fact and dimension table design optimized for fast downstream BI querying and predictable refreshes.",
      },
      {
        title: "Cross-System Reconciliation",
        description:
          "Matching records across operational logs, CRM exports, and finance sheets to surface discrepancies.",
      },
      {
        title: "Lineage & Metric Documentation",
        description:
          "Clear transformation specifications connecting raw upstream sources to final executive outputs.",
      },
    ],
  },
  {
    id: "capability-ai",
    number: "04",
    title: "AI-Driven Solutions",
    shortTitle: "AI-Driven Solutions",
    tagline: "Applying machine learning and AI to practical business challenges.",
    summary:
      "Applying practical supervised classification and product telemetry to organize content taxonomies, evaluate user journeys, and support AI-enabled features.",
    tools: ["Python", "Machine Learning Foundations", "Pandas", "SQL", "Data Visualization"],
    visualType: "ai",
    capabilities: [
      {
        title: "Text & Question Classification",
        description:
          "Supervised categorization workflows to tag and structure large libraries of domain questions or feedback.",
      },
      {
        title: "Product Usage Analytics",
        description:
          "Analyzing feature adoption, funnel progression, and cohort engagement to guide product iterations.",
      },
      {
        title: "Feature Preparation & Cleaning",
        description:
          "Preparing clean labeled training sets with Regex normalization and Pandas preprocessing pipelines.",
      },
      {
        title: "Taxonomy & Tagging Systems",
        description:
          "Structuring messy product or content inventories into searchable, multi-level classification hierarchies.",
      },
      {
        title: "Model Evaluation Reporting",
        description:
          "Transparent confusion-matrix and error-slice analysis to understand where predictions need human review.",
      },
      {
        title: "Founding-Team Product Analytics",
        description:
          "Focused exploratory analysis bridging product engineering, content structure, and user insights.",
      },
    ],
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "monitoring-automation-log-analytics",
    number: "01",
    category: "Development & Automation",
    title: "Monitoring Automation & Log Analytics",
    summary:
      "Automated parsing and structured anomaly reporting for high-volume Linux system and application logs using Python, Regex, and SQL.",
    statusNote: "Case study framework — production benchmarks pending verification",
    visualType: "logs",
    overview:
      "A structured log analytics and monitoring workflow designed to convert raw, unstructured server log streams into searchable diagnostic tables and recurring health summaries.",
    businessProblem:
      "Operational teams frequently inspect large text log files manually during incident triage, leading to delayed root-cause visibility and inconsistent tracking of recurring warning patterns.",
    objective:
      "Establish an automated ingestion and parsing pipeline that extracts timestamps, severity levels, and service error signatures into structured analytical outputs.",
    datasetSource:
      "Linux system logs, application runtime logs, and batch execution traces (anonymized dataset documentation in progress).",
    tools: ["Python", "Regex", "Linux", "Pandas", "SQL"],
    methodology: [
      {
        step: "01",
        title: "Log Collection & Linux Pre-filtering",
        detail:
          "Stage and filter raw log archives in a Linux shell environment to isolate relevant time windows and service streams.",
      },
      {
        step: "02",
        title: "Regex Pattern Extraction",
        detail:
          "Apply modular Python regular expressions to capture timestamps, status codes, host identifiers, and exception signatures.",
      },
      {
        step: "03",
        title: "Pandas Structuring & Deduplication",
        detail:
          "Normalize parsed events into tabular schemas, classify recurring error families, and export structured summary datasets.",
      },
      {
        step: "04",
        title: "Trend & Incident Visibility",
        detail:
          "Aggregate event frequency by service component and time window to surface recurring operational bottlenecks.",
      },
    ],
    visualCaption:
      "Illustrative model — sample log severity distribution across daily intervals (not live production telemetry).",
    resultsPlaceholder: [
      "Verified quantitative outcomes and runtime benchmarks will be added once anonymized project metrics are finalized.",
      "Demonstrates end-to-end automated parsing structure from unstructured log lines to diagnostic summary tables.",
    ],
    deliverablesPlaceholder: [
      "Modular Python & Regex log parser",
      "Structured event schema & diagnostic summary table",
      "Automated exception summary script",
    ],
    githubUrl: null,
    liveDemoUrl: null,
  },
  {
    slug: "financial-business-intelligence",
    number: "02",
    category: "Data & Business Intelligence",
    title: "Financial & Business Intelligence",
    summary:
      "Executive reporting layer consolidating revenue streams, regional branch performance, and operational KPIs using SQL and Power BI.",
    statusNote: "Case study framework — production metrics pending verification",
    visualType: "finance",
    overview:
      "An executive business intelligence architecture designed to standardize financial and commercial KPIs across multiple reporting units into a single interactive Power BI interface.",
    businessProblem:
      "Fragmented spreadsheet reports across business units create reconciliation friction, inconsistent metric definitions, and slow leadership review cycles.",
    objective:
      "Build a unified SQL reporting layer feeding an interactive BI dashboard with clear period-over-period comparisons and regional drill-downs.",
    datasetSource:
      "Structured transaction ledgers, branch activity tables, and budget targets (anonymized schema documentation in progress).",
    tools: ["SQL", "Power BI", "Advanced Excel", "Data Cleaning", "Data Visualization"],
    methodology: [
      {
        step: "01",
        title: "Metric Definition Alignment",
        detail:
          "Document standardized definitions for net activity, active accounts, and unit-level performance across stakeholders.",
      },
      {
        step: "02",
        title: "SQL Aggregation & Validation",
        detail:
          "Write clean SQL views combining transactional records with reference dimensions while enforcing reconciliation checks.",
      },
      {
        step: "03",
        title: "Semantic Model Design",
        detail:
          "Structure star-schema relationships and DAX measures inside Power BI for responsive cross-filtering.",
      },
      {
        step: "04",
        title: "Executive Interface Layout",
        detail:
          "Present high-signal summary KPIs paired with drill-through tables for operational review.",
      },
    ],
    visualCaption:
      "Illustrative model — quarterly performance vs. benchmark structure using sample values.",
    resultsPlaceholder: [
      "Verified reporting metrics and impact summaries will be published once stakeholder review is complete.",
      "Establishes a single-source-of-truth template for financial and commercial KPI reporting.",
    ],
    deliverablesPlaceholder: [
      "SQL reporting views & reconciliation queries",
      "Power BI semantic model & multi-page report layout",
      "KPI glossary & stakeholder handoff notes",
    ],
    githubUrl: null,
    liveDemoUrl: null,
  },
  {
    slug: "customer-segmentation-rfm",
    number: "03",
    category: "Data & Business Intelligence",
    title: "Customer Segmentation & RFM Analytics",
    summary:
      "Behavioral segmentation framework scoring Recency, Frequency, and Monetary activity with Python, SQL, and Tableau.",
    statusNote: "Case study framework — cohort visuals pending verification",
    visualType: "rfm",
    overview:
      "An analytical customer segmentation study utilizing Recency, Frequency, and Monetary (RFM) scoring to organize account activity into actionable retention and engagement tiers.",
    businessProblem:
      "Treating all active and dormant customers uniformly limits campaign relevance and hides early churn signals across high-value segments.",
    objective:
      "Compute transparent, repeatable RFM tiers from historical transaction records so teams can prioritize retention and reactivation workflows.",
    datasetSource:
      "Historical customer transaction timestamps, order frequency, and spend records (anonymized documentation in progress).",
    tools: ["Python", "Pandas", "SQL", "Tableau", "Data Visualization"],
    methodology: [
      {
        step: "01",
        title: "Transaction Cleaning & Filtering",
        detail:
          "Remove cancelled/invalid entries, standardize customer identifiers, and validate date boundaries in SQL and Pandas.",
      },
      {
        step: "02",
        title: "RFM Feature Computation",
        detail:
          "Calculate days since last activity (Recency), transaction count (Frequency), and total spend (Monetary) per account.",
      },
      {
        step: "03",
        title: "Quantile Scoring & Tier Mapping",
        detail:
          "Assign transparent scoring bands and map composite scores to interpretable business segments.",
      },
      {
        step: "04",
        title: "Interactive Segment Exploration",
        detail:
          "Visualize segment concentration and behavioral distributions for commercial and CRM planning.",
      },
    ],
    visualCaption:
      "Illustrative model — RFM cohort tier distribution using non-production sample values.",
    resultsPlaceholder: [
      "Verified segment counts and retention analysis findings will be added once final project documentation is complete.",
      "Provides a reproducible Python/SQL scoring pipeline adaptable to subscription or transactional datasets.",
    ],
    deliverablesPlaceholder: [
      "Python RFM scoring notebook & reusable script",
      "SQL customer aggregation queries",
      "Segment overview visualization dashboard",
    ],
    githubUrl: null,
    liveDemoUrl: null,
  },
  {
    slug: "ai-interview-question-classification",
    number: "04",
    category: "AI-Driven Solutions",
    title: "AI Interview & Question Classification",
    summary:
      "Structured taxonomy and automated classification workflow for organizing technical interview questions across topics and complexity levels.",
    statusNote: "Case study framework — model benchmarks pending verification",
    visualType: "ai-classification",
    overview:
      "A product analytics and text-classification project aimed at structuring large banks of interview questions into standardized topics, skill tags, and difficulty bands.",
    businessProblem:
      "Growing repositories of user-submitted or curated interview questions quickly become inconsistent without standardized topic tagging and taxonomy governance.",
    objective:
      "Combine text normalization, feature extraction, and supervised classification models to automate initial question categorization with human-in-the-loop review.",
    datasetSource:
      "Curated interview question corpus with domain taxonomy labels (corpus documentation in progress).",
    tools: ["Python", "Pandas", "Regex", "Machine Learning Foundations", "SQL"],
    methodology: [
      {
        step: "01",
        title: "Text Normalization & Cleaning",
        detail:
          "Clean raw question text using Regex and Python string pipelines to standardize formatting, code snippets, and punctuation.",
      },
      {
        step: "02",
        title: "Taxonomy Design",
        detail:
          "Define mutually clear domain categories and sub-topics aligned with product search and assessment workflows.",
      },
      {
        step: "03",
        title: "Baseline Classification Pipeline",
        detail:
          "Train and compare lightweight supervised text classifiers to route incoming questions into primary categories.",
      },
      {
        step: "04",
        title: "Error Analysis & Review Queue",
        detail:
          "Surface low-confidence predictions for manual verification and track category balance across the product catalog.",
      },
    ],
    visualCaption:
      "Illustrative model — sample classification distribution across core topic buckets.",
    resultsPlaceholder: [
      "Validated classification evaluation metrics and product adoption findings will be updated upon project verification.",
      "Demonstrates practical integration of data cleaning, supervised text classification, and product taxonomy analytics.",
    ],
    deliverablesPlaceholder: [
      "Text preprocessing & Regex cleaning module",
      "Baseline question classification pipeline",
      "Taxonomy coverage & review summary report",
    ],
    githubUrl: null,
    liveDemoUrl: null,
  },
  {
    slug: "sales-operations-dashboard",
    number: "05",
    category: "Reporting & Data Engineering",
    title: "Sales & Operations Dashboard",
    summary:
      "End-to-end ETL and interactive operational dashboard tracking pipeline throughput, fulfillment stages, and regional sales trends.",
    statusNote: "Case study framework — production screenshots pending verification",
    visualType: "sales-ops",
    overview:
      "A centralized sales and operational tracking system connecting raw CRM and order exports through automated ETL transformations into a multi-view BI dashboard.",
    businessProblem:
      "Weekly operational reviews relied on manually stitched CSV exports, creating version confusion and lagging visibility into regional fulfillment bottlenecks.",
    objective:
      "Automate daily data preparation and deliver a clean visual interface tracking sales velocity, stage conversion, and operational turnaround.",
    datasetSource:
      "Order pipeline logs, regional territory tables, and operational SLA records (sample structure documentation in progress).",
    tools: ["ETL Workflows", "SQL", "Power BI", "Python", "Advanced Excel"],
    methodology: [
      {
        step: "01",
        title: "Source Audit & Mapping",
        detail:
          "Map column schemas across regional sales sheets and operational tracking exports to establish one canonical schema.",
      },
      {
        step: "02",
        title: "Automated ETL & Cleanup",
        detail:
          "Use Python and SQL scripts to clean date mismatches, standardize territory names, and validate row integrity.",
      },
      {
        step: "03",
        title: "Operational KPI Modelling",
        detail:
          "Structure pipeline stage metrics, weekly run-rate views, and exception flags inside Power BI.",
      },
      {
        step: "04",
        title: "Stakeholder Usability Polish",
        detail:
          "Design scannable views with date, territory, and category slicers tailored for weekly operational standups.",
      },
    ],
    visualCaption:
      "Illustrative model — weekly pipeline throughput vs. target using sample values.",
    resultsPlaceholder: [
      "Verified operational turnaround metrics and final dashboard screenshots will be embedded once confirmed.",
      "Illustrates clean separation between upstream ETL validation and downstream executive visualization.",
    ],
    deliverablesPlaceholder: [
      "Automated Python/SQL ETL transformation workflow",
      "Interactive Power BI operational dashboard",
      "Automated Excel exception summary export",
    ],
    githubUrl: null,
    liveDemoUrl: null,
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "examevoke",
    order: "01",
    company: "ExamEvoke",
    role: "Data Analyst — Founding Team",
    context: "Product Analytics · Classification · Early-Stage Growth",
    summary:
      "Working directly within the founding team to establish core analytics workflows, structure domain datasets, and support AI-enabled product features.",
    responsibilities: [
      "Structured and cleaned domain question and assessment datasets using Python, Pandas, and Regex pipelines.",
      "Supported AI-enabled product workflows including text preprocessing and question classification taxonomy design.",
      "Analyzed product usage patterns and structured reporting views to guide early product and content decisions.",
    ],
    technologies: ["Python", "Pandas", "SQL", "Regex", "Machine Learning Foundations", "Data Visualization"],
  },
  {
    id: "swastika",
    order: "02",
    company: "Swastika Investmart",
    role: "Data Analyst — CBO Office",
    context: "Financial Services · Executive BI · Commercial Analytics",
    summary:
      "Partnered with the Chief Business Officer (CBO) office to translate brokerage and commercial datasets into structured executive reporting and commercial insights.",
    responsibilities: [
      "Built SQL-backed reporting workflows and Power BI / Excel dashboards supporting leadership visibility across business metrics.",
      "Automated recurring data preparation, cleaning, and reconciliation tasks using Python and Advanced Excel.",
      "Conducted customer and business performance analysis to help evaluate regional and segment-level initiatives.",
    ],
    technologies: ["SQL", "Power BI", "Python", "Pandas", "Advanced Excel", "Data Cleaning"],
  },
  {
    id: "tcs",
    order: "03",
    company: "TCS",
    role: "Assistant System Engineer / System Engineer",
    context: "Enterprise Systems · Linux · Monitoring & Automation",
    summary:
      "Built an engineering foundation in enterprise environments, focusing on Linux-based analysis, system monitoring workflows, log investigation, and operational scripting.",
    responsibilities: [
      "Performed log analysis, operational troubleshooting, and data verification across Linux-based enterprise environments.",
      "Developed Python and Regex automation scripts to streamline repetitive monitoring checks and structured reporting.",
      "Maintained data quality and operational documentation while collaborating across cross-functional engineering teams.",
    ],
    technologies: ["Linux", "Python", "SQL", "Regex", "Data Automation", "ETL Workflows"],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "PG Diploma in Big Data Analytics",
    institution: "CDAC Mumbai",
    focus: "Big Data Processing, Statistical Analysis, Python, SQL & Data Engineering Foundations",
  },
  {
    degree: "B.Tech in Computer Science and Engineering",
    institution: "Undergraduate Engineering Degree",
    focus: "Algorithms, Database Management Systems, Software Engineering & Operating Systems",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    group: "Data & Querying",
    skills: ["SQL", "Data Cleaning", "ETL Workflows"],
  },
  {
    group: "Development & Systems",
    skills: ["Python", "Pandas", "Regex", "Linux", "Data Automation"],
  },
  {
    group: "Business Intelligence",
    skills: ["Power BI", "Tableau", "Advanced Excel", "Data Visualization"],
  },
  {
    group: "AI & Applied Analytics",
    skills: ["Machine Learning Foundations"],
  },
];

export const INSIGHTS: InsightPost[] = [
  {
    slug: "structuring-sql-reporting-layers-for-bi",
    title: "Structuring Clean SQL Reporting Layers Before Building Power BI Dashboards",
    category: "SQL",
    readingTime: "Editorial Outline",
    excerpt:
      "Why pushing business logic into well-tested SQL views makes Power BI and Tableau models faster, simpler, and easier to audit.",
    isPlaceholder: true,
    sections: [
      {
        number: "01 / 03",
        heading: "Editorial Outline",
        body: "This article entry is a structured outline prepared for upcoming technical notes on sachingarkar.cloud.",
      },
      {
        number: "02 / 03",
        heading: "Planned Topic Coverage",
        body: "Separating staging cleanup from presentation views, naming conventions for fact and dimension tables, and reconciling row counts prior to dashboard refresh.",
      },
      {
        number: "03 / 03",
        heading: "Core Principle",
        body: "Clean upstream SQL modeling reduces DAX complexity and keeps KPI definitions transparent across stakeholders.",
      },
    ],
  },
  {
    slug: "python-regex-for-operational-log-cleanup",
    title: "Using Python, Pandas & Regex to Turn Unstructured Logs into Clean Tables",
    category: "Python",
    readingTime: "Editorial Outline",
    excerpt:
      "Modular Regex extraction patterns, edge-case validation, and Pandas normalization for recurring operational text logs.",
    isPlaceholder: true,
    sections: [
      {
        number: "01 / 03",
        heading: "Editorial Outline",
        body: "Structured outline for upcoming Python and workflow automation walkthroughs on sachingarkar.cloud.",
      },
      {
        number: "02 / 03",
        heading: "Planned Topic Coverage",
        body: "Writing readable named-group Regex patterns, streaming large files in Linux-friendly chunks, and exporting validated CSV/Parquet tables.",
      },
      {
        number: "03 / 03",
        heading: "Core Principle",
        body: "Small, well-tested Python scripts remove hours of recurring manual log triage.",
      },
    ],
  },
  {
    slug: "designing-decision-focused-power-bi-layouts",
    title: "Designing Calm, Decision-Focused Power BI Dashboards Without Visual Clutter",
    category: "Power BI",
    readingTime: "Editorial Outline",
    excerpt:
      "Examining visual hierarchy, restrained color usage, and KPI framing for business intelligence stakeholders.",
    isPlaceholder: true,
    sections: [
      {
        number: "01 / 03",
        heading: "Editorial Outline",
        body: "Draft outline prepared for upcoming Business Intelligence design notes.",
      },
      {
        number: "02 / 03",
        heading: "Planned Topic Coverage",
        body: "Matching chart types to analytical questions, reducing unnecessary borders and decorative gauges, and structuring executive summary rows.",
      },
      {
        number: "03 / 03",
        heading: "Core Principle",
        body: "A dashboard succeeds when decision-makers understand the trend and next action within seconds.",
      },
    ],
  },
  {
    slug: "rfm-segmentation-practical-guide",
    title: "A Practical Guide to Customer Segmentation with RFM Analytics",
    category: "Data Analytics",
    readingTime: "Editorial Outline",
    excerpt:
      "How Recency, Frequency, and Monetary tiers help teams prioritize retention without black-box complexity.",
    isPlaceholder: true,
    sections: [
      {
        number: "01 / 03",
        heading: "Editorial Outline",
        body: "Draft outline prepared for upcoming Data & Business Intelligence notes.",
      },
      {
        number: "02 / 03",
        heading: "Planned Topic Coverage",
        body: "Preparing transaction history, handling outliers in monetary spend, and mapping quantiles into business-friendly customer tiers.",
      },
      {
        number: "03 / 03",
        heading: "Core Principle",
        body: "Interpretable segmentation models are often adopted faster by commercial teams than complex opaque clusters.",
      },
    ],
  },
  {
    slug: "automating-weekly-excel-reporting-workflows",
    title: "Replacing Manual Copy-Paste Excel Workflows with Automated Pipelines",
    category: "Automation",
    readingTime: "Editorial Outline",
    excerpt:
      "How Python paired with structured Excel templates eliminates formula fragility in recurring operational reports.",
    isPlaceholder: true,
    sections: [
      {
        number: "01 / 03",
        heading: "Editorial Outline",
        body: "Draft outline prepared for upcoming Development & Automation notes.",
      },
      {
        number: "02 / 03",
        heading: "Planned Topic Coverage",
        body: "Identifying high-risk manual steps, validating input schemas automatically, and preserving familiar Excel outputs for business users.",
      },
      {
        number: "03 / 03",
        heading: "Core Principle",
        body: "Teams do not need to abandon Excel overnight — automating the ingestion and cleanup layer yields immediate reliability.",
      },
    ],
  },
  {
    slug: "single-source-kpi-definitions-in-growing-teams",
    title: "Why Business Intelligence Fails Without Shared KPI Definitions",
    category: "Business Intelligence",
    readingTime: "Editorial Outline",
    excerpt:
      "Aligning finance, operations, and product stakeholders around documented metric definitions.",
    isPlaceholder: true,
    sections: [
      {
        number: "01 / 03",
        heading: "Editorial Outline",
        body: "Draft outline prepared for upcoming Business Intelligence governance notes.",
      },
      {
        number: "02 / 03",
        heading: "Planned Topic Coverage",
        body: "Documenting exclusions, handling returns and cancellations consistently, and embedding metric definitions directly inside BI glossaries.",
      },
      {
        number: "03 / 03",
        heading: "Core Principle",
        body: "Trust in dashboards depends as much on governance and clarity as on visual polish.",
      },
    ],
  },
];
