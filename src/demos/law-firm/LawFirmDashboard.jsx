import React, { useState } from 'react'
import { Link } from 'react-router-dom'

/**
 * Law Firm AI Assistant Demo - V3
 * Full feature set: Create, Intelligence, Knowledge Base, Workflows, Analytics
 * NOT a replacement for Clio/PracticePanther - an AI layer on top
 */

const LawFirmDashboard = () => {
  const [selectedMatter, setSelectedMatter] = useState(null)
  const [generatedContent, setGeneratedContent] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [activeTab, setActiveTab] = useState('create')
  const [activeFeature, setActiveFeature] = useState(null)

  const matters = [
    { id: 1, name: 'TechCorp v. InnovateLabs', type: 'IP Litigation', client: 'TechCorp LLC', stage: 'Discovery', nextDeadline: 'Jan 15 - Interrogatories Due' },
    { id: 2, name: 'Harbor Acquisition', type: 'M&A', client: 'Harbor Partners', stage: 'Due Diligence', nextDeadline: 'Jan 20 - LOI Review' },
    { id: 3, name: 'Smith Estate', type: 'Estate Planning', client: 'Margaret Smith', stage: 'Document Prep', nextDeadline: 'Jan 18 - Trust Draft' },
    { id: 4, name: 'Martinez Employment', type: 'Employment', client: 'Carlos Martinez', stage: 'Negotiation', nextDeadline: 'Jan 22 - Settlement Conf' },
  ]

  const tabs = [
    { id: 'create', label: 'Create & Draft' },
    { id: 'intel', label: 'Intelligence Feed' },
    { id: 'knowledge', label: 'Knowledge Base' },
    { id: 'workflows', label: 'Workflows' },
    { id: 'analytics', label: 'Analytics' },
  ]

  const tabContent = {
    create: {
      'case-prep': {
        title: 'Case Preparation Brief',
        description: 'AI-generated summary before hearings, depositions, or client meetings',
        example: `**Case Preparation Brief: TechCorp v. InnovateLabs**
*Interrogatory Response Review - Generated from case files*

---

**Case Summary**
- Matter: Patent infringement, software algorithms
- Phase: Discovery (3 months in)
- Our position: Plaintiff
- Opposing counsel: Williams & Hayes LLP (known for aggressive discovery tactics)

**Key Issues for This Deadline**
Interrogatories due January 15 - they're asking about:
1. Algorithm development timeline (Sensitive: involves former InnovateLabs employee)
2. Prior art awareness (We have strong documentation)
3. Damages calculation methodology (Need expert review)

**Document Cross-Reference**
Based on your case files, relevant evidence includes:
- Development logs from 2022-2023 (Box 3, Folder 2A)
- Email chain with Dr. Patterson re: algorithm origins (Exhibit 14)
- Independent code review from MIT (not yet introduced)

**Opposing Counsel Patterns**
From prior cases with Williams & Hayes:
- They typically file motions to compel within 5 days of perceived incomplete answers
- Judge Morrison grants these 68% of the time
- Recommend comprehensive responses even where objections apply

**Suggested Response Strategy**
1. Provide detailed timeline with supporting documents
2. Assert work product privilege on internal strategy memos
3. Include expert affidavit on damages methodology

**Risk Flags**
⚠️ The Patterson email thread mentions "reviewing competitor approaches" - prepare explanation
⚠️ Gap in development logs June-August 2022 - address proactively`
      },
      'contract-review': {
        title: 'Contract Analysis',
        description: 'AI extracts key terms, risks, and negotiation points from any contract',
        example: `**Contract Analysis: Harbor Partners LOI**
*AI-extracted terms and risk assessment*

---

**Document Overview**
- Type: Letter of Intent - Asset Acquisition
- Parties: Harbor Partners (Buyer) / Coastal Ventures (Seller)
- Deal Value: $4.2M + earnout
- Binding provisions: Exclusivity, Confidentiality, Expenses

**Key Terms Extracted**

| Term | Value | Market Standard | Notes |
|------|-------|-----------------|-------|
| Purchase Price | $4.2M | - | All cash at close |
| Earnout | 15% of revenue Y1-Y3 | Typical 10-20% | Uncapped - unusual |
| Exclusivity Period | 90 days | 60-90 days | Standard |
| Break Fee | None specified | 1-3% typical | Gap - needs addressing |
| Working Capital Target | $500K | Varies | Below apparent need |

**Risk Assessment**

🔴 **High Risk Items**
1. *Uncapped Earnout* - Could significantly increase total purchase price
   - Recommendation: Cap at 50% of base price or $2.1M

2. *No Material Adverse Change Definition* - Seller has wide discretion
   - Recommendation: Add specific MAC definition tied to revenue/EBITDA

🟡 **Medium Risk Items**
3. *Working Capital Target Low* - Based on financials, operating WC is ~$750K
   - Recommendation: Increase target or add adjustment mechanism

🟢 **Standard Items**
- Confidentiality provisions are comprehensive
- Governing law (Delaware) appropriate
- Exclusivity period reasonable`
      },
      'legal-research': {
        title: 'Legal Research Summary',
        description: 'AI synthesizes relevant case law and statutes for your matter',
        example: `**Legal Research Summary: Employment Discrimination Standards**
*Martinez v. GlobalTech - Summary Judgment Preparation*

---

**Research Question**
What standard applies for hostile work environment claims under Title VII when the alleged harasser is a non-supervisory coworker?

**Key Holdings**

**Vance v. Ball State University, 570 U.S. 421 (2013)**
- Employer liability for coworker harassment requires showing employer negligence
- Must prove: (1) knew or should have known, (2) failed to take prompt corrective action
- *Application*: Our client reported to HR twice before termination - strong facts

**Faragher v. City of Boca Raton, 524 U.S. 775 (1998)**
- Affirmative defense available only for supervisor harassment
- Does not apply to coworker claims
- *Application*: Defendant cannot use Faragher defense here

**Circuit Split Alert** ⚠️
- 5th and 11th Circuits apply stricter "severe AND pervasive" standard
- 9th Circuit uses "severe OR pervasive" - favorable to plaintiffs
- Ensure briefing addresses this correctly

**Recommended Argument Structure**
1. Lead with Vance - clearly establish negligence standard
2. Use HR report timeline to show employer knowledge
3. Distinguish any supervisor cases defendant cites
4. Emphasize 9th Circuit's plaintiff-friendly interpretation`
      },
      'draft-motion': {
        title: 'Motion Draft',
        description: 'AI creates first draft of motions using your templates and case context',
        example: `**DRAFT: Motion for Summary Judgment**
*Martinez v. GlobalTech Corporation - Case No. 2024-CV-3847*

---

UNITED STATES DISTRICT COURT
CENTRAL DISTRICT OF CALIFORNIA

CARLOS MARTINEZ,
    Plaintiff,
                                    Case No. 2024-CV-3847
v.
                                    MOTION FOR PARTIAL
GLOBALTECH CORPORATION,             SUMMARY JUDGMENT
    Defendant.
____________________________/

**NOTICE OF MOTION**

PLEASE TAKE NOTICE that on February 15, 2025, at 10:00 a.m., or as soon thereafter as counsel may be heard, in Courtroom 7 of the above-captioned Court, Plaintiff Carlos Martinez will move for partial summary judgment on the issue of employer liability.

**MEMORANDUM OF POINTS AND AUTHORITIES**

I. INTRODUCTION

Plaintiff Carlos Martinez moves for partial summary judgment on the issue of employer liability for hostile work environment harassment. The undisputed facts establish that Defendant GlobalTech Corporation (1) received multiple complaints about the harassment, and (2) failed to take prompt remedial action.

---

**AI Notes for Attorney Review:**
- Exhibits A-B referenced need to be attached
- Consider adding Section III.C addressing anticipatory defenses
- Declaration from Plaintiff needed to authenticate documents`
      }
    },
    intel: {
      'regulatory-updates': {
        title: 'Regulatory & Legal Updates',
        description: 'New case law, rule changes, and regulatory developments affecting your practice areas',
        example: `**Legal Intelligence Digest - This Week**
*Curated for: Employment, M&A, IP Litigation*

---

**🔴 CRITICAL - Action Required**

**NLRB Issues New Joint-Employer Rule (Effective Feb 26)**
The NLRB's revised joint-employer standard significantly expands when companies can be held liable for labor violations of contractors and franchisees.

*Impact on Your Matters:*
- Martinez Employment case: Review GlobalTech's use of staffing agencies
- 3 other employment matters may need contractor relationship review

*Recommended Action:* Brief clients on compliance requirements by Feb 15

---

**📋 CASE LAW UPDATES**

**Loper Bright v. Raimondo - Chevron Overturned**
Supreme Court overturned Chevron deference. Agencies no longer get deference on statutory interpretation.

*Impact:* Regulatory challenges now more viable. Review pending admin matters.

---

**9th Circuit: AI-Generated Content Copyright**
*Naruto v. Slater* follow-up: Court held AI-generated works require human authorship for copyright protection.

*Impact on IP Practice:* Update client advisories on AI content ownership

---

**📅 UPCOMING DEADLINES**

**California SB 1047 (AI Safety)**
- Effective: March 1, 2025
- Requires safety assessments for large AI models
- Relevant to: TechCorp matter (AI algorithm patents)

**Delaware Chancery Rule Amendments**
- Effective: April 1, 2025
- Expedited proceedings for M&A disputes
- Update Harbor Acquisition timeline assumptions`
      },
      'opposing-counsel': {
        title: 'Opposing Counsel Intelligence',
        description: 'Track opposing counsel patterns, recent filings, and success rates',
        example: `**Opposing Counsel Profile: Williams & Hayes LLP**
*Updated from recent court filings*

---

**Firm Overview**
- 45 attorneys, primarily litigation
- Known for aggressive discovery tactics
- High success rate in tech IP cases

**Lead Attorney: Sarah Williams**
*Currently opposing in: TechCorp v. InnovateLabs*

**Recent Activity (Last 90 Days)**
- Filed 3 motions to compel (won 2)
- Won summary judgment in Acme v. TechStart
- Lost preliminary injunction in DataCo matter

**Pattern Analysis**
📊 Based on 23 cases in our database:

| Tactic | Frequency | Success Rate |
|--------|-----------|--------------|
| Early MSJ | 78% | 45% |
| Aggressive discovery | 91% | 62% |
| Expert challenges | 56% | 38% |
| Settlement pre-trial | 34% | N/A |

**Key Insights**
⚠️ Williams files motions to compel within 5 days of any perceived incomplete response
⚠️ Prefers Judge Morrison (requests assignment 3x average)
⚠️ Weak on damages - lost 4 of last 6 damages disputes

**Recommended Strategy**
1. Over-prepare discovery responses (avoid motion to compel)
2. Challenge expert early if they use Dr. Harrison (excluded twice)
3. Push settlement discussions after discovery closes

**Recent Filings by This Firm**
- Jan 3: Motion for Protective Order (DataCo v. StreamTech)
- Dec 28: Reply Brief on MSJ (Acme v. TechStart)
- Dec 15: Expert Witness Disclosure (InnovateLabs matter)`
      },
      'client-news': {
        title: 'Client Company Alerts',
        description: 'News and filings about your clients and opposing parties',
        example: `**Client & Party Monitoring - Daily Brief**

---

**🔔 YOUR CLIENTS**

**TechCorp LLC** (Active matter: IP Litigation)
- *Press Release*: Announced Q4 earnings beat, revenue up 23%
  → May strengthen damages calculation
- *SEC Filing*: 8-K filed yesterday, new board member
  → Review for any IP-related disclosures

**Harbor Partners** (Active matter: M&A)
- *News*: Featured in PE Week for "deal discipline"
  → Positive signal for closing probability
- *No new SEC filings*

---

**⚠️ OPPOSING PARTIES**

**InnovateLabs Inc.** (Opposing in: TechCorp v. InnovateLabs)
- *LinkedIn*: Chief Technology Officer departed
  → Key witness may have changed employers
  → Update subpoena strategy
- *Glassdoor*: 12 new employee reviews mentioning "IP concerns"
  → Potential additional witnesses?

**GlobalTech Corporation** (Opposing in: Martinez Employment)
- *EEOC*: New discrimination charge filed (unrelated to our matter)
  → Pattern evidence opportunity
- *Press*: Announced layoffs of 200 employees
  → Check if Martinez was part of RIF

---

**📰 INDUSTRY NEWS**

**Patent Trolls Targeting AI Companies**
3 new lawsuits filed this week against AI startups.
*Relevance*: TechCorp should review defensive patent portfolio.

**Employment Class Actions Surge**
EEOC reports 34% increase in workplace harassment claims.
*Relevance*: Martinez case fits broader trend for damages arguments.`
      }
    },
    knowledge: {
      'search-precedents': {
        title: 'Search Past Work',
        description: 'Find similar matters, briefs, and strategies from firm history',
        example: `**Knowledge Base Search Results**
*Query: "summary judgment employment hostile work environment"*

---

**📁 SIMILAR MATTERS (Last 5 Years)**

**1. Patterson v. MegaCorp (2023)** - 94% Match
- *Outcome*: Settled $450K after surviving MSJ
- *Key Strategy*: Emphasized timeline of HR reports
- *Lead Attorney*: James Chen
- *Relevant Documents*: MSJ Opposition, Chen Declaration

**2. Williams v. TechStart (2022)** - 87% Match
- *Outcome*: Won at trial, $1.2M verdict
- *Key Strategy*: Used pattern evidence from other employees
- *Lead Attorney*: Sarah Martinez
- *Relevant Documents*: Trial Brief, Expert Report

**3. Garcia v. RetailCo (2021)** - 82% Match
- *Outcome*: Lost MSJ, case dismissed
- *Lesson Learned*: Insufficient documentation of complaints
- *Lead Attorney*: James Chen
- *Relevant Documents*: MSJ Brief (what NOT to do)

---

**📄 RELEVANT TEMPLATES**

- MSJ Opposition - Hostile Work Environment (Last used: 8 months ago)
- Declaration Template - Harassment Timeline
- Expert Disclosure - Workplace Psychology
- Settlement Demand Letter - Employment

---

**💡 STRATEGY NOTES FROM PAST MATTERS**

*From Patterson v. MegaCorp file notes:*
"Key to surviving MSJ was demonstrating employer's actual knowledge through email trail. Always get IT preservation letter out early."

*From Williams v. TechStart trial memo:*
"Jury responded strongly to timeline visual. Consider using graphic designer for Martinez matter."`
      },
      'ask-anything': {
        title: 'Ask the Knowledge Base',
        description: 'Natural language questions about firm expertise and procedures',
        example: `**Knowledge Base Query**
*"What is our typical settlement range for employment discrimination cases with similar facts to Martinez?"*

---

**📊 SETTLEMENT ANALYSIS**

Based on 47 employment discrimination matters (2019-2024):

**Cases with Similar Fact Pattern:**
- HR report ignored: 12 cases
- Hostile environment + termination: 8 cases
- Similar industry (tech): 15 cases

**Settlement Ranges (Similar Cases)**

| Stage | Low | Median | High |
|-------|-----|--------|------|
| Pre-Discovery | $75K | $125K | $200K |
| Post-Discovery | $150K | $275K | $450K |
| Pre-Trial | $200K | $350K | $600K |

**Martinez Case Assessment**
Given the facts (2 HR reports ignored, termination, strong documentation):
- *Conservative*: $200-275K
- *Likely Range*: $275-400K
- *Best Case*: $400-500K

**Comparable Outcomes**
- Patterson v. MegaCorp: $450K settlement (very similar facts)
- Williams v. TechStart: $1.2M verdict (stronger documentation)
- Thompson v. DataCo: $175K (weaker HR report evidence)

**Recommended Demand Strategy**
Based on firm history:
1. Open at $500K (leave room to negotiate)
2. Target $300-350K settlement
3. Be prepared to try case if below $200K

**Fee Implications**
At 33% contingency:
- $300K settlement = $100K fee
- $400K settlement = $132K fee`
      },
      'onboarding': {
        title: 'New Attorney Onboarding',
        description: 'Practice area guides, firm procedures, and templates',
        example: `**New Attorney Guide: Employment Litigation**
*AI-generated from firm knowledge base*

---

**🎯 QUICK START**

Welcome to the Employment Practice Group. Here's what you need to know:

**Key Contacts**
- Practice Group Leader: Sarah Martinez (ext. 4521)
- Paralegal Lead: Jennifer Wong (ext. 4533)
- IT/eDiscovery: Mike Chen (ext. 4545)

**Standard Procedures**

1. **New Matter Intake**
   - All matters require conflict check (use ConflictChk system)
   - Engagement letter template: Drive > Templates > Employment
   - Fee structures: Contingency (33%), Hourly ($450-650/hr), Hybrid

2. **Discovery Standards**
   - All discovery requests require partner review
   - IT preservation letter within 48 hours of engagement
   - Use NetDocuments for all case files (no local storage)

3. **Court Preferences (Local)**
   - Judge Morrison: Strict on deadlines, loves timeline exhibits
   - Judge Patterson: Prefers short briefs (<20 pages)
   - Judge Williams: Schedules MSJ hearings quickly

---

**📚 ESSENTIAL READING**

- Firm Employment Handbook (Drive > Reference)
- Recent EEOC Guidance Updates (pinned in #employment-law)
- Top 10 Cases from Last Year (compiled by SM)

**🎓 REQUIRED TRAINING**

- [ ] Clio time entry basics (30 min)
- [ ] NetDocuments filing protocol (1 hr)
- [ ] Client communication standards (45 min)
- [ ] Deposition prep checklist (1 hr)

**💬 MENTORSHIP**

You've been paired with James Chen (15 yrs experience).
First meeting: Review your current matters and case strategy.`
      }
    },
    workflows: {
      'deadline-tracking': {
        title: 'Smart Deadline Management',
        description: 'AI monitors deadlines, calculates response dates, sends prep reminders',
        example: `**Deadline Intelligence Dashboard**

---

**🔴 CRITICAL (Next 7 Days)**

**TechCorp v. InnovateLabs**
- *Jan 15*: Interrogatory Responses Due
  - Status: Draft 80% complete
  - Assigned: James Chen
  - AI Alert: Opposing counsel has filed 3 motions to compel in similar matters - ensure comprehensive responses
  - [Review Draft] [Request Extension]

**Harbor Acquisition**
- *Jan 20*: LOI Review Deadline
  - Status: Contract analysis complete, awaiting partner review
  - Risk: 4 high-priority items flagged
  - [View Analysis] [Schedule Call]

---

**🟡 UPCOMING (8-30 Days)**

**Jan 22** - Martinez Employment
- Settlement Conference
- Prep reminder: Jan 18 (4 days prior)
- AI Note: Similar case (Patterson) settled for $450K at this stage

**Jan 25** - Smith Estate
- Trust Document Filing
- Status: Awaiting client signatures
- Auto-reminder sent to client: Jan 20

**Feb 5** - TechCorp v. InnovateLabs
- Expert Disclosure Deadline
- AI Alert: Dr. Harrison (commonly used by opposing counsel) was excluded in 2 recent cases - prepare challenge

---

**📊 DEADLINE METRICS**

| This Month | Count | Status |
|------------|-------|--------|
| On Track | 12 | ✅ |
| At Risk | 2 | ⚠️ |
| Overdue | 0 | ✅ |

**Automatically Calculated**
- Response deadlines from court rules
- Prep reminders based on matter complexity
- Extension filing deadlines

**Recent Auto-Actions**
- Sent client reminder: Smith Trust signing (Jan 5)
- Updated calendar: Morrison hearing rescheduled (Jan 4)
- Flagged conflict: Two depositions same day (Jan 3)`
      },
      'document-review': {
        title: 'Document Review Queue',
        description: 'AI pre-screens documents, flags issues, prioritizes review',
        example: `**Document Review Queue**
*AI-assisted prioritization and issue flagging*

---

**🔴 HIGH PRIORITY (Review Today)**

**TechCorp v. InnovateLabs - Production Set 3**
- 847 documents received yesterday
- AI Pre-Screen Complete:
  - 🔴 12 documents flagged "Highly Relevant"
  - 🟡 45 documents flagged "Potentially Relevant"
  - ⚪ 790 documents marked "Low Priority"

**Top Flagged Documents:**
1. *Email: Patterson to CTO (June 15, 2022)*
   - AI Flag: Mentions "competitor algorithm review"
   - Privilege: None claimed
   - Action: ⚠️ Prepare explanation for interrogatory

2. *Development Log Gap Analysis*
   - AI Flag: Missing entries June-Aug 2022
   - Relevance: Timeline dispute
   - Action: Locate backup records

3. *Board Meeting Minutes (July 2022)*
   - AI Flag: References to IP acquisition discussions
   - Privilege: Potentially privileged
   - Action: Partner review for privilege log

---

**📋 CONTRACT REVIEW QUEUE**

**Harbor Acquisition - Due Diligence Docs**
| Document | Pages | AI Issues | Status |
|----------|-------|-----------|--------|
| Asset Purchase Agreement | 45 | 3 🔴, 2 🟡 | Pending |
| Employment Agreements (12) | 156 | 8 🟡 | In Review |
| IP Assignment Docs | 23 | 1 🔴 | Complete |
| Lease Agreements | 67 | 0 | Complete |

**Flagged Issues Summary:**
- Non-compete missing for CTO (🔴 Critical)
- IP assignment predates key patent (🔴 Critical)
- 2 employees have change of control bonuses (🟡)

---

**⚡ QUICK STATS**

- Documents reviewed today: 234
- AI time savings: ~18 hours
- Issues caught by AI: 23`
      },
      'billing-compliance': {
        title: 'Billing & Compliance Alerts',
        description: 'Time entry reminders, billing guideline compliance, trust account monitoring',
        example: `**Billing & Compliance Dashboard**

---

**⏰ TIME ENTRY ALERTS**

**Missing Time Entries (This Week)**

| Attorney | Missing Days | Matters Affected |
|----------|--------------|------------------|
| J. Chen | 2 | TechCorp, Martinez |
| A. Rodriguez | 1 | Harbor Acquisition |

**Unbilled Time Aging**
- 0-30 days: $47,250 (normal)
- 31-60 days: $12,400 (⚠️ review)
- 61+ days: $3,200 (🔴 action required)

---

**📋 BILLING GUIDELINE COMPLIANCE**

**TechCorp LLC - Outside Counsel Guidelines**
- ✅ Block billing prohibited (compliant)
- ✅ Partner rate cap $650 (compliant)
- ⚠️ Travel time at 50% (2 entries need adjustment)
- ✅ Monthly invoice required (on schedule)

**Harbor Partners - Billing Requirements**
- ✅ Task codes required (compliant)
- ✅ Pre-approval for expenses >$500 (compliant)
- 🔴 Budget update due Jan 15 (not submitted)
- ✅ Associate rate approved (compliant)

---

**💰 TRUST ACCOUNT MONITORING**

**Current Balances**
| Client | Trust Balance | Last Activity |
|--------|---------------|---------------|
| Martinez | $15,000 | Dec 15 |
| Smith Estate | $8,500 | Jan 2 |
| Harbor Partners | $25,000 | Dec 28 |

**Alerts**
- ✅ All accounts above minimum retainer
- ✅ No stale funds (>90 days inactive)
- 📧 Martinez: Replenishment request sent (balance at threshold)

---

**📊 MONTHLY METRICS**

| Metric | Current | Target | Status |
|--------|---------|--------|--------|
| Utilization | 78% | 75% | ✅ |
| Realization | 92% | 90% | ✅ |
| Collection | 88% | 85% | ✅ |
| Write-offs | 2.1% | <5% | ✅ |`
      }
    },
    analytics: {
      'matter-health': {
        title: 'Matter Health Scores',
        description: 'AI assesses case strength, risk factors, and predicted outcomes',
        example: `**Matter Health Dashboard**

---

**📊 ACTIVE MATTERS OVERVIEW**

| Matter | Health | Risk | Next Milestone |
|--------|--------|------|----------------|
| TechCorp v. InnovateLabs | 78/100 🟢 | Medium | Discovery Close |
| Harbor Acquisition | 85/100 🟢 | Low | LOI Signing |
| Smith Estate | 92/100 🟢 | Low | Filing |
| Martinez Employment | 71/100 🟡 | Medium | Settlement Conf |

---

**🔍 DETAILED ANALYSIS: Martinez Employment**

**Overall Health Score: 71/100** 🟡

**Strength Factors** (+)
- Strong documentation (HR complaints): +15
- Favorable jurisdiction (9th Cir): +10
- Clear timeline established: +12
- Client credibility (consistent statements): +10

**Risk Factors** (-)
- Defendant well-funded (will litigate): -8
- Key witness (coworker) uncooperative: -12
- Some gaps in incident documentation: -6

**AI Prediction**
- Settlement probability: 65%
- Estimated range: $275K - $400K
- Trial success probability: 58%
- Estimated trial verdict: $400K - $800K

**Recommended Actions**
1. Subpoena uncooperative witness before conference
2. Prepare damages expert report
3. Research similar GlobalTech settlements

---

**📈 PORTFOLIO TRENDS**

**Win Rate (Rolling 12 Months)**
- Settlements (favorable): 78%
- Trials won: 64%
- MSJ survival rate: 82%

**Average Matter Duration**
- Employment: 14 months
- IP Litigation: 22 months
- M&A: 4 months

**Revenue by Practice Area (YTD)**
- Employment: $1.2M (42%)
- IP Litigation: $890K (31%)
- Corporate/M&A: $780K (27%)`
      },
      'attorney-performance': {
        title: 'Attorney Performance Metrics',
        description: 'Utilization, outcomes, and development tracking',
        example: `**Attorney Performance Dashboard**
*Q4 2024 Review Period*

---

**👤 INDIVIDUAL METRICS: James Chen**

**Utilization**
| Metric | Actual | Target | Trend |
|--------|--------|--------|-------|
| Billable Hours | 1,847 | 1,800 | ↑ 3% |
| Utilization Rate | 82% | 75% | ✅ |
| Realization | 94% | 90% | ✅ |
| Collection | 91% | 85% | ✅ |

**Matter Outcomes (2024)**
- Cases Closed: 12
- Favorable Outcomes: 10 (83%)
- Settlements: 8
- Trial Wins: 2

**Client Feedback**
- Average Rating: 4.7/5.0
- Response Time: 4 hours avg
- "James was incredibly thorough and kept us informed throughout."

---

**👥 TEAM COMPARISON**

| Attorney | Hours | Utilization | Win Rate | Satisfaction |
|----------|-------|-------------|----------|--------------|
| S. Martinez | 1,920 | 85% | 88% | 4.8 |
| J. Chen | 1,847 | 82% | 83% | 4.7 |
| A. Rodriguez | 1,756 | 78% | 79% | 4.5 |
| M. Thompson | 1,634 | 72% | 75% | 4.4 |

---

**📚 DEVELOPMENT TRACKING**

**CLE Requirements**
- Required: 25 hours/year
- Completed: 22 hours
- Due: March 31
- Recommended: Ethics update (3 hrs needed)

**Skill Development**
- Deposition skills: ⭐⭐⭐⭐⭐
- Brief writing: ⭐⭐⭐⭐
- Trial advocacy: ⭐⭐⭐⭐
- Business development: ⭐⭐⭐ (opportunity area)

**Goals for Next Quarter**
1. Lead 2 depositions independently
2. Complete business development training
3. Mentor new associate on employment matters`
      },
      'financial-forecast': {
        title: 'Financial Forecast',
        description: 'Revenue projections, matter economics, and profitability analysis',
        example: `**Financial Forecast Dashboard**

---

**💰 REVENUE PROJECTION (Next 6 Months)**

| Month | Projected | Confidence | Key Drivers |
|-------|-----------|------------|-------------|
| Jan | $285K | High | Martinez settlement likely |
| Feb | $195K | Medium | Normal billables |
| Mar | $220K | Medium | Harbor close possible |
| Apr | $175K | Medium | Standard activity |
| May | $340K | Low | TechCorp trial potential |
| Jun | $190K | Medium | Normal billables |

**Total Projected: $1.41M** (vs. $1.28M same period last year)

---

**📊 MATTER ECONOMICS**

**Top Revenue Matters (Next 6 Months)**

| Matter | Projected Revenue | Margin | Risk |
|--------|-------------------|--------|------|
| TechCorp v. InnovateLabs | $380K | 62% | Trial timing |
| Martinez Employment | $165K | 71% | Settlement terms |
| Harbor Acquisition | $125K | 68% | Deal closing |
| Smith Estate | $45K | 75% | Low risk |

**Contingency Cases**
| Matter | If Won | Probability | Expected Value |
|--------|--------|-------------|----------------|
| Martinez | $132K | 65% | $86K |
| Patterson (settling) | $150K | 90% | $135K |

---

**⚠️ REVENUE RISKS**

1. **TechCorp Trial Delay**
   - Impact: -$150K from Q2
   - Probability: 35%
   - Mitigation: Push for earlier trial date

2. **Harbor Deal Falls Through**
   - Impact: -$125K
   - Probability: 15%
   - Mitigation: Strong LOI terms

3. **Martinez Low Settlement**
   - Impact: -$50K from projection
   - Probability: 25%
   - Mitigation: Prepare for trial

---

**📈 PROFITABILITY BY PRACTICE AREA**

| Area | Revenue | Cost | Margin | Trend |
|------|---------|------|--------|-------|
| Employment | $1.2M | $450K | 62% | ↑ |
| IP Litigation | $890K | $380K | 57% | → |
| Corporate/M&A | $780K | $250K | 68% | ↑ |`
      }
    }
  }

  const generateContent = (type) => {
    setActiveFeature(type)
    setIsGenerating(true)
    setGeneratedContent('')

    const content = tabContent[activeTab][type].example
    let i = 0
    const interval = setInterval(() => {
      if (i < content.length) {
        setGeneratedContent(prev => prev + content[i])
        i++
      } else {
        clearInterval(interval)
        setIsGenerating(false)
      }
    }, 3)
  }

  const copyContent = () => {
    navigator.clipboard.writeText(generatedContent)
  }

  const currentFeatures = tabContent[activeTab]

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-stone-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/" className="text-stone-400 hover:text-stone-600 text-sm">← All Demos</Link>
            <div className="h-4 w-px bg-stone-200" />
            <h1 className="text-lg font-semibold text-stone-800">AI Assistant for Law Firms</h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-stone-400 bg-stone-100 px-2 py-1 rounded">Demo Mode</span>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-500 to-orange-600" />
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar - Matter Context */}
        <aside className="w-72 border-r border-stone-200 h-[calc(100vh-65px)] overflow-auto">
          <div className="p-4">
            <h2 className="text-xs font-semibold text-stone-400 uppercase tracking-wide mb-3">Active Matters</h2>
            <div className="space-y-1">
              {matters.map(matter => (
                <button
                  key={matter.id}
                  onClick={() => setSelectedMatter(matter)}
                  className={`w-full text-left p-3 rounded-lg transition-all ${
                    selectedMatter?.id === matter.id
                      ? 'bg-amber-50 border border-amber-200'
                      : 'hover:bg-stone-50'
                  }`}
                >
                  <div className="font-medium text-stone-800 text-sm">{matter.name}</div>
                  <div className="text-xs text-stone-400 mt-1">{matter.type}</div>
                  <div className="text-xs text-amber-600 mt-1">{matter.nextDeadline}</div>
                </button>
              ))}
            </div>
          </div>

          {selectedMatter && (
            <div className="border-t border-stone-200 p-4">
              <h3 className="text-xs font-semibold text-stone-400 uppercase tracking-wide mb-3">Matter Details</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-stone-400">Client:</span>
                  <div className="text-stone-700">{selectedMatter.client}</div>
                </div>
                <div>
                  <span className="text-stone-400">Stage:</span>
                  <div className="text-stone-700">{selectedMatter.stage}</div>
                </div>
              </div>
            </div>
          )}

          <div className="border-t border-stone-200 p-4">
            <h3 className="text-xs font-semibold text-stone-400 uppercase tracking-wide mb-3">Integrations</h3>
            <div className="space-y-2 text-sm text-stone-500">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>Clio connected</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>NetDocuments synced</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>Westlaw linked</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 h-[calc(100vh-65px)] overflow-auto">
          <div className="max-w-5xl mx-auto p-8">
            {/* Tabs */}
            <div className="flex gap-1 mb-8 border-b border-stone-200">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id)
                    setActiveFeature(null)
                    setGeneratedContent('')
                  }}
                  className={`px-4 py-3 text-sm font-medium border-b-2 transition-all ${
                    activeTab === tab.id
                      ? 'border-amber-500 text-amber-600'
                      : 'border-transparent text-stone-500 hover:text-stone-700'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Description */}
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-stone-800 mb-2">
                {activeTab === 'create' && 'Create & Draft'}
                {activeTab === 'intel' && 'Intelligence Feed'}
                {activeTab === 'knowledge' && 'Knowledge Base'}
                {activeTab === 'workflows' && 'Workflows'}
                {activeTab === 'analytics' && 'Analytics'}
              </h2>
              <p className="text-stone-500">
                {activeTab === 'create' && 'AI-powered document drafting and case preparation.'}
                {activeTab === 'intel' && 'Legal updates, opposing counsel tracking, and client news.'}
                {activeTab === 'knowledge' && 'Search firm history, precedents, and institutional knowledge.'}
                {activeTab === 'workflows' && 'Deadline management, document review, and compliance.'}
                {activeTab === 'analytics' && 'Matter health, attorney performance, and financial forecasting.'}
              </p>
            </div>

            {/* Feature Cards */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {Object.entries(currentFeatures).map(([key, feature]) => (
                <button
                  key={key}
                  onClick={() => generateContent(key)}
                  disabled={isGenerating}
                  className={`text-left p-5 rounded-xl border-2 transition-all ${
                    activeFeature === key
                      ? 'border-amber-500 bg-amber-50'
                      : 'border-stone-200 hover:border-amber-300 hover:bg-stone-50'
                  } ${isGenerating ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <h3 className="font-semibold text-stone-800 mb-1">{feature.title}</h3>
                  <p className="text-sm text-stone-500">{feature.description}</p>
                </button>
              ))}
            </div>

            {/* Generated Content */}
            {(generatedContent || isGenerating) && (
              <div className="border border-stone-200 rounded-xl overflow-hidden">
                <div className="bg-stone-50 px-4 py-3 border-b border-stone-200 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${isGenerating ? 'bg-amber-500 animate-pulse' : 'bg-emerald-500'}`} />
                    <span className="text-sm font-medium text-stone-700">
                      {isGenerating ? 'Generating...' : 'Generated Content'}
                    </span>
                  </div>
                  {!isGenerating && (
                    <button
                      onClick={copyContent}
                      className="text-sm text-amber-600 hover:text-amber-700 font-medium"
                    >
                      Copy to clipboard
                    </button>
                  )}
                </div>
                <div className="p-6 bg-white">
                  <div className="prose prose-stone prose-sm max-w-none whitespace-pre-wrap font-mono text-sm leading-relaxed">
                    {generatedContent}
                    {isGenerating && <span className="inline-block w-2 h-4 bg-amber-500 ml-1 animate-pulse" />}
                  </div>
                </div>
              </div>
            )}

            {/* Value Props */}
            {!generatedContent && !isGenerating && (
              <div className="bg-stone-50 rounded-xl p-6 mt-8">
                <h3 className="font-semibold text-stone-800 mb-4">Why law firms use this</h3>
                <div className="grid grid-cols-3 gap-6">
                  <div>
                    <div className="text-2xl font-bold text-amber-600 mb-1">4 hrs</div>
                    <div className="text-sm text-stone-600">saved per motion draft (first draft in 5 min)</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-amber-600 mb-1">100%</div>
                    <div className="text-sm text-stone-600">of your case files searchable and connected</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-amber-600 mb-1">Zero</div>
                    <div className="text-sm text-stone-600">missed deadlines with AI case monitoring</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}

export default LawFirmDashboard
