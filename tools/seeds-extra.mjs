// Additional resolution patterns (same format as seeds.mjs) that lift the library from 7,000 to 10,000 ideas.
import { places } from "./seeds.mjs";

const platforms5 = ["Instagram", "LinkedIn", "TikTok", "YouTube", "X"];
const countries = [
  "Japan", "Portugal", "Vietnam", "Morocco", "Peru", "Norway", "New Zealand", "Greece", "Croatia", "Mexico",
  "Chile", "Jordan", "Kenya", "Tanzania", "India", "Sri Lanka", "Georgia", "Slovenia", "Iceland", "Ireland",
  "Scotland", "Colombia", "Costa Rica", "Cuba", "Thailand", "Cambodia", "Indonesia", "Namibia", "Turkey", "Oman",
];
const quarters = ["Q1", "Q2", "Q3", "Q4"];
const seasons = ["spring", "summer", "autumn", "winter"];
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export const extra = {
  growth: [
    ["Read {n} pages of {kind} every day before bed", {
      n: ["10", "15", "20", "30", "40", "50"],
      kind: ["fiction", "non-fiction", "poetry", "biography", "a classic novel", "history", "science", "philosophy", "self-development", "essays"],
    }],
    ["Learn the basics of {subject} through {method} by {when}", {
      subject: ["astronomy", "coding", "first aid", "economics", "music theory", "nutrition", "meditation", "philosophy", "statistics", "graphic design", "creative writing", "photography", "public speaking", "personal finance", "psychology", "sign language", "cooking", "gardening", "history", "geography"],
      method: ["a beginner's course", "a weekly class", "daily practice", "a library book", "a mentor", "a free online tutorial"],
      when: ["March", "June", "September", "December"],
    }],
    ["Break the habit of {habit} by {method}", {
      habit: ["checking your phone first thing", "hitting snooze", "skipping breakfast", "interrupting others", "putting off small tasks", "leaving things to the last minute", "saying yes too quickly", "worrying about things you cannot control", "staying up too late", "eating at your desk", "arriving late", "gossiping", "overthinking", "doubting yourself"],
      method: ["tracking it daily", "replacing it with a better habit", "telling a friend", "setting a daily reminder", "rewarding yourself weekly", "removing the trigger"],
    }],
    ["Finish {n} {things} you have been putting off before {when}", {
      n: ["3", "5", "10"],
      things: ["projects", "books", "courses", "repairs", "creative works", "personal goals", "applications", "errands", "tasks"],
      when: ["June", "September", "the end of the year", "the summer"],
    }],
    ["Keep a notebook and write down {what} every {when} for {m} months", {
      what: ["one thing you learned", "three things you are grateful for", "one idea", "one lesson", "one win", "one question you want answered", "one thing you did well", "one thing to improve"],
      when: ["morning", "evening", "day", "Sunday"],
      m: ["3", "6", "12"],
    }],
    ["Dedicate {month} to {theme} and track your progress", {
      month: months,
      theme: ["learning a new language", "reading more", "getting organised", "being kinder", "improving your sleep", "practising gratitude", "learning to cook", "decluttering", "strengthening friendships", "mastering a skill", "learning about money", "creative writing", "daily exercise", "digital minimalism", "personal reflection"],
    }],
  ],

  business: [
    ["Land {n} {clients} by the end of {when}", {
      n: ["3", "5", "10", "15", "20", "25"],
      clients: ["new clients", "retainer clients", "repeat customers", "referral partners", "speaking invitations", "enterprise customers", "paying subscribers"],
      when: quarters,
    }],
    ["Cut {waste} by {pct}% by {when} so you can focus on higher-value work", {
      waste: ["unnecessary meetings", "wasted ad spend", "operating costs", "manual tasks", "rework", "time spent in email", "low-value tasks", "unproductive reporting"],
      pct: ["10", "20", "30", "50"],
      when: ["June", "September", "the end of the year"],
    }],
    ["Write a {doc} with {who} and review it every {rev}", {
      doc: ["business plan", "90-day plan", "marketing plan", "hiring plan", "content strategy", "sales playbook", "onboarding guide", "pricing strategy", "brand guide", "customer-research summary"],
      who: ["a mentor", "a trusted peer", "your team", "an advisor", "a coach"],
      rev: ["month", "quarter", "six months"],
    }],
    ["Interview {n} {people} to understand {what}", {
      n: ["5", "10", "15", "20", "30", "50"],
      people: ["customers", "prospects", "former customers", "users", "subscribers", "clients"],
      what: ["their biggest problems", "why they chose you", "what they would pay more for", "what frustrates them", "how you can serve them better"],
    }],
    ["Block out {t} every {when} for deep work on {focus}", {
      t: ["90 minutes", "two hours", "three hours", "four hours"],
      when: ["weekday morning", "Monday", "Friday", "day", "Tuesday and Thursday"],
      focus: ["your most important project", "strategic thinking", "writing", "learning", "building your product", "planning", "creative problem solving", "client work"],
    }],
    ["Test {n} {channel} by the end of {when} and double down on the best performer", {
      n: ["2", "3", "4", "5"],
      channel: ["marketing channels", "sales approaches", "pricing models", "product ideas", "pitches", "outreach templates", "ad creatives", "landing pages"],
      when: quarters,
    }],
  ],

  wealth: [
    ["Set aside ${amt} every {period} for {purpose}", {
      amt: ["25", "50", "100", "200", "500"],
      period: ["week", "fortnight", "month"],
      purpose: ["a rainy day", "a holiday", "a home deposit", "your children's future", "retirement", "a new laptop", "your education", "emergencies", "a car", "gifts"],
    }],
    ["Review your {thing} with {pro} before {when}", {
      thing: ["investments", "pension", "insurance cover", "tax plan", "will", "mortgage", "savings plan"],
      pro: ["a financial adviser", "an accountant", "a friend who is good with money"],
      when: ["March", "June", "September", "December"],
    }],
    ["Cancel {n} {things} you no longer use and redirect the savings to {where}", {
      n: ["2", "3", "5", "8"],
      things: ["subscriptions", "memberships", "apps", "streaming services", "store cards", "direct debits", "magazine subscriptions"],
      where: ["your emergency fund", "investments", "debt repayment", "your holiday fund", "your pension"],
    }],
    ["Spend {t} every {period} {activity}", {
      t: ["15 minutes", "30 minutes", "an hour"],
      period: ["week", "fortnight", "month"],
      activity: ["reviewing your bank statements", "updating your budget", "checking your investments", "reading about personal finance", "planning your goals", "tracking your net worth", "checking your bills", "reviewing your subscriptions"],
    }],
    ["Grow your savings to ${amt} by {when} through {method}", {
      amt: ["1,000", "2,500", "5,000", "10,000", "15,000", "25,000", "50,000", "100,000"],
      when: ["June", "September", "December"],
      method: ["saving automatically every month", "cutting expenses", "earning extra income", "using windfalls wisely", "investing consistently", "budgeting carefully"],
    }],
    ["Wait {wait} before buying anything over ${amt} and ask {q}", {
      wait: ["24 hours", "48 hours", "three days", "a week", "30 days"],
      amt: ["20", "50", "100", "200", "500"],
      q: ["whether you will still want it", "whether it fits your goals", "how many hours of work it costs", "whether you already own something similar", "what else that money could do"],
    }],
  ],

  health: [
    ["Drink {n} glasses of water a day for {m} weeks by {method}", {
      n: ["6", "7", "8", "9", "10"],
      m: ["4", "8", "12"],
      method: ["carrying a bottle everywhere", "setting reminders", "starting each morning with a glass", "tracking it in an app", "flavouring it with fruit", "having a glass before every meal"],
    }],
    ["Try a {n}-week {prog} programme and measure your progress with {metric}", {
      n: ["4", "6", "8", "12"],
      prog: ["strength", "running", "yoga", "mobility", "bodyweight", "cycling", "swimming", "walking", "core", "flexibility"],
      metric: ["photos", "a journal", "a fitness tracker", "a spreadsheet", "weekly check-ins"],
    }],
    ["Learn to {skill}, practising {n} times a week for {m} weeks", {
      skill: ["swim", "run a mile without stopping", "do a pull-up", "dance", "meditate", "cook healthy meals", "climb", "ride a bike confidently", "hike", "paddle-board", "play tennis", "skate", "box", "surf", "do the splits"],
      n: ["2", "3", "4"],
      m: ["4", "8", "12"],
    }],
    ["Eat {n} portions of {food} every day for {m} months", {
      n: ["2", "3", "4", "5"],
      food: ["fruit", "vegetables", "leafy greens", "whole grains"],
      m: ["1", "3", "6"],
    }],
    ["Set up a hobby space at home for {hobby} and use it {n} times a month", {
      hobby: ["painting", "music", "woodworking", "sewing", "reading", "pottery", "gardening", "photography", "writing", "crafts", "cooking", "model building"],
      n: ["4", "6", "8", "12"],
    }],
    ["Beat your personal best at {activity} by {pct}% by {when}", {
      activity: ["running", "cycling", "swimming", "rowing", "holding a plank", "push-ups", "squats", "walking", "deadlifts"],
      pct: ["5", "10", "15", "20"],
      when: ["June", "September", "December"],
    }],
  ],

  home: [
    ["Make a shared {list} with {who} and complete {n} items by {when}", {
      list: ["bucket list", "adventure list", "memory list", "kindness list", "weekend list"],
      who: ["your partner", "your family", "your best friend", "your children", "your siblings"],
      n: ["5", "10", "12"],
      when: ["June", "December"],
    }],
    ["Start a new tradition with {who}: {tradition}", {
      who: ["your partner", "your children", "your parents", "your friends", "your neighbours", "your whole family"],
      tradition: ["a Sunday brunch", "a monthly day trip", "a weekly walk", "a yearly photo", "an annual road trip", "a game night", "a seasonal picnic", "a gratitude circle at dinner", "a story-sharing evening", "a movie marathon"],
    }],
    ["Donate ${amt} to {cause} every {period}", {
      amt: ["5", "10", "20", "25", "50", "100"],
      cause: ["a food bank", "an animal shelter", "a children's charity", "a local school", "a medical charity", "an environmental group", "a refugee charity", "a homeless shelter", "a local library", "a mental-health charity"],
      period: ["month", "quarter"],
    }],
    ["Turn your {room} into {what} by {when}", {
      room: ["spare room", "garden", "balcony", "garage", "attic", "bedroom", "basement", "spare corner"],
      what: ["a calm retreat", "a creative studio", "a reading space", "a home gym", "a cosy space for guests", "a play area", "a workspace"],
      when: seasons,
    }],
    ["Interview {who} about {topic} and record it for your family by {when}", {
      who: ["your grandparents", "your parents", "an older neighbour", "your oldest friend", "an aunt or uncle"],
      topic: ["their childhood", "their proudest moments", "their life story", "their hardest lessons", "your family history", "their favourite recipes", "their advice for life"],
      when: seasons,
    }],
  ],

  social: [
    ["Share {n} {kind} about {topic} on {platform}", {
      n: ["5", "10", "20"],
      kind: ["tips", "lessons", "stories", "ideas"],
      topic: ["your industry", "your journey", "your daily routine", "your biggest mistakes", "what you are learning"],
      platform: platforms5,
    }],
    ["Reply to every comment on your {content} within {t} for {m} months", {
      content: ["posts", "videos", "reels", "stories", "articles"],
      t: ["a few hours", "24 hours", "48 hours"],
      m: ["1", "3", "6"],
    }],
    ["Join {n} online {communities} related to {interest} and contribute every week", {
      n: ["2", "3", "5"],
      communities: ["groups", "forums", "communities", "Discord servers", "Slack communities"],
      interest: ["your career", "your hobby", "your industry", "your passions", "a new skill", "entrepreneurship", "photography", "fitness"],
    }],
    ["Post one {kind} every {when} to {goal}", {
      kind: ["photo", "reel", "story", "quote", "tip", "behind-the-scenes clip", "poll", "tutorial", "book recommendation"],
      when: ["morning", "day", "Monday", "Friday", "weekday"],
      goal: ["build trust", "grow your audience", "help others", "share your story", "stay consistent", "start conversations"],
    }],
    ["Spend {t} a week studying {who} to improve your {craft}", {
      t: ["30 minutes", "an hour", "two hours"],
      who: ["top creators in your niche", "your best-performing posts", "viral content", "your competitors", "successful brands"],
      craft: ["writing", "video skills", "design", "hooks", "storytelling"],
    }],
  ],

  travel: [
    ["Spend a weekend in {place} and {do}", {
      place: places,
      do: ["eat at a local family restaurant", "visit a museum you have never heard of", "walk without a map for an afternoon", "learn one local recipe", "take a free walking tour", "try a regional speciality", "watch the sunrise from a viewpoint", "chat with a local shopkeeper"],
    }],
    ["Use {n} days of annual leave for a {kind} trip to {place}", {
      n: ["3", "5", "7"],
      kind: ["cultural", "food-focused", "nature-filled", "relaxing"],
      place: places.slice(0, 20),
    }],
    ["Visit {country} and spend at least {n} days there", {
      country: countries,
      n: ["5", "7", "10", "14"],
    }],
    ["Save ${amt} for a trip to {country}", {
      amt: ["1,000", "1,500", "2,000", "3,000", "5,000"],
      country: countries,
    }],
  ],
};
