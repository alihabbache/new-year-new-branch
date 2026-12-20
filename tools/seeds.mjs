// Seed patterns for the resolution generator.
// Each entry: [template, {slot: [values...]}]. {slot} placeholders are expanded as a cartesian product.
// Run `node tools/generate.mjs` to rebuild data/*.json.

const platforms = ["Instagram", "LinkedIn", "TikTok", "YouTube", "X", "Facebook", "Pinterest", "Threads"];
export const places = [
  "Lisbon", "Kyoto", "Istanbul", "Cape Town", "Reykjavik", "Marrakech", "Buenos Aires", "Hanoi", "Prague", "Oaxaca",
  "Edinburgh", "Seoul", "Vancouver", "Tbilisi", "Cusco", "Copenhagen", "Petra", "Zanzibar", "Bali", "Santorini",
  "Budapest", "Dubrovnik", "Chiang Mai", "Medellín", "Queenstown", "Florence", "Granada", "Tallinn", "Havana", "Nairobi",
  "Salzburg", "Jaipur", "Lima", "Sydney", "Montreal", "Krakow", "Seville", "Amalfi", "Bergen", "Muscat",
];

export const seeds = {
  growth: [
    ["Read {n} books on {topic} and write a one-paragraph takeaway for each", {
      n: ["6", "12", "18", "24", "36", "52"],
      topic: ["psychology", "philosophy", "history", "biography", "habits", "leadership", "economics", "science", "mindfulness", "creativity", "communication", "Stoicism"],
    }],
    ["Learn {skill} by practising for {t} each week", {
      skill: ["Spanish", "French", "German", "Japanese", "Italian", "Arabic", "Portuguese", "Mandarin", "Korean", "chess", "drawing", "photography", "video editing", "touch typing", "Python", "SQL", "guitar", "piano", "cooking", "calligraphy"],
      t: ["one hour", "90 minutes", "two hours", "three hours"],
    }],
    ["Start each day with {practice} for {t}", {
      practice: ["meditation", "journaling", "stretching", "a gratitude list", "reading", "a planning session", "deep breathing", "a quiet walk", "visualisation", "positive affirmations"],
      t: ["5 minutes", "10 minutes", "15 minutes", "20 minutes", "30 minutes"],
    }],
    ["Finish an online course in {subject} and ship one small project that proves what you learned", {
      subject: ["data analysis", "UX design", "creative writing", "personal finance", "machine learning", "web development", "public speaking", "project management", "graphic design", "negotiation", "critical thinking", "statistics", "economics", "psychology", "astronomy", "music theory", "history", "philosophy", "digital marketing", "cybersecurity", "cloud computing", "storytelling", "nutrition science", "behavioural economics", "design thinking", "product management", "podcasting", "sustainability", "art appreciation", "geography"],
    }],
    ["Write in a journal {freq} and review your entries every {rev}", {
      freq: ["every night", "every morning", "three times a week", "every Sunday", "every day", "twice a week", "after every big decision"],
      rev: ["month", "quarter", "six months", "year"],
    }],
    ["Spend {t} {where} each {period} with no phone, just thinking", {
      t: ["20 minutes", "30 minutes", "an hour"],
      where: ["in nature", "at a café", "on a long walk", "by the water", "in a quiet room", "in a library"],
      period: ["day", "week"],
    }],
    ["Overcome your fear of {fear} by {step}", {
      fear: ["public speaking", "failure", "rejection", "being judged", "networking", "asking for help", "saying no", "starting over", "being seen", "making decisions"],
      step: ["taking one small step every week", "practising in front of a trusted friend", "running a 30-day exposure challenge", "working with a coach", "tracking your progress in a notebook"],
    }],
    ["Build the habit of {habit} for {n} days in a row", {
      habit: ["waking up at the same time", "reading 10 pages", "writing 300 words", "drinking enough water", "tidying for 10 minutes", "walking after lunch", "stretching before bed", "learning one new word", "reviewing your priorities", "going to bed on time", "thanking someone", "doing a short workout", "meditating", "planning tomorrow tonight", "eating a vegetable at every meal", "turning off notifications", "practising an instrument", "sketching something", "calling a loved one", "saving a small amount"],
      n: ["21", "30", "66", "100"],
    }],
    ["Work with a {person} to improve your {area}", {
      person: ["mentor", "coach", "therapist", "accountability partner", "peer group", "teacher"],
      area: ["confidence", "focus", "communication", "emotional intelligence", "decision-making", "productivity", "leadership", "creativity", "resilience", "time management", "boundaries", "self-discipline", "mindset", "career direction"],
    }],
    ["Say no to {thing} so you can protect time for what matters", {
      thing: ["meetings without an agenda", "endless doom-scrolling", "obligations you resent", "people-pleasing", "late-night work emails", "gossip", "perfectionism", "comparison with others", "unnecessary commitments", "multitasking", "low-value favours", "mindless snacking", "negative self-talk", "events you dread", "cluttered calendars", "procrastination", "chasing every trend", "toxic group chats", "doing everything yourself", "overspending to impress"],
    }],
    ["Learn to {skill}", {
      skill: ["swim confidently", "juggle three balls", "cook five signature dishes", "change a tyre", "read a balance sheet", "touch-type at 60 words per minute", "play chess well", "speak in front of a crowd", "meditate for 20 minutes without fidgeting", "sew a button and hem trousers", "give first aid", "navigate with a map and compass", "write clearly and concisely", "negotiate calmly", "draw a portrait", "play a song on the guitar", "bake sourdough bread", "ride a bike with no hands", "do a handstand", "tie ten useful knots", "speed-read effectively", "take better photographs", "grow your own herbs", "fix a leaking tap", "sing in tune", "dance salsa", "edit a short video", "build a simple website", "use a spreadsheet like a pro", "make a budget that works", "listen without interrupting", "forgive faster", "ask better questions", "tell a great story", "sketch quickly", "code a small app", "play the ukulele", "do basic car maintenance", "brew great coffee", "paddle a kayak"],
    }],
    ["Memorise {n} {things}", {
      n: ["10", "20", "30", "50", "100"],
      things: ["inspiring quotes", "capital cities", "common plants", "star constellations", "keyboard shortcuts", "useful phrases in a new language", "historical dates that shaped the world", "vocabulary words"],
    }],
    ["Practise {soft} deliberately by {method}", {
      soft: ["active listening", "patience", "empathy", "gratitude", "humility", "assertiveness", "focus", "emotional regulation", "curiosity", "forgiveness", "discipline", "resilience"],
      method: ["pausing before every reply", "reflecting each evening", "asking for honest feedback monthly", "setting a weekly challenge", "reading one article about it each week", "practising with a friend"],
    }],
    ["Attend {n} {events} to meet people beyond your usual circle", {
      n: ["4", "6", "8", "12", "24"],
      events: ["workshops", "meetups", "lectures", "conferences", "classes", "community events", "volunteer days"],
    }],
    ["Complete a {n}-day {challenge} challenge and share what you learned", {
      n: ["7", "14", "21", "30", "60", "90"],
      challenge: ["no-complaining", "gratitude", "early-rising", "cold-shower", "reading", "writing", "no-sugar", "no-social-media", "creativity", "kindness"],
    }],
    ["Set aside {t} on {when} to plan, review and adjust your goals", {
      t: ["30 minutes", "an hour", "90 minutes", "two hours"],
      when: ["Sunday evenings", "Friday afternoons", "Monday mornings", "the first day of each month", "the last day of each month", "weekends"],
    }],
    ["Become a better {role} by {action}", {
      role: ["listener", "speaker", "writer", "thinker", "learner", "leader", "friend", "decision-maker"],
      action: ["seeking feedback every month", "studying people you admire", "practising daily", "teaching what you learn", "recording and reviewing yourself", "reading widely"],
    }],
    ["Cap {distraction} at {t} a day", {
      distraction: ["news", "streaming", "gaming", "social scrolling", "email checking", "online shopping"],
      t: ["15 minutes", "30 minutes", "45 minutes", "one hour", "90 minutes"],
    }],
    ["Write a personal mission statement and revisit it every {rev}", { rev: ["month", "quarter", "six months", "year"] }],
    ["Take a {n}-minute {break} break every {gap} to protect your focus and energy", {
      n: ["5", "10", "15"],
      break: ["walking", "stretching", "breathing", "tea", "screen-free", "tidying"],
      gap: ["hour", "90 minutes", "two hours", "morning and afternoon"],
    }],
    ["Ask {who} for honest feedback on your {trait} and act on it within {t}", {
      who: ["a mentor", "a close friend", "a colleague", "your manager", "your partner", "a coach"],
      trait: ["communication", "leadership", "listening", "reliability", "creativity", "work habits"],
      t: ["a week", "two weeks", "a month"],
    }],
    ["Visit {n} {venue} you have never been to in your own area", {
      n: ["5", "10", "12", "20"],
      venue: ["museums", "galleries", "parks", "libraries", "historic sites", "local shops", "viewpoints", "theatres"],
    }],
  ],

  business: [
    ["Launch {thing} by the end of {when} and win your first {n} paying customers", {
      thing: ["a side business", "a newsletter", "a podcast", "a YouTube channel", "an online course", "a freelance practice", "a consulting service", "a niche blog", "a digital product", "a community"],
      when: ["Q1", "Q2", "Q3", "Q4"],
      n: ["5", "10", "25", "50", "100"],
    }],
    ["Publish {content} every {period} for {m} months to build your audience", {
      content: ["one article", "two articles", "three articles", "one video", "two videos", "three videos", "one podcast episode", "two podcast episodes", "one newsletter", "two newsletters", "one case study", "one LinkedIn post", "three LinkedIn posts", "five short posts"],
      period: ["week", "fortnight"],
      m: ["3", "6", "9", "12"],
    }],
    ["Grow your {metric} by {pct}% before {when}", {
      metric: ["monthly revenue", "email list", "professional network", "audience", "recurring customers", "client base", "profit margin", "referral pipeline"],
      pct: ["10", "20", "25", "30", "50", "100"],
      when: ["mid-year", "the end of Q2", "the end of Q3", "year end"],
    }],
    ["Master {skill} and use it to {outcome}", {
      skill: ["negotiation", "public speaking", "sales", "copywriting", "project management", "data analysis", "product strategy", "financial modelling", "SEO", "AI tools", "UX research", "storytelling", "delegation", "hiring", "time management"],
      outcome: ["win a promotion", "land a bigger client", "lead a major project", "double your output", "start a business", "raise your rates"],
    }],
    ["Make the case for {ask} using {evidence}", {
      ask: ["a promotion", "a raise", "a bigger scope", "a new title", "a stretch assignment", "an executive sponsor"],
      evidence: ["documented wins", "peer testimonials", "measurable results", "a 90-day plan", "market salary data", "client feedback"],
    }],
    ["Meet {n} new {people} each {period} and follow up within 48 hours", {
      n: ["2", "3", "4", "5"],
      people: ["founders", "mentors", "industry peers", "potential clients", "investors", "hiring managers", "engineers", "designers"],
      period: ["week", "month"],
    }],
    ["Read or listen to {n} books on {topic} and apply one idea from each", {
      n: ["6", "12", "24"],
      topic: ["entrepreneurship", "leadership", "marketing", "sales", "negotiation", "strategy", "product management", "startups", "management", "innovation", "finance for founders", "branding"],
    }],
    ["Earn a {cert} certification to {reason}", {
      cert: ["project management", "cloud architecture", "data analytics", "cybersecurity", "digital marketing", "agile", "financial analysis", "UX design", "AI and machine learning", "product management", "HR", "supply chain"],
      reason: ["stand out", "switch careers", "command a higher salary", "lead bigger projects", "build credibility", "support your next promotion"],
    }],
    ["Automate {task} so you reclaim {t} every {period}", {
      task: ["invoicing", "reporting", "email sorting", "scheduling", "social posting", "onboarding", "lead follow-ups", "data entry", "expense tracking", "meeting notes"],
      t: ["2 hours", "3 hours", "5 hours", "10 hours"],
      period: ["week", "month"],
    }],
    ["Build a {asset} that showcases your best work and update it every {rev}", {
      asset: ["portfolio", "personal website", "case-study library", "professional brand", "speaker reel", "GitHub profile", "LinkedIn presence", "client testimonial page"],
      rev: ["month", "quarter", "six months", "year"],
    }],
    ["Run a {n}-day {sprint} sprint to validate {idea}", {
      n: ["7", "14", "30", "60", "90"],
      sprint: ["customer-discovery", "prototype", "landing-page", "pre-sale", "pilot", "pricing"],
      idea: ["your business idea", "a new product", "a new service", "a new market"],
    }],
    ["Delegate {thing} so you can focus on {focus}", {
      thing: ["admin work", "bookkeeping", "scheduling", "routine customer replies", "social media posting", "research tasks", "repetitive reporting", "design tweaks"],
      focus: ["strategy", "your best clients", "product quality", "sales", "hiring", "partnerships", "creative work", "long-term growth"],
    }],
    ["Hold a {freq} review of {scope} and adjust course", {
      freq: ["weekly", "monthly", "quarterly"],
      scope: ["your goals", "your key numbers", "your priorities", "your pipeline", "your cash flow", "your customer feedback", "your time use", "your team's workload"],
    }],
    ["Mentor {n} {people} this year to sharpen your own leadership", {
      n: ["2", "3", "5"],
      people: ["juniors", "students", "new hires", "aspiring founders", "career-changers", "interns"],
    }],
    ["Speak at {n} {events} to build your authority", {
      n: ["2", "3", "4", "6", "12"],
      events: ["conferences", "meetups", "webinars", "panels", "podcasts", "workshops", "company all-hands", "local events"],
    }],
  ],

  wealth: [
    ["Save {pct}% of every {income} and move it automatically into {where}", {
      pct: ["10", "15", "20", "25", "30", "40", "50"],
      income: ["paycheque", "invoice", "bonus", "side-income payment"],
      where: ["a savings account", "an index fund", "an emergency fund", "a high-yield account", "a retirement account", "a sinking fund"],
    }],
    ["Build an emergency fund covering {n} months of expenses by {when} with {method}", {
      n: ["3", "4", "6", "9", "12"],
      when: ["March", "June", "September", "December"],
      method: ["automatic transfers", "a no-spend challenge", "side income", "proceeds from selling unused items", "a tax refund", "budget cuts"],
    }],
    ["Pay off your {debt} by {by} using the {method}", {
      debt: ["credit card", "car loan", "student loan", "personal loan", "overdraft", "store card", "mortgage", "family loan"],
      by: ["June", "September", "December", "the 18-month mark"],
      method: ["debt snowball", "debt avalanche", "50/30/20 budget", "zero-based budget", "cash-envelope system"],
    }],
    ["Invest ${amt} every month in {vehicle} for the long term and check it no more than {freq}", {
      amt: ["50", "100", "200", "250", "500", "1,000"],
      vehicle: ["a low-cost index fund", "a diversified ETF", "a retirement account", "a dividend portfolio", "a global equity fund", "a bond fund"],
      freq: ["once a month", "once a quarter", "twice a year"],
    }],
    ["Track your spending {freq} with {tool} and cut {n} unnecessary {sub}", {
      freq: ["daily", "weekly"],
      tool: ["a spreadsheet", "a budgeting app", "a notebook", "your bank's categories", "cash envelopes"],
      n: ["3", "5", "10"],
      sub: ["subscriptions", "impulse purchases", "takeaway orders", "fees", "bills"],
    }],
    ["Read {n} books about {topic} and apply one idea from each", {
      n: ["3", "6", "12"],
      topic: ["investing", "personal finance", "money psychology", "real estate", "entrepreneurship", "retirement planning", "tax efficiency", "financial independence"],
    }],
    ["Earn an extra ${amt} a month from {src}", {
      amt: ["200", "500", "1,000", "2,000", "3,000"],
      src: ["freelancing", "dividend investing", "renting a spare room", "a digital product", "affiliate marketing", "consulting", "an online course", "selling crafts online", "a rental property", "tutoring"],
    }],
    ["Review your {doc} every {rev} and update it", {
      doc: ["budget", "insurance coverage", "investment portfolio", "net worth", "will", "retirement plan", "credit report", "subscriptions", "tax situation", "beneficiaries"],
      rev: ["quarter", "six months", "year"],
    }],
    ["Complete a {n}-day no-spend challenge on {cat}", {
      n: ["7", "14", "21", "30", "60"],
      cat: ["takeaways", "clothes", "coffee shops", "online shopping", "entertainment", "gadgets", "impulse buys", "snacks", "subscriptions"],
    }],
    ["Negotiate {bill} and save at least ${amt} a year", {
      bill: ["your phone plan", "your internet bill", "insurance premiums", "your rent", "your energy bills", "bank fees", "your credit-card rate", "your car insurance"],
      amt: ["100", "200", "300", "500", "1,000"],
    }],
    ["Increase your income by {pct}% through {method}", {
      pct: ["10", "15", "20", "30", "50"],
      method: ["a raise", "a new job", "freelance work", "upskilling", "a promotion", "a side business", "higher rates", "a certification", "extra shifts"],
    }],
    ["Max out your {acct} contribution before {when}", {
      acct: ["pension", "retirement account", "tax-advantaged savings", "health savings account", "ISA", "employer match", "children's education fund"],
      when: ["June", "September", "December", "the tax deadline"],
    }],
    ["Learn {topic} well enough to explain it to a friend", {
      topic: ["compound interest", "index funds", "diversification", "inflation", "tax brackets", "credit scores", "bonds", "ETFs", "dollar-cost averaging", "asset allocation", "real estate investing", "risk tolerance", "net worth", "emergency funds", "retirement accounts", "mortgages", "insurance basics", "budgeting", "financial independence", "passive income"],
    }],
    ["Set a goal to {goal} and track it on a {tool} every {freq}", {
      goal: ["save a house deposit", "build a six-month emergency fund", "become debt-free", "fund a holiday in cash", "buy a car without borrowing", "start investing", "reach your first $10,000 invested", "build a college fund", "pay off your mortgage early", "double your savings"],
      tool: ["dashboard", "spreadsheet", "vision board", "wall chart"],
      freq: ["week", "month"],
    }],
    ["Automate your {thing} {when} so good habits happen without willpower", {
      thing: ["savings", "investments", "bill payments", "debt repayments", "charity giving", "retirement contributions", "sinking funds", "rent"],
      when: ["on payday", "on the 1st", "every Friday", "the day after payday"],
    }],
  ],

  health: [
    ["Walk {n} steps every day for {m} months, tracked with {tool}", {
      n: ["6,000", "7,500", "8,000", "10,000", "12,000"],
      m: ["3", "6", "9", "12"],
      tool: ["a smartwatch", "your phone", "a pedometer", "a wall chart", "a habit app"],
    }],
    ["Work out {n} times a week for {t} minutes with a focus on {focus}", {
      n: ["2", "3", "4", "5"],
      t: ["20", "30", "45", "60"],
      focus: ["strength", "mobility", "cardio", "core", "flexibility", "balance", "endurance", "posture"],
    }],
    ["Train for and complete a {event} by the end of {when}, together with {ally}", {
      event: ["5K", "10K", "half marathon", "marathon", "sprint triathlon", "cycling century", "obstacle race", "charity walk", "swim race", "trail run"],
      when: ["spring", "summer", "autumn", "the year"],
      ally: ["a friend", "a running club", "a coach", "your partner", "your team", "a training plan"],
    }],
    ["Learn to play {instrument} well enough to perform {what}", {
      instrument: ["the guitar", "the piano", "the ukulele", "the violin", "the drums", "the saxophone", "the bass", "the flute", "the cello", "the harmonica"],
      what: ["one full song", "for friends", "at an open mic", "for your family", "a short recital", "a duet"],
    }],
    ["Sleep {n} hours a night by {habit}", {
      n: ["7", "7.5", "8"],
      habit: ["switching off screens an hour earlier", "keeping a fixed bedtime", "banning caffeine after noon", "keeping the bedroom cool and dark", "winding down with a book", "being in bed by 10:30 pm", "tracking your sleep", "stopping work by 8 pm"],
    }],
    ["Cook {n} healthy meals at home every week featuring {food}, planned every {day}", {
      n: ["3", "4", "5", "6", "7"],
      food: ["vegetables", "lean protein", "whole grains", "legumes", "fish", "fruit", "fermented foods", "leafy greens", "nuts and seeds", "fresh herbs"],
      day: ["Sunday", "Saturday", "Friday"],
    }],
    ["Take up {hobby} and complete {n} projects by year end", {
      hobby: ["painting", "pottery", "woodworking", "knitting", "gardening", "photography", "baking", "ceramics", "calligraphy", "sketching", "birdwatching", "sewing", "poetry writing", "fishing", "origami", "candle making", "model building", "embroidery", "leatherwork", "flower arranging", "podcasting", "film-making", "journaling", "board-game design", "cooking"],
      n: ["2", "3", "4", "6", "12"],
    }],
    ["Try {n} new {activity} to find a way of moving you really love", {
      n: ["3", "5", "6", "10", "12"],
      activity: ["sports", "fitness classes", "outdoor activities", "dance styles", "martial arts", "water sports", "yoga styles"],
    }],
    ["Book a {check} check-up {when} and follow through on every recommendation", {
      check: ["dental", "eye", "annual physical", "skin", "blood-pressure", "blood-test", "hearing", "mental-health", "cholesterol", "vaccination"],
      when: ["in January", "before March", "before summer", "in the first quarter"],
    }],
    ["Practise {mind} for {t} on {days} days a week", {
      mind: ["meditation", "breathwork", "yoga", "tai chi", "mindful walking", "journaling", "body scans", "a gratitude practice"],
      t: ["5 minutes", "10 minutes", "15 minutes", "20 minutes"],
      days: ["3", "4", "5", "7"],
    }],
    ["Spend {t} outdoors every {period}, {where}", {
      t: ["30 minutes", "an hour", "two hours"],
      period: ["day", "week"],
      where: ["walking in a park", "exploring a new trail", "gardening", "sitting by the water", "cycling", "watching the sunset"],
    }],
    ["Build up to {n} {exercise} in a row by {when}", {
      n: ["10", "20", "30", "40", "50"],
      exercise: ["push-ups", "squats", "lunges", "sit-ups", "burpees", "bodyweight rows"],
      when: ["June", "September", "December"],
    }],
    ["Complete a {n}-day {challenge} challenge", {
      n: ["7", "14", "21", "30", "60", "75", "100"],
      challenge: ["yoga", "stretching", "running-streak", "hydration", "plank", "walking", "cold-shower", "meditation", "sugar-free", "mobility"],
    }],
    ["Join a {group} and show up every {period}", {
      group: ["hiking group", "cycling club", "choir", "dance class", "climbing gym", "community orchestra", "art class", "chess club", "swim squad", "photography club", "running club", "yoga studio"],
      period: ["week", "fortnight", "month"],
    }],
    ["Reduce screen time to {n} hours a day by {method}", {
      n: ["2", "3", "4"],
      method: ["using app limits", "leaving your phone outside the bedroom", "switching to greyscale", "scheduling offline evenings", "deleting distracting apps", "charging devices in another room"],
    }],
  ],

  home: [
    ["Declutter {n} items from your {space} every {period}", {
      n: ["5", "10", "20"],
      space: ["wardrobe", "kitchen cupboards", "garage shelves", "drawers", "bookshelf", "attic boxes", "bathroom cabinet", "desk", "toy box", "pantry", "shoe rack", "cellar"],
      period: ["week", "fortnight", "month"],
    }],
    ["Plan a {kind} outing with {who} every {period}", {
      kind: ["screen-free", "home-cooked", "adventurous", "outdoor", "cultural", "budget-friendly", "surprise", "creative"],
      who: ["your partner", "your spouse", "your best friend", "your sibling", "a parent", "a grandparent", "your children"],
      period: ["week", "two weeks", "month"],
    }],
    ["Call or visit {who} at least {freq} and ask {q}", {
      who: ["your parents", "your grandparents", "your siblings", "an old friend", "a mentor", "a cousin", "a neighbour", "a friend you've lost touch with"],
      freq: ["every week", "every two weeks", "every month", "once a quarter"],
      q: ["about their childhood", "for their best advice", "what they're proud of", "about their dreams", "how you can help", "them to share a family recipe"],
    }],
    ["Volunteer {t} {freq} with {org}", {
      t: ["two hours", "half a day", "one day"],
      freq: ["every week", "every month", "every quarter"],
      org: ["a food bank", "an animal shelter", "a local school", "a community garden", "a homeless shelter", "a hospital", "a literacy programme", "a youth club", "a river clean-up", "an elder-care home"],
    }],
    ["Donate {pct}% of your income to {cause}, {how}", {
      pct: ["1", "2", "3", "5", "10"],
      cause: ["a cause you care about", "local charities", "education", "clean water", "refugee support", "environmental protection", "children's health", "animal welfare", "food security", "disaster relief"],
      how: ["as a monthly standing order", "split across three charities", "after researching their impact", "as a family decision", "matched by your employer"],
    }],
    ["Hold a family {ritual} every {period}, {twist}", {
      ritual: ["dinner", "game night", "movie night", "walk", "cooking session", "story hour", "picnic", "tech-free evening", "DIY project", "photo-sharing evening"],
      period: ["week", "fortnight", "month"],
      twist: ["with phones left at the door", "letting a different person choose each time", "with a new recipe every time", "photographed for a family album", "with an old family favourite"],
    }],
    ["Write a heartfelt {note} to {who} every {period}", {
      note: ["letter", "thank-you note", "postcard", "message", "card"],
      who: ["a friend", "a family member", "a colleague", "a teacher", "a neighbour", "someone who inspired you"],
      period: ["week", "month", "quarter"],
    }],
    ["Improve your home by {project} by the end of {when}, with {helper}", {
      project: ["repainting the living room", "building a reading nook", "creating a herb garden", "fixing every leaky tap", "organising the garage", "upgrading your insulation", "planting a vegetable bed", "setting up a home office", "installing better lighting", "creating a tidy entryway", "decorating the bedroom", "learning basic DIY"],
      when: ["spring", "summer", "autumn", "winter"],
      helper: ["help from a friend", "a weekend challenge", "your kids", "your partner", "a good tutorial", "a local expert"],
    }],
    ["Learn to cook {n} {cuisine} dishes to share with {who}", {
      n: ["3", "5", "10", "12"],
      cuisine: ["Italian", "Thai", "Indian", "Mexican", "Japanese", "Lebanese", "Moroccan", "Greek", "French", "Ethiopian", "Korean", "Turkish"],
      who: ["family", "friends", "neighbours", "your partner", "your colleagues"],
    }],
    ["Practise {skill} in your relationships by {method}", {
      skill: ["active listening", "patience", "forgiveness", "gratitude", "honesty", "empathy", "appreciation", "healthy boundaries"],
      method: ["asking one thoughtful question a day", "putting your phone away during conversations", "saying thank you daily", "apologising quickly", "expressing appreciation weekly", "resolving conflicts calmly"],
    }],
    ["Spend {n} minutes of undistracted time with {who} every day", {
      n: ["5", "10", "15", "20", "30"],
      who: ["your partner", "your children", "your parents", "your housemate", "your best friend", "your family"],
    }],
    ["Do {n} random acts of kindness each {period}, such as {act}", {
      n: ["2", "3", "5", "7"],
      period: ["day", "week", "month"],
      act: ["paying for a stranger's coffee", "leaving a kind note", "helping with groceries", "giving a sincere compliment", "checking on a neighbour", "leaving a generous tip", "sharing a meal", "offering your seat"],
    }],
    ["Host {n} {gatherings} at home this year for {who}", {
      n: ["3", "4", "6", "12"],
      gatherings: ["dinners", "game nights", "barbecues", "brunches", "movie nights", "potlucks", "book clubs"],
      who: ["friends", "neighbours", "family", "colleagues", "new acquaintances"],
    }],
    ["Cut your household {waste} by {pct}% by {method}", {
      waste: ["food waste", "plastic use", "energy use", "water use", "clutter", "overspending"],
      pct: ["10", "20", "30", "50"],
      method: ["planning meals", "composting", "buying second-hand first", "fixing before replacing", "tracking usage monthly", "switching to reusables"],
    }],
  ],

  social: [
    ["Post {n} times a week on {platform} for {m} months to build a consistent presence", {
      n: ["2", "3", "4", "5", "7"],
      platform: platforms,
      m: ["3", "6", "12"],
    }],
    ["Grow your {platform} audience by {pct}% by sharing {content}", {
      platform: platforms,
      pct: ["10", "25", "50", "100"],
      content: ["useful tips", "behind-the-scenes stories", "case studies", "personal lessons", "short tutorials", "customer stories", "industry news with your own take", "before-and-after results"],
    }],
    ["Define your content pillars and plan {n} weeks of content in advance using {tool}", {
      n: ["2", "4", "6", "8", "12"],
      tool: ["a content calendar", "a spreadsheet", "Notion", "a scheduling tool", "a simple notebook", "Trello"],
    }],
    ["Limit social media to {t} a day by {method}", {
      t: ["20 minutes", "30 minutes", "45 minutes", "one hour", "90 minutes"],
      method: ["setting app timers", "moving apps off your home screen", "scheduling two check-in windows", "using a website blocker", "switching to greyscale", "logging out after every session", "keeping your phone out of the bedroom", "unfollowing accounts that drain you"],
    }],
    ["Take a {n}-day social media detox {when} and replace it with {activity}", {
      n: ["3", "7", "14", "30"],
      when: ["each quarter", "in January", "over the summer", "during a holiday", "once a year"],
      activity: ["reading", "walking", "calling friends", "a hobby", "learning a skill", "cooking"],
    }],
    ["Unfollow {n} accounts that make you feel worse and follow {m} that inspire you every {period}", {
      n: ["10", "25", "50", "100"],
      m: ["10", "25", "50"],
      period: ["quarter", "six months", "year"],
    }],
    ["Comment meaningfully on {n} posts a day in your {niche} for {m} weeks", {
      n: ["3", "5", "10"],
      niche: ["industry", "community", "field", "local area", "hobby", "profession"],
      m: ["4", "8", "12"],
    }],
    ["Create a {format} series on {topic} and publish {n} episodes", {
      format: ["short-video", "carousel", "newsletter", "live-stream", "podcast", "thread", "story", "reel"],
      topic: ["your career lessons", "a skill you're learning", "your hobby", "your industry", "travel tips", "healthy living", "money habits", "productivity"],
      n: ["6", "10", "12", "20", "52"],
    }],
    ["Collaborate with {n} creators or brands in your niche to {goal}", {
      n: ["2", "3", "5", "10"],
      goal: ["cross-promote", "co-create content", "host a live session", "share audiences", "run a giveaway", "launch a joint product", "run a challenge"],
    }],
    ["Learn {skill} to level up your social content by {method}", {
      skill: ["video editing", "copywriting", "photography", "graphic design", "storytelling", "short-form scripting", "analytics", "writing hooks", "thumbnail design", "SEO for social", "live streaming", "audio editing"],
      method: ["taking a course", "studying creators you admire", "practising daily", "setting a weekly challenge", "getting feedback from peers"],
    }],
    ["Review your {metric} every {period} and double down on what works", {
      metric: ["engagement rate", "follower growth", "best-performing posts", "audience demographics", "reach", "saves and shares", "click-throughs", "watch time"],
      period: ["week", "two weeks", "month"],
    }],
    ["Build an email list of {n} subscribers from your social audience by offering {lead}", {
      n: ["100", "250", "500", "1,000", "2,500", "5,000", "10,000"],
      lead: ["a free guide", "a checklist", "a mini-course", "a template", "a newsletter", "a weekly tip", "a community invite"],
    }],
    ["Share {n} positive {thing} online each {period}", {
      n: ["2", "3", "5", "10"],
      thing: ["posts", "comments", "shout-outs", "recommendations", "thank-yous", "words of encouragement"],
      period: ["day", "week", "month"],
    }],
    ["Protect your privacy by {action} every {period}", {
      action: ["reviewing your privacy settings", "auditing connected apps", "changing weak passwords", "checking two-factor authentication", "clearing old posts", "checking who can tag you", "removing old accounts", "reviewing location sharing"],
      period: ["month", "quarter", "six months", "year"],
    }],
    ["Go live on {platform} {n} times to {goal}", {
      platform: platforms,
      n: ["3", "6", "12", "24"],
      goal: ["answer audience questions", "teach something", "share a behind-the-scenes look", "interview a guest", "announce a launch", "celebrate a milestone", "run a Q&A"],
    }],
  ],

  travel: [
    ["Explore {place} for {n} days and {do}", {
      place: places,
      n: ["3", "5", "7", "10", "14"],
      do: ["taste the local street food", "walk the old town", "learn one local custom", "learn ten local phrases", "hike a landmark trail", "visit a local market", "stay with a local host", "take one scenic train journey"],
    }],
    ["Take a {n}-day road trip through {region}", {
      n: ["3", "5", "7", "10"],
      region: ["your home region", "the coast", "mountain valleys", "national parks", "historic towns", "wine country", "the countryside", "a neighbouring country", "lake country", "the desert"],
    }],
    ["Visit {n} {sites} and learn the story behind each", {
      n: ["3", "5", "7", "10", "12"],
      sites: ["UNESCO World Heritage Sites", "national parks", "historic castles", "museums", "ancient ruins", "lighthouses", "botanical gardens", "waterfalls", "markets", "cathedrals", "mosques", "temples"],
    }],
    ["Travel on a budget of ${amt} by {method}", {
      amt: ["500", "1,000", "1,500", "2,000", "3,000"],
      method: ["booking flights early", "using points and miles", "staying in hostels", "house-sitting", "travelling off-season", "taking night trains", "cooking some meals", "joining free walking tours"],
    }],
    ["Learn {n} phrases in {language} before your next trip and use them {where}", {
      n: ["10", "20", "50"],
      language: ["Spanish", "French", "Italian", "Japanese", "Portuguese", "Arabic", "German", "Greek", "Turkish", "Thai", "Korean", "Mandarin"],
      where: ["with locals", "in restaurants", "at markets", "on public transport", "with your hosts"],
    }],
    ["Try {n} local {foods} from {region}", {
      n: ["5", "10", "15", "20"],
      foods: ["dishes", "street foods", "desserts", "drinks", "cheeses", "breads", "soups", "spices"],
      region: ["Southeast Asia", "the Mediterranean", "South America", "East Africa", "Eastern Europe", "the Middle East", "South Asia", "Central America", "the Caucasus", "Scandinavia"],
    }],
    ["Try {activity} at least once {when}", {
      activity: ["scuba diving", "snorkelling", "a hot-air balloon ride", "paragliding", "sailing", "surfing", "zip-lining", "kayaking", "multi-day trekking", "a safari", "stargazing", "camping under the stars", "dog sledding", "cave exploring", "a cycling tour", "whale watching", "a cooking class", "a pottery class", "a dance class", "rock climbing", "white-water rafting", "horse riding", "a hot-spring soak", "a night market food tour", "foraging", "bird watching", "a sunrise hike", "ice skating", "fishing with locals", "a local festival"],
      when: ["on a coast", "in the mountains", "in a new country", "on a weekend away", "on your birthday trip", "with friends"],
    }],
    ["Take a {n}-day {kind} getaway to {purpose}", {
      n: ["2", "3", "4", "5"],
      kind: ["solo", "couple's", "family", "friends'", "nature", "cultural", "wellness", "city"],
      purpose: ["recharge", "celebrate", "explore", "reconnect", "reflect", "try something new"],
    }],
    ["Be a tourist in your own {area}: visit {n} {places} you've always ignored", {
      area: ["city", "region", "country", "neighbourhood"],
      n: ["5", "10", "12", "20", "52"],
      places: ["museums", "parks", "restaurants", "trails", "galleries", "markets", "historic sites", "festivals"],
    }],
    ["Plan a bucket-list trip to see {wonder} and save ${amt} a month for it", {
      wonder: ["the northern lights", "Machu Picchu", "the Great Wall", "Petra", "the Taj Mahal", "the Grand Canyon", "Santorini", "Iceland's waterfalls", "Kyoto in cherry-blossom season", "the Serengeti migration", "the Amalfi coast", "Angkor Wat", "Patagonia", "Lake Bled", "the Dolomites", "Cappadocia", "Marrakech's medina", "the Cinque Terre", "Banff", "the Galápagos", "Bali's rice terraces", "Norway's fjords", "the Scottish Highlands", "Venice", "Istanbul", "the pyramids of Giza", "Ha Long Bay", "the Faroe Islands", "Fiordland", "Wadi Rum"],
      amt: ["50", "100", "200", "300", "500"],
    }],
    ["Document your travels by {method} across {n} destinations and share it with {who}", {
      method: ["keeping a travel journal", "sketching one scene a day", "making a photo book", "writing a blog", "filming a short film", "collecting a postcard from each place", "recording sounds", "drawing a map of every place visited"],
      n: ["3", "5", "8", "10", "12"],
      who: ["family", "friends", "your followers", "your future self", "a local community"],
    }],
    ["Travel more sustainably by {action} on {n} trips", {
      action: ["choosing the train over a short flight", "staying in eco-lodges", "packing light", "carrying a reusable bottle", "hiring local guides", "avoiding single-use plastic", "visiting off-peak", "shopping from local artisans", "respecting wildlife", "leaving no trace"],
      n: ["2", "3", "4", "5"],
    }],
    ["Meet {n} {people} while travelling and learn {what} from them", {
      n: ["5", "10", "20"],
      people: ["locals", "fellow travellers", "artisans", "local chefs", "guides", "hosts", "students"],
      what: ["their story", "a local tradition", "a recipe", "a hidden gem", "a life lesson", "their favourite place"],
    }],
    ["Take {n} {transport} journeys purely for the joy of the route", {
      n: ["2", "3", "5"],
      transport: ["sleeper-train", "ferry", "scenic railway", "cycling", "cable-car", "coastal-road", "mountain-pass", "river-boat"],
    }],
  ],
};

export const categories = [
  { id: "growth", name: "Personal Growth", desc: "Habits, learning, mindset" },
  { id: "business", name: "Business & Aspiration", desc: "Career, startups, leadership" },
  { id: "wealth", name: "Wealth & Finance", desc: "Saving, investing, debt-free" },
  { id: "health", name: "Health, Fitness & Passions", desc: "Body, mind, hobbies" },
  { id: "home", name: "Home, Relationships & Charity", desc: "Family, friends, giving back" },
  { id: "social", name: "Social Media", desc: "Audience, content, balance" },
  { id: "travel", name: "Travel & Discovery", desc: "Trips, cultures, adventures" },
];
