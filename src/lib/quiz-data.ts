// ============================================================
// "How Do People See Me?" - Quiz Data
// ============================================================

export type PersonalityTypeId =
  | "soft-chaos"
  | "main-character"
  | "professional-yapper"
  | "secret-softie"
  | "golden-retriever"
  | "the-unbothered"
  | "emotional-support"
  | "overthinker-supreme";

export interface QuizQuestion {
  id: number;
  question: string;
  emoji: string;
  options: QuizOption[];
}

export interface QuizOption {
  id: string;
  text: string;
  emoji: string;
  personalityType: PersonalityTypeId;
}

export interface PersonalityResult {
  id: PersonalityTypeId;
  name: string;
  emoji: string;
  gradient: string;
  vibe: string;
  textingStyle: string;
  energyLevel: string;
  hiddenTrait: string;
  funFact: string;
  friendView: string;
  matchPercent: number;
}

// ============================================================
// Quiz Questions
// ============================================================
export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "It's 3 AM. What are you doing?",
    emoji: "🌙",
    options: [
      {
        id: "1a",
        text: "Reorganizing my entire life... again",
        emoji: "📋",
        personalityType: "overthinker-supreme",
      },
      {
        id: "1b",
        text: "Deep conversation with someone I met 2 hours ago",
        emoji: "🗣️",
        personalityType: "professional-yapper",
      },
      {
        id: "1c",
        text: "Asleep like an angel? Obviously.",
        emoji: "😴",
        personalityType: "golden-retriever",
      },
      {
        id: "1d",
        text: "Doomscrolling while promising myself I'll sleep soon",
        emoji: "📱",
        personalityType: "soft-chaos",
      },
    ],
  },
  {
    id: 2,
    question: "A friend cancels plans last minute. Real reaction?",
    emoji: "💨",
    options: [
      {
        id: "2a",
        text: "PHENOMENAL. Blanket burrito time.",
        emoji: "🌮",
        personalityType: "the-unbothered",
      },
      {
        id: "2b",
        text: "I'm fine. *sends 3 sad reels to mutual friends*",
        emoji: "🥲",
        personalityType: "secret-softie",
      },
      {
        id: "2c",
        text: "Already texted the group chat. New plans loading...",
        emoji: "👑",
        personalityType: "main-character",
      },
      {
        id: "2d",
        text: "Relieved but also lowkey offended. I'll process this later.",
        emoji: "🤔",
        personalityType: "overthinker-supreme",
      },
    ],
  },
  {
    id: 3,
    question: "What's your group chat personality?",
    emoji: "💬",
    options: [
      {
        id: "3a",
        text: "The one who starts the 2 AM voice note saga",
        emoji: "🎙️",
        personalityType: "professional-yapper",
      },
      {
        id: "3b",
        text: "Reads everything, reacts with 👁️👄👁️",
        emoji: "👀",
        personalityType: "secret-softie",
      },
      {
        id: "3c",
        text: "The planner. I have the Google Doc ready.",
        emoji: "📊",
        personalityType: "main-character",
      },
      {
        id: "3d",
        text: "Randomly sends unhinged content at peak hours",
        emoji: "🌪️",
        personalityType: "soft-chaos",
      },
    ],
  },
  {
    id: 4,
    question: "How do you text?",
    emoji: "✉️",
    options: [
      {
        id: "4a",
        text: "Full paragraphs with proper punctuation. It's called literacy.",
        emoji: "📝",
        personalityType: "emotional-support",
      },
      {
        id: "4b",
        text: "one word replies... maybe two if ur lucky",
        emoji: "😬",
        personalityType: "the-unbothered",
      },
      {
        id: "4c",
        text: "ALL CAPS WHEN EXCITED!!! 😄🎉🎊",
        emoji: "🎉",
        personalityType: "golden-retriever",
      },
      {
        id: "4d",
        text: "A mix of aesthetic emojis and 47 voice notes",
        emoji: "🌸",
        personalityType: "professional-yapper",
      },
    ],
  },
  {
    id: 5,
    question: "Left on read. What's the move?",
    emoji: "👁️",
    options: [
      {
        id: "5a",
        text: "They're busy. I'll wait... and analyze the entire friendship.",
        emoji: "🧠",
        personalityType: "overthinker-supreme",
      },
      {
        id: "5b",
        text: "Double text? Triple text? Send a meme? All of the above.",
        emoji: "🤪",
        personalityType: "soft-chaos",
      },
      {
        id: "5c",
        text: "They'll reply when they reply. I have a kingdom to run.",
        emoji: "🏰",
        personalityType: "main-character",
      },
      {
        id: "5d",
        text: "Leave me on read?? Bold. I respect it. *never texts first again*",
        emoji: "😎",
        personalityType: "the-unbothered",
      },
    ],
  },
  {
    id: 6,
    question: "Perfect Sunday?",
    emoji: "☀️",
    options: [
      {
        id: "6a",
        text: "Farmers market, iced coffee, aesthetic pic for the grid",
        emoji: "☕",
        personalityType: "secret-softie",
      },
      {
        id: "6b",
        text: "My bed. My shows. My peace. Do NOT disturb.",
        emoji: "🛋️",
        personalityType: "the-unbothered",
      },
      {
        id: "6c",
        text: "Spontaneous adventure! I packed in exactly 4 minutes.",
        emoji: "🎒",
        personalityType: "golden-retriever",
      },
      {
        id: "6d",
        text: "Being social but secretly planning my escape route",
        emoji: "🏃",
        personalityType: "overthinker-supreme",
      },
    ],
  },
  {
    id: 7,
    question: "Friend is going through a breakup. Your superpower?",
    emoji: "💝",
    options: [
      {
        id: "7a",
        text: "I will villainize your ex better than you ever could",
        emoji: "⚔️",
        personalityType: "soft-chaos",
      },
      {
        id: "7b",
        text: "Long, thoughtful paragraphs about why you're the prize",
        emoji: "💌",
        personalityType: "emotional-support",
      },
      {
        id: "7c",
        text: "Distraction mission: memes, food, and zero emotional talks",
        emoji: "🍔",
        personalityType: "golden-retriever",
      },
      {
        id: "7d",
        text: "Already made a revenge playlist AND a timeline of their red flags",
        emoji: "🎯",
        personalityType: "professional-yapper",
      },
    ],
  },
  {
    id: 8,
    question: "You walk into a room full of strangers. Internal monologue?",
    emoji: "🚪",
    options: [
      {
        id: "8a",
        text: "Time to collect my new besties!",
        emoji: "🤝",
        personalityType: "golden-retriever",
      },
      {
        id: "8b",
        text: "*scans for exits and the nearest dog/cat*",
        emoji: "🐱",
        personalityType: "secret-softie",
      },
      {
        id: "8c",
        text: "Watch me work. *adjusts imaginary crown*",
        emoji: "✨",
        personalityType: "main-character",
      },
      {
        id: "8d",
        text: "Smile. Nod. Escape in exactly 23 minutes.",
        emoji: "⏱️",
        personalityType: "emotional-support",
      },
    ],
  },
];

// ============================================================
// Friend Questions (for the friend comparison feature)
// ============================================================
export interface FriendQuestion {
  id: number;
  question: string;
  emoji: string;
  options: FriendOption[];
}

export interface FriendOption {
  id: string;
  text: string;
  emoji: string;
  trait: "social" | "calm" | "playful" | "open" | "chaotic" | "guarded";
}

export const friendQuestions: FriendQuestion[] = [
  {
    id: 1,
    question: "How would they react to a surprise party?",
    emoji: "🎉",
    options: [
      { id: "f1a", text: "Immediately becomes the life of the party", emoji: "🥳", trait: "social" },
      { id: "f1b", text: "Smiles warmly but needs a moment to process", emoji: "😊", trait: "calm" },
      { id: "f1c", text: "Starts planning the after-party", emoji: "📋", trait: "playful" },
      { id: "f1d", text: "Deeply touched but trying not to cry", emoji: "🥺", trait: "open" },
    ],
  },
  {
    id: 2,
    question: "What do they do when someone's sad?",
    emoji: "😢",
    options: [
      { id: "f2a", text: "Gives the best hugs, no words needed", emoji: "🤗", trait: "open" },
      { id: "f2b", text: "Tries to fix the problem immediately", emoji: "🔧", trait: "social" },
      { id: "f2c", text: "Sends the most random but perfect memes", emoji: "😂", trait: "playful" },
      { id: "f2d", text: "Listens quietly and gives thoughtful advice later", emoji: "🧠", trait: "calm" },
    ],
  },
  {
    id: 3,
    question: "Their phone dies at a social event. What happens?",
    emoji: "📱",
    options: [
      { id: "f3a", text: "Doesn't even notice, too busy talking to people", emoji: "🗣️", trait: "social" },
      { id: "f3b", text: "Slightly panics but plays it cool", emoji: "😬", trait: "guarded" },
      { id: "f3c", text: "Uses it as an excuse to actually be present", emoji: "😌", trait: "calm" },
      { id: "f3d", text: "Borrows someone's phone and keeps the vibe going", emoji: "🪩", trait: "playful" },
    ],
  },
  {
    id: 4,
    question: "How do they handle disagreements?",
    emoji: "⚖️",
    options: [
      { id: "f4a", text: "Goes quiet but thinks about it deeply", emoji: "🤫", trait: "guarded" },
      { id: "f4b", text: "Talks it out immediately, very direct", emoji: "💬", trait: "social" },
      { id: "f4c", text: "Uses humor to defuse the tension", emoji: "😄", trait: "playful" },
      { id: "f4d", text: "Takes time to cool off, then approaches calmly", emoji: "🧊", trait: "calm" },
    ],
  },
  {
    id: 5,
    question: "One word to describe their energy?",
    emoji: "⚡",
    options: [
      { id: "f5a", text: "Sunshine", emoji: "☀️", trait: "social" },
      { id: "f5b", text: "Mystery", emoji: "🌙", trait: "guarded" },
      { id: "f5c", text: "Chaos", emoji: "🌪️", trait: "playful" },
      { id: "f5d", text: "Peace", emoji: "🌿", trait: "calm" },
    ],
  },
];

// ============================================================
// Personality Results
// ============================================================
export const personalityResults: Record<PersonalityTypeId, PersonalityResult> = {
  "soft-chaos": {
    id: "soft-chaos",
    name: "The Soft Chaos",
    emoji: "🌪️🧸",
    gradient: "from-pink-200 via-purple-200 to-rose-300",
    vibe:
      "You're the human equivalent of a sparkly mess — endearing, unpredictable, and slightly concerning. People can't look away.",
    textingStyle:
      "Sends voice notes at 2 AM, follows up with 8 memes, then apologizes for 'being too much' (you're not).",
    energyLevel:
      "Solar eclipse energy — dark and mysterious one minute, blindingly bright the next.",
    hiddenTrait:
      "You rehearse conversations in the shower that will literally never happen.",
    funFact:
      "73% of your brain power is used to decide whether to send that risky text.",
    friendView:
      "Your friends see you as the wildcard who keeps life interesting. They never know what they'll get, but they know it'll be a story.",
    matchPercent: 82,
  },
  "main-character": {
    id: "main-character",
    name: "Main Character Energy",
    emoji: "✨🎬",
    gradient: "from-amber-200 via-yellow-200 to-orange-200",
    vibe:
      "You don't enter rooms — you make entrances. Every moment is a scene, and you're the director, star, and audience.",
    textingStyle:
      "Your texts read like movie dialogue. Dramatic pauses included.",
    energyLevel:
      "10/10 charisma, 0/10 chill. And you wouldn't have it any other way.",
    hiddenTrait:
      "You practice your reactions in the mirror. And they're always perfect.",
    funFact:
      "You've planned your acceptance speech for an award that doesn't exist yet.",
    friendView:
      "Your friends admire your confidence and secretly wish they had 10% of your audacity.",
    matchPercent: 89,
  },
  "professional-yapper": {
    id: "professional-yapper",
    name: "The Professional Yapper",
    emoji: "💬🎙️",
    gradient: "from-sky-200 via-cyan-200 to-teal-200",
    vibe:
      "Your voice notes have chapters, subplots, and character development. And honestly? We're here for every episode.",
    textingStyle:
      "If someone says 'tell me everything,' they mean it, and you WILL deliver.",
    energyLevel:
      "Perpetually iced-coffee-wired with a generous side of passion.",
    hiddenTrait:
      "You remember every detail anyone has ever told you. It's both a gift and a weapon.",
    funFact:
      "You could fill a book with all the random topics you've researched at 3 AM.",
    friendView:
      "Your friends love your stories but also set timers when you start talking at dinner.",
    matchPercent: 85,
  },
  "secret-softie": {
    id: "secret-softie",
    name: "The Secret Softie",
    emoji: "🥺💫",
    gradient: "from-violet-200 via-purple-200 to-fuchsia-200",
    vibe:
      "You look like you could end someone, but you'd actually cry watching a dog rescue video. The duality is real.",
    textingStyle:
      "Cool and composed on the outside... your keyboard is absolutely sobbing on the inside.",
    energyLevel:
      "Lowkey everywhere but the feelings go ALL the way up.",
    hiddenTrait:
      "You have at least 3 unsent texts that are basically love letters.",
    funFact:
      "You've never not cried during a movie. Not once. The mask is strong but the heart is stronger.",
    friendView:
      "Your friends know the soft version of you is the best version. They feel lucky you let them in.",
    matchPercent: 78,
  },
  "golden-retriever": {
    id: "golden-retriever",
    name: "Golden Retriever Energy",
    emoji: "🐕💛",
    gradient: "from-emerald-200 via-green-200 to-lime-200",
    vibe:
      "Pure sunshine with paws. You make everyone feel like they're your favorite person (spoiler: they all are).",
    textingStyle:
      "Exclamation marks!!! Emojis!!! You're EXCITED about EVERYTHING!!!",
    energyLevel:
      "Loyalty is your love language and you will ride for your people HARD.",
    hiddenTrait:
      "You forgive too easily, but that's because your heart is made of actual gold.",
    funFact:
      "Your group chat has an unspoken rule: you're the one they call first for good news.",
    friendView:
      "Your friends see you as their safe space. Being around you is like a warm hug.",
    matchPercent: 94,
  },
  "the-unbothered": {
    id: "the-unbothered",
    name: "The Unbothered Icon",
    emoji: "😌✨",
    gradient: "from-slate-200 via-zinc-200 to-neutral-200",
    vibe:
      "You move through life like water — graceful, calm, and completely unbothered by the chaos around you.",
    textingStyle:
      "Brief. Powerful. Every word is a calculated masterpiece.",
    energyLevel:
      "Chill with a capital C. Your zen is both admired and mildly envied.",
    hiddenTrait:
      "You care way more than you let on. The mask is just really, really good.",
    funFact:
      "You've walked away from more drama than most people create in a lifetime.",
    friendView:
      "Your friends respect your boundaries and secretly wish they could be as composed as you.",
    matchPercent: 76,
  },
  "emotional-support": {
    id: "emotional-support",
    name: "The Emotional Support Friend",
    emoji: "💝🫂",
    gradient: "from-rose-200 via-pink-200 to-red-200",
    vibe:
      "You're everyone's therapist, cheerleader, and safe place rolled into one cozy, reliable package.",
    textingStyle:
      "Your texts are full therapy sessions disguised as casual conversations.",
    energyLevel:
      "Nurturing and warm, but remember — you can't pour from an empty cup.",
    hiddenTrait:
      "Sometimes you absorb too much. It's okay to set boundaries, beautiful soul.",
    funFact:
      "Your friends have your number on speed dial for emotional emergencies (which is all emergencies).",
    friendView:
      "Your friends literally don't know what they'd do without you. And they've told you. Many times.",
    matchPercent: 91,
  },
  "overthinker-supreme": {
    id: "overthinker-supreme",
    name: "Overthinker Supreme",
    emoji: "🌀💭",
    gradient: "from-indigo-200 via-blue-200 to-cyan-200",
    vibe:
      "Your brain runs 47 background processes simultaneously, and somehow you're still functioning. Barely. But beautifully.",
    textingStyle:
      "You draft, edit, rewrite, and still second-guess every text. Every. Single. One.",
    energyLevel:
      "Anxiety wrapped in an 'I've got this' bow. Spoiler: you DO got this.",
    hiddenTrait:
      "That 'random' thing you said in 2019? Yeah, you still think about it at 3 AM.",
    funFact:
      "You've written and deleted more messages than most people send in a year.",
    friendView:
      "Your friends admire how thoughtful you are, even if they don't understand your 47-step decision-making process.",
    matchPercent: 80,
  },
};

// ============================================================
// Result variations for randomization
// ============================================================
export const vibeVariations: Record<PersonalityTypeId, string[]> = {
  "soft-chaos": [
    "You're the human equivalent of a sparkly mess — endearing, unpredictable, and slightly concerning. People can't look away.",
    "Life with you is like a grab bag — you never know what's inside, but it's guaranteed to be interesting (and probably loud).",
    "You're that friend who says 'watch this' and everyone simultaneously hopes for the best and braces for impact.",
  ],
  "main-character": [
    "You don't enter rooms — you make entrances. Every moment is a scene, and you're the director, star, and audience.",
    "If life were a movie, you'd be the one everyone's watching. You don't just live — you PERFORM.",
    "You walk around like the world is your red carpet, and honestly? It kind of is.",
  ],
  "professional-yapper": [
    "Your voice notes have chapters, subplots, and character development. And honestly? We're here for every episode.",
    "Some people talk. You ORATE. Your stories have arcs, your tangents have purpose, and your rants are legendary.",
    "If talking were an Olympic sport, you'd have gold in every category. Especially the 'one more thing' category.",
  ],
  "secret-softie": [
    "You look like you could end someone, but you'd actually cry watching a dog rescue video. The duality is real.",
    "Behind the 'I don't care' vibe is someone who cares SO much that they had to build walls just to contain it all.",
    "You're an onion of feelings — layers upon layers, and every single one makes people tear up.",
  ],
  "golden-retriever": [
    "Pure sunshine with paws. You make everyone feel like they're your favorite person (spoiler: they all are).",
    "You're the human version of a 'welcome home' — warm, exciting, and impossible not to love.",
    "If kindness were a superpower, you'd be an Avenger. You literally radiate good vibes.",
  ],
  "the-unbothered": [
    "You move through life like water — graceful, calm, and completely unbothered by the chaos around you.",
    "While everyone else is panicking, you're sipping tea. Literally and metaphorically.",
    "Your blood pressure is enviable. You've mastered the art of caring just the right amount.",
  ],
  "emotional-support": [
    "You're everyone's therapist, cheerleader, and safe place rolled into one cozy, reliable package.",
    "If hugs could talk, they'd sound like you — warm, reassuring, and exactly what someone needs.",
    "You don't just listen — you HEAR people. And that makes you rarer than you realize.",
  ],
  "overthinker-supreme": [
    "Your brain runs 47 background processes simultaneously, and somehow you're still functioning. Barely. But beautifully.",
    "You don't just overthink — you over-overthink. And then you think about the overthinking. It's a whole ecosystem.",
    "Your mind is a labyrinth of 'what ifs' and 'maybes,' but your heart? Crystal clear.",
  ],
};

export const energyVariations: Record<PersonalityTypeId, string[]> = {
  "soft-chaos": [
    "Solar eclipse energy — dark and mysterious one minute, blindingly bright the next.",
    "Hurricane wrapped in glitter. Beautiful chaos with a side of 'wait, what just happened?'",
    "90% impulse, 10% regret, 100% memorable.",
  ],
  "main-character": [
    "10/10 charisma, 0/10 chill. And you wouldn't have it any other way.",
    "Your energy doesn't just fill a room — it RENOVATES it.",
    "Like a firework show — loud, bright, and impossible to ignore.",
  ],
  "professional-yapper": [
    "Perpetually iced-coffee-wired with a generous side of passion.",
    "Your energy is contagious — like verbal yawning but way more fun.",
    "Bouncing between topics at the speed of light, fueled by curiosity and espresso.",
  ],
  "secret-softie": [
    "Lowkey everywhere but the feelings go ALL the way up.",
    "Quiet storm energy. Calm on the surface, swirling underneath.",
    "Like a cat — independent on the outside, absolute mush on the inside.",
  ],
  "golden-retriever": [
    "Loyalty is your love language and you will ride for your people HARD.",
    "Pure positivity with a tail-wagging energy that lights up every room.",
    "Infectious happiness. People literally feel better after spending time with you.",
  ],
  "the-unbothered": [
    "Chill with a capital C. Your zen is both admired and mildly envied.",
    "Like a still pond — nothing disturbs your surface, but there's a whole world underneath.",
    "Defcon-level calm. Nuclear option: not caring at all.",
  ],
  "emotional-support": [
    "Nurturing and warm, but remember — you can't pour from an empty cup.",
    "Your energy is a weighted blanket — comforting, grounding, and always there.",
    "Like a cozy cafe on a rainy day — warm, inviting, and exactly what people need.",
  ],
  "overthinker-supreme": [
    "Anxiety wrapped in an 'I've got this' bow. Spoiler: you DO got this.",
    "Your brain is Google Chrome with 147 tabs open. Somehow, it still works.",
    "Like a supercomputer running on feelings. Efficient? Debatable. Impressive? Absolutely.",
  ],
};

export const hiddenTraitVariations: Record<PersonalityTypeId, string[]> = {
  "soft-chaos": [
    "You rehearse conversations in the shower that will literally never happen.",
    "You've written entire text conversations in your head that you'll never send.",
    "Your random 3 AM thoughts could honestly be a bestselling book.",
  ],
  "main-character": [
    "You practice your reactions in the mirror. And they're always perfect.",
    "You've assigned theme songs to different eras of your life.",
    "Your life has act breaks and you're very intentional about it.",
  ],
  "professional-yapper": [
    "You remember every detail anyone has ever told you. It's both a gift and a weapon.",
    "You could write a memoir just from your voice note history.",
    "Your browser history is 90% random questions you needed to answer IMMEDIATELY.",
  ],
  "secret-softie": [
    "You have at least 3 unsent texts that are basically love letters.",
    "You've cried at a commercial. More than once. It was about laundry detergent.",
    "Your playlist has 'sad songs' but they're actually 'feel every emotion ever' songs.",
  ],
  "golden-retriever": [
    "You forgive too easily, but that's because your heart is made of actual gold.",
    "You'd cancel all plans for a friend in crisis and never think twice about it.",
    "Your hugs have been scientifically proven to reduce stress levels.",
  ],
  "the-unbothered": [
    "You care way more than you let on. The mask is just really, really good.",
    "You've practiced your 'I'm fine' face in every reflective surface known to mankind.",
    "Deep down, you're moved by the little things. You just won't admit it.",
  ],
  "emotional-support": [
    "Sometimes you absorb too much. It's okay to set boundaries, beautiful soul.",
    "You check on people who haven't checked on you in months. That's rare.",
    "You've got a sixth sense for when someone's not okay, even through text.",
  ],
  "overthinker-supreme": [
    "That 'random' thing you said in 2019? Yeah, you still think about it at 3 AM.",
    "You have a catalog of every embarrassing moment indexed by severity.",
    "Your anxiety tells you 847 scenarios that could go wrong. You prepare for all of them.",
  ],
};

// ============================================================
// Scoring helpers
// ============================================================
export function calculatePersonality(
  answers: Record<number, string>
): PersonalityTypeId {
  const scores: Record<PersonalityTypeId, number> = {
    "soft-chaos": 0,
    "main-character": 0,
    "professional-yapper": 0,
    "secret-softie": 0,
    "golden-retriever": 0,
    "the-unbothered": 0,
    "emotional-support": 0,
    "overthinker-supreme": 0,
  };

  for (const question of quizQuestions) {
    const answerId = answers[question.id];
    if (!answerId) continue;

    const option = question.options.find((o) => o.id === answerId);
    if (option) {
      scores[option.personalityType]++;
    }
  }

  // Find the max score
  const maxScore = Math.max(...Object.values(scores));
  const topTypes = Object.entries(scores)
    .filter(([, score]) => score === maxScore)
    .map(([type]) => type as PersonalityTypeId);

  // If there's a tie, pick randomly
  if (topTypes.length > 1) {
    return topTypes[Math.floor(Math.random() * topTypes.length)];
  }

  return topTypes[0];
}

export function getVariatedResult(
  typeId: PersonalityTypeId,
  seed?: number
): PersonalityResult {
  const base = { ...personalityResults[typeId] };
  const randomIndex = seed !== undefined ? seed % 3 : Math.floor(Math.random() * 3);

  // Apply variations
  base.vibe = vibeVariations[typeId][randomIndex] || base.vibe;
  base.energyLevel = energyVariations[typeId][randomIndex] || base.energyLevel;
  base.hiddenTrait =
    hiddenTraitVariations[typeId][randomIndex] || base.hiddenTrait;

  // Vary match percentage slightly
  base.matchPercent = Math.floor(Math.random() * 12) + 78; // 78-89%

  return base;
}

// ============================================================
// Friend comparison helpers
// ============================================================
export interface TraitScore {
  trait: string;
  label: string;
  emoji: string;
  selfScore: number;
  friendScore: number;
}

const traitLabels: Record<string, { label: string; emoji: string }> = {
  social: { label: "Social Butterfly", emoji: "🦋" },
  calm: { label: "Zen Master", emoji: "🧘" },
  playful: { label: "Fun Generator", emoji: "🎪" },
  open: { label: "Heart on Sleeve", emoji: "💖" },
  chaotic: { label: "Chaos Agent", emoji: "🌪️" },
  guarded: { label: "Mystery Keeper", emoji: "🔒" },
};

const personalityTraitMap: Record<PersonalityTypeId, Record<string, number>> = {
  "soft-chaos": { social: 6, calm: 2, playful: 9, open: 7, chaotic: 10, guarded: 3 },
  "main-character": { social: 9, calm: 2, playful: 8, open: 6, chaotic: 7, guarded: 2 },
  "professional-yapper": { social: 9, calm: 3, playful: 7, open: 8, chaotic: 5, guarded: 2 },
  "secret-softie": { social: 4, calm: 7, playful: 4, open: 9, chaotic: 3, guarded: 8 },
  "golden-retriever": { social: 10, calm: 5, playful: 8, open: 10, chaotic: 6, guarded: 1 },
  "the-unbothered": { social: 3, calm: 10, playful: 3, open: 4, chaotic: 1, guarded: 9 },
  "emotional-support": { social: 6, calm: 7, playful: 4, open: 10, chaotic: 2, guarded: 5 },
  "overthinker-supreme": { social: 3, calm: 5, playful: 3, open: 7, chaotic: 6, guarded: 9 },
};

export function getTraitComparison(
  selfType: PersonalityTypeId,
  friendAnswers: Record<number, string>
): TraitScore[] {
  const selfTraits = personalityTraitMap[selfType];

  // Calculate friend trait scores from answers
  const friendScores: Record<string, number> = {};
  for (const question of friendQuestions) {
    const answerId = friendAnswers[question.id];
    if (!answerId) continue;
    const option = question.options.find((o) => o.id === answerId);
    if (option) {
      friendScores[option.trait] = (friendScores[option.trait] || 0) + 1;
    }
  }

  // Normalize friend scores to 1-10 scale
  const maxFriendScore = Math.max(...Object.values(friendScores), 1);

  const traits = ["social", "calm", "playful", "open", "chaotic", "guarded"];

  return traits.map((trait) => {
    const info = traitLabels[trait];
    const selfScore = selfTraits[trait] || 5;
    const rawFriendScore = friendScores[trait] || 0;
    const friendScore = Math.round((rawFriendScore / maxFriendScore) * 10);

    return {
      trait,
      label: info.label,
      emoji: info.emoji,
      selfScore,
      friendScore: Math.max(1, Math.min(10, friendScore)),
    };
  });
}
