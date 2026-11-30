export const functions = [
  {
    "slug": "portfolio-delivery",
    "focus": "portfolio",
    "name": "PMO & enterprise transformation",
    "short": "Portfolio delivery",
    "role": "PMO",
    "headline": "Which programmes need leadership attention?",
    "intro": "A programme director needs an early view of commitments at risk. An AI coworker connects delivery records, funding and decisions to show which intervention could still change the outcome.",
    "photo": "enterprise-workshop",
    "alt": "Programme colleagues reviewing a delivery plan together",
    "roles": [
      "Chief Transformation Officer",
      "Head of PMO",
      "Portfolio Director",
      "Programme Director",
      "Programme Manager",
      "Project Manager",
      "Product Owner",
      "Business Analyst"
    ],
    "question": "Which initiatives are likely to miss their quarterly commitments, what is causing the risk, and where should leadership intervene?",
    "sources": "Jira milestones and dependencies, Confluence requirements, Slack decisions, SharePoint business cases and finance records.",
    "answer": "A prioritised intervention brief names the milestone at risk, the blocking decision, its owner and the teams affected. The next steering pack links back to the evidence.",
    "action": "The programme director approves changes to scope or funding. The coworker can then create agreed Jira actions and notify owners in Slack or Teams.",
    "steps": [
      [
        "Establish the commitment",
        "Read the approved scope and business case alongside milestones, spend and dependencies. Check when each source was last updated. Distinguish an approved change from a suggestion in a meeting."
      ],
      [
        "Explain the risk",
        "Trace a late dependency to the deliverables it affects. Compare the remaining work, available capacity and pending decisions. Flag gaps for the owner and rank interventions by urgency and likely downstream impact."
      ],
      [
        "Bring a decision to steering",
        "Prepare a prioritised action plan with owners, options and the decision date. Draft the steering committee update. After approval, record the agreed task in Jira and notify the accountable owner in Slack or Teams."
      ]
    ],
    "uses": [
      [
        "Portfolio intelligence",
        "Combine Jira, Confluence, Microsoft Project, SharePoint and finance records into a current view of programme health."
      ],
      [
        "Dependency management",
        "Trace a delayed deliverable or unresolved approval to the teams and milestones that depend on it."
      ],
      [
        "Proactive risk detection",
        "Flag slippage, resource constraints, budget pressure and blockers early enough for owners to intervene."
      ],
      [
        "Governance reporting",
        "Prepare steering packs, executive summaries, milestone reports and logs of risks, assumptions, issues and dependencies (RAID)."
      ],
      [
        "Resource and budget planning",
        "Compare staffing and funding options when teams are overloaded, capacity is unused or priorities compete."
      ],
      [
        "Investment and value tracking",
        "Connect the approved business case and spend to delivery milestones, adoption evidence and realised benefits."
      ],
      [
        "Decisions and actions",
        "Extract decisions from meeting records, confirm who owns each action and follow it through to closure."
      ],
      [
        "Portfolio recommendations",
        "Bring initiatives needing a scope change, funding review or leadership decision to the steering chair."
      ]
    ],
    "benefit": "Programme teams can spend less time chasing status and more time resolving dependencies. Directors gain an earlier opportunity to redirect resources and protect the commitments that matter.",
    "review": "The steering chair owns funding and scope decisions. An unconfirmed dependency stays open until its owner verifies it.",
    "measures": "Compare steering-pack preparation time, days of warning before a missed milestone, closure time for agreed actions and delivery against intended outcomes.",
    "handover": "The PMO owns risk definitions, escalation rules and the decision record. Each steering cycle supplies evidence for the next review.",
    "related": [
      "/services/strategy/#capacity",
      "Estimate capacity for a PMO workflow"
    ]
  },
  {
    "slug": "service-operations",
    "focus": "operations",
    "name": "COO & business operations",
    "short": "Business operations",
    "role": "COO",
    "headline": "Find what is slowing an operation down.",
    "intro": "Operations leaders need to know where requests wait and why they return for rework. An AI coworker can reconstruct a request across queues, systems and team handoffs.",
    "photo": "industry-logistics",
    "alt": "Operations colleagues examining a work order on a warehouse floor",
    "roles": [
      "COO",
      "Chief Administrative Officer",
      "Head of Operations",
      "Operations Director",
      "Service Delivery Head",
      "Process Excellence Lead",
      "Process Owner"
    ],
    "question": "Why are turnaround times increasing, which processes are responsible, and what should we change?",
    "sources": "ServiceNow queues and assignment histories, SAP transactions, approved operating procedures and operational communications.",
    "answer": "A bottleneck report separates queue time from processing time, identifies repeated handoffs and shows which exception types account for the delay.",
    "action": "The process owner can approve a routing or staffing trial. The coworker records the agreed changes and tracks their effect on turnaround and rework.",
    "steps": [
      [
        "Reconstruct the wait",
        "Follow comparable requests across ServiceNow, SAP and team handoffs. Use timestamps to separate time spent working from time spent waiting for information, assignment or approval."
      ],
      [
        "Locate the bottleneck",
        "Group delays by process step, team and exception type. Check the operating procedure and local communications before attributing the problem to staffing or routing."
      ],
      [
        "Test a change",
        "Prepare workload, routing and control-checkpoint options. The process owner approves consequential changes. Compare the trial with the earlier queue on turnaround, rework and service-level performance."
      ]
    ],
    "uses": [
      [
        "Operational control tower",
        "Monitor queues, exception volumes, turnaround times and service performance across departments."
      ],
      [
        "SLA and bottleneck management",
        "Identify requests at risk of missing a service-level agreement and propose a redistribution of work."
      ],
      [
        "End-to-end process coordination",
        "Coordinate work across employees and applications while retaining the dependencies, approvals and owner of each step."
      ],
      [
        "Exception management",
        "Classify an exception, collect the evidence and prepare a resolution or route it to the right specialist."
      ],
      [
        "Process improvement discovery",
        "Find repeated handoffs, rework and waiting time. Check the operating procedure to identify where redesign could help."
      ],
      [
        "Workforce and capacity planning",
        "Compare expected demand with staffing and skills, and model a change to schedules or assignments."
      ],
      [
        "Vendor operations",
        "Track supplier commitments, contractual obligations, delivery performance and unresolved service issues."
      ],
      [
        "Continuous improvement",
        "Compare results before and after an intervention and identify the next process change to test."
      ]
    ],
    "benefit": "Operations teams can reduce avoidable delays and repeated handling. Leaders can investigate changes in throughput as they emerge and see whether a trial improves service consistency and resilience.",
    "review": "The process owner approves changes to staffing, routing and control checkpoints. Ambiguous instructions go to the accountable team.",
    "measures": "Track end-to-end turnaround, waiting time, repeat handoffs, SLA breaches, capacity utilisation and cost per completed case.",
    "handover": "The operations team keeps the queue definitions, baseline and exception log so it can test further changes.",
    "related": [
      "/services/strategy/#capacity",
      "Estimate the capacity a change could release"
    ]
  },
  {
    "slug": "technology-operations",
    "focus": "technology",
    "name": "CIO & enterprise technology",
    "short": "Enterprise technology",
    "role": "CIO",
    "headline": "Decide which applications to modernise first.",
    "intro": "A CIO needs to weigh reliability, cost and dependencies before funding modernisation. An AI coworker brings the evidence for each application into the same investment review.",
    "photo": "industry-technology",
    "alt": "Technology specialists reviewing service information together",
    "roles": [
      "CIO",
      "CTO",
      "Chief Digital Officer",
      "Head of IT",
      "Enterprise Architect",
      "IT Operations Director",
      "Engineering Manager",
      "IT Service Manager"
    ],
    "question": "Which critical applications create the most operational risk, and where should we prioritise modernisation investment?",
    "sources": "ServiceNow incidents, Jira defects, Confluence architecture records, GitHub repositories, infrastructure monitoring and technology costs.",
    "answer": "An evidence-linked shortlist shows recurring failures, maintenance effort, ageing dependencies, concentration risk and costs. Each entry includes remediation options and affected services.",
    "action": "The CIO and service owners prioritise investment. For a live incident, an agent can prepare a diagnostic record and notify the team. Production changes follow change-management approval.",
    "steps": [
      [
        "Assemble the application record",
        "Join incidents and defects to architecture records, repository ownership, dependency versions, service alerts and infrastructure cost. Record evidence dates and gaps."
      ],
      [
        "Compare the candidates",
        "Rank operational exposure alongside cost, maintenance effort and the effect on dependent services. Prepare a shortlist with remediation options, dependencies and the evidence behind each priority."
      ],
      [
        "Support the owning team",
        "The CIO chooses where to invest. During an incident, an agent can monitor alerts, retrieve the runbook, prepare diagnostic findings, open an incident record and notify owners. A production change goes through the established change process."
      ]
    ],
    "uses": [
      [
        "Incident management",
        "Use alerts, logs, incident histories and runbooks to diagnose and prioritise service issues."
      ],
      [
        "IT service automation",
        "Classify requests, retrieve knowledge articles, draft responses and initiate approved service workflows."
      ],
      [
        "Problem and root cause analysis",
        "Group repeat incidents and common failure patterns, and identify possible causes for an engineer to verify."
      ],
      [
        "Change impact assessment",
        "Check a proposed change against application dependencies, previous incidents, risks and change policy."
      ],
      [
        "Application modernisation",
        "Map legacy code, documentation and migration dependencies to plan a practical sequence of work."
      ],
      [
        "Technology portfolio intelligence",
        "Compare the application estate, vendor dependencies, technical debt, utilisation and operating costs."
      ],
      [
        "Engineering delivery",
        "Connect GitHub, Jira, Confluence and CI/CD evidence for code review, defect triage, test preparation and release readiness."
      ],
      [
        "IT cost optimisation",
        "Find underused infrastructure, overlapping applications and unused licences for the budget owner to review."
      ],
      [
        "Knowledge continuity",
        "Turn incident resolutions and engineering decisions into reusable runbooks and knowledge articles."
      ]
    ],
    "benefit": "Service teams can investigate incidents sooner and spend less time assembling evidence. The CIO can compare the reliability and cost implications of competing modernisation proposals.",
    "review": "A service alert can start an investigation. Deployments, rollbacks and other production changes require the normal change-management approvals.",
    "measures": "Track time to diagnose incidents, repeat failures, support effort, reliability and the cost of maintaining each application.",
    "handover": "Service owners keep the source mappings, runbooks and tests. New incident reviews help them check recommendations and update the application record.",
    "related": [
      "/services/enterprise-codex-rollout/",
      "Explore Codex for engineering teams"
    ]
  }
];

export const otherFunctions = [
  {
    "focus": "finance",
    "name": "Finance & accounting",
    "roles": [
      "CFO",
      "Finance Director",
      "Financial Controller",
      "Finance Manager",
      "Financial Analyst"
    ],
    "copy": "Reconcile ledger items with supporting schedules, investigate variances, prepare budgets and forecasts, track costs and draft management reports and investment reviews.",
    "review": "The controller reviews unexplained differences and signs off adjustments. Compare close effort, reporting time, forecast revisions and verified spending changes."
  },
  {
    "focus": "people",
    "name": "Human resources & people operations",
    "roles": [
      "CHRO",
      "HR Director",
      "HR Business Partner",
      "Talent Acquisition Manager",
      "Recruiter"
    ],
    "copy": "Prepare evidence against job criteria for recruiters, coordinate onboarding, answer employee policy questions from approved sources and support workforce planning, learning recommendations and employee service requests.",
    "review": "Recruiters make hiring decisions and HR owns sensitive exceptions. Track employee time to readiness, repeat questions and service response time to see where HR can redirect effort to development."
  },
  {
    "focus": "risk",
    "name": "Risk, legal, compliance & internal audit",
    "roles": [
      "CRO",
      "Chief Compliance Officer",
      "General Counsel",
      "Risk Manager",
      "Compliance Manager",
      "Internal Auditor"
    ],
    "copy": "Research regulatory changes, compare policies and contracts, check controls and prepare risk reports and audit evidence. Link each finding to the current source for the specialist reviewing it.",
    "review": "Counsel, risk owners and auditors approve their conclusions. Measure review effort, evidence completeness, consistency and how early a potential control gap is identified."
  },
  {
    "focus": "procurement",
    "name": "Procurement & supply chain",
    "roles": [
      "Chief Procurement Officer",
      "Procurement Director",
      "Supply Chain Head",
      "Category Manager",
      "Vendor Manager"
    ],
    "copy": "Compare suppliers, analyse spend, track contract obligations and delivery signals, prepare purchase approvals and assemble vendor performance reviews.",
    "review": "The category owner decides on commercial action. Compare approval time, supplier performance, missed commitments and realised spending improvements."
  },
  {
    "focus": "leadership",
    "name": "Strategy & executive leadership",
    "roles": [
      "CEO",
      "Managing Director",
      "Chief Strategy Officer",
      "Business Head",
      "Transformation Director"
    ],
    "copy": "Bring operating and financial evidence together to assess strategic initiatives, evaluate investments, identify cross-department bottlenecks and monitor business performance.",
    "review": "The executive sponsor allocates resources after Finance verifies the evidence. Track decision time, realised benefits and how quickly emerging opportunities receive a decision."
  }
];
