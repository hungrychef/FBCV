/* Ask about Nikhil: a small chat assistant for Nikhil Rajpal's portfolio sites.
   It answers only from the fixed, verified facts below. Nothing leaves the page:
   no network calls, no cookies, no storage.
   Add it to a page, just before </body>:
     <script src="assistant.js" data-profile="sales" defer></script>
   Profiles: sales (Account Executive site), cos (Chief of Staff site), fmcg (On Trade, FMCG and retail site).
   Colours come from the page's own CSS variables (--accent, --ink, --panel, --bg, --muted, --stroke). */
(function () {
  'use strict';
  if (window.__nrAssistant) return;
  window.__nrAssistant = true;

  var script = document.currentScript;
  var profile = (script && script.getAttribute('data-profile')) || 'sales';
  if (['sales', 'cos', 'fmcg'].indexOf(profile) < 0) profile = 'sales';

  var EMAIL = 'rajpalnikhil885@ymail.com';
  var MAIL = '[' + EMAIL + '](mailto:' + EMAIL + ')';
  var LINKEDIN = 'https://www.linkedin.com/in/rajpalnikhil';

  // Pick the profile's version of an answer: a string, or {sales, cos, fmcg, all}.
  function pick(v) {
    if (typeof v === 'string') return v;
    return v[profile] || v.all;
  }

  var ROLES = {
    sales: 'Account Executive and Account Management roles in B2B SaaS, across the UK and EMEA',
    cos: 'Chief of Staff, strategy and business operations roles in the UK',
    fmcg: 'On Trade, FMCG, drinks, hospitality and retail sales roles across the UK'
  };

  var PROFILES = {
    sales: {
      greeting: "Hi, I'm Nikhil's assistant. Ask me about his sales results, experience, deals or right to work.",
      chips: ['results', 'experience', 'deal', 'accounts', 'ai', 'visa', 'contact']
    },
    cos: {
      greeting: "Hi, I'm Nikhil's assistant. Ask me about his strategy and operations work, AI builds, experience or right to work.",
      chips: ['about', 'projects', 'founder', 'ai', 'experience', 'visa', 'contact']
    },
    fmcg: {
      greeting: "Hi, I'm Nikhil's assistant. Ask me about his sales results, hospitality and retail experience, or right to work.",
      chips: ['results', 'hospitality', 'experience', 'availability', 'visa', 'contact']
    }
  };

  // Each intent: id, chip label, keywords (phrases score 3, words 2, "~word" scores 1), answer, follow-up chips.
  var INTENTS = [
    { id: 'greet', label: 'Hello',
      keys: ['~hi', '~hello', '~hey', '~hiya', '~good morning', '~good afternoon', '~good evening'],
      answer: "Hello! Ask me anything about Nikhil's experience, results, skills, right to work or how to reach him." },

    { id: 'about', label: 'Who is Nikhil?',
      keys: ['who is', 'about him', 'about nikhil', 'summary', 'background', 'profile', 'introduce', 'overview', 'short version', 'nutshell'],
      answer: {
        sales: "Nikhil is a London-based account executive with **7+ years of experience, including 4+ in B2B SaaS sales**. At Exotel he was in the **top 10% of 50 sellers**, at **100–141% of quota for eight consecutive quarters**, and he grew existing accounts **30%** while renewing **90%+**. He was a Salesforce Regional MVP and has just completed an **MBA (Merit) at Leeds University Business School**.",
        cos: "Nikhil is a London-based operator with **7+ years of experience, including 4+ in B2B SaaS sales**. He founded and ran a **12-person business and its P&L**, finished in the **top 10% of Exotel's sales team**, and during his Leeds MBA built the UK market-entry case behind a client's capital-light \"go\" decision. He also builds AI tools that people actually use.",
        fmcg: "Nikhil is a London-based sales professional with **7+ years of experience, including 4+ in B2B SaaS sales**. He delivered **100–141% of quota for eight consecutive quarters**, retained **90%+** of accounts and grew them **30%**. He also knows the venue side: he built a five-brand cloud kitchen, advised 15 restaurants and food businesses, and has worked as a bartender and front of house in Leeds and London."
      },
      next: ['results', 'experience', 'visa'] },

    { id: 'results', label: 'Sales results',
      keys: ['result', 'quota', 'numbers', 'achievement', 'achieved', 'achieve', 'performance', 'attainment', 'target', 'top 10', 'track record', 'how good', 'success', 'metrics', 'kpi', 'stats'],
      answer: "At Exotel, Nikhil was in the **top 10% of 50 sellers**, delivering **100–141% of an annual quota of about £640K for eight consecutive quarters**. His best year closed **more than $1M in annual contract value**, about 70% of it from new business. He grew existing accounts **30%** and renewed **90%+**. Earlier, he was Salesforce's **Regional MVP** (£800K+ of qualified pipeline, £150K+ closed) and hit **120% of quota** at LeadSquared.",
      next: ['deal', 'accounts', 'method'] },

    { id: 'experience', label: 'Experience',
      keys: ['experience', 'career', 'jobs', 'worked', 'work history', 'previous', 'employer', 'roles he', 'where has he worked', 'companies', 'salesforce', 'leadsquared', 'aig'],
      answer: {
        sales: "In short:\n• **Go-to-market consultant** (Sep 2025 – now), alongside the Leeds MBA\n• **Senior Account Executive / Account Executive, Exotel** (Apr 2023 – Sep 2025)\n• **F&B consultant**, 15 restaurants and food businesses (Jan – Mar 2023)\n• **Business Development Representative, Salesforce** (Dec 2021 – Dec 2022)\n• **Inside Sales Solutions Specialist, LeadSquared** (Jan – Oct 2021)\n• **Founder, multi-brand cloud kitchen** (2019 – 2020)\n• **Underwriting Analyst, AIG** (2018 – 2019)\nAsk about any of them for more.",
        cos: "In short:\n• **Go-to-market consultant** (Sep 2025 – now), alongside the Leeds MBA\n• **Senior Account Executive / Account Executive, Exotel** (Apr 2023 – Sep 2025)\n• **F&B consultant**, 15 restaurants and food businesses (Jan – Mar 2023)\n• **Business Development Representative, Salesforce** (Dec 2021 – Dec 2022)\n• **Inside Sales Solutions Specialist, LeadSquared** (Jan – Oct 2021)\n• **Founder**, 12-person multi-brand cloud kitchen (2019 – 2020)\n• **Underwriting Analyst, AIG** (2018 – 2019)\nAsk about any of them for more.",
        fmcg: "In short:\n• **Nutmeg Merchandiser, Dee Set** at Morrisons (Oct 2026 – now)\n• **Go-to-market consultant** (Sep 2025 – now)\n• **Bartender and front of house**, Leeds and London (2025 – 2026)\n• **Senior Account Executive / Account Executive, Exotel** (Apr 2023 – Sep 2025)\n• **F&B consultant**, 15 restaurants and food businesses (Jan – Mar 2023)\n• **Business Development Representative, Salesforce** (Dec 2021 – Dec 2022)\n• **Inside Sales Solutions Specialist, LeadSquared** (Jan – Oct 2021)\n• **Founder, multi-brand cloud kitchen** (2019 – 2020)\n• **Underwriting Analyst, AIG** (2018 – 2019)\n• **Front Office Manager, Tadka Singh** restaurant chain (2017 – 2018)"
      },
      next: ['exotel', 'founder', 'education'] },

    { id: 'exotel', label: 'Exotel',
      keys: ['exotel', 'senior account executive', 'cpaas', 'cloud communications', 'last role', 'last job'],
      answer: "At **Exotel**, a cloud communications and conversational AI platform used by 6,000+ businesses, Nikhil was an Account Executive, promoted to **Senior Account Executive** in April 2025, and received the **Medallion of Honour**. He sold to CEOs, CFOs, CIOs, CTOs and procurement heads, ran trials and proofs of concept on almost every deal, managed a portfolio of about 50 accounts, and was **player-coach to six account executives**, all above 75% of quota.",
      next: ['results', 'deal', 'leadership'] },

    { id: 'deal', label: 'Largest deal',
      keys: ['largest deal', 'biggest deal', 'deal size', 'acv', 'enterprise deal', 'big deal', 'largest', 'biggest', 'contract value', 'six figure', 'six-figure'],
      answer: "His largest deal was **$300K (about £225K) in annual contract value**, with a fintech. It looked like about $50K at first scoping and grew as he found wider needs across the business. He kept the account after signing, working alongside a customer success manager.",
      next: ['industries', 'method', 'accounts'] },

    { id: 'industries', label: 'Who he sold to',
      keys: ['industries', 'industry', 'sector', 'vertical', 'customers', 'clients', 'sell to', 'sold to', 'buyers', 'fintech', 'banks', 'banking', 'financial services', 'mobility', 'telecom', 'insurance', 'international', 'countries', 'markets'],
      answer: "Nikhil has sold to **CEOs, CFOs, CIOs, CTOs and procurement heads** in companies of up to 7,000 staff. Banks, lenders and fintechs were **30–40% of his deals**; he also sold to mobility, travel and hospitality, retail and D2C, SaaS, telecom and insurance companies. As well as India, he had accounts in the UK, the Netherlands, Sweden and the UAE.",
      next: ['deal', 'method', 'results'] },

    { id: 'accounts', label: 'Account growth',
      keys: ['account management', 'account manager', 'renewal', 'retention', 'retain', 'churn', 'expansion', 'expand', 'upsell', 'up-sell', 'cross-sell', 'cross sell', 'qbr', 'business review', 'account plan', 'existing accounts', 'farming', 'grow accounts', 'portfolio of accounts'],
      answer: "Nikhil managed a **portfolio of about 50 accounts** alongside new business, growing them **30%** through upsell and cross-sell and renewing **90%+**. He wrote account plans for the largest accounts (contract snapshot, customer goals, stakeholder map, relationship health), ran quarterly business reviews for every account above $100K, ran renewal negotiations himself, and saved at-risk accounts by finding out why usage had dropped and working back to a fix.",
      next: ['deal', 'method', 'results'] },

    { id: 'method', label: 'How he sells',
      keys: ['meddpicc', 'meddic', 'methodology', 'sales process', 'how does he sell', 'how he sells', 'approach', 'discovery', 'qualification', 'qualify', 'challenger', 'solution selling', 'value selling', 'roi', 'business case', 'negotiation', 'negotiate', 'closing', 'close deals', 'forecast', 'forecasting', 'pipeline'],
      answer: "He runs deals with **MEDDPICC** (trained in MEDDIC, Challenger and Solution Selling at Salesforce): structured discovery, ROI cases built from the customer's own numbers, trials and proofs of concept, and multithreading from users to the C-suite. He led security, data-protection and GDPR reviews with IT, InfoSec and legal, and forecast weekly in Salesforce to within 5–10% of commit.",
      next: ['deal', 'accounts', 'skills'] },

    { id: 'ai', label: 'AI projects',
      keys: ['ai', 'artificial intelligence', 'claude', 'chatgpt', 'gpt', 'llm', 'agent', 'automation', 'automate', 'voicebot', 'conversational ai', 'prompt', 'prototype', 'ai builds', 'machine learning', '~build', '~built', '~tools'],
      answer: "Nikhil builds with AI as well as selling it:\n• A **job-search assistant built on Claude**, used by 5–6 people. It drafts tailored CVs and replies only from verified facts, and every CV is reviewed before it goes out. It cut each application from a few days to two hours at most.\n• **AI research and outreach agents** (Claude Projects and custom GPTs) that more than doubled outreach for two start-ups.\n• At Exotel he tested the **AI voicebot**, fed findings back to the product team and closed 10–15 voicebot deals.\nHe uses Claude and ChatGPT every day.",
      next: ['projects', 'results', 'contact'] },

    { id: 'leadership', label: 'Leadership',
      keys: ['leadership', 'lead a team', 'team lead', 'led a team', 'coach', 'coaching', 'mentor', 'mentoring', 'player coach', 'player-coach', 'manage people', 'managed people', 'people management', 'team of', 'trained', 'managed a team', 'manage a team', 'led people', 'line manage', 'line management', 'managed staff'],
      answer: "At Exotel Nikhil was **player-coach to six account executives** while carrying his own quota: every one finished above 75% of quota, several above 100%. He built the sales playbook (discovery, qualification, negotiation, multithreading) from data across teams and rolled it out across the organisation. As a founder he hired and ran a **team of 12**, and he trained new hires at LeadSquared and new analysts at AIG.",
      next: ['founder', 'results', 'experience'] },

    { id: 'education', label: 'Education',
      keys: ['mba', 'education', 'degree', 'university', 'leeds', 'study', 'studied', 'school', 'qualification', 'engineering', 'masters', 'college', 'academic'],
      answer: "Nikhil has an **MBA (Merit) from Leeds University Business School (2026)**, ranked 9th in the UK (QS) and triple-crown accredited, with modules in corporate finance and valuation. He won the **Sales Accelerator Challenge** and a **Student's Choice Award** for his \"AI Money Coach\" pitch. Before that he earned a **B.E. in Mechanical Engineering** from PES Institute of Technology, Bengaluru.",
      next: ['projects', 'awards', 'experience'] },

    { id: 'projects', label: 'MBA projects',
      keys: ['project', 'case study', 'case studies', 'consulting', 'market entry', 'therest', 'the rest', 'urban grow', 'konica', 'primark', 'sales accelerator', 'challenge', 'pitch', 'strategy'],
      answer: {
        all: "Highlights from his MBA and consulting work:\n• **theRest (Spain)**: UK and Ireland market-entry plan with a five-year unit-economics model (15.5x LTV/CAC) behind the client's capital-light \"go\" decision.\n• **Sales Accelerator Challenge**: won a four-round complex-sale simulation, beating an embedded incumbent and a 20% price undercut.\n• **AI Money Coach**: Student's Choice Award for a trust-building AI banking feature, with a working prototype.\n• **Urban Grow**: UAE market-entry and financial case, including a Year-1 £165K cost model.",
        cos: "Highlights from his case studies:\n• **theRest (Spain)**: UK and Ireland market-entry plan with a five-year unit-economics model (15.5x LTV/CAC) behind the client's capital-light \"go\" decision.\n• **Primark**: a costed, margin-safe growth plan sizing a 2–3% like-for-like uplift (illustrative), from a 15-store pilot to full rollout.\n• **Exotel**: one sales playbook and one view of the numbers, rolled out across the sales organisation.\n• **Founder**: built and ran a 12-person business and its P&L.\n• **Sales Accelerator Challenge**: won by mapping a deadlocked buying committee and beating a 20% price undercut."
      },
      next: ['ai', 'education', 'contact'] },

    { id: 'awards', label: 'Awards',
      keys: ['award', 'recognition', 'mvp', 'medallion', 'prize', 'honour', 'honor', 'won', 'winner'],
      answer: "Nikhil's awards include the **Medallion of Honour** (Exotel), **Regional MVP** (Salesforce, March 2022), the **Spotlight Award** and **Star of the Quarter** (LeadSquared), and, during his Leeds MBA, the **Sales Accelerator Challenge** and a **Student's Choice Award**.",
      next: ['results', 'education', 'contact'] },

    { id: 'founder', label: 'Founder story',
      keys: ['founder', 'founded', 'cloud kitchen', 'kitchen', 'business owner', 'entrepreneur', 'entrepreneurship', 'own business', 'his business', 'p&l', 'pnl', 'profit and loss', 'ran a business'],
      answer: "In 2019 Nikhil founded a **multi-brand cloud kitchen** in India and grew it from one brand to **five, plus an online supermarket**, from a single site. He hired and ran a **team of 12**, owned the P&L, set prices from labour and overhead analysis and **cut operating costs 20%**. At its peak it served **200+ orders a day**, with £11,000 revenue and £5,000 profit a month.",
      next: ['hospitality', 'leadership', 'experience'] },

    { id: 'hospitality', label: 'Hospitality and retail',
      keys: ['hospitality', 'on trade', 'on-trade', 'bar', 'pub', 'bartender', 'bartending', 'front of house', 'restaurant', 'fmcg', 'drinks', 'retail', 'merchandising', 'merchandiser', 'morrisons', 'nutmeg', 'dee set', 'planogram', 'venue', 'f&b', 'food and beverage', 'tadka', 'food'],
      answer: {
        fmcg: "Nikhil knows the venue and the shop floor:\n• **Nutmeg Merchandiser, Dee Set** (Oct 2026 – now): merchandising Nutmeg clothing in Morrisons to planograms and visual merchandising standards.\n• **Bartender and front of house** in bars, pubs, restaurants and event venues in Leeds and London (2025 – 2026).\n• **Founder** of a five-brand cloud kitchen selling through Swiggy and Zomato.\n• **F&B consultant** to 15 restaurants and food businesses, and **Front Office Manager** across 4–6 outlets of the Tadka Singh restaurant chain.",
        all: "Before SaaS, Nikhil founded a five-brand cloud kitchen and then advised 15 independent restaurants and food businesses on unit economics, menu pricing, operations and delivery. He knows thin-margin operators from the inside, which helps when selling to them."
      },
      next: ['founder', 'results', 'availability'] },

    { id: 'visa', label: 'Right to work',
      keys: ['visa', 'right to work', 'sponsor', 'sponsorship', 'sponsored', 'work permit', 'permit', 'eligible', 'eligibility', 'immigration', 'graduate visa', 'post study', 'work in the uk', 'work in uk', 'legally', 'citizen'],
      answer: "Nikhil has applied for the **UK Graduate visa** and the decision is pending. Once it's granted, he can work full-time in the UK for **two years with no sponsorship needed**. He'll confirm as soon as he hears.",
      next: ['availability', 'contact', 'about'] },

    { id: 'availability', label: 'Availability',
      keys: ['available', 'availability', 'notice', 'notice period', 'start date', 'when can', 'can he start', 'join', 'location', 'located', 'based', 'where', 'london', 'relocate', 'relocation', 'travel', 'remote', 'hybrid', 'office', 'commute'],
      answer: {
        sales: "Nikhil is based in **London** and can start on **one week's notice**. He's open to " + ROLES.sales + ", comfortable with office-based or hybrid work, and happy to travel or relocate.",
        cos: "Nikhil is based in **London** and can start on **one week's notice**. He's open to " + ROLES.cos + ", and comfortable with office-based or hybrid work.",
        fmcg: "Nikhil is based in **London** and can start on **one week's notice**. He's open to " + ROLES.fmcg + ", and happy to travel or relocate."
      },
      next: ['visa', 'roles', 'contact'] },

    { id: 'roles', label: 'Roles he wants',
      keys: ['looking for', 'open to', 'what roles', 'what role', 'what job', 'job search', 'next role', 'target role', 'want to do', 'interested in', 'career goal', 'goals', 'next step', 'next move'],
      answer: {
        sales: "Nikhil is looking for **Account Executive or Account Manager roles in B2B SaaS**, ideally where he can both win new logos and grow accounts, across the UK and EMEA. His strongest ground is fintech, AI and API products, sold to C-level and technical buyers.",
        cos: "Nikhil is looking for a **Chief of Staff, strategy or business operations role** where he can take a leadership team's priorities, turn them into plans and a rhythm everyone can see, and follow through until they land.",
        fmcg: "Nikhil is looking for **On Trade, FMCG, drinks, hospitality or retail sales roles** across the UK, where his new-business record and his time behind the bar and on the shop floor both count."
      },
      next: ['availability', 'visa', 'contact'] },

    { id: 'now', label: 'What he is doing now',
      keys: ['doing now', 'currently', 'current', 'these days', 'at the moment', 'right now', 'present', '~now', '~today'],
      answer: {
        all: "Nikhil has just completed his **MBA (Merit) at Leeds**. Since September 2025 he has advised two start-ups on their go-to-market (one in India, one in Belgium launching in April 2027) and built AI tools, and he's now looking for " + ROLES[profile] + ".",
        fmcg: "Nikhil is working as a **Nutmeg merchandiser with Dee Set at Morrisons**, and advising two start-ups on their go-to-market. He has just completed his MBA (Merit) at Leeds and is looking for " + ROLES.fmcg + "."
      },
      next: ['roles', 'availability', 'contact'] },

    { id: 'skills', label: 'Skills and tools',
      keys: ['skills', 'skill', 'tools', 'tool', 'software', 'stack', 'hubspot', 'crm', 'excel', 'tableau', 'sales navigator', 'zoominfo', 'jira', 'microsoft', 'powerpoint', 'salesforce crm', 'good at', 'certification', 'certificate', 'certified', 'microsoft office specialist'],
      answer: {
        sales: "Selling: new business and account growth, MEDDPICC, discovery, ROI cases, negotiation, trials and proofs of concept, and forecasting. Tools: **Salesforce, HubSpot, LinkedIn Sales Navigator, ZoomInfo, Excel, PowerPoint and Tableau**, plus **Claude and ChatGPT** every day. He's also at home in security, data-protection and GDPR reviews. He holds the **Microsoft Office Specialist: Excel Associate** certification.",
        cos: "Strategy and analysis (market entry, unit economics, business cases), operating rhythm (planning and reviews, dashboards, forecasting, playbooks), people (C-level engagement, coaching, hiring) and AI (Claude Projects, custom GPTs, agents and workflows). Tools: **Excel, PowerPoint, Tableau, Salesforce and Jira**. He holds the **Microsoft Office Specialist: Excel Associate** certification.",
        fmcg: "Selling in the field (new business, account growth and retention, face-to-face selling, negotiation, territory planning), in-store execution (merchandising to planograms, displays, stock and availability) and commercial rigour (ROI and unit economics, menu pricing, Excel reporting, forecasting in **Salesforce** and **HubSpot**). He holds the **Microsoft Office Specialist: Excel Associate** certification."
      },
      next: ['method', 'ai', 'results'] },

    { id: 'why', label: 'Why Nikhil?',
      keys: ['why hire', 'why should', 'why him', 'why nikhil', 'what makes', 'stand out', 'unique', 'different', 'strength', 'strengths', 'best fit', 'fit for', 'convince'],
      answer: {
        sales: "Three things stand out:\n• **Proven numbers**: top 10% of 50 sellers, at 100–141% of quota for eight quarters running.\n• **Hunts and grows**: about 70% of his business was new, and he grew his own accounts 30% with 90%+ renewals.\n• **Builds with AI**: he sells AI and builds his own AI tools, with a check on every output.",
        cos: "Three things stand out:\n• **Has run a P&L**: he founded and ran a 12-person business.\n• **Plans that land**: playbooks, dashboards and review rhythms that teams actually adopted.\n• **Builds the tool**: when a process is slow, he builds the agent or workflow himself.",
        fmcg: "Three things stand out:\n• **Proven numbers**: 100–141% of quota for eight quarters, with 90%+ of accounts retained.\n• **Knows the venue**: bartender and front of house in Leeds and London, cloud-kitchen founder and F&B adviser.\n• **Face to face**: most of his selling has been in person, at customers' sites."
      },
      next: ['results', 'contact', 'visa'] },

    { id: 'writing', label: 'Writing',
      keys: ['writing', 'write', 'writes', 'substack', 'blog', 'essay', 'articles', 'newsletter', 'hungrychef'],
      answer: "Nikhil writes short essays on how people really decide, drawn from selling and everyday life, on his Substack, [Hungrychef](https://hungrychef.substack.com), since July 2026. A good place to start: [The Reason Is Never the Reason](https://hungrychef.substack.com/p/the-reason-is-never-the-reason), on why the objection a buyer gives is rarely the real one.",
      next: ['interests', 'about', 'contact'] },

    { id: 'interests', label: 'Outside work',
      keys: ['hobby', 'hobbies', 'interests', 'fun', 'free time', 'outside work', 'personal', 'scrabble', 'swim', 'swimming', 'swimmer', 'badminton', 'sport', 'volunteer', 'volunteering', 'charity', 'nonprofit'],
      answer: "Outside work, Nikhil is a **national top-10 Scrabble player**, a **state-level swimmer** and a competitive badminton player. He has taught maths and English to children at Divya Deepa Trust and organised nonprofit fundraising events.",
      next: ['writing', 'about', 'contact'] },

    { id: 'languages', label: 'Languages',
      keys: ['language', 'languages', 'english', 'what languages', 'speak english'],
      answer: "Nikhil works fluently in English.",
      next: ['visa', 'availability', 'contact'] },

    { id: 'cv', label: 'Get his CV',
      keys: ['cv', 'resume', 'résumé', 'curriculum vitae', 'download'],
      answer: "Nikhil tailors his CV to each role, so the best way to get it is to email him at " + MAIL + " with the role you have in mind. This site covers his full experience in the meantime.",
      next: ['experience', 'contact', 'results'] },

    { id: 'salary', label: 'Salary',
      keys: ['salary', 'pay', 'compensation', 'ote', 'package', 'expected salary', 'expectations', 'base salary', 'earnings', 'money'],
      answer: "Nikhil is happy to talk about pay once he understands the role and how it's measured. Email him at " + MAIL + ".",
      next: ['availability', 'visa', 'contact'] },

    { id: 'bot', label: 'About this chat',
      keys: ['are you a bot', 'are you ai', 'are you human', 'are you real', 'who are you', 'what are you', 'is this nikhil', 'real person', 'chatbot', 'this chat', 'privacy', 'data'],
      answer: "I'm a simple assistant on Nikhil's site. I answer only from his verified CV facts, and nothing you type is stored or sent anywhere. To talk to Nikhil himself, email " + MAIL + ".",
      next: ['about', 'contact', 'results'] },

    { id: 'contact', label: 'Contact',
      keys: ['contact', 'email', 'e-mail', 'mail', 'reach', 'get in touch', 'linkedin', 'call', 'phone', 'number', 'speak to', 'talk to', 'meet', 'meeting', 'interview', 'hire him', 'hiring', 'connect', 'message him'],
      answer: "The best way to reach Nikhil is email: " + MAIL + ". You can also connect with him on [LinkedIn](" + LINKEDIN + "). For a call, email him and he'll suggest a time.",
      next: ['availability', 'visa', 'about'] },

    { id: 'thanks', label: 'Thanks',
      keys: ['~thanks', '~thank you', '~thank', '~cheers', '~great', '~helpful', '~awesome', '~perfect', '~bye', '~goodbye'],
      answer: "You're welcome! To talk to Nikhil directly, email " + MAIL + "." }
  ];

  var BY_ID = {};
  INTENTS.forEach(function (it) { BY_ID[it.id] = it; });

  var FALLBACK = "I don't have an answer to that one. I can tell you about Nikhil's results, experience, deals, AI work, education or right to work. For anything else, email him at " + MAIL + ".";

  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  var COMPILED = INTENTS.map(function (it) {
    return { id: it.id, rules: it.keys.map(function (k) {
      var weak = k.charAt(0) === '~';
      var key = weak ? k.slice(1) : k;
      return { re: new RegExp('(^|[^a-z0-9])' + esc(key) + '(s|es)?(?![a-z0-9])'), w: weak ? 1 : (key.indexOf(' ') >= 0 ? 3 : 2) };
    }) };
  });

  // Ties go to the more specific intent: general ones (about, experience, greetings) come last.
  var ORDER = ['results', 'exotel', 'deal', 'industries', 'accounts', 'method', 'ai', 'leadership', 'education', 'projects',
    'awards', 'founder', 'hospitality', 'visa', 'availability', 'roles', 'now', 'skills', 'why', 'writing', 'interests',
    'languages', 'cv', 'salary', 'bot', 'contact', 'about', 'experience', 'greet', 'thanks'];
  var BY_RULES = {};
  COMPILED.forEach(function (c) { BY_RULES[c.id] = c; });

  function match(text) {
    var t = ' ' + text.toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, ' ') + ' ';
    var best = null, bestScore = 0;
    ORDER.forEach(function (id) {
      var c = BY_RULES[id], score = 0;
      c.rules.forEach(function (r) { if (r.re.test(t)) score += r.w; });
      if (score > bestScore) { bestScore = score; best = id; }
    });
    return bestScore >= 1 ? best : null;
  }

  // ---------- UI ----------
  var host = document.createElement('div');
  host.id = 'nr-assistant';
  var root = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;

  var css = [
    ':host{position:fixed;right:20px;bottom:20px;z-index:2147483000;font-size:15px;line-height:1.5}',
    '*{box-sizing:border-box;margin:0;padding:0;font-family:inherit}',
    '.wrap{--c-accent:var(--accent,#2b5ce6);--c-on:var(--on-accent,#fff);--c-panel:var(--panel,#fff);--c-ink:var(--ink,#1d2433);--c-muted:var(--muted,#5b6475);--c-stroke:var(--stroke,rgba(0,0,0,.12));--c-bg:var(--bg,#f5f6f8);color:var(--c-ink)}',
    '.launch{display:flex;align-items:center;gap:10px;height:56px;padding:0 20px 0 16px;border:0;border-radius:999px;background:var(--c-accent);color:var(--c-on);font-weight:600;font-size:15px;cursor:pointer;box-shadow:0 10px 30px rgba(0,0,0,.18);transition:transform .2s,box-shadow .2s}',
    '.launch:hover{transform:translateY(-2px);box-shadow:0 14px 36px rgba(0,0,0,.22)}',
    '.launch svg{width:24px;height:24px;flex:none}',
    '.launch:focus-visible,.chip:focus-visible,.send:focus-visible,.close:focus-visible,input:focus-visible,a:focus-visible{outline:3px solid var(--c-accent);outline-offset:2px}',
    '.launch:focus-visible{outline-color:var(--c-ink)}',
    '.panel{position:absolute;right:0;bottom:70px;width:370px;height:min(560px,calc(100vh - 110px));display:flex;flex-direction:column;background:var(--c-panel);border:1px solid var(--c-stroke);border-radius:18px;box-shadow:0 24px 60px rgba(0,0,0,.18);overflow:hidden;opacity:0;transform:translateY(12px) scale(.98);transform-origin:bottom right;pointer-events:none;visibility:hidden;transition:opacity .2s,transform .2s,visibility 0s linear .2s}',
    '.panel.open{opacity:1;transform:none;pointer-events:auto;visibility:visible;transition:opacity .2s,transform .2s}',
    '.head{display:flex;align-items:center;gap:12px;padding:14px 14px 14px 16px;background:var(--c-accent);color:var(--c-on)}',
    '.avatar{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;font-weight:700;font-size:14px;background:rgba(255,255,255,.22);color:var(--c-on);flex:none}',
    '.title{font-weight:700;font-size:15px;line-height:1.2}',
    '.sub{font-size:12.5px;opacity:.9}',
    '.close{margin-left:auto;width:34px;height:34px;border:0;border-radius:50%;background:transparent;color:var(--c-on);font-size:22px;line-height:1;cursor:pointer}',
    '.close:hover{background:rgba(255,255,255,.18)}',
    '.log{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px;background:var(--c-panel)}',
    '.msg{max-width:88%;padding:10px 13px;border-radius:14px;font-size:14.5px;line-height:1.5;word-wrap:break-word}',
    '.bot{align-self:flex-start;background:var(--c-bg);color:var(--c-ink);border:1px solid var(--c-stroke);border-bottom-left-radius:4px}',
    '.user{align-self:flex-end;background:var(--c-accent);color:var(--c-on);border-bottom-right-radius:4px}',
    '.bot a{color:inherit;text-decoration:underline;text-underline-offset:2px;font-weight:600}',
    '.bot ul{margin:6px 0 2px 18px}.bot li{margin:3px 0}',
    '.bot p+p,.bot p+ul,.bot ul+p{margin-top:6px}',
    '.typing{display:inline-flex;gap:4px;align-items:center}.typing i{width:6px;height:6px;border-radius:50%;background:var(--c-muted);opacity:.5;animation:b 1s infinite}.typing i:nth-child(2){animation-delay:.15s}.typing i:nth-child(3){animation-delay:.3s}',
    '@keyframes b{0%,100%{opacity:.25;transform:translateY(0)}50%{opacity:.9;transform:translateY(-2px)}}',
    '.chips{display:flex;flex-wrap:wrap;gap:6px;padding:0 16px 10px;background:var(--c-panel)}',
    '.chip{border:1px solid var(--c-stroke);background:var(--c-panel);color:var(--c-ink);border-radius:999px;padding:6px 12px;font-size:13px;cursor:pointer;transition:border-color .15s,background .15s}',
    '.chip:hover{border-color:var(--c-accent)}',
    'form{display:flex;gap:8px;padding:10px 12px;border-top:1px solid var(--c-stroke);background:var(--c-panel)}',
    'input{flex:1;min-width:0;border:1px solid var(--c-stroke);border-radius:12px;padding:10px 12px;font-size:15px;background:var(--c-panel);color:var(--c-ink)}',
    'input::placeholder{color:var(--c-muted)}',
    '.send{width:44px;border:0;border-radius:12px;background:var(--c-accent);color:var(--c-on);cursor:pointer;display:grid;place-items:center}',
    '.send svg{width:20px;height:20px}',
    '.foot{padding:0 14px 10px;font-size:11.5px;color:var(--c-muted);background:var(--c-panel);text-align:center}',
    '.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}',
    '@media (max-width:640px){:host{right:14px;bottom:14px}.launch{width:56px;padding:0;justify-content:center}.launch .lbl{display:none}.panel{position:fixed;left:10px;right:10px;bottom:80px;width:auto;height:min(72vh,560px)}}',
    '@media (prefers-reduced-motion:reduce){.launch,.panel,.chip{transition:none}.typing i{animation:none}}'
  ].join('\n');

  var ICON_CHAT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1 1 21 12z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/></svg>';
  var ICON_SEND = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  root.innerHTML =
    '<style>' + css + '</style>' +
    '<div class="wrap">' +
      '<div class="panel" role="dialog" aria-modal="false" aria-labelledby="nr-title" id="nr-panel">' +
        '<div class="head"><div class="avatar" aria-hidden="true">NR</div>' +
          '<div><div class="title" id="nr-title">Ask about Nikhil</div><div class="sub">Instant answers from his CV</div></div>' +
          '<button class="close" type="button" aria-label="Close chat">&times;</button></div>' +
        '<div class="log" role="log" aria-live="polite" aria-relevant="additions"></div>' +
        '<div class="chips" aria-label="Suggested questions"></div>' +
        '<form><label class="sr" for="nr-input">Your question</label>' +
          '<input id="nr-input" type="text" autocomplete="off" maxlength="300" placeholder="Ask a question…">' +
          '<button class="send" type="submit" aria-label="Send">' + ICON_SEND + '</button></form>' +
        '<div class="foot">Answers come from Nikhil\'s CV. Nothing you type is stored.</div>' +
      '</div>' +
      '<button class="launch" type="button" aria-expanded="false" aria-controls="nr-panel">' + ICON_CHAT + '<span class="lbl">Ask about Nikhil</span><span class="sr"> (opens chat)</span></button>' +
    '</div>';

  var q = function (sel) { return root.querySelector(sel); };
  var panel = q('.panel'), log = q('.log'), chipsBox = q('.chips'), form = q('form'), input = q('input'), launch = q('.launch'), closeBtn = q('.close');
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var started = false, busy = false;

  // Build rich text safely from our own answer strings: **bold**, [text](https:// or mailto:), "• " list lines.
  function inline(parent, text) {
    var re = /(\*\*[^*]+\*\*|\[[^\]]+\]\((?:https:\/\/|mailto:)[^)\s]+\))/g, last = 0, m;
    while ((m = re.exec(text))) {
      if (m.index > last) parent.appendChild(document.createTextNode(text.slice(last, m.index)));
      var tok = m[0];
      if (tok.charAt(0) === '*') {
        var b = document.createElement('strong'); b.textContent = tok.slice(2, -2); parent.appendChild(b);
      } else {
        var mm = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(tok);
        var a = document.createElement('a'); a.textContent = mm[1]; a.href = mm[2];
        if (mm[2].indexOf('https://') === 0) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
        parent.appendChild(a);
      }
      last = m.index + tok.length;
    }
    if (last < text.length) parent.appendChild(document.createTextNode(text.slice(last)));
  }
  function rich(text) {
    var frag = document.createDocumentFragment(), list = null;
    text.split('\n').forEach(function (line) {
      if (line.indexOf('• ') === 0) {
        if (!list) { list = document.createElement('ul'); frag.appendChild(list); }
        var li = document.createElement('li'); inline(li, line.slice(2)); list.appendChild(li);
      } else {
        list = null;
        var p = document.createElement('p'); inline(p, line); frag.appendChild(p);
      }
    });
    return frag;
  }

  function addMsg(who, content) {
    var el = document.createElement('div');
    el.className = 'msg ' + who;
    if (who === 'user') el.textContent = content; else el.appendChild(rich(content));
    log.appendChild(el);
    // Show the start of a new answer; keep the user's own message at the bottom.
    if (who === 'bot' && content) log.scrollTop = Math.max(0, el.offsetTop - log.offsetTop - 12);
    else log.scrollTop = log.scrollHeight;
    return el;
  }

  function setChips(ids) {
    chipsBox.textContent = '';
    ids.forEach(function (id) {
      var it = BY_ID[id]; if (!it) return;
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'chip'; b.textContent = it.label;
      b.addEventListener('click', function () { ask(it.label, id); });
      chipsBox.appendChild(b);
    });
  }

  function reply(id) {
    var text = id ? pick(BY_ID[id].answer) : FALLBACK;
    var next = (id && BY_ID[id].next) || PROFILES[profile].chips;
    busy = true;
    var dots = addMsg('bot', '');
    dots.setAttribute('aria-hidden', 'true');
    dots.innerHTML = '<span class="typing"><i></i><i></i><i></i></span>';
    setTimeout(function () {
      log.removeChild(dots);
      addMsg('bot', text);
      setChips(next);
      busy = false;
    }, reduced ? 50 : 450);
  }

  function ask(text, id) {
    if (busy) return;
    var clean = String(text).trim().slice(0, 300);
    if (!clean) return;
    addMsg('user', clean);
    reply(id || match(clean));
  }

  function openPanel() {
    panel.classList.add('open');
    launch.setAttribute('aria-expanded', 'true');
    if (!started) {
      started = true;
      addMsg('bot', PROFILES[profile].greeting);
      setChips(PROFILES[profile].chips);
    }
    setTimeout(function () { input.focus(); }, reduced ? 0 : 120);
  }
  function closePanel() {
    panel.classList.remove('open');
    launch.setAttribute('aria-expanded', 'false');
    launch.focus();
  }

  launch.addEventListener('click', function () { panel.classList.contains('open') ? closePanel() : openPanel(); });
  closeBtn.addEventListener('click', closePanel);
  form.addEventListener('submit', function (e) { e.preventDefault(); ask(input.value); input.value = ''; });
  root.addEventListener('keydown', function (e) { if (e.key === 'Escape' && panel.classList.contains('open')) closePanel(); });

  function mount() { document.body.appendChild(host); }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);

  // For testing in the browser console: window.__nrAssistantMatch('your question')
  window.__nrAssistantMatch = match;
})();
