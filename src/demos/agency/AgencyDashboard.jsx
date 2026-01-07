import React, { useState } from 'react'
import { Link } from 'react-router-dom'

/**
 * Agency AI Assistant Demo - V3 (Full Featured)
 * All AI capabilities for marketing agencies
 */

const AgencyDashboard = () => {
  const [activeTab, setActiveTab] = useState('create')
  const [selectedClient, setSelectedClient] = useState(null)
  const [generatedContent, setGeneratedContent] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [contentType, setContentType] = useState(null)

  const clients = [
    { id: 1, name: 'Riverside Dental', industry: 'Healthcare', lastMeeting: '2 days ago', nextDeliverable: 'Social content batch', health: 92 },
    { id: 2, name: 'Peak Fitness Studio', industry: 'Fitness', lastMeeting: '1 week ago', nextDeliverable: 'Email campaign', health: 78 },
    { id: 3, name: 'Harbor Real Estate', industry: 'Real Estate', lastMeeting: '3 days ago', nextDeliverable: 'Property listings', health: 85 },
    { id: 4, name: 'Craft Coffee Co', industry: 'Food & Bev', lastMeeting: 'Yesterday', nextDeliverable: 'Brand refresh', health: 95 },
  ]

  const tabs = [
    { id: 'create', label: 'Create Content' },
    { id: 'intel', label: 'Intelligence Feed' },
    { id: 'knowledge', label: 'Knowledge Base' },
    { id: 'workflows', label: 'Workflows' },
    { id: 'analytics', label: 'Analytics' },
  ]

  // All feature content organized by tab
  const tabContent = {
    create: {
      'client-brief': {
        title: 'Pre-Meeting Brief',
        description: 'AI-generated summary before client calls',
        example: `**Pre-Meeting Brief: Riverside Dental**
*Generated from your CRM, emails, and project history*

---

**Quick Context**
- Client since: March 2024 (10 months)
- Monthly retainer: $3,500
- Primary contact: Dr. Sarah Chen (tends to be detail-oriented, prefers data)
- Account health: Strong (NPS 9, always pays on time)

**Recent Activity**
- Last meeting: Jan 5 - Discussed Q1 social strategy
- Open tasks: 3 Instagram posts awaiting approval (sent Jan 3)
- Recent wins: December campaign hit 12% engagement (2x their benchmark)

**What They Care About Right Now**
Based on recent emails: Concerned about new competitor "SmileBright" opening nearby. Mentioned wanting to "stand out more" twice in last week.

**Suggested Talking Points**
1. Show competitor analysis (SmileBright's weak social presence = opportunity)
2. Propose patient testimonial video series (they mentioned this 3 months ago)
3. Q1 content calendar review - they like seeing the big picture

**Tone Reminder**
Dr. Chen appreciates directness and data. Lead with numbers, then creative.`
      },
      'social-batch': {
        title: 'Social Content Batch',
        description: 'Generate a week of posts in their brand voice',
        example: `**Social Content Batch: Riverside Dental**
*Week of January 13-17, 2025*

---

**Monday - Educational**
"Most people replace their toothbrush every 6 months. Dentists recommend every 3. 🪥

Small change, big impact on your oral health. When did you last swap yours?"

*[Image suggestion: Clean flat-lay of new toothbrush with plant]*

---

**Wednesday - Behind the Scenes**
"Meet the face behind your smile! Dr. Chen has been practicing for 15 years and still gets excited about every transformation.

Fun fact: She wanted to be an architect before dental school. Now she builds smiles instead. 😊"

*[Image suggestion: Candid photo of Dr. Chen with patient]*

---

**Friday - Social Proof**
"'I used to dread dental visits. Now I actually look forward to them.' - Maria T.

We hear this a lot. What changed? We listen first, treat second.

Ready to feel different about the dentist?"

*[Image suggestion: Warm waiting room shot or patient smiling]*

---

**Engagement Strategy**
- Post times: 11am (highest engagement for healthcare)
- Respond to all comments within 2 hours
- This week's hashtag set: #RiversideDental #HealthySmile #DentalCare`
      },
      'email-sequence': {
        title: 'Email Sequence',
        description: 'Nurture sequence in client brand voice',
        example: `**Email Sequence: Peak Fitness Studio**
*New Member Welcome Series (3 emails)*

---

**Email 1: Welcome (Immediate)**
Subject: You're in, [First Name] 💪

Hey [First Name],

Welcome to Peak. You just made a decision that 90% of people put off forever.

Here's what happens next:
- Your member app is ready (check your texts)
- First class is always with an instructor one-on-one
- No judgment, ever. Seriously.

Book your first session here: [Link]

Questions? Just reply to this email. I read every one.

- Marcus, Founder

---

**Email 2: Day 3**
Subject: The hardest part is over

[First Name],

You signed up. That was the hard part.

Now comes the fun part: showing up. Not seeing results in week one. Not hitting PRs. Just... showing up.

That's literally all that matters right now.

- Marcus

---

**Email 3: Day 7**
Subject: One week check-in

[First Name],

Quick check: How's your first week going?

Reply with a number:
1 = Crushing it
2 = Finding my rhythm
3 = Need some help

Whatever your answer, you're ahead of where you were 7 days ago.

- Marcus`
      },
      'proposal-draft': {
        title: 'Proposal Draft',
        description: 'Generate proposal from meeting notes',
        example: `**Proposal Draft: Harbor Real Estate**
*Generated from Jan 4 meeting notes*

---

# Digital Marketing Proposal
**Harbor Real Estate Group | Q1 2025**

## The Opportunity

You mentioned three challenges in our meeting:
1. Listings sit 23 days longer than market average
2. Your agents aren't comfortable creating content
3. The competitor on Main St is "everywhere online"

We can fix all three.

## What We'll Do

**Phase 1: Listing Launch System (Month 1)**
Every new listing gets:
- Professional photo editing (same day)
- 3 social posts (property + neighborhood + agent)
- Targeted ad campaign ($200 budget per listing)

*Result: Reduce time-to-first-showing by 40%*

**Phase 2: Agent Content Program (Month 2-3)**
- Monthly "content day" - we film 10 short videos in 2 hours
- You post, we edit and caption
- Templates your agents can actually use

## Investment

Monthly retainer: $4,500
- Includes up to 8 listing launches
- 1 content day per month
- Weekly strategy calls

Setup fee: $1,500 (waived if signed by Jan 15)

Ready to stop watching competitors win online?

[Schedule 15-min call to finalize]`
      }
    },
    intel: {
      'industry-news': {
        title: 'Industry News Digest',
        description: "What's happening in your clients' industries",
        example: `**Weekly Intelligence Digest**
*January 6-12, 2025 | Curated for your client industries*

---

## 🏥 Healthcare (Riverside Dental)

**Instagram Tests New "Appointment Booking" Button for Healthcare**
- Direct booking integration coming Q1 2025
- Early access available for business accounts
- *Action: Reach out to Dr. Chen about beta testing*

**Google Reviews Algorithm Update**
- Recent reviews now weighted 2x more heavily
- Practices with <4.5 stars seeing 23% less visibility
- *Riverside currently at 4.8 - strong position*

**Competitor Alert: SmileBright**
- Opened 2nd location on Oak Street (Jan 8)
- Weak social presence: 127 followers, last post Nov 2024
- Running Google Ads on "dentist near me" - budget ~$2K/mo
- *Opportunity: Riverside can dominate organic while they spend on ads*

---

## 🏋️ Fitness (Peak Fitness Studio)

**ClassPass Partnership Changes**
- New revenue share model: 65/35 (down from 70/30)
- Effective Feb 1 - many studios reconsidering
- *Discuss with Peak: Are they still on ClassPass?*

**TikTok Fitness Content Trends**
- "Day in my life" gym content up 340% engagement
- Authentic/raw content outperforming polished
- *Content opportunity for Peak's Q1 strategy*

---

## 🏠 Real Estate (Harbor Real Estate)

**NAR Settlement Impact - New Rules Live**
- Buyer agent commissions now negotiable
- Agents must have signed agreements before tours
- *Harbor needs updated buyer consultation process/content*

**Zillow 3D Tour Requirements**
- Now required for "Zillow Showcase" placement
- 47% more saves on listings with 3D tours
- *Discuss adding to listing package*

---

## ☕ Food & Bev (Craft Coffee Co)

**Oat Milk Shortage Expected Q1**
- Major supplier production issues
- Prices up 15-20%
- *Heads up for Craft's menu planning*

**Local: Downtown Parking Changes**
- 2-hour limit extended to 3 hours starting Jan 15
- Good for sit-down cafes like Craft
- *Social content opportunity: "Now you have time for that second cup"*`
      },
      'competitor-tracking': {
        title: 'Competitor Monitoring',
        description: 'Track what competitors are posting and announcing',
        example: `**Competitor Intelligence Report**
*Updated: January 7, 2025*

---

## Riverside Dental Competitors

### SmileBright Dental (Primary Threat)
**Social Activity (Last 30 days)**
- Posts: 3 (down from 8 last month)
- Avg engagement: 12 likes, 0 comments
- Tone: Generic, stock photos, no personality

**Recent Moves**
- Opened 2nd location: 892 Oak Street (Jan 8)
- Hiring: Posted for 2 hygienists on Indeed
- Google Ads: "affordable dentist" "dental implants near me"

**Weaknesses to Exploit**
- No video content at all
- 3.9 Google rating (23 reviews, 4 negative in last month)
- Website not mobile optimized

### Bright Smile Family Dentistry
**Social Activity (Last 30 days)**
- Posts: 12 (consistent)
- Avg engagement: 45 likes, 3 comments
- Tone: Family-focused, lots of kid content

**Recent Moves**
- Launched "No-Cavity Club" for kids
- Partnership with local elementary school

**Opportunity**
- They own the "family" positioning
- Riverside should own "adult/professional" space

---

## Peak Fitness Competitors

### OrangeTheory (National Chain)
- Opening new location 2 miles from Peak (March 2025)
- Heavy pre-sale marketing starting
- Price point: $169/mo (vs Peak's $99)

**Defense Strategy for Peak**
- Emphasize community vs. corporate
- Lock in annual memberships before OT opens
- "Local gym, real trainers, half the price" messaging

### CrossFit Riverside
- Lost 2 coaches last month (poached by new box downtown)
- Member complaints on Facebook about class times
- *Opportunity: Target their members with trial offers*`
      },
      'client-alerts': {
        title: 'Client Company News',
        description: 'When your clients are in the news',
        example: `**Client News Alerts**
*Real-time monitoring of your clients' mentions*

---

## 🔔 New Alerts

**Harbor Real Estate - FEATURED**
*2 hours ago*
"Harbor Real Estate closes record $4.2M waterfront sale"
- Local Business Journal coverage
- Great PR opportunity
- *Action: Congrats post + case study content*

**Craft Coffee Co - MENTION**
*Yesterday*
"Best Coffee Shops for Remote Work - 2025 Edition"
- Craft ranked #3 in metro area
- City lifestyle blog, 45K monthly readers
- *Action: Share + "Thank you" social post*

---

## 📊 Sentiment Tracking

**Riverside Dental**
- Google Reviews: +3 this week (all 5-star)
- Yelp: No new reviews
- Facebook: 2 positive mentions in local groups
- *Overall sentiment: Very Positive*

**Peak Fitness Studio**
- Google Reviews: +1 (4-star, complaint about parking)
- Instagram mentions: 8 (member check-ins)
- Reddit: Mentioned positively in r/[city]fitness
- *Overall sentiment: Positive*

**Harbor Real Estate**
- Zillow agent reviews: +2 (both 5-star for Jennifer)
- News mention: Business Journal feature
- *Overall sentiment: Very Positive*

**Craft Coffee Co**
- Google Reviews: +5 this week (4.6 avg)
- Instagram tags: 23 (mostly latte art photos)
- One negative Yelp: "Too crowded on weekends"
- *Overall sentiment: Positive (address crowding in content?)*`
      }
    },
    knowledge: {
      'search': {
        title: 'Search Past Work',
        description: '"How did we handle this before?"',
        example: `**Knowledge Base Search**
*Query: "welcome email sequence fitness"*

---

## Found 4 Relevant Results

### 1. Peak Fitness - New Member Welcome Series (Current)
*Created: October 2024 | Performance: 42% open rate*
- 3-email sequence
- Day 0, Day 3, Day 7 timing
- Casual, founder-voice tone
- **[Open full document]**

### 2. FitLife Gym - Onboarding Emails (2023 client)
*Created: March 2023 | Performance: 38% open rate*
- 5-email sequence (longer nurture)
- Included workout tips in emails 3-4
- More formal tone
- **[Open full document]**

### 3. Wellness Studio - Class Booking Sequence
*Created: June 2024 | Performance: 51% open rate*
- Focused on first class booking
- SMS + email combo
- Highest performer in fitness category
- **[Open full document]**

### 4. Internal: Email Sequence Best Practices
*Last updated: November 2024*
- Fitness industry benchmarks
- Subject line formulas that work
- Optimal send times
- **[Open full document]**

---

## AI Summary

Based on your past fitness client work:
- **Best performing**: Short sequences (3-4 emails) with casual tone
- **Optimal timing**: Day 0, Day 3, Day 7 outperforms Day 1, 2, 3
- **Key insight**: Founder signature outperforms generic "The Team"
- **Subject lines**: Questions and numbers perform best ("Ready for day 1?" vs "Welcome!")

*Recommendation: Use Peak Fitness template as base, incorporate Wellness Studio's SMS component*`
      },
      'ask-anything': {
        title: 'Ask Your Knowledge Base',
        description: 'Natural language questions about your work',
        example: `**Ask Anything**
*Query: "What's our standard pricing for real estate clients?"*

---

## Answer

Based on your past real estate client engagements:

**Standard Packages**

| Package | Monthly | Includes |
|---------|---------|----------|
| Listing Launch | $2,500 | 4 listings/mo, basic social |
| Growth | $4,500 | 8 listings/mo, content day, strategy |
| Premium | $7,500 | Unlimited listings, dedicated manager |

**Typical Add-ons**
- Video production: $500/listing
- Drone photography: $250/listing
- Agent headshots: $150/person
- Social media management: +$1,000/mo

**What You've Quoted Recently**
- Harbor Real Estate: $4,500/mo (Growth)
- Coastal Homes: $3,000/mo (custom)
- Premier Properties: $7,500/mo (Premium)

**Win Rate by Price Point**
- Under $3K: 80% close rate
- $3-5K: 65% close rate
- Over $5K: 45% close rate

*Note: Higher packages have better retention (14 mo avg vs 8 mo)*

---

**Related Questions**
- "What objections do real estate clients usually have?"
- "Show me our best performing real estate campaigns"
- "What's the onboarding process for new RE clients?"`
      },
      'onboarding': {
        title: 'Team Onboarding Assistant',
        description: 'Help new team members get up to speed',
        example: `**Onboarding Assistant**
*New team member: Alex (Account Coordinator)*

---

## Week 1 Essentials

**Client Overview**
You'll be supporting 4 accounts:

1. **Riverside Dental** - Healthcare
   - Main contact: Dr. Sarah Chen (detail-oriented)
   - Meeting cadence: Bi-weekly Tuesdays 2pm
   - Hot button: Competitor concerns
   - *Read: Q4 strategy doc, last 3 meeting notes*

2. **Peak Fitness Studio** - Fitness
   - Main contact: Marcus (owner, hands-off)
   - Meeting cadence: Monthly
   - Hot button: Membership growth
   - *Read: Brand guidelines, content calendar*

3. **Harbor Real Estate** - Real Estate
   - Main contact: Jennifer Park
   - Meeting cadence: Weekly Mondays 10am
   - Hot button: Agent adoption of content
   - *Read: Listing launch SOP, agent roster*

4. **Craft Coffee Co** - Food & Bev
   - Main contact: Sam (owner, very involved)
   - Meeting cadence: Bi-weekly Fridays 11am
   - Hot button: Authenticity in content
   - *Read: Brand voice doc, menu updates*

---

## How We Do Things

**Content Approval Process**
1. Draft in Google Docs → Client folder
2. Share with client via email (use template)
3. 48-hour review window
4. Post or request revisions

**Tools We Use**
- Project management: Monday.com
- Design: Canva (team account)
- Scheduling: Later
- Reporting: Google Data Studio

**Questions?**
Ask me anything about our processes, clients, or past work. I have access to all historical documents and can get you up to speed fast.`
      }
    },
    workflows: {
      'auto-followups': {
        title: 'Smart Follow-ups',
        description: 'Auto-triggered based on client activity',
        example: `**Active Workflow Triggers**
*Automated follow-ups and notifications*

---

## 🔔 Triggered Today

**Harbor Real Estate - No response (5 days)**
*Trigger: Client hasn't replied to deliverable*
- Sent: Content calendar for January
- Status: Viewed but no response
- **Auto-drafted follow-up:**

> Hi Jennifer,
>
> Just floating this back up - wanted to make sure the January content calendar works for your team. Happy to jump on a quick call if easier to discuss.
>
> Any changes needed before we start scheduling?
>
> Best, [Your name]

[Send Now] [Edit First] [Snooze 2 Days]

---

**Peak Fitness - Meeting tomorrow**
*Trigger: 24 hours before scheduled meeting*
- Meeting: Jan 8, 10:00 AM
- Prep brief: Auto-generated and ready
- **Action items from last meeting:**
  - [ ] Q4 metrics report (you)
  - [ ] New class schedule (them - not received)

[View Prep Brief] [Send Reminder to Client]

---

## 📋 Workflow Rules

| Trigger | Action | Status |
|---------|--------|--------|
| No response 5 days | Draft follow-up | Active |
| Meeting in 24hrs | Generate prep brief | Active |
| Deliverable approved | Send "what's next" email | Active |
| Invoice overdue 7 days | Alert + draft reminder | Active |
| Client birthday | Draft personal note | Active |
| Contract renewal 30 days | Alert + retention offer | Active |

---

## 📈 Workflow Stats (Last 30 Days)

- Follow-ups sent: 12
- Response rate after follow-up: 83%
- Avg time saved per follow-up: 8 minutes
- **Total time saved: 1.6 hours**`
      },
      'approval-queue': {
        title: 'Approval Queue',
        description: 'Content awaiting client approval with auto-reminders',
        example: `**Pending Approvals**
*Content waiting for client sign-off*

---

## ⚠️ Overdue (Action Needed)

**Riverside Dental - Instagram Posts (3)**
*Sent: Jan 3 | Due: Jan 5 | Overdue: 2 days*
- Educational post: Toothbrush replacement
- BTS post: Dr. Chen feature
- Testimonial post: Maria T.

[View Content] [Send Reminder] [Mark Approved]

**Reminder History:**
- Jan 3: Initial send ✓
- Jan 5: Auto-reminder sent ✓
- Jan 7: Manual follow-up needed

---

## ⏳ Pending (On Track)

**Harbor Real Estate - January Content Calendar**
*Sent: Jan 5 | Due: Jan 8 | 1 day remaining*
- 12 social posts
- 2 blog articles
- Email newsletter

[View Content] [Send Reminder]

**Craft Coffee Co - Menu Update Graphics**
*Sent: Jan 6 | Due: Jan 10 | 3 days remaining*
- New seasonal drinks
- Updated prices
- Instagram stories template

[View Content]

---

## ✅ Recently Approved

**Peak Fitness - Q1 Campaign Concept**
*Approved: Jan 6 | Turnaround: 2 days*
- "New Year, Real Results" theme
- 6-week content plan
- Approved with minor edits

---

## 📊 Approval Metrics

| Client | Avg Response Time | On-Time Rate |
|--------|-------------------|--------------|
| Riverside Dental | 3.2 days | 78% |
| Peak Fitness | 1.8 days | 95% |
| Harbor Real Estate | 2.5 days | 85% |
| Craft Coffee | 1.2 days | 100% |`
      },
      'milestone-notifications': {
        title: 'Milestone Alerts',
        description: 'Proactive notifications to clients',
        example: `**Scheduled Client Notifications**
*Automated milestone and deadline reminders*

---

## 📅 Sending This Week

**Monday, Jan 8**
- [ ] Harbor Real Estate: Weekly content going live reminder
- [ ] Craft Coffee: Menu update deadline reminder

**Wednesday, Jan 10**
- [ ] Peak Fitness: January promo launch notification
- [ ] All clients: Week 2 performance snapshot

**Friday, Jan 12**
- [ ] Riverside Dental: Q4 results report delivery
- [ ] Harbor Real Estate: End of week roundup

---

## 🎯 Milestone Templates

**Content Going Live**
> Hi [Name], heads up that this week's content is scheduled to go live tomorrow. Here's what's posting: [list]. Let me know if you need any last-minute changes!

**Monthly Results**
> Hi [Name], your [Month] marketing report is ready! Highlights: [metrics]. Full report attached. Want to schedule a call to discuss?

**Contract Renewal (30 days out)**
> Hi [Name], just a heads up that your retainer renews on [date]. I'll send over a recap of what we've accomplished and any recommendations for [next period]. Looking forward to continuing the partnership!

**Review Request (After big win)**
> Hi [Name], so glad the [campaign/project] performed well! If you have a moment, a Google review would mean a lot to our small team. Here's the link: [link]

---

## ⚙️ Notification Settings

| Milestone | When | Channel |
|-----------|------|---------|
| Content live | 1 day before | Email |
| Weekly roundup | Friday 3pm | Email |
| Monthly report | 1st of month | Email + Calendar |
| Contract renewal | 30, 14, 7 days | Email |
| Birthday | Day of | Email |
| Payment due | 7, 3, 1 days | Email |`
      }
    },
    analytics: {
      'client-health': {
        title: 'Client Health Scores',
        description: 'AI-calculated risk and opportunity signals',
        example: `**Client Health Dashboard**
*Scores updated daily based on engagement, payments, and sentiment*

---

## Overall Portfolio Health: 87/100 ✅

---

## Individual Scores

### 🟢 Craft Coffee Co - 95/100
**Trend: ↑ Stable**

| Factor | Score | Notes |
|--------|-------|-------|
| Engagement | 98 | Responds same day, very involved |
| Payment | 100 | Always early |
| Results | 92 | Exceeding KPIs |
| Sentiment | 90 | Positive emails, refers others |

*Risk: None identified*
*Opportunity: Upsell video content package*

---

### 🟢 Riverside Dental - 92/100
**Trend: ↑ Improving**

| Factor | Score | Notes |
|--------|-------|-------|
| Engagement | 85 | Slower responses lately |
| Payment | 100 | Always on time |
| Results | 95 | Strong engagement metrics |
| Sentiment | 88 | Mentioned competitor concerns |

*Risk: Competitor anxiety - address proactively*
*Opportunity: Propose competitor monitoring add-on*

---

### 🟢 Harbor Real Estate - 85/100
**Trend: → Stable**

| Factor | Score | Notes |
|--------|-------|-------|
| Engagement | 82 | Weekly calls, good rapport |
| Payment | 90 | Occasionally 5-7 days late |
| Results | 80 | Meeting KPIs, not exceeding |
| Sentiment | 88 | Happy but wants more agent buy-in |

*Risk: Agent adoption challenges*
*Opportunity: Agent training workshop upsell*

---

### 🟡 Peak Fitness - 78/100
**Trend: ↓ Declining**

| Factor | Score | Notes |
|--------|-------|-------|
| Engagement | 65 | Last 3 emails took 5+ days |
| Payment | 95 | On time |
| Results | 78 | Below Q4 targets |
| Sentiment | 74 | Shorter emails, less enthusiastic |

*⚠️ Risk: Potential churn in 60-90 days*
*Action: Schedule check-in call, prepare retention offer*`
      },
      'revenue-forecast': {
        title: 'Revenue Forecast',
        description: 'Predict revenue based on pipeline and retention',
        example: `**Revenue Forecast**
*Q1 2025 Projection*

---

## Current Monthly Recurring: $15,500

| Client | Monthly | Status | Renewal |
|--------|---------|--------|---------|
| Riverside Dental | $3,500 | Active | Mar 2025 |
| Peak Fitness | $2,500 | ⚠️ At risk | Feb 2025 |
| Harbor Real Estate | $4,500 | Active | Apr 2025 |
| Craft Coffee | $3,000 | Active | May 2025 |
| Project work (avg) | $2,000 | Variable | - |

---

## Q1 Forecast Scenarios

**Optimistic: $52,500**
- All clients renew
- Peak Fitness upgrades (+$500)
- Win 1 new client ($4,000/mo)
- Project work: $6,000

**Realistic: $46,500**
- Peak Fitness churns in Feb (-$5,000)
- Win 1 new client in Mar ($4,000)
- Project work: $4,500

**Conservative: $41,000**
- Peak Fitness churns
- No new clients
- Project work: $3,000

---

## Pipeline

| Prospect | Stage | Value | Close Prob | Weighted |
|----------|-------|-------|------------|----------|
| Metro Dental Group | Proposal | $5,000/mo | 60% | $3,000 |
| Sunrise Yoga | Discovery | $2,500/mo | 30% | $750 |
| Lakeside Realty | Lead | $4,000/mo | 15% | $600 |

**Weighted Pipeline: $4,350/mo potential**

---

## Revenue Trends

\`\`\`
Monthly Revenue (Last 6 Months)
Oct: $14,200 ████████████████
Nov: $15,100 █████████████████
Dec: $15,500 █████████████████
Jan: $15,500 █████████████████ (current)
Feb: $13,000 ██████████████ (projected - Peak churn)
Mar: $17,000 ███████████████████ (projected + new client)
\`\`\``
      },
      'time-analysis': {
        title: 'Time Analysis',
        description: 'Where your time goes vs. revenue generated',
        example: `**Time vs. Revenue Analysis**
*Last 30 days*

---

## Time Distribution

| Client | Hours | % of Time | Revenue | $/Hour |
|--------|-------|-----------|---------|--------|
| Harbor Real Estate | 32 | 35% | $4,500 | $141 |
| Riverside Dental | 18 | 20% | $3,500 | $194 |
| Craft Coffee | 15 | 16% | $3,000 | $200 |
| Peak Fitness | 12 | 13% | $2,500 | $208 |
| Admin/Internal | 8 | 9% | - | - |
| New Business | 6 | 7% | - | - |

**Total: 91 hours | $13,500 | Avg: $148/hr**

---

## ⚠️ Efficiency Alerts

**Harbor Real Estate: High time investment**
- 35% of time for 29% of revenue
- Below average $/hour ($141 vs $148)
- *Cause: Extensive agent coordination*
- *Fix: Implement agent self-service portal*

**Craft Coffee: Most efficient**
- 16% of time for 19% of revenue
- Above average $/hour ($200)
- *Why: Clear feedback, fast approvals*
- *Learn: Apply their workflow to others*

---

## By Task Type

| Task | Hours | Notes |
|------|-------|-------|
| Content creation | 28 | Consider AI assistance |
| Client meetings | 18 | Efficient |
| Revisions | 16 | High - tighten brief process |
| Strategy/planning | 12 | Appropriate |
| Admin | 8 | Reduce with automation |
| Email/comms | 9 | Consider batching |

---

## Recommendations

1. **Reduce Harbor time**: Agent training day ($500 add-on) could save 8 hrs/mo
2. **Batch communications**: Save 3 hrs/mo with scheduled email windows
3. **AI content drafts**: Save 10 hrs/mo on first drafts
4. **Streamline revisions**: Better briefs = fewer rounds

**Potential time savings: 21 hrs/mo (23%)**`
      }
    }
  }

  const generateContent = (type) => {
    setContentType(type)
    setIsGenerating(true)
    setGeneratedContent('')

    const content = tabContent[activeTab][type]?.example || ''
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

  const currentTabContent = tabContent[activeTab] || {}

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-stone-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/" className="text-stone-400 hover:text-stone-600 text-sm">← All Demos</Link>
            <div className="h-4 w-px bg-stone-200" />
            <h1 className="text-lg font-semibold text-stone-800">AI Assistant for Marketing Agencies</h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-stone-400 bg-stone-100 px-2 py-1 rounded">Demo Mode</span>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-purple-600" />
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-72 border-r border-stone-200 h-[calc(100vh-65px)] overflow-auto">
          <div className="p-4">
            <h2 className="text-xs font-semibold text-stone-400 uppercase tracking-wide mb-3">Your Clients</h2>
            <div className="space-y-1">
              {clients.map(client => (
                <button
                  key={client.id}
                  onClick={() => setSelectedClient(client)}
                  className={`w-full text-left p-3 rounded-lg transition-all ${
                    selectedClient?.id === client.id
                      ? 'bg-violet-50 border border-violet-200'
                      : 'hover:bg-stone-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="font-medium text-stone-800">{client.name}</div>
                    <div className={`text-xs px-1.5 py-0.5 rounded ${
                      client.health >= 90 ? 'bg-emerald-100 text-emerald-700' :
                      client.health >= 80 ? 'bg-amber-100 text-amber-700' :
                      'bg-rose-100 text-rose-700'
                    }`}>{client.health}</div>
                  </div>
                  <div className="text-xs text-stone-400 mt-1">{client.industry} • {client.lastMeeting}</div>
                </button>
              ))}
            </div>
          </div>

          {selectedClient && (
            <div className="border-t border-stone-200 p-4">
              <h3 className="text-xs font-semibold text-stone-400 uppercase tracking-wide mb-3">Quick Context</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-stone-400">Next deliverable:</span>
                  <div className="text-stone-700">{selectedClient.nextDeliverable}</div>
                </div>
                <div>
                  <span className="text-stone-400">Last meeting:</span>
                  <div className="text-stone-700">{selectedClient.lastMeeting}</div>
                </div>
              </div>
            </div>
          )}

          <div className="border-t border-stone-200 p-4">
            <h3 className="text-xs font-semibold text-stone-400 uppercase tracking-wide mb-3">Integrations</h3>
            <div className="space-y-2 text-sm text-stone-500">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>Monday.com connected</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>Gmail synced</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>HubSpot CRM</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 h-[calc(100vh-65px)] overflow-auto">
          {/* Tabs */}
          <div className="border-b border-stone-200 px-8">
            <div className="flex gap-1">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => { setActiveTab(tab.id); setContentType(null); setGeneratedContent(''); }}
                  className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-violet-500 text-violet-600'
                      : 'border-transparent text-stone-500 hover:text-stone-700'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="max-w-4xl mx-auto p-8">
            {/* Tab Header */}
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-stone-800 mb-2">
                {activeTab === 'create' && 'What would you like to create?'}
                {activeTab === 'intel' && 'Intelligence Feed'}
                {activeTab === 'knowledge' && 'Knowledge Base'}
                {activeTab === 'workflows' && 'Automated Workflows'}
                {activeTab === 'analytics' && 'Analytics & Insights'}
              </h2>
              <p className="text-stone-500">
                {activeTab === 'create' && 'Select a client, then choose what you need. AI generates it using your actual client data.'}
                {activeTab === 'intel' && 'Stay ahead with AI-curated news and competitor tracking for your clients.'}
                {activeTab === 'knowledge' && 'Search your past work and ask questions about your processes.'}
                {activeTab === 'workflows' && 'Automated triggers and notifications to keep client work moving.'}
                {activeTab === 'analytics' && 'AI-powered insights into client health, revenue, and efficiency.'}
              </p>
            </div>

            {/* Feature Cards */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {Object.entries(currentTabContent).map(([key, feature]) => (
                <button
                  key={key}
                  onClick={() => generateContent(key)}
                  disabled={isGenerating}
                  className={`text-left p-5 rounded-xl border-2 transition-all ${
                    contentType === key
                      ? 'border-violet-500 bg-violet-50'
                      : 'border-stone-200 hover:border-violet-300 hover:bg-stone-50'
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
                    <div className={`w-2 h-2 rounded-full ${isGenerating ? 'bg-violet-500 animate-pulse' : 'bg-emerald-500'}`} />
                    <span className="text-sm font-medium text-stone-700">
                      {isGenerating ? 'Generating...' : currentTabContent[contentType]?.title || 'Generated Content'}
                    </span>
                  </div>
                  {!isGenerating && (
                    <button
                      onClick={copyContent}
                      className="text-sm text-violet-600 hover:text-violet-700 font-medium"
                    >
                      Copy to clipboard
                    </button>
                  )}
                </div>
                <div className="p-6 bg-white max-h-[600px] overflow-auto">
                  <div className="prose prose-stone prose-sm max-w-none whitespace-pre-wrap font-mono text-sm leading-relaxed">
                    {generatedContent}
                    {isGenerating && <span className="inline-block w-2 h-4 bg-violet-500 ml-1 animate-pulse" />}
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

export default AgencyDashboard
