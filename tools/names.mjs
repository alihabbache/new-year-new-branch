// Builds exactly 10,000 unique, inspirational "name your year" ideas -> data/names.js
// Run: node tools/names.mjs
// e.g. "Moon Landing", "Phoenix Rising", "Season of Courage"
import { writeFileSync } from "node:fs";

const TOTAL = 10000;
const words = (s) => s.trim().split(/\s*,\s*/);

// Family 1: hand-picked "mission" names in the spirit of "Moon Landing" (always included)
const hand = words(`
Moon Landing, Mars Mission, Summit Push, Base Camp, Lift Off, Clear Skies, Full Throttle, Second Wind, Fresh Canvas,
Open Road, Big Sky, Deep Breath, Higher Ground, Long Game, Golden Hour, First Light, Final Draft, Master Plan,
Great Leap, Giant Leap, Blue Marble, Northern Lights, Southern Cross, North Star, Silver Lining, Clean Slate,
New Frontier, Wide Open, Full Circle, Open Water, Smooth Sailing, Tailwind, Green Light, Open Doors, Bold Moves,
Big Bang, Zero Gravity, Escape Velocity, Warp Speed, Light Speed, Deep Space, Starlight, Moonrise, Sunrise Mode,
Eagle Has Landed, Apollo Spirit, One Small Step, Reach for the Stars, Shoot for the Moon, Land on the Stars,
Rise and Build, Rise and Shine, Build and Believe, Dream Big, Think Big, Go Big, Stay Hungry, Stay Curious,
Show Up, Level Up, Step Up, Speak Up, Own It, Finish Strong, Start Brave, Begin Again, Do It Now, Make It Happen,
No Limits, No Excuses, No Regrets, No Looking Back, All In, All Heart, Full Send, Fully Alive, Wide Awake,
The Comeback, The Breakthrough, The Great Unlock, The Glow Up, The Long Way Up, The Big Build, The Bright Side,
The Brave Year, The Quiet Rebuild, The Year of Yes, The Year of Doing, The Year of Finishing, The Year of Focus,
The Year of Me, The Year of Joy, The Year of Courage, The Year of Growth, The Year of Abundance, The Year of Wonder,
Project Possible, Mission Possible, Plan Brilliant, Chapter One, Chapter Bold, Page Turner, Fresh Start,
Fire Starter, Game Changer, Trail Blazer, Path Maker, Way Finder, Sky Walker, Star Gazer, Dream Chaser, Wave Rider,
Cloud Nine, Seventh Heaven, Happy Place, Sweet Spot, Flow State, Peak Season, Peak Performance, Harvest Moon,
Blue Moon, Super Moon, Full Moon Energy, New Moon Rising, Lunar Leap, Lunar Launch, Solar Flare, Solar Power,
Rocket Fuel, Rocket Season, Orbit Season, Comet Chaser, Meteor Shower, Starfield, Stardust, Galaxy Brain,
Mountain Mode, Summit Season, Ocean Mind, River Heart, Forest Peace, Desert Bloom, Island Time, Ever Forward
`);

// Family 2: "{Adjective} {Noun}"
const adjectives = words(`
Bold, Brave, Bright, Golden, Fearless, Radiant, Limitless, Unstoppable, Daring, Fierce, Steady, Humble, Relentless,
Boundless, Luminous, Vivid, Wild, Quiet, Mighty, Noble, Restless, Electric, Cosmic, Stellar, Lunar, Solar, Infinite,
Endless, Rising, Soaring, Blazing, Shining, Unbroken, Unshaken, Untamed, Awakened, Aligned, Grounded, Focused,
Curious, Joyful, Grateful, Generous, Resilient, Courageous, Purposeful, Visionary, Legendary, Epic, Crystal, Silver,
Emerald, Crimson, Azure, Amber, Ivory, Scarlet, Sapphire, Velvet, Gentle, Patient, Wise, Free, True, Pure, Swift,
Sharp, Calm, Hopeful, Defiant, Thriving, Flourishing, Ascending, Awakening, Unwavering, Magnetic, Majestic, Heroic,
Ambitious, Brilliant, Eternal, Thunderous, Gleaming, Dazzling, Spirited, Vibrant, Powerful, Graceful, Tenacious,
Determined, Inspired, Unshakable, Optimistic, Sovereign, Triumphant, Victorious, Ageless, Fearsome, Glorious
`);
const nouns = words(`
Horizon, Summit, Compass, Lighthouse, Comet, Phoenix, Orbit, Voyage, Odyssey, Journey, Frontier, Launchpad, Rocket,
Galaxy, Nebula, Aurora, Sunrise, Dawn, Tide, Wave, River, Ocean, Mountain, Valley, Forest, Garden, Harvest, Seed,
Bloom, Flame, Spark, Ember, Lantern, Beacon, Bridge, Gateway, Pathway, Trail, Anchor, Sail, Voyager, Pioneer,
Explorer, Navigator, Builder, Architect, Dreamer, Warrior, Champion, Guardian, Legacy, Destiny, Chapter, Story,
Canvas, Blueprint, Masterpiece, Momentum, Spirit, Heart, Crown, Engine, Fortress, Thunder, Lightning, Storm, Meteor,
Eclipse, Planet, Star, Moon, Sun, Cosmos, Universe, Atlas, Quest, Mission, Dream, Vision, Promise, Rhythm, Melody,
Echo, Wings, Arrow, Mosaic, Tapestry, Diamond, Falcon, Eagle, Lion, Wolf, Tiger, Dragon, Oasis, Island, Canyon,
Skyline, Rainbow, Sunbeam, Moonbeam, Stardust, Pulse, Current, Catalyst, Keystone, Cornerstone, Foundation
`);

// Family 3: "{Verb-ing} {Object}" -- each group pairs verbs with objects that read naturally
const verbGroups = [
  ["Chasing, Following, Reaching for, Racing toward, Running after, Aiming at, Heading for, Racing to, Climbing toward",
   "Horizons, Dreams, Stars, Sunrises, Comets, Possibilities, Summits, Rainbows, Moonbeams, Tomorrows, Miracles, Galaxies, Skylines, Legends"],
  ["Building, Forging, Crafting, Shaping, Designing, Raising, Laying, Making, Creating",
   "Bridges, Futures, Legacies, Foundations, Empires, Dreams, Momentum, Castles in the Sky, Masterpieces, Tomorrows, Rockets, Better Days, Strong Roots, Big Things, Lasting Things"],
  ["Lighting, Carrying, Keeping, Sparking, Tending, Fueling, Fanning",
   "Fires, Lanterns, Beacons, Torches, Embers, Flames, Candles, Sparks, Bright Ideas, Hope, Passion, Courage"],
  ["Crossing, Exploring, Charting, Mapping, Sailing, Discovering, Wandering, Navigating, Roaming",
   "Oceans, Frontiers, Horizons, New Worlds, Uncharted Waters, Unknown Skies, New Territory, Deep Space, Open Roads, Wild Places, Distant Shores, Mountains, Valleys, Galaxies"],
  ["Opening, Unlocking, Walking through, Stepping into, Knocking on, Pushing through, Breaking through",
   "Doors, Gates, Possibilities, Barriers, Walls, Limits, New Chapters, Closed Doors, Hidden Doors, Fresh Starts, Big Doors, Heavy Doors, Locked Rooms, Glass Ceilings"],
  ["Planting, Growing, Watering, Tending, Sowing, Nurturing, Harvesting",
   "Seeds, Gardens, Dreams, Roots, Habits, Good Things, Big Ideas, Forests, Tomorrows, Wildflowers, Orchards, Hope, Fields, Mountains of Gold"],
  ["Writing, Painting, Drawing, Composing, Telling, Starting, Finishing",
   "New Chapters, Bold Stories, Fresh Pages, Big Stories, The Next Chapter, A New Song, Brave Pages, The Sequel, My Own Story, A Masterpiece, Open Pages"],
  ["Launching, Landing, Building, Flying, Steering, Piloting, Powering",
   "Rockets, Dreams, Projects, Big Ideas, Brave Plans, New Worlds, Starships, Moonshots, Big Missions, Futures, Ambitions, Visions"],
  ["Claiming, Owning, Seizing, Embracing, Welcoming, Choosing, Living",
   "Today, Tomorrow, Greatness, Freedom, Joy, My Power, The Moment, Abundance, My Story, The Dream, The Adventure, Every Chance, The Journey, Big Dreams, Every Day"],
  ["Catching, Riding, Surfing, Following, Paddling toward, Rising with",
   "Waves, Winds, Tides, Currents, Sunsets, Dawn, Starlight, Moonlight, Tailwinds, Wild Winds, Big Waves, Lucky Breaks"],
  ["Weaving, Gathering, Collecting, Counting, Treasuring, Savoring, Chasing After",
   "Moments, Memories, Blessings, Stars, Sunsets, Adventures, Small Wins, Big Wins, Good Days, Lucky Days, Golden Hours, Little Joys, Treasure"],
  ["Rewriting, Reclaiming, Rebuilding, Reigniting, Reinventing, Restoring, Renewing",
   "The Story, The Plan, My Life, The Future, My Energy, My Power, My Dreams, The Rules, My Mornings, Myself, My Focus, My Joy, The Spark, The Fire"],
].map(([v, o]) => [words(v), words(o)]);

// Family 4: "{Prefix} of/to/for {Abstract}"
const prefixes = words(`
Age of, Season of, Era of, Dawn of, Rise of, Path of, Power of, Spirit of, Song of, Quest for, Road to, Call of,
Year of, Art of, Light of, Wings of, Spark of, Fire of, Tides of, Echoes of, Gift of, Taste of, Heart of, Flow of
`);
const abstracts = words(`
Courage, Clarity, Focus, Freedom, Wonder, Purpose, Abundance, Gratitude, Joy, Strength, Wisdom, Grace, Hope,
Discipline, Mastery, Presence, Balance, Peace, Kindness, Curiosity, Growth, Renewal, Faith, Passion, Patience,
Excellence, Adventure, Possibility, Belonging, Harmony, Resilience, Integrity, Creation, Legacy, Momentum, Boldness,
Brilliance, Stillness, Generosity, Ambition, Magic, Miracles, Rebirth, Transformation, Victory, Triumph, Destiny,
Vitality, Prosperity, Radiance, Serenity, Daring, Truth, Trust, Love, Greatness, Possibility, Flow, Starlight,
Sunshine, Moonlight, Thunder, Fearlessness, Commitment, Consistency, Mindfulness, Gratefulness, Positivity
`);

// Family 5: "{Noun} {Suffix}", "{Lead} {Noun}"
const suffixes = words("Rising, Season, Era, Ascent, Calling, Chronicles, Unleashed, Reborn, Unlocked, Protocol, Mode, Mission");
const leads = words("Project, Operation, Mission, Code Name, Beyond the, Toward the, Above the, Into the, Race to the, Dawn of the");

// ---- expand ----
const out = [];
const add = (s) => {
  const w = s.toLowerCase().split(" ");
  if (w.length === new Set(w).size) out.push(s); // skip repeats like "Mission Mission"
};
hand.forEach(add);
for (const a of adjectives) for (const n of nouns) add(`${a} ${n}`);
for (const [vs, os] of verbGroups) for (const v of vs) for (const o of os) add(`${v} ${o}`);
for (const p of prefixes) for (const a of abstracts) add(`${p} ${a}`);
for (const n of nouns) for (const s of suffixes) add(`${n} ${s}`);
for (const l of leads) for (const n of nouns) add(`${l} ${n}`);

// de-duplicate (case-insensitive), keep the hand-picked names first
const seen = new Set();
const unique = [];
for (const s of out) {
  const k = s.toLowerCase();
  if (!seen.has(k)) { seen.add(k); unique.push(s); }
}
if (unique.length < TOTAL) throw new Error(`Only ${unique.length} candidates, need ${TOTAL}`);

// deterministic shuffle
let seed = 2027;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
const shuffle = (arr) => {
  for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
  return arr;
};
const handCount = new Set(hand.map((h) => h.toLowerCase())).size;
const picked = [...unique.slice(0, handCount), ...shuffle(unique.slice(handCount)).slice(0, TOTAL - handCount)];
const names = shuffle(picked);
if (new Set(names.map((n) => n.toLowerCase())).size !== TOTAL || names.length !== TOTAL) throw new Error("Not exactly 10,000 unique names");

writeFileSync(new URL("../data/names.js", import.meta.url), "window.YEAR_NAMES = " + JSON.stringify(names) + ";\n");
console.log(`names: ${names.length} (candidates ${unique.length}, hand-picked ${handCount})`);
