import type { Citation } from "../types";
import { DOCS } from "../data/mock";

interface CannedAnswer {
  match: RegExp;
  agent: string;
  confidence: number;
  answer: string;
  citations: Citation[];
}

function cite(docId: string, page: number, snippet: string): Citation {
  const doc = DOCS.find((d) => d.id === docId);
  return { docId, title: doc?.title ?? docId, page, snippet };
}

const CANNED: CannedAnswer[] = [
  {
    match: /lubricat|grease|oil|p-?101/i,
    agent: "Expert Knowledge Copilot",
    confidence: 94,
    answer:
      "For Pump **P-101A**, the OEM specifies ISO VG 68 mineral oil for the bearing housing, with re-lubrication every 4,000 running hours. Note: the asset has an **active RCA insight (RCA-118)** linking recurring seal/bearing wear to post-2024 misalignment — verify laser alignment before the next greasing interval.",
    citations: [
      cite("DOC-1002", 42, "Bearing lubrication: ISO VG 68, interval 4,000 h, fill to sight-glass mid-line."),
      cite("DOC-1006", 6, "Bearing failure attributed to elevated vibration following motor replacement."),
    ],
  },
  {
    match: /permit|hot work|confined|gas test|safety/i,
    agent: "Expert Knowledge Copilot",
    confidence: 96,
    answer:
      "Before any **hot work / confined-space entry**, a valid work permit and a gas test taken within the last 30 minutes are mandatory (per **OISD-STD-105, clause 5.2**). The Confined Space SOP requires continuous atmosphere monitoring and a standby attendant. A near-miss (LL-02) showed permits being issued without a fresh gas test on shift handover — the digital permit now enforces a gas-test timestamp gate.",
    citations: [
      cite("DOC-1004", 3, "Permit valid only with gas test < 30 min old; standby attendant required."),
      cite("DOC-1007", 11, "Clause 5.2 — hot work in classified areas requires permit and gas test before start."),
    ],
  },
  {
    match: /vibrat|compressor|c-?300|failure|predict/i,
    agent: "Maintenance Intelligence & RCA Agent",
    confidence: 81,
    answer:
      "**Compressor C-300** 2nd-stage vibration is trending toward alarm-high (current 5.8 mm/s vs 7.1 mm/s alarm). The RCA agent attributes this to **lube-oil cooler fouling → high oil temperature → reduced film thickness**. Recommended action: clean the oil cooler, sample oil for contamination, and re-baseline vibration. Estimated ~9 days to alarm-high if untreated.",
    citations: [
      cite("DOC-1008", 1, "2nd-stage overall vibration rising 0.2 mm/s/week; oil temp +6°C vs baseline."),
    ],
  },
  {
    match: /complian|audit|regulat|oisd|factory act|peso/i,
    agent: "Quality & Regulatory Compliance Agent",
    confidence: 90,
    answer:
      "Current compliance posture: **1 gap, 1 at-risk, 2 compliant**. The open gap is **PESO statutory renewal evidence for Boiler B-12** — no evidence document is on file. Pressure-vessel certification for V-220 is **at risk** pending the FFS assessment. I can assemble an audit-ready evidence package for the compliant items on request.",
    citations: [
      cite("DOC-1009", 2, "Boiler B-12 renewal submission pending — evidence not yet filed."),
      cite("DOC-1007", 11, "Statutory renewal evidence must be on file before licence expiry."),
    ],
  },
];

const FALLBACK = {
  agent: "Expert Knowledge Copilot",
  confidence: 72,
  answer:
    "I searched the unified knowledge graph across P&IDs, work orders, procedures, inspection and incident records but couldn't find a high-confidence match for that. Try referencing an asset tag (e.g. *P-101A*, *C-300*, *V-220*), a document type, or a topic like *lubrication*, *permit* or *compliance*.",
  citations: [] as Citation[],
};

export function answerQuery(query: string): {
  answer: string;
  citations: Citation[];
  confidence: number;
  agent: string;
} {
  const hit = CANNED.find((c) => c.match.test(query));
  if (hit) {
    return { answer: hit.answer, citations: hit.citations, confidence: hit.confidence, agent: hit.agent };
  }
  return FALLBACK;
}

export const SUGGESTED_PROMPTS = [
  "What is the lubrication spec for Pump P-101A?",
  "What permit is needed for hot work in a confined space?",
  "Why is Compressor C-300 vibration rising?",
  "Show me our current compliance gaps",
];
