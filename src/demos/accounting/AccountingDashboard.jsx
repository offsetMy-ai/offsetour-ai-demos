import React, { useState } from 'react'
import { Link } from 'react-router-dom'

/**
 * Accounting Firm AI Assistant Demo - V3
 * Full feature set: Create, Intelligence, Knowledge Base, Workflows, Analytics
 * NOT a replacement for Karbon/TaxDome - an AI layer on top
 */

const AccountingDashboard = () => {
  const [selectedClient, setSelectedClient] = useState(null)
  const [generatedContent, setGeneratedContent] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [activeTab, setActiveTab] = useState('create')
  const [activeFeature, setActiveFeature] = useState(null)

  const clients = [
    { id: 1, name: 'Thompson Manufacturing', type: 'S-Corp', contact: 'Mike Thompson', stage: 'Document Collection', docsReceived: 8, docsNeeded: 15 },
    { id: 2, name: 'Dr. Chen Medical Group', type: 'Partnership', contact: 'Dr. Lisa Chen', stage: 'Preparation', docsReceived: 12, docsNeeded: 12 },
    { id: 3, name: 'Rivera Family', type: 'Individual', contact: 'Carlos Rivera', stage: 'Review', docsReceived: 6, docsNeeded: 8 },
    { id: 4, name: 'Coastal Properties LLC', type: 'LLC', contact: 'Jennifer Park', stage: 'Document Collection', docsReceived: 3, docsNeeded: 20 },
  ]

  const tabs = [
    { id: 'create', label: 'Create & Prep' },
    { id: 'intel', label: 'Intelligence Feed' },
    { id: 'knowledge', label: 'Knowledge Base' },
    { id: 'workflows', label: 'Workflows' },
    { id: 'analytics', label: 'Analytics' },
  ]

  const tabContent = {
    create: {
      'doc-extraction': {
        title: 'Document Extraction',
        description: 'AI reads uploaded documents and extracts key data into your workpapers',
        example: `**Document Extraction: Thompson Manufacturing**
*Processed 8 documents - AI extracted the following*

---

**W-2 Summary (3 employees)**
| Employee | Wages | Federal WH | State WH | SS/Medicare |
|----------|-------|------------|----------|-------------|
| Michael Thompson | $185,000 | $42,500 | $12,950 | $14,152 |
| Sarah Thompson | $95,000 | $18,200 | $6,650 | $7,268 |
| James Wilson | $68,000 | $10,880 | $4,760 | $5,202 |

**1099-INT (Bank Interest)**
| Institution | Account | Interest |
|-------------|---------|----------|
| First National Bank | ...4521 | $1,247 |
| Chase Business | ...8832 | $892 |

**1099-DIV (Dividends)**
| Source | Ordinary Div | Qualified Div | Capital Gains |
|--------|--------------|---------------|---------------|
| Vanguard Total Stock | $4,521 | $3,890 | $2,145 |
| Schwab Growth Fund | $2,100 | $1,850 | $890 |

**K-1 from Thompson Holdings LLC**
- Ordinary business income: $42,500
- Guaranteed payments: $0
- Section 199A income: $42,500
- Self-employment earnings: N/A (passive)

**Flagged Items for Review** ⚠️
1. W-2 Box 12 Code DD (health insurance): $24,500 - verify not double-counted
2. K-1 shows negative capital account - may affect basis calculation
3. Missing: Vehicle mileage log mentioned in prior year notes

**Auto-populated to Workpapers**
✓ W-2 data → Schedule SE, Form 1040 Lines 1-7
✓ Interest/dividends → Schedule B
✓ K-1 data → Schedule E, Form 8995
✓ Mortgage → Schedule A (if itemizing)`
      },
      'client-brief': {
        title: 'Pre-Meeting Brief',
        description: 'AI-generated summary before client tax planning meetings',
        example: `**Pre-Meeting Brief: Dr. Chen Medical Group**
*Tax Planning Meeting - January 10, 2026*

---

**Client Profile**
- Entity: Partnership (3 physicians)
- Specialty: Internal Medicine
- Revenue: ~$2.4M (up 12% from prior year)
- Our engagement: Tax prep, quarterly estimates, year-end planning

**YTD Tax Situation (Based on Q3 Data)**
| Partner | YTD Income | Estimated Tax | Quarterly Paid | Gap |
|---------|------------|---------------|----------------|-----|
| Dr. Lisa Chen | $520,000 | $182,000 | $150,000 | ($32,000) |
| Dr. James Park | $480,000 | $168,000 | $140,000 | ($28,000) |
| Dr. Maria Santos | $440,000 | $154,000 | $130,000 | ($24,000) |

**Key Issues to Discuss**

1. **Underpayment Risk**
   - All three partners underpaid Q1-Q3
   - Recommend Q4 catch-up payments by Jan 15 to minimize penalties

2. **Equipment Purchase (Decision Needed)**
   - Considering new ultrasound equipment: $145,000
   - If purchased by Dec 31: Full Section 179 deduction
   - Tax savings at their bracket: ~$50,750

3. **Retirement Contributions**
   - Current: SEP-IRA ($66,000 max per partner)
   - Alternative: Cash Balance Plan could shelter $150K+ per partner

**From Prior Meetings**
- Dr. Chen mentioned wanting to buy a second home - discuss implications
- Practice considering adding a 4th partner in 2026 - entity structure review needed`
      },
      'tax-research': {
        title: 'Tax Research Summary',
        description: 'AI synthesizes relevant tax code, regs, and IRS guidance for client situations',
        example: `**Tax Research Summary: S-Corp Reasonable Compensation**
*Thompson Manufacturing - Officer Salary Analysis*

---

**Issue**
Michael Thompson (100% shareholder) draws $185,000 salary plus $120,000 distributions. Is the salary "reasonable compensation" under IRC §7701?

**Relevant Authority**

**IRC §7701 / §3121** - Self-employment tax applies to compensation for services
- S-corp distributions to shareholder-employees must be tested for recharacterization
- IRS can reclassify distributions as wages if compensation is unreasonably low

**Watson v. Commissioner (8th Cir. 2012)**
- CPA paid himself $24,000 salary on $200K+ firm income
- Court upheld IRS recharacterization of distributions as wages
- Key factor: Salary was only 12% of firm profits

**Analysis for Thompson**

| Factor | Assessment |
|--------|------------|
| Industry comparables | Manufacturing COOs: $150K-$250K |
| Time devoted | Full-time (50+ hrs/week per client) |
| Company revenue | $2.1M gross |
| Current salary ratio | 61% of total comp (salary + distributions) |

**Conclusion**
$185,000 salary appears defensible. This represents 61% of total compensation (well above Watson's 12%).

**Risk Level: Low**`
      },
      'client-email': {
        title: 'Client Communication',
        description: 'Generate personalized client emails based on their specific situation',
        example: `**Generated Email: Coastal Properties LLC**
*Document Collection Reminder - Personalized*

---

**To:** jennifer@coastalproperties.com
**Subject:** Quick update on your 2025 tax return - 3 items needed

Hi Jennifer,

Hope the new year is treating you well! I wanted to give you a quick update on where we stand with Coastal Properties' tax return.

**The Good News**
We've received your bank statements and the K-1 from the Palm Beach investment - that property performed nicely this year.

**What We Still Need**
To get your return filed on time, I need three more items:

1. **Depreciation schedules from your property manager** for:
   - 445 Harbor Drive
   - 892 Coastal Highway
   - The new Riverside units

2. **Settlement statement for the Riverside purchase** (I see you closed in October - congrats!)

3. **Vehicle mileage log** - Even a rough estimate of business miles for property visits helps. Last year you claimed 4,200 miles.

**Deadline Heads-Up**
Partnership returns are due March 15. Could you get these to me by **February 15**?

Best,
Lisa Wong, CPA
Wong Rivera CPAs`
      }
    },
    intel: {
      'tax-updates': {
        title: 'Tax Law Updates',
        description: 'New legislation, IRS guidance, and regulatory changes affecting your clients',
        example: `**Tax Intelligence Digest - This Week**
*Curated for: Small Business, Real Estate, Medical Practices*

---

**🔴 CRITICAL - Action Required**

**IRS Announces 2026 Inflation Adjustments (Rev. Proc. 2025-23)**
Key changes effective January 1, 2026:

| Item | 2025 | 2026 | Change |
|------|------|------|--------|
| Standard Deduction (MFJ) | $30,000 | $31,200 | +$1,200 |
| Standard Deduction (Single) | $15,000 | $15,600 | +$600 |
| 37% Bracket (MFJ) | $731,200 | $756,800 | +$25,600 |
| Estate Exemption | $13.61M | $14.05M | +$440K |
| Gift Exclusion | $18,000 | $19,000 | +$1,000 |
| 401(k) Limit | $23,500 | $24,000 | +$500 |

*Client Impact:*
- Update quarterly estimate projections
- Revise estate plans for clients near exemption threshold
- Gift strategy adjustments for high-net-worth clients

---

**📋 IRS GUIDANCE**

**Notice 2025-12: ERC Voluntary Disclosure Program Extended**
- Deadline extended to March 31, 2026
- 85% repayment with penalty relief still available
- *Relevance*: Thompson Manufacturing claimed ERC - verify documentation

**Rev. Rul. 2025-08: Cryptocurrency Staking Income**
- IRS confirms staking rewards taxable when received
- Fair market value at receipt = basis
- *Relevance*: Dr. Chen mentioned crypto holdings - verify reporting

---

**⚠️ STATE TAX ALERTS**

**California: Pass-Through Entity Tax Update**
- Election deadline now March 15 (extended from original)
- 9.3% entity-level tax still available
- *Action*: Review for Dr. Chen Medical Group, Coastal Properties

**Florida: No State Income Tax Reminder**
- Several clients discussing Florida moves
- Domicile rules require 183+ days presence
- *Relevance*: Rivera Family mentioned potential relocation

---

**📅 UPCOMING DEADLINES**

| Date | Deadline | Clients Affected |
|------|----------|------------------|
| Jan 15 | Q4 Estimates Due | Chen, Thompson, Coastal |
| Jan 31 | W-2/1099 Distribution | All business clients |
| Feb 15 | Recommended Doc Receipt | All clients |
| Mar 15 | Partnership/S-Corp Returns | Chen, Coastal, Thompson |`
      },
      'software-updates': {
        title: 'Software & Tech Updates',
        description: 'Updates to tax software, integrations, and practice management tools',
        example: `**Practice Technology Updates**
*Software changes affecting your workflow*

---

**🔧 TAX SOFTWARE UPDATES**

**Drake Tax 2025.3 Released (Jan 5)**
New Features:
- Improved cryptocurrency import from major exchanges
- Updated QBI calculation for 2025 thresholds
- Fixed: Schedule E passive loss carryforward bug
- New: Batch K-1 import from popular PMS systems

*Action Required:* Update all workstations by Jan 10

**UltraTax Cloud - Planned Maintenance**
- Date: January 12, 2026 (Sunday)
- Time: 2am-6am EST
- Impact: No access during window
- *Recommendation:* Complete Friday work before cutoff

---

**🔗 INTEGRATION UPDATES**

**QuickBooks Online API Changes**
- New authentication required by Feb 1
- Action: Re-authenticate connected clients in Karbon
- Affected clients: 47 of 52 business clients
- *Instructions sent to your email*

**Gusto Payroll Integration**
- Now supports direct W-2 import to Drake
- Estimated time savings: 15 min per client
- Setup guide in Knowledge Base

**Bank Feed Changes**
- Chase: Updated security certificates (reconnect required)
- Bank of America: Now supports 24-month history
- Wells Fargo: New categorization AI features

---

**🤖 AI TOOL UPDATES**

**Your AI Assistant - New Features**
- ✅ Multi-K-1 batch processing (up to 50 at once)
- ✅ Prior year comparison in document extraction
- ✅ Automatic deadline calculation from engagement date
- 🔜 Coming: IRS transcript automatic import

**Industry AI News**
- Thomson Reuters launching AI tax research (beta)
- Intuit testing AI-generated client explanations
- Your competitive advantage: Already using these capabilities`
      },
      'client-alerts': {
        title: 'Client Business Alerts',
        description: 'News about your clients companies, industries, and financial situations',
        example: `**Client & Industry Monitoring - Daily Brief**

---

**🔔 YOUR CLIENTS**

**Thompson Manufacturing** (S-Corp - Tax Prep in Progress)
- *Industry News*: Steel tariffs increased 15% effective Jan 1
  → May impact Q1 costs - discuss cash flow implications
- *SEC Filings*: Competitor filed for bankruptcy
  → Potential new business opportunity for client
- *Business Change*: New equipment lease signed (per bank feed)
  → Verify if this changes Section 179 strategy

**Dr. Chen Medical Group** (Partnership - Tax Planning)
- *Medicare Announcement*: Reimbursement rates increasing 3.2%
  → Positive impact on 2026 income projections
- *Regulatory*: New HIPAA compliance requirements
  → May need technology investment (deductible)

**Coastal Properties LLC** (Real Estate LLC)
- *Market Data*: Miami rental rates up 8% YoY
  → Rent increase opportunity for client
- *Property Records*: Tax assessment notices mailed
  → Property taxes may increase - update estimates
- *Zoning Change*: Riverside area rezoned mixed-use
  → Potential development opportunity

---

**📊 INDUSTRY TRENDS**

**Small Business Outlook (NFIB Survey)**
- Hiring intentions down 5%
- Capital spending plans stable
- *Relevance*: May affect Section 179 usage patterns

**Real Estate Market**
- Commercial vacancies increasing
- Residential still tight in client markets
- 1031 exchange volume down 20%
- *Relevance*: Coastal Properties strategy discussions

**Healthcare Practice Trends**
- Private equity acquisitions slowing
- Telehealth reimbursement stabilizing
- *Relevance*: Dr. Chen considering practice sale in 3-5 years

---

**⚠️ RISK ALERTS**

**Thompson Manufacturing**
- Cash balance down 25% from last month
- *Possible Cause*: Equipment purchase or delayed receivables
- *Recommendation*: Check in on cash flow before tax payment due`
      }
    },
    knowledge: {
      'search-returns': {
        title: 'Search Past Returns',
        description: 'Find similar tax situations, strategies, and solutions from firm history',
        example: `**Knowledge Base Search Results**
*Query: "S-corp reasonable compensation manufacturing"*

---

**📁 SIMILAR CLIENT SITUATIONS**

**1. Henderson Precision Tools (2023)** - 92% Match
- *Situation*: S-corp, manufacturing, $2.3M revenue
- *Owner Comp*: $175K salary + $95K distribution
- *Strategy*: Documented job duties, industry comparables
- *Outcome*: Clean audit - IRS accepted compensation
- *Key Documents*: Board resolution, salary study memo

**2. Pacific Metal Works (2022)** - 87% Match
- *Situation*: S-corp, industrial, $1.8M revenue
- *Issue*: IRS challenged low salary ($120K)
- *Resolution*: Increased to $160K with 2-year lookback
- *Lesson*: Document time and duties before year-end
- *Key Documents*: IRS response letter, amended returns

**3. Westside Fabricators (2024)** - 81% Match
- *Situation*: S-corp, metal fab, $2.5M revenue
- *Strategy*: Cash balance plan + reasonable salary
- *Tax Savings*: $47K in SE tax reduction
- *Key Documents*: Retirement plan analysis, projections

---

**📄 RELEVANT TEMPLATES**

- Reasonable Compensation Board Resolution
- Officer Duty Documentation Worksheet
- Industry Salary Comparison Memo
- S-Corp Salary/Distribution Planning Spreadsheet

---

**💡 BEST PRACTICES FROM PAST ENGAGEMENTS**

*From Henderson engagement notes:*
"Key to defending salary was having board minutes documenting hours worked and specific duties. Client kept time log for 30 days as supporting documentation."

*From Pacific Metal Works:*
"IRS Form 4564 (IDR) specifically asked for duty comparison to similar positions. Having BLS data ready expedited resolution."

*Firm Guidelines:*
- Minimum salary ratio: 50% of total comp (informal firm threshold)
- Always document before year-end
- Update salary when distributions increase significantly`
      },
      'ask-anything': {
        title: 'Ask the Knowledge Base',
        description: 'Natural language questions about tax strategies and firm procedures',
        example: `**Knowledge Base Query**
*"What retirement plan options work best for high-income medical practices like Dr. Chen?"*

---

**📊 RETIREMENT PLAN ANALYSIS FOR MEDICAL PRACTICES**

Based on 23 medical practice engagements (2020-2024):

**Most Common Plan Structures:**

| Plan Type | Usage | Avg Contribution | Best For |
|-----------|-------|------------------|----------|
| SEP-IRA | 45% | $52,000 | Simplicity, low admin |
| Solo 401(k) | 25% | $66,000 | Partners only |
| Cash Balance + 401(k) | 20% | $180,000+ | Max deferral |
| Defined Benefit | 10% | $200,000+ | Near retirement |

**For Dr. Chen Medical Group Specifically:**

*Current Situation:*
- 3 partners, ages 48, 52, 55
- Profitable practice with stable income
- Limited staff (5 employees)

*Recommended: Cash Balance + 401(k) Combo*

| Component | Dr. Chen | Dr. Park | Dr. Santos |
|-----------|----------|----------|------------|
| 401(k) Deferral | $23,000 | $23,000 | $23,000 |
| 401(k) Catch-up | $7,500 | $7,500 | $7,500 |
| Cash Balance | $120,000 | $135,000 | $150,000 |
| **Total** | **$150,500** | **$165,500** | **$180,500** |

*Tax Savings (at 37% + 3.8% + 9.3% CA):*
- Dr. Chen: ~$75,000/year
- Dr. Park: ~$82,000/year
- Dr. Santos: ~$90,000/year

**Implementation Notes:**
- Actuary required: ~$3,500/year
- Must cover employees (adds ~$12,000/year)
- Net benefit still substantial
- 5-year commitment typical

**Similar Successful Implementations:**
- Bayview Cardiology (2023): Cash balance saved $340K over 3 years
- Metro Internal Medicine (2022): Partners retired with $2M+ each`
      },
      'onboarding': {
        title: 'New Staff Training',
        description: 'Firm procedures, checklists, and training materials for new team members',
        example: `**New Staff Guide: Tax Season Procedures**
*AI-generated from firm knowledge base*

---

**🎯 QUICK START**

Welcome to Wong Rivera CPAs! Here's what you need to know for tax season:

**Key Contacts**
- Managing Partner: Lisa Wong (ext. 101)
- Tax Manager: David Rivera (ext. 102)
- Admin/Scheduling: Maria Santos (ext. 100)
- IT Support: tech@wongrivera.com

**Standard Workflow**

1. **Document Receipt**
   - All docs go to client portal first
   - AI extracts data automatically
   - You review extraction for accuracy
   - Flag issues in Karbon

2. **Preparation Standards**
   - Use Drake workpaper templates
   - All numbers must have document source
   - Prior year comparison required
   - QBI calculation worksheet for all eligible

3. **Review Process**
   - Self-review checklist (mandatory)
   - Preparer → Reviewer → Partner
   - E-file authorization required
   - Client portal for delivery

---

**📋 TAX RETURN CHECKLIST**

**Individual Returns (1040)**
- [ ] All income documents received
- [ ] Prior year carryforwards imported
- [ ] State return prepared
- [ ] QBI deduction calculated if eligible
- [ ] Estimated payments verified
- [ ] E-file authorization signed

**Business Returns (1120S/1065)**
- [ ] Book-to-tax reconciliation
- [ ] K-1 allocations verified
- [ ] Basis schedules updated
- [ ] 199A reporting complete
- [ ] State filings identified
- [ ] Payment vouchers if applicable

---

**💻 SOFTWARE ACCESS**

| System | Purpose | Login Process |
|--------|---------|---------------|
| Karbon | Workflow/CRM | SSO with firm email |
| Drake Tax | Tax prep | Desktop app, assigned license |
| QuickBooks Online | Client books | Client-specific access |
| Client Portal | Doc collection | Firm email login |

**Training Required (First 2 Weeks)**
- [ ] Drake Tax basics (4 hrs)
- [ ] Karbon workflow training (2 hrs)
- [ ] Firm procedures review (2 hrs)
- [ ] AI tool orientation (1 hr)
- [ ] Shadow experienced preparer (8 hrs)`
      }
    },
    workflows: {
      'document-tracking': {
        title: 'Document Collection Tracker',
        description: 'AI monitors what documents are needed, received, and outstanding',
        example: `**Document Collection Dashboard**
*Tax Season 2025 - Overall Status*

---

**📊 FIRM OVERVIEW**

| Status | Clients | % |
|--------|---------|---|
| All Docs Received | 23 | 44% |
| Partial - On Track | 18 | 35% |
| Partial - At Risk | 8 | 15% |
| Not Started | 3 | 6% |
| **Total** | **52** | 100% |

---

**🔴 NEEDS ATTENTION (At Risk Clients)**

**Coastal Properties LLC** - Jennifer Park
- Received: 3 of 20 documents (15%)
- Missing Critical: K-1s from 4 partnerships
- Last Contact: Dec 28 (no response to Jan 2 follow-up)
- *Risk*: March 15 deadline, complex return
- [Send Reminder] [Schedule Call] [Request Extension]

**Rivera Family** - Carlos Rivera
- Received: 6 of 8 documents (75%)
- Missing: Rental property expenses, Health insurance 1095-A
- Last Contact: Jan 3 (promised by Jan 10)
- *Risk*: Moderate - should meet April deadline
- [Send Reminder] [Update Status]

**Martinez Consulting** - Ana Martinez
- Received: 0 of 12 documents (0%)
- Status: New client, portal invite not yet accepted
- Last Contact: Initial engagement Jan 2
- *Risk*: No response to portal invite
- [Resend Invite] [Call Client]

---

**✅ READY FOR PREP (All Docs Received)**

| Client | Type | Complexity | Target Prep Date |
|--------|------|------------|------------------|
| Dr. Chen Medical | Partnership | High | Jan 15 |
| Thompson Manufacturing | S-Corp | Medium | Jan 18 |
| Smith Family Trust | Fiduciary | Low | Jan 12 |
| Bayview Holdings | Partnership | High | Jan 20 |

---

**📧 AUTO-REMINDERS SENT TODAY**

- 8 document request emails sent
- 3 portal invite reminders
- 2 deadline warning notices

**AI Suggestions**
- Coastal Properties: Consider phone call (2 emails ignored)
- Martinez: Personal follow-up recommended (new client)
- 5 clients haven't opened last email - try SMS`
      },
      'deadline-calendar': {
        title: 'Deadline & Calendar',
        description: 'Smart deadline tracking with prep time calculations and alerts',
        example: `**Deadline Intelligence Dashboard**

---

**🔴 THIS WEEK (Jan 6-12)**

**January 10 - Friday**
- Dr. Chen Medical: Tax planning meeting (2:00 PM)
  - AI Brief: Generated and ready
  - Open Items: Equipment purchase decision
  - [View Brief] [Add Notes]

**January 12 - Sunday**
- UltraTax maintenance window (2-6 AM)
  - No client impact (off-hours)

---

**🟡 NEXT TWO WEEKS (Jan 13-26)**

**January 15 - Wednesday**
- Q4 2025 estimated payments due
- Clients with payments:
  | Client | Federal | State | Status |
  |--------|---------|-------|--------|
  | Dr. Chen Medical | $84,000 | $24,000 | Vouchers sent |
  | Thompson Manufacturing | $32,000 | $8,400 | Awaiting approval |
  | Coastal Properties | $15,000 | $4,200 | Reminder needed |

**January 20 - Monday**
- Thompson Manufacturing: Target completion
- Dr. Chen Medical: Partner review due
- Internal: Staff meeting (10 AM)

---

**📅 TAX SEASON MILESTONES**

| Deadline | Date | Days Away | Status |
|----------|------|-----------|--------|
| S-Corp/Partnership | Mar 15 | 68 days | 🟢 On track |
| Individual (no ext) | Apr 15 | 99 days | 🟢 On track |
| Extension deadline | Oct 15 | 282 days | - |

**Workload Projection**
| Week | Returns Due | Capacity | Status |
|------|-------------|----------|--------|
| Mar 10-15 | 18 | 20 | 🟢 |
| Apr 8-15 | 34 | 30 | 🟡 Tight |
| Sep 15 | 12 | 15 | 🟢 |

---

**⚡ AI PREP REMINDERS**

Returns needing prep based on deadline minus review time:
- Thompson Manufacturing: Start by Jan 12 (3 days)
- Coastal Properties: Unlikely ready - request extension?
- Smith Family Trust: Ready for prep today`
      },
      'review-queue': {
        title: 'Review & Approval Queue',
        description: 'Track returns through preparation, review, and approval stages',
        example: `**Review Queue Dashboard**

---

**📋 AWAITING REVIEW**

**Ready for First Review**
| Return | Preparer | Complexity | Type | In Queue |
|--------|----------|------------|------|----------|
| Smith Family Trust | J. Kim | Low | 1041 | 2 days |
| Henderson Dental | M. Chen | Medium | 1120S | 1 day |
| Westside Auto | J. Kim | Medium | 1120S | Today |

**Ready for Partner Review**
| Return | Reviewer | Type | Notes |
|--------|----------|------|-------|
| Dr. Chen Medical | D. Rivera | 1065 | Complex QBI |
| Thompson Manufacturing | D. Rivera | 1120S | Reasonable comp memo attached |

---

**🔄 IN PROGRESS**

**Currently Being Reviewed**
| Return | Reviewer | Started | ETA |
|--------|----------|---------|-----|
| Pacific Holdings | L. Wong | 2 hrs ago | Today |
| Metro Services | D. Rivera | Yesterday | Today |

**In Preparation**
| Return | Preparer | Status | % Complete |
|--------|----------|--------|------------|
| Bayview Holdings | S. Park | Data entry | 45% |
| Rivera Family | J. Kim | Waiting on docs | 75% |
| Coastal Properties | Unassigned | Blocked | 0% |

---

**✅ COMPLETED THIS WEEK**

| Return | Filed | Preparer | Reviewer |
|--------|-------|----------|----------|
| Johnson Family | Jan 5 | J. Kim | L. Wong |
| Chen Holdings | Jan 4 | M. Chen | D. Rivera |
| Harbor Trust | Jan 3 | S. Park | L. Wong |

**Week Stats:**
- Returns filed: 7
- Average prep time: 4.2 hours
- Average review time: 1.3 hours
- Revision rate: 12% (below 15% target ✅)

---

**⚠️ BOTTLENECKS**

- Partner review queue: 4 days average wait
- *Suggestion*: L. Wong has 6 hrs available Friday
- Coastal Properties: Blocked on documents since Dec 28
- *Suggestion*: Escalate to phone call`
      }
    },
    analytics: {
      'client-health': {
        title: 'Client Health Scores',
        description: 'AI assesses client relationships, profitability, and engagement risk',
        example: `**Client Health Dashboard**

---

**📊 PORTFOLIO OVERVIEW**

| Health | Clients | Revenue | Trend |
|--------|---------|---------|-------|
| 🟢 Healthy (80+) | 38 | $420K | Stable |
| 🟡 Watch (60-79) | 11 | $95K | -2 clients |
| 🔴 At Risk (<60) | 3 | $32K | +1 client |
| **Total** | **52** | **$547K** | |

---

**🔴 AT RISK CLIENTS**

**Coastal Properties LLC** - Score: 52/100
| Factor | Score | Notes |
|--------|-------|-------|
| Responsiveness | 35 | 2 emails unanswered |
| Fee Payment | 70 | Current but slow |
| Document Timeliness | 40 | Consistently late |
| Engagement Growth | 60 | Flat YoY |
| Referral Potential | 55 | Unknown |

*Risk Factors:*
- May miss March 15 deadline
- Has missed last 3 document deadlines
- Fee disputes in 2023

*Recommended Actions:*
1. Partner phone call (relationship check)
2. Discuss document automation options
3. Consider engagement restructure

**Martinez Consulting** - Score: 48/100
*New client - limited data*
- Portal not activated (7 days)
- No documents received
- May need onboarding assistance

---

**🟢 TOP PERFORMING CLIENTS**

| Client | Score | Revenue | Growth | NPS |
|--------|-------|---------|--------|-----|
| Dr. Chen Medical | 94 | $48K | +15% | 10 |
| Thompson Mfg | 91 | $36K | +8% | 9 |
| Bayview Holdings | 89 | $42K | +12% | 9 |
| Henderson Dental | 87 | $28K | +5% | 8 |

**Healthy Client Characteristics:**
- Respond within 3 days average
- Pay invoices within 15 days
- Provide referrals (18 in past year)
- Expand services over time

---

**💡 AI INSIGHTS**

**Expansion Opportunities:**
- Dr. Chen Medical: Ready for wealth management referral
- Thompson Mfg: Suggest CFO advisory services
- 3 clients may benefit from payroll transition

**Retention Risks:**
- 2 clients received competitor proposals (per conversation notes)
- 5 clients haven't added services in 3+ years`
      },
      'team-performance': {
        title: 'Team Performance Metrics',
        description: 'Utilization, accuracy, and productivity tracking for staff',
        example: `**Team Performance Dashboard**
*Tax Season 2025 - Week 1*

---

**👥 INDIVIDUAL METRICS**

**Jennifer Kim - Senior Preparer**
| Metric | Actual | Target | Status |
|--------|--------|--------|--------|
| Returns Completed | 4 | 4 | ✅ |
| Avg Prep Time | 3.8 hrs | 4.0 hrs | ✅ |
| Revision Rate | 8% | <15% | ✅ |
| Utilization | 85% | 80% | ✅ |

*Strengths:* Fast, accurate, great with individual returns
*Development:* Wants more complex partnership work

**Michael Chen - Staff Preparer**
| Metric | Actual | Target | Status |
|--------|--------|--------|--------|
| Returns Completed | 3 | 4 | ⚠️ |
| Avg Prep Time | 5.2 hrs | 4.0 hrs | ⚠️ |
| Revision Rate | 22% | <15% | 🔴 |
| Utilization | 78% | 80% | ⚠️ |

*Issues Identified:*
- QBI calculations taking too long
- K-1 entry errors (2 revisions this week)
*Recommended:* Additional training on 199A, K-1 review

**Sarah Park - Senior Preparer**
| Metric | Actual | Target | Status |
|--------|--------|--------|--------|
| Returns Completed | 5 | 4 | ✅ |
| Avg Prep Time | 3.5 hrs | 4.0 hrs | ✅ |
| Revision Rate | 5% | <15% | ✅ |
| Utilization | 92% | 80% | ⚠️ Risk |

*Note:* High utilization may lead to burnout
*Recommendation:* Monitor workload, consider redistributing

---

**📊 TEAM SUMMARY**

| Metric | This Week | Prior Week | Trend |
|--------|-----------|------------|-------|
| Total Returns | 12 | 8 | ↑ 50% |
| Avg Prep Time | 4.2 hrs | 4.5 hrs | ↓ Better |
| Revision Rate | 12% | 14% | ↓ Better |
| Client NPS | 9.2 | 9.0 | ↑ |

**Capacity Forecast**
| Week | Planned | Capacity | Utilization |
|------|---------|----------|-------------|
| Jan 13-17 | 15 | 20 | 75% |
| Jan 20-24 | 18 | 20 | 90% |
| Jan 27-31 | 22 | 20 | 110% ⚠️ |

*Alert:* Week of Jan 27 over capacity
*Suggestion:* Move 3 returns earlier or add temp staff`
      },
      'financial-dashboard': {
        title: 'Financial Dashboard',
        description: 'Revenue tracking, realization, and profitability by client and service',
        example: `**Financial Dashboard**
*Tax Season 2025*

---

**💰 REVENUE SUMMARY**

**YTD Performance (Jan 1-6)**
| Metric | Actual | Budget | Variance |
|--------|--------|--------|----------|
| Billed | $42,500 | $40,000 | +6% |
| Collected | $38,200 | $35,000 | +9% |
| WIP | $28,400 | $25,000 | +14% |

**Projected Tax Season Revenue**
| Month | Projected | Prior Year | Growth |
|-------|-----------|------------|--------|
| January | $85,000 | $78,000 | +9% |
| February | $125,000 | $115,000 | +9% |
| March | $145,000 | $132,000 | +10% |
| April | $180,000 | $165,000 | +9% |
| **Total** | **$535,000** | **$490,000** | **+9%** |

---

**📊 SERVICE LINE ANALYSIS**

| Service | Revenue | Margin | Growth |
|---------|---------|--------|--------|
| Tax Prep - Business | $285K | 62% | +12% |
| Tax Prep - Individual | $145K | 58% | +5% |
| Tax Planning | $65K | 71% | +18% |
| Bookkeeping/QBO | $52K | 45% | +8% |
| **Total** | **$547K** | **58%** | **+9%** |

**Insights:**
- Tax planning highest margin - expand offering
- Bookkeeping lowest margin - consider pricing increase
- Business tax driving growth

---

**👥 CLIENT PROFITABILITY**

**Top 10 by Revenue**
| Client | Revenue | Hours | $/Hour | Status |
|--------|---------|-------|--------|--------|
| Dr. Chen Medical | $48K | 65 | $738 | ✅ |
| Bayview Holdings | $42K | 58 | $724 | ✅ |
| Thompson Mfg | $36K | 52 | $692 | ✅ |
| Coastal Properties | $28K | 85 | $329 | ⚠️ |
| Henderson Dental | $28K | 40 | $700 | ✅ |

**Profitability Concerns:**
- Coastal Properties: 85 hours at $329/hr (target: $500+)
  - Reason: Complexity, multiple properties, slow docs
  - Recommendation: Fee increase discussion

**Realization Rate**
| Period | Billed | Collected | Rate |
|--------|--------|-----------|------|
| Nov 2024 | $45K | $43K | 96% |
| Dec 2024 | $52K | $48K | 92% |
| Jan 2025 | $42K | $38K | 91% |

*Note:* December/January typical lower collection`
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
            <h1 className="text-lg font-semibold text-stone-800">AI Assistant for Accounting Firms</h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-stone-400 bg-stone-100 px-2 py-1 rounded">Demo Mode</span>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600" />
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar - Client Context */}
        <aside className="w-72 border-r border-stone-200 h-[calc(100vh-65px)] overflow-auto">
          <div className="p-4">
            <h2 className="text-xs font-semibold text-stone-400 uppercase tracking-wide mb-3">Tax Season Clients</h2>
            <div className="space-y-1">
              {clients.map(client => (
                <button
                  key={client.id}
                  onClick={() => setSelectedClient(client)}
                  className={`w-full text-left p-3 rounded-lg transition-all ${
                    selectedClient?.id === client.id
                      ? 'bg-emerald-50 border border-emerald-200'
                      : 'hover:bg-stone-50'
                  }`}
                >
                  <div className="font-medium text-stone-800 text-sm">{client.name}</div>
                  <div className="text-xs text-stone-400 mt-1">{client.type} • {client.stage}</div>
                  <div className="mt-2">
                    <div className="flex items-center justify-between text-xs text-stone-400 mb-1">
                      <span>Docs</span>
                      <span>{client.docsReceived}/{client.docsNeeded}</span>
                    </div>
                    <div className="h-1.5 bg-stone-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          client.docsReceived === client.docsNeeded ? 'bg-emerald-500' :
                          client.docsReceived / client.docsNeeded > 0.5 ? 'bg-amber-500' : 'bg-rose-500'
                        }`}
                        style={{ width: `${(client.docsReceived / client.docsNeeded) * 100}%` }}
                      />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {selectedClient && (
            <div className="border-t border-stone-200 p-4">
              <h3 className="text-xs font-semibold text-stone-400 uppercase tracking-wide mb-3">Client Details</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-stone-400">Contact:</span>
                  <div className="text-stone-700">{selectedClient.contact}</div>
                </div>
                <div>
                  <span className="text-stone-400">Entity Type:</span>
                  <div className="text-stone-700">{selectedClient.type}</div>
                </div>
              </div>
            </div>
          )}

          <div className="border-t border-stone-200 p-4">
            <h3 className="text-xs font-semibold text-stone-400 uppercase tracking-wide mb-3">Integrations</h3>
            <div className="space-y-2 text-sm text-stone-500">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>Karbon connected</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>QuickBooks synced</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>Drake Tax linked</span>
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
                      ? 'border-emerald-500 text-emerald-600'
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
                {activeTab === 'create' && 'Create & Prep'}
                {activeTab === 'intel' && 'Intelligence Feed'}
                {activeTab === 'knowledge' && 'Knowledge Base'}
                {activeTab === 'workflows' && 'Workflows'}
                {activeTab === 'analytics' && 'Analytics'}
              </h2>
              <p className="text-stone-500">
                {activeTab === 'create' && 'AI-powered document extraction and client communications.'}
                {activeTab === 'intel' && 'Tax law updates, software changes, and client business alerts.'}
                {activeTab === 'knowledge' && 'Search past returns, ask questions, and train new staff.'}
                {activeTab === 'workflows' && 'Document tracking, deadlines, and review management.'}
                {activeTab === 'analytics' && 'Client health, team performance, and financial metrics.'}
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
                      ? 'border-emerald-500 bg-emerald-50'
                      : 'border-stone-200 hover:border-emerald-300 hover:bg-stone-50'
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
                    <div className={`w-2 h-2 rounded-full ${isGenerating ? 'bg-emerald-500 animate-pulse' : 'bg-emerald-500'}`} />
                    <span className="text-sm font-medium text-stone-700">
                      {isGenerating ? 'Generating...' : 'Generated Content'}
                    </span>
                  </div>
                  {!isGenerating && (
                    <button
                      onClick={copyContent}
                      className="text-sm text-emerald-600 hover:text-emerald-700 font-medium"
                    >
                      Copy to clipboard
                    </button>
                  )}
                </div>
                <div className="p-6 bg-white">
                  <div className="prose prose-stone prose-sm max-w-none whitespace-pre-wrap font-mono text-sm leading-relaxed">
                    {generatedContent}
                    {isGenerating && <span className="inline-block w-2 h-4 bg-emerald-500 ml-1 animate-pulse" />}
                  </div>
                </div>
              </div>
            )}

            {/* Value Props */}
            {!generatedContent && !isGenerating && (
              <div className="bg-stone-50 rounded-xl p-6 mt-8">
                <h3 className="font-semibold text-stone-800 mb-4">Why accounting firms use this</h3>
                <div className="grid grid-cols-3 gap-6">
                  <div>
                    <div className="text-2xl font-bold text-emerald-600 mb-1">75%</div>
                    <div className="text-sm text-stone-600">less time on document data entry</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-emerald-600 mb-1">5 min</div>
                    <div className="text-sm text-stone-600">to prep for any client meeting</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-emerald-600 mb-1">Zero</div>
                    <div className="text-sm text-stone-600">missed deadlines with AI monitoring</div>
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

export default AccountingDashboard
