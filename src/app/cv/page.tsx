import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PrintButton } from "@/components/print-button";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "CV — Guy Pearson",
  description:
    "Guy Pearson — product, operations, logistics, and agentic AI leader. U.S. Air Force veteran.",
};

const contact = [
  { label: "gtlpearson@gmail.com", href: "mailto:gtlpearson@gmail.com" },
  { label: "(210) 379-4858", href: "tel:+12103794858" },
  { label: "Bend, OR" },
  {
    label: "linkedin.com/in/guy-pearson1",
    href: "https://www.linkedin.com/in/guy-pearson1/",
  },
  {
    label: "github.com/pearsonownz1",
    href: "https://github.com/pearsonownz1",
  },
  { label: "guyp.me", href: "https://guyp.me" },
];

const roles: { title: string; org: string; dates: string; bullets: string[] }[] =
  [
    {
      title: "Vice President of Product",
      org: "GEO Credential Services (GCS.org)",
      dates: "2025 – Present",
      bullets: [
        "Lead credential evaluation reference and AI document workflow products: AI-suggested U.S. equivalencies across 249 education systems and 4,241 credentials, and the 1,074-page World Credentials Reference.",
        "Run those AI document workflows across 20,000+ U.S. immigration evaluations over a decade, cutting turnaround to 5–7 business days.",
        "Product-manage Notara’s agent-to-agent signing — owner-set delegations, limits, audit trails, and human approval — and a team of 30+ AI agents across product, engineering, QA, research, and go-to-market, connected through MCP.",
      ],
    },
    {
      title: "Director of Product: eSign, Notary, Identity & API",
      org: "PandaDoc (Remote)",
      dates: "2023 – 2025",
      bullets: [
        "Directed four product lines — eSignature, Notary, Identity Verification, and Developer API — as PandaDoc surpassed $100M ARR ($1B valuation) and oversaw a payments acquisition.",
        "Led 25+ people across three time zones and achieved MISMO RON certification. Cut feature cycle time 20%, increased enterprise engagement 40%, lifted feature adoption 35%, and reduced churn 18%.",
        "Oversaw vendor management, compliance, and identity and notarization operations across 40+ states.",
      ],
    },
    {
      title: "General Manager, Notary Products / Co-Founder, LiveNotary",
      org: "PandaDoc (via LiveNotary acquisition), Remote",
      dates: "2021 – 2023",
      bullets: [
        "Built a 0-to-1 Remote Online Notarization platform and identity-proofing stack (KBA, credential analysis, biometrics); scaled 150% and closed the PandaDoc acquisition within 18 months.",
        "Managed P&L, multi-state compliance, and a distributed network of state-commissioned notaries. The post-acquisition rebuild improved satisfaction 30% and retention 35%.",
      ],
    },
    {
      title: "Head of Product",
      org: "International Education Evaluations, Inc. (MyIEE.org), Laredo, TX",
      dates: "2018 – 2021",
      bullets: [
        "Led product as the company grew from roughly 5 to 70+ people across credential evaluation and translation product lines for universities, law firms, and immigration professionals.",
        "Owned the product roadmap for a NACES-accredited credential evaluation platform processing thousands of international records annually across 100+ countries.",
        "Led design and launch of an online application portal that digitized end-to-end evaluation workflows, reducing processing time by 40% and support tickets by 25%.",
        "Developed integrations with university admissions and immigration case management platforms for electronic report delivery.",
      ],
    },
    {
      title: "Founder",
      org: "CreditEval.com, Los Angeles, CA (Remote)",
      dates: "2016 – 2018",
      bullets: [
        "Founded CreditEval and led several product lines through an exit to the parent company of Local.com.",
        "Managed the product lifecycle for a SaaS credential evaluation and certified translation platform serving business and consumer customers across 80+ languages.",
        "Launched a white-label solution enabling schools, corporations, and government agencies to offer branded evaluation services.",
        "Drove customer acquisition initiatives that grew the user base by 200% through data analytics and A/B-optimized conversion funnels.",
      ],
    },
    {
      title: "Project Manager, Logistics & Cyber Operations",
      org: "United States Air Force (62nd Airlift Wing 2014–2016, 688th Cyberspace Wing 2012–2014, 48th Fighter Wing 2010–2012, 8th Fighter Wing 2008–2010)",
      dates: "2008 – 2016",
      bullets: [
        "62nd Airlift Wing (2014–2016), Joint Base Lewis-McChord: directed warehouse and parts distribution for 40+ C-17 aircraft and 3,600+ annual sorties; supervised 15+ supply technicians. Lean Six Sigma cut fulfillment time 25% and cleared $1.2M in excess inventory.",
        "688th Cyberspace Wing (2012–2014): managed logistics and infrastructure for the Air Force’s first cyberspace wing — 1,388 personnel across seven installations — under Top Secret / SCI, with no security incidents over 24 months.",
        "48th Fighter Wing (2010–2012): flight-line supply for 20+ F-15E aircraft at RAF Lakenheath (97%+ fill rate) and a Royal Air Force partnership that cut procurement lead times 15%. 8th Fighter Wing (2008–2010): flight-line supply for 45+ F-16 aircraft at Kunsan (98%+ supply response).",
      ],
    },
  ];

const skillGroups: { label: string; items: string[] }[] = [
  {
    label: "Product",
    items: [
      "Strategy, PRDs, OKRs, and roadmaps",
      "eSignature, RON, KYC/KYB, and payments",
      "P&L, pricing, GTM, and post-M&A integration",
      "Teams of 25+ across three time zones",
    ],
  },
  {
    label: "AI & agentic systems",
    items: [
      "Multi-agent orchestration, MCP, and agent-to-agent",
      "Human-in-the-loop QA, tool calling, and audit trails",
      "Claude, Codex, Cursor, Anthropic and OpenAI APIs",
      "AI document workflows and LLM evaluation",
    ],
  },
  {
    label: "Operations",
    items: [
      "Order lifecycle, SLAs, and quality assurance",
      "Vendor networks and compliance across 40+ states",
      "Post-acquisition integration and program delivery",
      "Agile, Scrum, and OKR-driven planning",
    ],
  },
  {
    label: "Logistics & supply chain",
    items: [
      "Warehouse, inventory, receiving, and distribution",
      "Procurement, freight, and vendor SLA management",
      "SBSS / ILS-S requisition and reconciliation",
      "HAZMAT, shelf-life, and Lean Six Sigma",
    ],
  },
];

const certifications = [
  "CSPO, Scrum Alliance",
  "PM Certificate, General Assembly",
  "Top Secret / SCI Clearance (previously held)",
];

function Section({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="cv-section">
      <h2>{label}</h2>
      <div>{children}</div>
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="cv-bullets">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function CvPage() {
  return (
    <div className="wrap cv-wrap">
      <SiteHeader current="cv" />

      <div className="cv-toolbar">
        <PrintButton />
      </div>

      <article className="cv-sheet">
        <header className="cv-mast">
          <p>Resume</p>
          <p>U.S. Air Force Veteran</p>
        </header>

        <div className="cv-identity">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="cv-photo"
            src="/guy-headshot.png"
            alt="Guy Pearson"
            width={572}
            height={431}
          />
          <div>
            <h1 className="cv-name">Guy Pearson</h1>
            <p className="cv-headline">
              Product, Operations, Logistics & AI Leader
            </p>
            <ul className="cv-contact">
              {contact.map((item) => (
                <li key={item.label}>
                  {item.href ? (
                    <a
                      href={item.href}
                      {...(item.href.startsWith("http")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      {item.label}
                    </a>
                  ) : (
                    item.label
                  )}
                </li>
              ))}
            </ul>
            <p className="cv-kicker">
              B2B SaaS & regulated workflows · Agentic AI · Operations & P&L ·
              USAF supply chain
            </p>
          </div>
        </div>

        <Section label="Profile">
          <p className="cv-profile">
            Product, operations, and logistics leader and U.S. Air Force veteran
            with 15+ years building B2B SaaS, payments, identity, and regulated
            document products, plus eight years directing military supply chain,
            warehouse, flight-line, and cyber logistics. Founded LiveNotary, one
            of the first Remote Online Notarization platforms in the U.S., and
            sold it to PandaDoc; then directed eSignature, Notary, Identity
            Verification, and Developer API as PandaDoc passed $100M ARR ($1B
            valuation). Founded CreditEval.com (exited to the parent company of
            Local.com), then served as Head of Product at International
            Education Evaluations, Inc. (MyIEE.org). Today leads GEO Credential
            Services (GCS.org) — credential evaluation reference and AI document
            workflow products, including 20,000+ U.S. immigration evaluations —
            and has built teams across Latin America, Asia, and Eastern Europe.
          </p>
        </Section>

        <div className="cv-experience">
          {roles.map((role, index) => (
            <div
              className={
                index === roles.length - 1
                  ? "cv-role-row cv-print-break"
                  : "cv-role-row"
              }
              key={role.title}
            >
              {index === 0 ? (
                <h2>Experience</h2>
              ) : index === roles.length - 1 ? (
                <h2 className="cv-label-repeat">Experience</h2>
              ) : (
                <span className="cv-label-spacer" aria-hidden="true" />
              )}
              <div className="cv-role">
                <div className="cv-role-head">
                  <h3>{role.title}</h3>
                  <p className="cv-dates">{role.dates}</p>
                </div>
                <p className="cv-org">{role.org}</p>
                <BulletList items={role.bullets} />
              </div>
            </div>
          ))}
        </div>

        <Section label="Skills">
          <div className="cv-skills">
            {skillGroups.map((group) => (
              <div className="cv-skill-group" key={group.label}>
                <h3>{group.label}</h3>
                <BulletList items={group.items} />
              </div>
            ))}
          </div>
        </Section>

        <Section label="Certifications">
          <BulletList items={certifications} />
        </Section>

        <Section label="Education">
          <p className="cv-degree">
            <strong>A.A.S., Human Resource Development</strong> (06/2012)
          </p>
          <p className="cv-school">Community College of the Air Force</p>
        </Section>
      </article>
    </div>
  );
}
