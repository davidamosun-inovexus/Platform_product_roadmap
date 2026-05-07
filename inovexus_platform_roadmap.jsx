import { useState } from "react";

const C = {
  black:"#000000",surface:"#161616",surface2:"#232323",surface3:"#2a2a3a",
  border:"#373736",textPrimary:"#FFFFFF",textSecondary:"#8B8A8A",
  textMeta:"#525150",violet:"#5F4E86",violetLight:"#AC83D7",orange:"#FF844E",
};
const PILLARS=[{id:"community",label:"Community",icon:"⬡",color:"#5F4E86"},{id:"ai",label:"AI & Automation",icon:"◎",color:"#7C6F9B"},{id:"deal",label:"Deal Flow",icon:"◈",color:"#FF844E"},{id:"investor",label:"Investor Exp.",icon:"◇",color:"#FF6B35"},{id:"data",label:"Data & Analytics",icon:"▣",color:"#AC83D7"},{id:"platform",label:"Infrastructure",icon:"▤",color:"#BBBAB7"}];
const PHASES=[{id:"now",label:"Phase 0 · Live",sub:"May 2026",status:"live",color:"#FF844E",pv:"v1 (Discourse)",desc:"Shipped or final testing. Foundation must hold before Phase 1 builds on top."},{id:"q2",label:"Phase 1 · Q2 2026",sub:"May–Aug 2026",status:"building",color:"#5F4E86",pv:"v1 (Discourse)",desc:"Activation & monetisation sprint. Goal: 600 MP pipeline seeded, platform-native behaviour, data warehouse live."},{id:"q3q4",label:"Phase 2 · Q3–Q4 2026",sub:"Sep–Dec 2026",status:"planned",color:"#7C6F9B",pv:"v1→v2 (Hybrid)",desc:"Scale & intelligence. Open funnel 45K+, predictive sourcing, v2 hybrid build begins."},{id:"2027",label:"Phase 3 · 2027",sub:"H1 2027+",status:"vision",color:"#AC83D7",pv:"v2→v3 (Custom)",desc:"Category leadership. 600 circle members active. Global verticals. v3 custom build."}];
const MONTHS=["May '26","Jun '26","Jul '26","Aug '26","Sep '26","Oct '26","Nov '26","Dec '26","Jan '27","Feb '27","Mar '27","Apr '27"];
const PC={"P0":{bg:"#FF844E20",text:"#FF844E",brd:"#FF844E40"},"P0 for Sep":{bg:"#FF844E20",text:"#FF844E",brd:"#FF844E40"},"P1":{bg:"#5F4E8620",text:"#AC83D7",brd:"#5F4E8640"},"P2":{bg:"#23232380",text:"#8B8A8A",brd:"#373736"}};
const SS={live:{bg:"#FF844E",tx:"#000"},building:{bg:"#5F4E86",tx:"#fff"},planned:{bg:"#373736",tx:"#BBBAB7"},vision:{bg:"transparent",tx:"#525150",bd:"1px solid #373736"}};

const F=[
  // P0 ─ live
  {id:"c1a",pi:"community",ph:"now",t:"Core Platform (Discourse v1) + Mobile App",d:"Invite-only hub. Profile validation 24–48h. Deal chat, announcements. iOS + Android. Push notifications (iOS bug fix). QR event entry.",us:"As a validated member, I browse discussions and active deals so that I stay connected to deal flow without leaving the platform.",why:"Foundational substrate. Mobile + QR event entry creates forcing function for download.",kpi:"200 validated members. 40% MAU. App NPS 8.0+.",pr:"P0",ef:"Done",src:"SteerCo May 4",new:false},
  {id:"c1b",pi:"platform",ph:"now",t:"In-Platform Admin Dashboard",d:"Back-office control: member management, content moderation, deal posting controls, analytics summary, validation queue.",us:"As a team admin, I manage the platform without engineering support so that operations run independently.",why:"Old roadmap V1 live feature. Ops self-sufficiency critical before product lead handoff.",kpi:"100% of admin tasks completable without dev involvement.",pr:"P0",ef:"Done",src:"Old Roadmap V1",new:true},
  {id:"c1c",pi:"community",ph:"now",t:"Chat & Messaging + AI Chatbot",d:"In-platform messaging. AI chatbot for navigation, FAQ, and deal enquiries. Reduces support load and improves first-session experience.",us:"As a new member with a question, I get an instant answer so that I don't need to email the team for basic info.",why:"Old roadmap V1 live feature. AI chatbot reduces support overhead and improves activation.",kpi:"Support email volume: -40%. Chatbot resolution rate: >60%.",pr:"P0",ef:"Done",src:"Old Roadmap V1",new:true},
  {id:"d1",pi:"deal",ph:"now",t:"AI Deal Matching, Deal Access & Visibility",d:"Match AI v1 via AgentLed: deal memo + startup → Affinity enrichment → LLM scoring → per-investor reports. €400K+ non-human contact Q1.",us:"As the IR team, I receive a ranked investor list per deal so that outreach is precision-targeted.",why:"Q1 ROI proven. Old roadmap explicitly listed this as V1 live.",kpi:"8 investor matches/deal. 25% capital via non-human interaction.",pr:"P0",ef:"Done",src:"AI Roadmap Apr 10, Old Roadmap V1",new:false},
  {id:"d2",pi:"deal",ph:"now",t:"Deal Card Lifecycle System",d:"4 states: Deal of the Week / Open / Closing Soon / Past Deals. Standardised templates. White background consistency.",us:"As a member, I instantly understand deal status so that Closing Soon deals get the attention they deserve.",why:"Visual hierarchy drives engagement before copy. Standardisation cuts overhead ~60%/post.",kpi:"Deal card open rate >25%.",pr:"P0",ef:"Done",src:"Sprint Feedback Log Apr 8",new:false},
  {id:"d3",pi:"deal",ph:"now",t:"Deal Closure & Post-Mortem Page",d:"Post-close: community announcement, in-platform summary (metrics, investor count). Published within 48h.",us:"As a circle member who invested, I receive a post-close summary so that my participation feels recognised.",why:"Post-closure silence destroys trust. Deal outcomes are the #1 conversion tool for €10K prospects.",kpi:"Deal summary within 48h. 100% compliance.",pr:"P0",ef:"Small",src:"Sprint Feedback Log Apr 8",new:false},
  {id:"i1",pi:"investor",ph:"now",t:"Circle Member Landing Page",d:"High-fidelity landing page for €10K circle programme. Ordered benefits, 10-question FAQ, SPV structure, single 'Book a Call' CTA.",us:"As a prospective circle member, I understand value and process in 90 seconds so that I book a call without emailing first.",why:"First human-free conversion step toward 600 circle members.",kpi:"Landing page → call booking CVR: 5%.",pr:"P0",ef:"Done",src:"Micro-Partners Page Apr 28",new:false},
  {id:"p1",pi:"platform",ph:"now",t:"Email Infrastructure + Referral System (Basic)",d:"no-reply@inovexus.com. Lemlist domain. Whitelist. Automated onboarding sequence. Basic referral tracking.",us:"As a new registrant, I receive a professional welcome email within 5 minutes so that my first touchpoint builds trust.",why:"Old roadmap lists Referral System as V1 live. Email deliverability fails silently.",kpi:"Email deliverability >95%. Bounce <2%.",pr:"P0",ef:"Done",src:"StratOps May 4, Old Roadmap V1",new:false},
  // Phase 1
  {id:"c2",pi:"community",ph:"q2",t:"'Start Here' Onboarding Flow",d:"Replaces Welcome page. Validation status, benefits preview, grayed teaser, step-by-step setup, FAQ link.",us:"As a new member, I know exactly what to do next so that I don't churn in the first 48 hours.",why:"400 invited, 200 activated = 50% drop. Highest-leverage UX fix before paid acquisition scales.",kpi:"New member → active: 20%+. 30-day retention: +15%.",pr:"P0",ef:"Small",src:"Sprint Feedback Log Apr 8",new:false},
  {id:"da1",pi:"data",ph:"q2",t:"Centralised Data Warehouse (Supabase)",d:"Supabase/Postgres replacing fragmented Affinity + Zapier + AgentLed. ETL: Granola → Affinity → warehouse. Data engineer hired within 3 weeks.",us:"As any AI model in the stack, I have clean structured data so that my outputs are reliable and auditable.",why:"Most important infrastructure item. Blocks the entire AI roadmap if skipped.",kpi:"All core sources in warehouse within 60 days. Zero manual Affinity data entry.",pr:"P0",ef:"Large",src:"AI Roadmap Apr 10",new:false},
  {id:"da2",pi:"data",ph:"q2",t:"CRM Segmentation — 1,700 Startup Backlog",d:"AI-powered segmentation: Not relevant / Relevant now / Later / Alice. Automated routing workflows.",us:"As sourcing, I open Affinity to a clean segmented pipeline so that I focus on the 200 best opportunities.",why:"1,700 unclassified = immediate uncaptured revenue. Prerequisite for Sourcing AI quality.",kpi:"100% segmented within 30 days. Alice pipeline identified.",pr:"P0",ef:"Medium",src:"Sourcing Strategy Apr 21",new:false},
  {id:"da3",pi:"data",ph:"q2",t:"SaaS Metrics Dashboard",d:"MAU, DAU, retention cohorts, funnel CVR by source, NPS, churn, LTV/CAC. Weekly review cadence. All OKR KPIs auto-tracked.",us:"As David/Philippe in SteerCo, I have a live health dashboard so that every resource decision is data-driven.",why:"Currently running on gut feel. Builds Series A data room narrative.",kpi:"Weekly review cadence. All OKR KPIs auto-tracked.",pr:"P0",ef:"Medium",src:"StratOps May 4",new:false},
  {id:"p2",pi:"platform",ph:"q2",t:"GDPR Compliance — DPO & Data Governance",d:"External DPO selection. GDPR action plan. Consent management. Must precede open registration.",us:"As a European investor, I trust my data is handled legally so that I have no reservations.",why:"45K+ users + automated outreach = legal obligation. One enforcement action is existential.",kpi:"DPO appointed. Audit passed. Zero violations.",pr:"P0",ef:"Medium",src:"GDPR Apr 16, SteerCo May 4",new:false},
  {id:"p3",pi:"platform",ph:"q2",t:"AgentLed Partnership Contract",d:"Formalised contract with Wadi. 30 active workflows. Granola enterprise API. Human-in-the-loop interface.",us:"As any workflow owner, I build agentic workflows without code so that automation is accessible to the whole team.",why:"Partnership risk: must close before a competing VC offers Wadi exclusivity.",kpi:"Contract signed. 30 workflows within 60 days.",pr:"P0",ef:"Small",src:"AgentLed Apr 22",new:false},
  {id:"a2",pi:"ai",ph:"q2",t:"Sourcing AI — Automated Deal Discovery",d:"Replaces manual Spectre + WhatsApp inbound. Auto-enriches Affinity. 4-segment output. 50% manual effort reduction. Currently 45% complete.",us:"As sourcing, I open Affinity each morning to a pre-scored list so that I focus on judgment calls.",why:"Current funnel is unscalable. 50% effort reduction is a Q2 OKR commitment.",kpi:"25 qualified leads/quarter. 5 LOIs. $175K pipeline. 50% effort reduction.",pr:"P0",ef:"In progress (45%)",src:"Sourcing AI Needs Apr 9",new:false},
  {id:"a3",pi:"ai",ph:"q2",t:"Agentic Infrastructure — 3 Live Agents",d:"3 production agents via AgentLed. Super agents + Standalone + 3 engines (Scoring, Outreach, Knowledge). 50% workflow automation.",us:"As any BU lead, I have agent coverage for my highest-volume workflow so that my team focuses on strategy.",why:"Data engineer hire is critical path. Partnership risk on AgentLed contract.",kpi:"3 live agents. 50% workflow automation.",pr:"P0",ef:"In progress (90%)",src:"AI Roadmap Apr 10",new:false},
  {id:"i2",pi:"investor",ph:"q2",t:"Platform-First Qualification Gate",d:"All prospects sign up before human contact. Automated routing. Geographic routing. Standardised ICP-specific scripts.",us:"As the IR team, I only speak to leads who've self-qualified so that my calendar is only high-intent calls.",why:"Manual qualification doesn't scale toward 600. Platform-first creates a clean trackable funnel.",kpi:"100% of new leads platform-qualified before human contact.",pr:"P0",ef:"Medium",src:"Platform Onboarding Apr 23",new:false},
  {id:"c3",pi:"community",ph:"q2",t:"Engineered Engagement Programme",d:"Structured activation of top 50 members. Assigned content and commenting tasks. Investment 101 mini-course (5 modules). Monthly spotlights.",us:"As a lurker, I see rich active content so that I feel compelled to participate.",why:"10–15 of 200 members engaging. Organic engagement never starts organically at this scale.",kpi:"10% engagement ratio/month. 50 members active/month.",pr:"P1",ef:"Medium",src:"Platform Session May 5",new:false},
  {id:"c4",pi:"community",ph:"q2",t:"Communications Migration: WhatsApp → Platform",d:"Phased move of all deal sharing and comms to platform. New joiners platform-only from day 1.",us:"As a team member, I no longer manage deal flow across 3 channels so that every interaction feeds the AI layer.",why:"~60% of deal flow via WhatsApp — none captured or analysable.",kpi:"WhatsApp deal sharing: 0 by end of Q3 2026.",pr:"P1",ef:"Medium",src:"Platform Session May 5",new:false},
  {id:"c5",pi:"community",ph:"q2",t:"European Chapter / Sub-Community Structure",d:"Geographic chapters (Italy, UK, DACH). Chapter leads as potential managing partners. Country-specific feeds. Local IR owners.",us:"As an investor in Germany, I access a curated DACH deal feed with a local chapter lead.",why:"Key lever for reaching 600 circle members beyond France.",kpi:"3 active chapters by Q4. 100+ non-French circle members.",pr:"P1",ef:"Medium",src:"Sub-Community Apr 7",new:false},
  {id:"a5",pi:"ai",ph:"q2",t:"Mentor Introduction Automation",d:"Automates #1 accelerator bottleneck. AI pre-selects 15 candidates (3 per need). Founder-facing selection. 12h feedback cadence.",us:"As a founder, I select from 3 pre-matched mentor profiles within 48 hours.",why:"Manual process: 3–4 days per startup. Doesn't scale past current cohort size.",kpi:"Time to first mentor intro: <48h. Match satisfaction: 80%+.",pr:"P1",ef:"Medium",src:"Accelerator AI Needs Apr 10",new:false},
  {id:"a6",pi:"ai",ph:"q2",t:"AI Light Scoring — Circle Member Access",d:"Simplified deal scoring for €10K circle members. Upload a deal → thesis fit score + rationale.",us:"As a circle member, I upload a deal and receive an Inovexus score so that I feel like a co-investor.",why:"Key GTM differentiator. Converts 600 circle members into a distributed sourcing network.",kpi:"50% of circle members use light scoring per quarter.",pr:"P1",ef:"Medium",src:"Micro Partners GTM Apr 9",new:false},
  {id:"a4",pi:"ai",ph:"q2",t:"Deterministic Scoring Layer",d:"Parallel deterministic models alongside LLM scoring. Hybrid rules-based + LLM. Supabase/Postgres foundation.",us:"As a GP, I trust the scores because the same deal scores consistently so that decisions aren't LLM-random.",why:"LLMs are non-deterministic. Investment decisions require auditable, consistent scoring.",kpi:"Score variance <5% on identical inputs.",pr:"P1",ef:"Medium",src:"AI Roadmap Apr 10",new:false},
  {id:"d4",pi:"deal",ph:"q2",t:"Deal Dismiss + Negative Signal Loop",d:"Members dismiss deals with reason tags. Data feeds Match AI refinement. Creates the missing feedback loop.",us:"As a member, I dismiss irrelevant deals so that my feed improves over time.",why:"Match AI has zero negative signal data. Dismiss data tells you what NOT to show.",kpi:"20% members dismiss within 60 days. Recommendations +20% after 6 months.",pr:"P1",ef:"Small",src:"Sprint Feedback Log Apr 8",new:false},
  {id:"d5",pi:"deal",ph:"q2",t:"Refer a Deck — Structured Deal Submission",d:"Structured form replacing ad hoc deal sharing. Auto-routes to Affinity. Automated 5-day review acknowledgement.",us:"As a community member, I submit a structured referral and receive a review confirmation.",why:"Currently no response mechanism. Closing this loop builds trust and referral volume.",kpi:"15 BA referrals/quarter. Form-to-Affinity: automated.",pr:"P1",ef:"Small",src:"Platform Session May 5",new:false},
  {id:"d6",pi:"deal",ph:"q2",t:"Business Introduction System — Credit Model",d:"Automated startup-to-business-contact matching. Startups purchase intro credits (10-intro bundles). 1 intro/month baseline. Manual approval + exclusion list.",us:"As a founder, I purchase intro credits and receive 3 pre-approved matches within 72 hours.",why:"#2 workflow priority. Credit model = scalable usage-based revenue. Direct P&L impact.",kpi:"Credit revenue: €50K first 6 months. 80% intro acceptance rate.",pr:"P1",ef:"Large",src:"Sourcing Strategy Apr 21",new:false},
  {id:"i3",pi:"investor",ph:"q2",t:"Referral System (Advanced)",d:"Refer-a-friend button. Post-investment prompt (GDPR check). LinkedIn share. Investor pass. Post-commit timing optimised. Upgrades basic v1 referral to full social loop.",us:"As a circle member who just committed, I'm prompted to share with 2 contacts so that warm referrals replace cold outreach.",why:"Referrals = highest-converting channel. Post-commit = peak intent. Required for 600 MPs. Old roadmap V2 pulled forward.",kpi:"15% of new circle members via referral within 6 months.",pr:"P1",ef:"Small",src:"SteerCo May 4, Old Roadmap V2",new:true},
  {id:"i4",pi:"investor",ph:"q2",t:"Standardised Outreach Messaging System",d:"Centralised script library. ICP variants: BA, consultant, operator, institutional. A/B tested. Version-controlled.",us:"As any team member, I use a validated script so that I'm not improvising messaging that undermines positioning.",why:"Inconsistent messaging = silent conversion killer.",kpi:"Outreach → call booking CVR: >8%. Compliance: 100%.",pr:"P1",ef:"Small",src:"Micro Partners Acquisition Apr 20",new:false},
  {id:"da4",pi:"data",ph:"q2",t:"Channel Conversion Attribution",d:"UTM tracking across 8 acquisition channels. A/B test infrastructure. Cohort analysis by source.",us:"As the growth team, I know which channel produces circle members at what cost.",why:"8 channels without attribution = burning capital.",kpi:"CVR tracked for all 8 channels. Budget reallocated within 60 days.",pr:"P1",ef:"Small",src:"Micro Partners Acquisition Apr 20",new:false},
  {id:"p4",pi:"platform",ph:"q2",t:"Membership Tiering Plan — Discourse v1",d:"Discourse feature flags for 4 tiers: Free / Validated / Circle (10K) / GP. Circle-exclusive channels. AI scoring gated at Circle. Old roadmap V2 pulled to Phase 1.",us:"As the product team, I configure feature access per tier so that each level has a distinct, defensible value proposition.",why:"Old roadmap had this as V2. Pulled forward: tiered access is the prerequisite for Circle monetisation.",kpi:"Free → Validated: 40%. Validated → Circle: 5% (toward 600).",pr:"P1",ef:"Medium",src:"Micro Partners GTM Apr 9, Old Roadmap V2",new:true},
  {id:"p5",pi:"platform",ph:"q2",t:"Tool Consolidation & Cost Dashboard",d:"Full SaaS audit. Eliminate redundant tools. Cost dashboard with ownership, usage, OKR alignment. Handoff documentation.",us:"As ops, I have a single view of all tools so that we don't pay for software no one uses.",why:"5% cost optimisation is a Q2 OKR. Creates discipline for product lead handoff.",kpi:"5% cost reduction. 100% tool audit complete.",pr:"P2",ef:"Small",src:"Q2 OKRs Apr 15",new:false},
  // Phase 2
  {id:"c6",pi:"community",ph:"q3q4",t:"Open Registration + AI Qualification Layers",d:"Move from closed to open registration. AI-powered tiers. 45,000+ funnel target. September decision gate.",us:"As a business angel who found Inovexus via LinkedIn, I register without a manual invite so that I join at peak intent.",why:"Closed model caps growth. Open funnel removes the bottleneck that makes 600 mathematically difficult.",kpi:"45K+ registered users by Dec 2026.",pr:"P0 for Sep",ef:"Large",src:"SteerCo May 4",new:false},
  {id:"c6b",pi:"community",ph:"q3q4",t:"Anonymous Polling — Deal Sentiment & Thesis Preference",d:"Members vote anonymously on deal sentiment (bullish/neutral/bearish) and thesis preference (climatetech, B2B AI, defence etc). Aggregate signals feed Match AI and reverse sourcing. Low-friction engagement mechanic.",us:"As a circle member, I vote on deals and thesis areas anonymously so that my preferences inform the fund's direction without exposing my investment intentions.",why:"Dual value: (1) converts lurkers via low-friction participation; (2) aggregate data is a unique sourcing signal no traditional fund has. Old roadmap V2 — pulled into Phase 2 because it depends on the investor preference layer from Q2.",kpi:"50% of active members vote monthly. Preference data used in 30% of sourcing decisions within 6 months.",pr:"P1",ef:"Medium",src:"Old Roadmap V2",new:true},
  {id:"c7",pi:"community",ph:"q3q4",t:"Smart Member Directory",d:"Searchable directory with vertical, country, expertise filters (max 3). Behavioural tags from interactions.",us:"As a founder, I find the 3 most relevant mentors in my sector so that intro requests are targeted.",why:"Top feedback item. Makes the network legible — members who see value stay and refer.",kpi:"Directory search used by 30% of MAU within 60 days.",pr:"P1",ef:"Medium",src:"Sprint Feedback Log Apr 8",new:false},
  {id:"c7b",pi:"community",ph:"q3q4",t:"Members' Mapping Visibility",d:"Interactive geographic/network map of the Inovexus community. Member clusters by country, sector, expertise. Filterable, clickable, shareable. Visual social proof for acquisition. Old roadmap V3.",us:"As a prospective member, I see the global reach of the network on a visual map so that I understand the scale and diversity before committing.",why:"The map makes the community's value tangible and shareable. Particularly powerful for international circle member acquisition. Old roadmap V3.",kpi:"Map on landing page lifts CVR by +1%. 20% of members explore map/month.",pr:"P2",ef:"Medium",src:"Old Roadmap V3",new:true},
  {id:"c8",pi:"community",ph:"q3q4",t:"In-Platform AI Summarisation",d:"Members query 'What's happening in this chat?' for AI-generated summaries. Reduces information overload.",us:"As a returning member, I catch up on 200 messages in 30 seconds so that I re-engage instead of abandoning.",why:"Information overload is a top churn trigger. Converts content volume from liability to community health signal.",kpi:"New member 30-day retention: +15%.",pr:"P2",ef:"Medium",src:"Sprint Feedback Log Apr 8",new:false},
  {id:"a7",pi:"ai",ph:"q3q4",t:"KPI Tracking Engine",d:"Monthly/quarterly KPI extraction from mentoring transcripts. Auto-populated portfolio dashboard. Year-end 2026 deadline.",us:"As a partner, I have an auto-updated KPI dashboard so that board prep takes 30 minutes.",why:"37+ companies × 5 KPIs = 185+ data points tracked manually. Year-end deadline is real.",kpi:"80% of KPI data auto-populated. Reporting effort: -70%.",pr:"P1",ef:"Large",src:"Accelerator AI Needs Apr 10",new:false},
  {id:"a8",pi:"ai",ph:"q3q4",t:"Predictive Sourcing — Trend Forecasting",d:"3/6/9-month trend forecasting. Signals: economics, geopolitics, market, community preference from polling.",us:"As a sourcing partner, I receive a monthly brief on emerging thesis areas so that Inovexus positions 6 months ahead of competing funds.",why:"Speed is a defensible moat. Community preference from Anonymous Polling adds a unique signal no traditional fund has.",kpi:"2 successful early-thesis positions per quarter.",pr:"P2",ef:"Large",src:"Sourcing Strategy Apr 20",new:false},
  {id:"d6b",pi:"deal",ph:"q3q4",t:"Social Investment Visibility (Advanced)",d:"Anonymised or opt-in visibility of investment social signals. 'X investors committed' counters. FOMO mechanics. Privacy controls (opt-in, anonymised aggregate). Old roadmap V3.",us:"As a circle member browsing a deal, I see that 12 other members have committed so that I feel the social momentum to participate.",why:"Social proof = most powerful conversion mechanism in investment products. Was V3 in old roadmap — pulled to Phase 2 because GDPR and Circle Dashboard are in place.",kpi:"Deal commit rate +20% on deals with social visibility enabled.",pr:"P1",ef:"Medium",src:"Old Roadmap V3",new:true},
  {id:"d7",pi:"deal",ph:"q3q4",t:"Weekly → Daily Deal Flow Cadence",d:"Evolve from weekly to daily deal opportunities. AI-generated announcements. Standardised templates. Human review gate.",us:"As an active circle member, I receive a relevant deal daily so that the platform becomes a daily habit.",why:"Frequency drives habit formation. AI infrastructure makes daily cadence possible without headcount.",kpi:"Daily active open rate >15%. DAU/MAU ratio >30%.",pr:"P2",ef:"Medium",src:"AgentLed Walkthrough Apr 22",new:false},
  {id:"d8",pi:"deal",ph:"q3q4",t:"Community-Driven Reverse Sourcing",d:"Track deal interactions to build community preference profiles. Aggregate into appetite heatmaps. Sourcing targets real demand.",us:"As a GP, I know 23% of our community prefers climatetech so that sourcing targets real demand.",why:"Flips the traditional VC model. A data moat no traditional fund possesses.",kpi:"Preference data used in 50% of sourcing decisions.",pr:"P2",ef:"Large",src:"Sourcing Strategy Apr 20",new:false},
  {id:"i5",pi:"investor",ph:"q3q4",t:"Portfolio Management — Circle Member Dashboard",d:"Dedicated view: SPV status, portfolio exposure, carry tracking, event access, circle-exclusive deal chat. Covers old V3 'Portfolio Management' feature.",us:"As a circle member, I have a single view of my Inovexus investment exposure so that my €10K feels like an ongoing premium membership.",why:"Post-conversion experience determines renewal and referral. Circle members in a premium layer refer 3x more.",kpi:"Circle member NPS >50. Renewal intent: 70%+.",pr:"P1",ef:"Large",src:"Sprint Feedback Log, Old Roadmap V3",new:true},
  {id:"da5",pi:"data",ph:"q3q4",t:"Investor Preference Intelligence Layer",d:"Behavioural tracking: viewed, dismissed, discussed, committed, voted. Individual preference profiles. Community-level heatmaps. Feeds sourcing and Match AI.",us:"As Match AI, I have 12 months of investor behaviour data so that my recommendations have a 40% higher acceptance rate.",why:"Behavioural data is the compounding moat. Time-locked competitive advantage.",kpi:"Recommendation acceptance rate +20% after 6 months.",pr:"P1",ef:"Large",src:"Sourcing Strategy Apr 20",new:false},
  {id:"p6",pi:"platform",ph:"q3q4",t:"Platform v2 — Hybrid Build",d:"Custom React front-end over Discourse APIs. Resolves URL, notification, taxonomy, analytics limits. Tiered UX. Scalable to 45K+. Handoff-ready for product/tech lead.",us:"As the incoming product/tech lead, I inherit a hybrid architecture with clean APIs and a clear v3 migration path.",why:"Discourse constraints block open registration and tiered UX goals. v2 is the handoff foundation.",kpi:"v2 live Q4 2026. Zero Discourse-caused blockers. Full handoff docs.",pr:"P0 for Sep",ef:"XL",src:"Q2 OKRs",new:false},
  // Phase 3
  {id:"c9",pi:"community",ph:"2027",t:"Founders Club — 3-Tier Membership",d:"Pre-membership (freemium), Core (current), Alumni (post-Series A + corporate finance + intro credits).",us:"As a Series A founder who graduated, I maintain a meaningful Inovexus relationship so that I refer startups long-term.",why:"Alumni = highest-trust referral source and most credible social proof.",kpi:"Alumni churn <10%/year. 20% of new deal flow via alumni.",pr:"P2",ef:"Large",src:"Sourcing Strategy Apr 21",new:false},
  {id:"c10",pi:"community",ph:"2027",t:"Academy / Programs Section",d:"Dedicated learning section: Investment 101, sector deep-dives, accelerator curriculum, mentor masterclasses. Structured programme pages. Certification. Old roadmap V3.",us:"As a business angel new to tech investing, I access curated educational content so that I become a more confident, active investor.",why:"Old roadmap V3 feature. Education is the highest-retention content format. Differentiates Inovexus from a pure deal platform.",kpi:"Academy completion rate >40%. Completers invest at 2x the rate of non-completers.",pr:"P2",ef:"Large",src:"Old Roadmap V3",new:true},
  {id:"a9",pi:"ai",ph:"2027",t:"Proprietary Internal Knowledge LLM",d:"All mentoring transcripts indexed into a proprietary LLM. Cross-portfolio pattern recognition. Queryable institutional memory.",us:"As any team member, I query 'What has Inovexus learned about B2B SaaS GTM in DACH?' and get a synthesised answer.",why:"400+ mentors × 37+ companies = thousands of hours evaporating. Proprietary LLM = unreplicable moat.",kpi:"80% of sessions indexed. Onboarding time: -50%.",pr:"P2",ef:"XL",src:"Accelerator AI Needs Apr 10",new:false},
  {id:"i6",pi:"investor",ph:"2027",t:"Global Investment Hubs — Country Layer",d:"Local IR owners per country. Multi-currency + multi-language. All markets except US and China. Geographic routing at scale.",us:"As an investor in the Middle East, I access European deals with a local contact.",why:"Geographic expansion is the primary post-2026 growth vector.",kpi:"5 active country hubs. 1,000+ non-French circle members.",pr:"P2",ef:"XL",src:"Sourcing Strategy Apr 20",new:false},
  {id:"p7",pi:"platform",ph:"2027",t:"Platform v3 — Fully Custom Build",d:"End-to-end proprietary platform. Full data sovereignty. Multi-language, multi-currency. No third-party infrastructure. Built for 5,000+ circle members.",us:"As Inovexus at Series B, I own the full stack so that no vendor can constrain our roadmap or hold our data hostage.",why:"v3 = proprietary platform as a defensible asset. Platform equity, not just fund equity.",kpi:"v3 live H2 2027. Platform valued as standalone asset in Series B data room.",pr:"P1",ef:"XL",src:"Platform Architecture",new:false},
];

const GANTT=[
  {label:"Platform Versions",type:"phase",rows:[
    {n:"v1 Discourse (active)",s:0,e:7,c:"#FF844E",live:true},
    {n:"v2 Hybrid Build",s:5,e:10,c:"#5F4E86",live:false},
    {n:"v3 Custom (begins)",s:10,e:11,c:"#AC83D7",live:false},
  ]},
  {label:"⚡ Critical Path",type:"critical",rows:[
    {n:"Data Engineer Hire",s:0,e:0,c:"#FF4444",live:true},
    {n:"AgentLed Contract",s:0,e:0,c:"#FF4444",live:true},
    {n:"GDPR / DPO Appointment",s:0,e:2,c:"#FF4444",live:true},
    {n:"CRM Segmentation (1,700)",s:0,e:1,c:"#FF4444",live:true},
  ]},
  {label:"Data & Infrastructure",type:"pillar",rows:[
    {n:"Data Warehouse",s:0,e:2,c:"#AC83D7",live:true},
    {n:"SaaS Metrics Dashboard",s:1,e:3,c:"#AC83D7",live:true},
    {n:"Channel Attribution",s:1,e:2,c:"#AC83D7",live:true},
    {n:"Investor Preference Layer",s:5,e:8,c:"#AC83D7",live:false},
  ]},
  {label:"AI & Automation",type:"pillar",rows:[
    {n:"Sourcing AI (45%→live)",s:0,e:2,c:"#7C6F9B",live:true},
    {n:"Agentic Infra (3 agents)",s:0,e:1,c:"#7C6F9B",live:true},
    {n:"Mentor Intro Automation",s:1,e:3,c:"#7C6F9B",live:true},
    {n:"Deterministic Scoring",s:2,e:3,c:"#7C6F9B",live:true},
    {n:"AI Light Scoring (Circle)",s:2,e:4,c:"#7C6F9B",live:true},
    {n:"KPI Tracking Engine",s:4,e:7,c:"#7C6F9B",live:false},
    {n:"Predictive Sourcing",s:7,e:10,c:"#7C6F9B",live:false},
  ]},
  {label:"Community",type:"pillar",rows:[
    {n:"Start Here Onboarding",s:0,e:1,c:"#5F4E86",live:true},
    {n:"Engagement Programme",s:0,e:3,c:"#5F4E86",live:true},
    {n:"WhatsApp Migration",s:0,e:4,c:"#5F4E86",live:true},
    {n:"European Chapters",s:1,e:5,c:"#5F4E86",live:true},
    {n:"Open Registration (Sep)",s:4,e:4,c:"#5F4E86",live:false},
    {n:"Anonymous Polling",s:4,e:6,c:"#5F4E86",live:false},
    {n:"Smart Member Directory",s:5,e:7,c:"#5F4E86",live:false},
    {n:"Members Map Visibility",s:6,e:8,c:"#5F4E86",live:false},
  ]},
  {label:"Deal Flow & Investor",type:"pillar",rows:[
    {n:"Deal Dismiss + Signal Loop",s:0,e:1,c:"#FF844E",live:true},
    {n:"Refer a Deck",s:0,e:1,c:"#FF844E",live:true},
    {n:"Biz Intro Credit System",s:1,e:4,c:"#FF844E",live:true},
    {n:"Platform Qual. Gate",s:0,e:2,c:"#FF844E",live:true},
    {n:"Referral System (Adv.)",s:1,e:3,c:"#FF844E",live:true},
    {n:"Social Invest. Visibility",s:4,e:6,c:"#FF844E",live:false},
    {n:"Circle Member Dashboard",s:5,e:8,c:"#FF844E",live:false},
    {n:"Portfolio Management",s:6,e:9,c:"#FF844E",live:false},
  ]},
  {label:"Milestones",type:"milestones",rows:[
    {n:"May 15 Soft Launch",s:0,e:0,c:"#FF844E",ms:true},
    {n:"Phase 1 Complete",s:3,e:3,c:"#5F4E86",ms:true},
    {n:"Open Registration",s:4,e:4,c:"#7C6F9B",ms:true},
    {n:"v2 Hybrid Live",s:7,e:7,c:"#AC83D7",ms:true},
    {n:"600 MPs Target",s:9,e:9,c:"#FF844E",ms:true},
  ]},
];

const ICE_DATA=[
  {t:"'Start Here' Onboarding",pi:"community",ph:"Phase 1",im:10,co:10,ea:9},
  {t:"Data Warehouse",pi:"data",ph:"Phase 1",im:10,co:10,ea:6},
  {t:"Platform Qual. Gate",pi:"investor",ph:"Phase 1",im:9,co:9,ea:7},
  {t:"Open Registration",pi:"community",ph:"Phase 2",im:10,co:8,ea:5},
  {t:"AI Deal Matching (live)",pi:"ai",ph:"Phase 0",im:9,co:9,ea:8},
  {t:"Deal Dismiss + Signal Loop",pi:"deal",ph:"Phase 1",im:9,co:9,ea:9},
  {t:"Social Investment Visibility",pi:"deal",ph:"Phase 2",im:9,co:8,ea:7},
  {t:"CRM Segmentation",pi:"data",ph:"Phase 1",im:9,co:9,ea:8},
  {t:"Sourcing AI",pi:"ai",ph:"Phase 1",im:9,co:8,ea:6},
  {t:"Circle Member Dashboard",pi:"investor",ph:"Phase 2",im:9,co:8,ea:5},
  {t:"Anonymous Polling",pi:"community",ph:"Phase 2",im:8,co:8,ea:8},
  {t:"Referral System (Advanced)",pi:"investor",ph:"Phase 1",im:8,co:8,ea:8},
  {t:"Membership Tiering",pi:"platform",ph:"Phase 1",im:8,co:9,ea:7},
  {t:"AI Light Scoring (Circle)",pi:"ai",ph:"Phase 1",im:8,co:8,ea:6},
  {t:"Biz Intro Credit System",pi:"deal",ph:"Phase 1",im:8,co:7,ea:5},
  {t:"SaaS Metrics Dashboard",pi:"data",ph:"Phase 1",im:8,co:10,ea:7},
  {t:"Mentor Intro Automation",pi:"ai",ph:"Phase 1",im:7,co:8,ea:6},
  {t:"Academy / Programs",pi:"community",ph:"Phase 3",im:7,co:7,ea:5},
  {t:"Predictive Sourcing",pi:"ai",ph:"Phase 2",im:9,co:6,ea:4},
  {t:"Members Map Visibility",pi:"community",ph:"Phase 2",im:7,co:7,ea:6},
].map(f=>({...f,score:f.im*f.co*f.ea})).sort((a,b)=>b.score-a.score);

const PCOL={community:"#5F4E86",ai:"#7C6F9B",deal:"#FF844E",investor:"#FF6B35",data:"#AC83D7",platform:"#BBBAB7"};

export default function App(){
  const [tab,setTab]=useState("roadmap");
  const [ph,setPh]=useState("all");
  const [pl,setPl]=useState("all");
  const [pr,setPr]=useState("all");
  const [ex,setEx]=useState(null);
  const filtered=F.filter(f=>(ph==="all"||f.ph===ph)&&(pl==="all"||f.pi===pl)&&(pr==="all"||f.pr===pr||f.pr.startsWith(pr)));
  const TABS=[["roadmap","📋 Roadmap"],["gantt","📊 Gantt"],["ice","⚡ ICE Scoring"],["arch","🏗 Architecture"],["pm","📐 PM Suite"]];
  return(
    <div style={{background:C.black,minHeight:"100vh",color:C.textPrimary,fontFamily:"'Poppins',sans-serif",fontSize:13,paddingBottom:80}}>
      {/* HEADER */}
      <div style={{background:"linear-gradient(135deg,#06000c 0%,#160b28 55%,#06000c 100%)",padding:"32px 32px 24px",borderBottom:`1px solid ${C.border}`,position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:6,right:12,opacity:.05,fontSize:160,fontWeight:900,lineHeight:1,pointerEvents:"none"}}>✕</div>
        <div style={{fontSize:9,color:C.orange,letterSpacing:3,textTransform:"uppercase",marginBottom:6}}>Inovexus · Platform Roadmap v3 · May 2026</div>
        <div style={{fontSize:28,fontWeight:700,marginBottom:4}}>Platform <span style={{color:C.violet}}>Roadmap</span></div>
        <div style={{fontSize:11,color:C.textSecondary,maxWidth:520,lineHeight:1.6,marginBottom:14}}>Built from 30 days of Granola meeting notes + old roadmap reconciliation. Architecture: Discourse v1 → Hybrid v2 → Custom v3. Target: <span style={{color:C.orange,fontWeight:600}}>600</span> circle members. <span style={{color:C.orange}}>7 features reconciled from old roadmap.</span></div>
        <div style={{display:"flex",gap:20,flexWrap:"wrap",marginBottom:16}}>
          {[["Total Features",F.length],["P0 Critical",F.filter(f=>f.pr.startsWith("P0")).length],["Live",F.filter(f=>f.ph==="now").length],["Reconciled",F.filter(f=>f.new).length],["MP Target","600"]].map(([l,v])=>(
            <div key={l}><div style={{fontSize:20,fontWeight:700,color:C.orange}}>{v}</div><div style={{fontSize:9,color:C.textMeta,textTransform:"uppercase",letterSpacing:1}}>{l}</div></div>
          ))}
        </div>
        <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>
          {TABS.map(([id,lbl])=><button key={id} onClick={()=>setTab(id)} style={{padding:"5px 13px",borderRadius:20,border:`1px solid ${tab===id?C.orange:C.border}`,background:tab===id?`${C.orange}18`:"transparent",color:tab===id?C.orange:C.textMeta,fontSize:10,cursor:"pointer",fontFamily:"Poppins,sans-serif",fontWeight:tab===id?600:400}}>{lbl}</button>)}
        </div>
      </div>

      {tab==="gantt"&&<Gantt/>}
      {tab==="ice"&&<ICE/>}
      {tab==="arch"&&<Arch/>}
      {tab==="pm"&&<PM/>}
      {tab==="roadmap"&&(
        <>
          <div style={{padding:"14px 32px 0",borderBottom:`1px solid ${C.border}`,background:C.surface}}>
            <div style={{marginBottom:8}}>
              <div style={{fontSize:8,color:C.textMeta,letterSpacing:2,textTransform:"uppercase",marginBottom:4}}>Phase</div>
              <div style={{display:"flex",gap:5,flexWrap:"wrap",paddingBottom:8}}>
                <B a={ph==="all"} f={()=>setPh("all")} c={C.textSecondary}>All</B>
                {PHASES.map(p=><B key={p.id} a={ph===p.id} f={()=>setPh(p.id)} c={p.color}>{p.label} ({F.filter(f=>f.ph===p.id).length})</B>)}
              </div>
            </div>
            <div style={{display:"flex",gap:20,paddingBottom:8,flexWrap:"wrap"}}>
              <div><div style={{fontSize:8,color:C.textMeta,letterSpacing:2,textTransform:"uppercase",marginBottom:4}}>Pillar</div>
                <div style={{display:"flex",gap:4,flexWrap:"wrap"}}>
                  <B a={pl==="all"} f={()=>setPl("all")} c={C.textSecondary}>All</B>
                  {PILLARS.map(p=><B key={p.id} a={pl===p.id} f={()=>setPl(p.id)} c={p.color}>{p.icon} {p.label}</B>)}
                </div>
              </div>
              <div><div style={{fontSize:8,color:C.textMeta,letterSpacing:2,textTransform:"uppercase",marginBottom:4}}>Priority</div>
                <div style={{display:"flex",gap:4}}>
                  {["all","P0","P1","P2"].map(p=><B key={p} a={pr===p} f={()=>setPr(p)} c={p==="all"?C.textSecondary:PC[p]?.text}>{p==="all"?"All":p}</B>)}
                </div>
              </div>
            </div>
          </div>
          <div style={{padding:"8px 32px 2px",display:"flex",justifyContent:"space-between"}}>
            <div style={{fontSize:9,color:C.textMeta}}>Showing <span style={{color:C.orange}}>{filtered.length}</span> of {F.length} · <span style={{color:C.orange}}>orange badge</span> = reconciled from old roadmap</div>
            <div style={{fontSize:9,color:C.textMeta}}>Click to expand ↓</div>
          </div>
          {(ph==="all"?PHASES:PHASES.filter(p=>p.id===ph)).map(phase=>{
            const pf=filtered.filter(f=>f.ph===phase.id);
            if(!pf.length) return null;
            const ss=SS[phase.status];
            return(
              <div key={phase.id} style={{padding:"0 32px",marginBottom:28}}>
                <div style={{display:"flex",alignItems:"center",gap:10,padding:"16px 0 8px",borderBottom:`1px solid ${C.border}`,marginBottom:8,flexWrap:"wrap"}}>
                  <div style={{width:3,height:28,background:phase.color,borderRadius:2,flexShrink:0}}/>
                  <div><div style={{fontSize:15,fontWeight:700}}>{phase.label}</div>
                    <div style={{fontSize:9,color:C.textSecondary}}>{phase.sub} · {pf.length} features · {phase.pv}</div>
                  </div>
                  <div style={{padding:"2px 9px",borderRadius:20,background:ss.bg,color:ss.tx,fontSize:8,fontWeight:700,textTransform:"uppercase",letterSpacing:1,border:ss.bd||"none"}}>{phase.status}</div>
                  <div style={{fontSize:10,color:C.textSecondary,maxWidth:320,fontStyle:"italic"}}>{phase.desc}</div>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))",gap:7}}>
                  {pf.map(f=>{
                    const pp=PILLARS.find(p=>p.id===f.pi);
                    const pc2=PC[f.pr]||PC["P2"];
                    const isX=ex===f.id;
                    return(
                      <div key={f.id} onClick={()=>setEx(isX?null:f.id)}
                        style={{background:isX?C.surface2:C.surface,border:`1px solid ${isX?phase.color+"40":C.border}`,borderRadius:8,padding:12,cursor:"pointer",gridColumn:isX?"1 / -1":"auto",position:"relative"}}>
                        {f.new&&<div style={{position:"absolute",top:8,right:8,fontSize:8,color:C.orange,background:`${C.orange}15`,padding:"1px 6px",borderRadius:6,border:`1px solid ${C.orange}30`}}>reconciled</div>}
                        <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
                          <div style={{display:"flex",gap:4,flexWrap:"wrap"}}>
                            <span style={{fontSize:8,padding:"1px 6px",borderRadius:9,background:pc2.bg,color:pc2.text,border:`1px solid ${pc2.brd}`,fontWeight:700}}>{f.pr}</span>
                            <span style={{fontSize:8,padding:"1px 6px",borderRadius:9,background:`${pp.color}15`,color:pp.color,border:`1px solid ${pp.color}20`}}>{pp.icon} {pp.label}</span>
                          </div>
                          <span style={{fontSize:8,color:C.textMeta}}>{f.ef}</span>
                        </div>
                        <div style={{fontSize:12,fontWeight:600,marginBottom:3,lineHeight:1.3,paddingRight:55}}>{f.t}</div>
                        <div style={{fontSize:10,color:C.textSecondary,lineHeight:1.55}}>{f.d}</div>
                        {isX&&(
                          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12,paddingTop:12,marginTop:12,borderTop:`1px solid ${C.border}`}}>
                            <Dt label="User Story" col={C.violet} txt={f.us}/>
                            <Dt label="Why This Matters" col={C.orange} txt={f.why}/>
                            <div><Dt label="Success Metric" col={C.violetLight} txt={f.kpi}/><div style={{marginTop:8,fontSize:8,color:C.textMeta}}>Source: {f.src}</div></div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </>
      )}
    </div>
  );
}

function Gantt(){
  const LW=172,CW=66,BH=20,RH=26;
  return(
    <div style={{padding:"24px 32px"}}>
      <div style={{fontSize:9,color:C.orange,letterSpacing:3,textTransform:"uppercase",marginBottom:4}}>Gantt Chart — May 2026 → April 2027</div>
      <div style={{fontSize:11,color:C.textSecondary,marginBottom:16,maxWidth:560,lineHeight:1.6}}>12-month view covering all three platform phases. Critical path items in red. Milestones shown as ◆. Solid bars = in sprint, faded = planned.</div>
      <div style={{overflowX:"auto"}}>
        <div style={{minWidth:LW+MONTHS.length*CW}}>
          {/* month headers */}
          <div style={{display:"flex",marginBottom:2,marginLeft:LW}}>
            {MONTHS.map((m,i)=>(
              <div key={i} style={{width:CW,flexShrink:0,fontSize:8,color:i<4?C.orange:i<8?"#7C6F9B":C.textMeta,fontWeight:600,textAlign:"center",textTransform:"uppercase",letterSpacing:.5,borderLeft:`1px solid ${C.border}`,paddingTop:3}}>
                {m}{i===0&&<div style={{fontSize:7,color:C.orange,lineHeight:1}}>NOW</div>}{i===4&&<div style={{fontSize:7,color:"#7C6F9B",lineHeight:1}}>v2 ▶</div>}
              </div>
            ))}
          </div>
          {GANTT.map((grp,gi)=>(
            <div key={gi} style={{marginTop:gi>0?6:0}}>
              <div style={{display:"flex",alignItems:"center",height:20,marginBottom:2}}>
                <div style={{width:LW,flexShrink:0,fontSize:8,color:grp.type==="critical"?"#FF4444":grp.type==="milestones"?C.orange:C.violetLight,fontWeight:700,textTransform:"uppercase",letterSpacing:.8,textAlign:"right",paddingRight:8}}>{grp.label}</div>
                <div style={{flex:1,height:1,background:grp.type==="critical"?"#FF444430":C.border}}/>
              </div>
              {grp.rows.map((row,ri)=>(
                <div key={ri} style={{display:"flex",alignItems:"center",height:RH,borderBottom:`1px solid ${C.surface}`}}>
                  <div style={{width:LW,flexShrink:0,fontSize:9,color:C.textSecondary,textAlign:"right",paddingRight:8,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{row.n}</div>
                  <div style={{position:"relative",display:"flex",flex:1}}>
                    {MONTHS.map((_,mi)=>(
                      <div key={mi} style={{width:CW,flexShrink:0,height:RH,borderLeft:`1px solid ${C.surface2}`,background:mi%2===0?"transparent":"#050505"}}/>
                    ))}
                    {row.ms?(
                      <div title={row.n} style={{position:"absolute",left:row.s*CW+(CW/2)-7,top:(RH-14)/2,width:14,height:14,background:row.c,transform:"rotate(45deg)",boxShadow:`0 0 8px ${row.c}90`,zIndex:2}}/>
                    ):(
                      <div style={{position:"absolute",left:row.s*CW+1,width:Math.max((row.e-row.s+1)*CW-2,CW-2),height:BH,top:(RH-BH)/2,background:`linear-gradient(90deg,${row.c}ee,${row.c}88)`,borderRadius:3,display:"flex",alignItems:"center",paddingLeft:6,opacity:row.live?1:0.55,border:`1px solid ${row.c}50`,overflow:"hidden",boxShadow:row.live?`0 0 5px ${row.c}35`:"none",zIndex:2}}>
                        <span style={{fontSize:8,color:"#fff",fontWeight:600,whiteSpace:"nowrap",textShadow:"0 1px 2px rgba(0,0,0,.9)"}}>{row.n}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ))}
          <div style={{display:"flex",gap:16,marginTop:16,marginLeft:LW,flexWrap:"wrap"}}>
            {[["In Sprint",C.orange,1],["Planned","#5F4E86",.55],["Critical Path","#FF4444",1],["Milestone ◆","#fff",1]].map(([l,c,o])=>(
              <div key={l} style={{display:"flex",alignItems:"center",gap:5}}>
                <div style={{width:16,height:7,background:c,borderRadius:2,opacity:o}}/>
                <span style={{fontSize:9,color:C.textMeta}}>{l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ICE(){
  const max=ICE_DATA[0].score;
  return(
    <div style={{padding:"24px 32px"}}>
      <div style={{fontSize:9,color:C.orange,letterSpacing:3,textTransform:"uppercase",marginBottom:4}}>ICE Scoring Matrix — Feature Prioritisation</div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12,marginBottom:18,maxWidth:640}}>
        {[["Impact (1–10)","How significantly does this feature move the primary metric? Score based on magnitude of expected business or user outcome.",C.orange],["Confidence (1–10)","How certain are we it will have the expected impact? Based on evidence, analogues, and team consensus.",C.violet],["Ease (1–10)","How low is the implementation effort? Higher score = lower effort. Inverse of complexity.",C.violetLight]].map(([t,d,c])=>(
          <div key={t} style={{background:C.surface,border:`1px solid ${c}30`,borderRadius:8,padding:12}}>
            <div style={{fontSize:10,fontWeight:700,color:c,marginBottom:3}}>{t}</div>
            <div style={{fontSize:10,color:C.textSecondary,lineHeight:1.5}}>{d}</div>
          </div>
        ))}
      </div>
      <div style={{fontSize:10,color:C.textSecondary,marginBottom:16,padding:"8px 12px",background:C.surface,borderRadius:6,border:`1px solid ${C.border}`,maxWidth:640}}>
        <span style={{color:C.orange,fontWeight:600}}>ICE Score = Impact × Confidence × Ease (max 1,000).</span> Features ≥500 should be prioritised. Use alongside phase gates — high ICE in Phase 2 doesn't override Phase 1 prerequisites. ICE prevents HiPPO decisions (Highest Paid Person's Opinion).
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:5}}>
        {ICE_DATA.map((f,i)=>{
          const bw=(f.score/max)*100;
          const pc2=PCOL[f.pi]||C.textSecondary;
          return(
            <div key={f.t} style={{display:"grid",gridTemplateColumns:"22px 200px 50px 50px 50px 70px 1fr 100px",gap:6,alignItems:"center",background:i<5?C.surface2:C.surface,border:`1px solid ${i<5?C.violetLight+"25":C.border}`,borderRadius:7,padding:"8px 12px"}}>
              <div style={{fontSize:10,fontWeight:700,color:i<3?C.orange:C.textMeta}}>#{i+1}</div>
              <div style={{fontSize:10,fontWeight:600,lineHeight:1.25}}>{f.t}</div>
              <div style={{textAlign:"center"}}><div style={{fontSize:7,color:C.textMeta,mb:1}}>Impact</div><div style={{fontSize:13,fontWeight:700,color:C.orange}}>{f.im}</div></div>
              <div style={{textAlign:"center"}}><div style={{fontSize:7,color:C.textMeta}}>Conf.</div><div style={{fontSize:13,fontWeight:700,color:C.violet}}>{f.co}</div></div>
              <div style={{textAlign:"center"}}><div style={{fontSize:7,color:C.textMeta}}>Ease</div><div style={{fontSize:13,fontWeight:700,color:C.violetLight}}>{f.ea}</div></div>
              <div style={{textAlign:"center"}}><div style={{fontSize:7,color:C.textMeta}}>Score</div><div style={{fontSize:14,fontWeight:700,color:i<5?C.orange:C.textPrimary}}>{f.score}</div></div>
              <div style={{position:"relative",height:7,background:C.surface2,borderRadius:3,overflow:"hidden"}}>
                <div style={{position:"absolute",left:0,top:0,height:"100%",width:`${bw}%`,background:`linear-gradient(90deg,${pc2},${pc2}70)`,borderRadius:3}}/>
              </div>
              <div style={{fontSize:8,color:pc2,fontWeight:600,textTransform:"uppercase",letterSpacing:.8}}>{f.ph}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Arch(){
  return(
    <div style={{padding:"24px 32px"}}>
      <div style={{fontSize:9,color:C.orange,letterSpacing:3,textTransform:"uppercase",marginBottom:14}}>Platform Architecture: v1 → v2 → v3</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,marginBottom:24}}>
        {[{l:"v1 · Discourse",s:"Now–Q3 2026",c:C.orange,n:"Invite-only Discourse. Ship fast, validate fast. Feature flags for tier access. Constraints accepted as speed-to-market trade-offs."},{l:"v2 · Hybrid",s:"Q4 2026–H1 2027",c:C.violet,n:"Custom React front-end over Discourse APIs. Resolves URL/notification/taxonomy constraints. Full tiered UX. Handoff-ready for incoming product lead."},{l:"v3 · Fully Custom",s:"H2 2027+",c:C.violetLight,n:"End-to-end proprietary platform. Full data sovereignty. Multi-language, multi-currency. No third-party infrastructure. Built for 5,000+ circle members."}].map(p=>(
          <div key={p.l} style={{background:C.surface,border:`1px solid ${p.c}35`,borderRadius:9,padding:16}}>
            <div style={{fontSize:8,color:p.c,letterSpacing:2,textTransform:"uppercase",marginBottom:5}}>{p.s}</div>
            <div style={{fontSize:14,fontWeight:700,marginBottom:7}}>{p.l}</div>
            <div style={{fontSize:10,color:C.textSecondary,lineHeight:1.6}}>{p.n}</div>
          </div>
        ))}
      </div>
      <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:9,padding:18}}>
        <div style={{fontSize:9,color:C.orange,letterSpacing:3,textTransform:"uppercase",marginBottom:12}}>Tech Stack</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(170px,1fr))",gap:8}}>
          {[["Community","Discourse v1 → Custom React v2/v3"],["Mobile","iOS + Android. Push notifications."],["CRM","Affinity. Central contact record."],["Automation","AgentLed (19+ workflows). Zapier legacy."],["Data Warehouse","Supabase/Postgres (building Q2)."],["Outreach","Lemlist email. LinkedIn manual→auto."],["Analytics","SaaS metrics. UTM. Cohort tracking."],["Meeting Intel","Granola. Enterprise API for team sync."],["Email Infra","no-reply@inovexus.com. Whitelist."]].map(([t,d])=>(
            <div key={t} style={{background:C.surface2,borderRadius:7,padding:10}}>
              <div style={{fontSize:10,fontWeight:600,color:C.violet,marginBottom:2}}>{t}</div>
              <div style={{fontSize:9,color:C.textSecondary}}>{d}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PM(){
  return(
    <div style={{padding:"24px 32px"}}>
      <div style={{fontSize:9,color:C.orange,letterSpacing:3,textTransform:"uppercase",marginBottom:14}}>PM Document Suite — What Was Built & Why</div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:24}}>
        {[
          ["📋 Feature Roadmap (this tool)","The master reference. Filterable by phase, pillar, priority. Expandable cards show user stories, rationale, KPIs. Used in SteerCo, sprint planning, and investor conversations. The 'single source of truth' for what gets built and why.","Why top 1% PMs build this: Without a filterable, living roadmap, teams build from memory, which means they build from whoever shouts loudest. This makes every trade-off visible and revisitable."],
          ["📊 Gantt Chart","Timeline communicates sequence, parallelism, and dependency. Critical path items in red. Milestones create external accountability dates. Used in board presentations, product lead onboarding, and progress reviews.","Why top 1% PMs build this: Gantt charts are not about dates — they're about dependency visibility. The moment you draw a bar, you see what blocks it. Engineers, investors, and new team members read Gantts instantly."],
          ["⚡ ICE Scoring Matrix","Impact × Confidence × Ease scoring for every feature. Makes prioritisation decisions auditable and defensible. Prevents HiPPO decisions. Used in sprint planning and trade-off conversations.","Why top 1% PMs build this: ICE scoring externalises the prioritisation logic. When Philippe says 'why aren't we doing X?' the answer is 'here's its ICE score vs the thing we're doing instead.' It depersonalises disagreements."],
          ["📄 Word Document (PRD + Handover)","Full PRD with feature specs, user stories, KPIs, architecture, critical path dependencies, and a 30-day onboarding guide for the incoming product lead. Used in: engineering briefings, Series A data room, product lead handoff.","Why top 1% PMs build this: The Word doc is the insurance policy. It ensures the institutional knowledge of 30 days of meetings survives the handoff. A new product lead with this document is 8 weeks ahead of one without it."],
          ["🔄 Old Roadmap Reconciliation","Mapped old V1/V2/V3 feature list against current roadmap. Added 7 missing features: Admin Dashboard, AI Chatbot, Anonymous Polling, Members' Map, Social Investment Visibility, Portfolio Management, Academy. Pulled V2 features (referral, tiering) earlier.","Why top 1% PMs build this: Reconciliation prevents the team from building what was already decided AND prevents the old roadmap from being used as a competing reference. One authoritative version."],
          ["🏗 Architecture Document","Defines the v1→v2→v3 evolution, each version's scope, rationale for transition points, and the current tech stack. Used as the brief for the incoming product/tech lead and in engineering discussions.","Why top 1% PMs build this: Architecture decisions made without documentation become tribal knowledge. When the product lead arrives in Q3, this document is what lets them assess the stack honestly and plan v2 without reverse-engineering it."],
        ].map(([t,d,why])=>(
          <div key={t} style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:8,padding:14}}>
            <div style={{fontSize:12,fontWeight:700,color:C.violet,marginBottom:5}}>{t}</div>
            <div style={{fontSize:10,color:C.textSecondary,lineHeight:1.6,marginBottom:8}}>{d}</div>
            <div style={{fontSize:10,color:C.textMeta,lineHeight:1.55,fontStyle:"italic",padding:"8px",background:C.surface2,borderRadius:6,borderLeft:`2px solid ${C.orange}`}}>{why}</div>
          </div>
        ))}
      </div>
      <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:8,padding:14}}>
        <div style={{fontSize:9,color:C.orange,letterSpacing:3,textTransform:"uppercase",marginBottom:10}}>How Top 1% PMs Drive Successful Builds, Launches & Adoption</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10}}>
          {[
            ["Build Phase","They write PRDs before wireframes. They define acceptance criteria before engineers estimate. They instrument before shipping. Rationale: you can't validate what you can't measure. Inovexus equivalent: every feature has a KPI. If it ships without measurement, it didn't really ship."],
            ["Launch Phase","They run pre-mortems ('what will cause this launch to fail?') not just post-mortems. They sequence launches to minimise cognitive overload (SteerCo May 4: don't announce Circle Members and platform launch in the same week). They prepare the support layer before they open the funnel."],
            ["Adoption Phase","They treat adoption as a product problem, not a marketing problem. If users don't activate, the onboarding is broken — not the users. The 'Start Here' flow and Engineered Engagement Programme are adoption-phase product decisions, not marketing add-ons."],
          ].map(([t,d])=>(
            <div key={t} style={{background:C.surface2,borderRadius:7,padding:12}}>
              <div style={{fontSize:11,fontWeight:700,color:C.violet,marginBottom:5}}>{t}</div>
              <div style={{fontSize:10,color:C.textSecondary,lineHeight:1.65}}>{d}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function B({children,a,f,c}){return <button onClick={f} style={{padding:"3px 10px",borderRadius:18,border:`1px solid ${a?c:"#373736"}`,background:a?`${c}18`:"transparent",color:a?c:"#525150",fontSize:9,cursor:"pointer",fontFamily:"Poppins,sans-serif",fontWeight:a?600:400}}>{children}</button>;}
function Dt({label,col,txt}){return <div><div style={{fontSize:8,color:col,letterSpacing:2,textTransform:"uppercase",marginBottom:3,fontWeight:700}}>{label}</div><div style={{fontSize:10,color:"#8B8A8A",lineHeight:1.65}}>{txt}</div></div>;}
