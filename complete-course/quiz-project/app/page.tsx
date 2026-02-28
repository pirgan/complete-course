"use client";

import { useState } from "react";

type PersonalityType =
  | "Bold Adventurer"
  | "Sweet Enthusiast"
  | "Zen Minimalist"
  | "Social Butterfly"
  | "Health Nut";

type QuizState = "intro" | "quiz" | "result";

interface Question {
  id: string;
  text: string;
  options: { emoji: string; text: string; personality: PersonalityType }[];
}

interface PersonalityResult {
  coffee: string;
  tagline: string;
}

const PERSONALITY_MAP: Record<PersonalityType, PersonalityResult> = {
  "Bold Adventurer": {
    coffee: "Double Espresso",
    tagline: "You live for intensity",
  },
  "Sweet Enthusiast": {
    coffee: "Caramel Latte",
    tagline: "Life's too short for bitter",
  },
  "Zen Minimalist": {
    coffee: "Black Coffee, Single Origin",
    tagline: "Simple. Clean. Perfect.",
  },
  "Social Butterfly": {
    coffee: "Cappuccino",
    tagline: "Coffee is better with company",
  },
  "Health Nut": {
    coffee: "Oat Milk Americano",
    tagline: "Wellness in every sip",
  },
};

const QUESTIONS: Question[] = [
  {
    id: "q1",
    text: "It's Friday night. What are you most likely doing?",
    options: [
      { emoji: "🎬", text: "Binge-watching something everyone's been talking about", personality: "Sweet Enthusiast" },
      { emoji: "🌙", text: "Still at the office or grinding on a side project", personality: "Bold Adventurer" },
      { emoji: "🧘", text: "Meditating or doing a slow evening wind-down", personality: "Zen Minimalist" },
      { emoji: "🍕", text: "Hosting friends for dinner or games", personality: "Social Butterfly" },
      { emoji: "🥗", text: "Meal prepping for the week ahead", personality: "Health Nut" },
    ],
  },
  {
    id: "q2",
    text: "You have a free weekend with no plans. What sounds most exciting?",
    options: [
      { emoji: "✈️", text: "Last-minute flight somewhere I've never been", personality: "Bold Adventurer" },
      { emoji: "🛋️", text: "Cozy at home with snacks and a good show", personality: "Sweet Enthusiast" },
      { emoji: "🥐", text: "Farmers market and long brunch with friends", personality: "Social Butterfly" },
      { emoji: "🌿", text: "Morning yoga, smoothie, maybe a hike", personality: "Health Nut" },
      { emoji: "📖", text: "Reading, journaling, total quiet", personality: "Zen Minimalist" },
    ],
  },
  {
    id: "q3",
    text: "Pick a Netflix show that feels most like you:",
    options: [
      { emoji: "🏃", text: "The Bear — intense, high-stakes, all-in", personality: "Bold Adventurer" },
      { emoji: "🌸", text: "Emily in Paris — fun, colorful, indulgent", personality: "Sweet Enthusiast" },
      { emoji: "🔬", text: "Abstract: The Art of Design — thoughtful and beautiful", personality: "Zen Minimalist" },
      { emoji: "😂", text: "The Office — it's always better with people", personality: "Social Butterfly" },
      { emoji: "🌱", text: "Chef's Table — mindful, intentional, clean", personality: "Health Nut" },
    ],
  },
  {
    id: "q4",
    text: "What's your relationship with your phone?",
    options: [
      { emoji: "📵", text: "I keep it on silent and check it on my schedule", personality: "Zen Minimalist" },
      { emoji: "💬", text: "It's basically an extension of my arm — I love staying connected", personality: "Social Butterfly" },
      { emoji: "📊", text: "I track my steps, sleep, and water intake on it", personality: "Health Nut" },
      { emoji: "📸", text: "Always open for a good photo or spontaneous moment", personality: "Bold Adventurer" },
      { emoji: "🎵", text: "Mostly for music, shows, and treating myself to things I shouldn't buy", personality: "Sweet Enthusiast" },
    ],
  },
  {
    id: "q5",
    text: "You're at a party. Where do you end up?",
    options: [
      { emoji: "🎤", text: "In the middle of it, making people laugh", personality: "Social Butterfly" },
      { emoji: "🌿", text: "On the balcony with one good conversation", personality: "Zen Minimalist" },
      { emoji: "🕺", text: "On the dance floor or doing something spontaneous", personality: "Bold Adventurer" },
      { emoji: "🍰", text: "By the food table, honestly", personality: "Sweet Enthusiast" },
      { emoji: "🥤", text: "Sipping something healthy and leaving by 10pm", personality: "Health Nut" },
    ],
  },
  {
    id: "q6",
    text: "Pick a color that feels most like you right now:",
    options: [
      { emoji: "🔴", text: "Deep red — bold and energized", personality: "Bold Adventurer" },
      { emoji: "🌸", text: "Soft pink — sweet and feel-good", personality: "Sweet Enthusiast" },
      { emoji: "⬜", text: "Clean white — clear and uncluttered", personality: "Zen Minimalist" },
      { emoji: "💛", text: "Warm yellow — bright and social", personality: "Social Butterfly" },
      { emoji: "🌿", text: "Forest green — grounded and vital", personality: "Health Nut" },
    ],
  },
];

function getWinner(answers: Record<string, PersonalityType>): PersonalityType {
  const counts: Record<PersonalityType, number> = {
    "Bold Adventurer": 0,
    "Sweet Enthusiast": 0,
    "Zen Minimalist": 0,
    "Social Butterfly": 0,
    "Health Nut": 0,
  };
  for (const personality of Object.values(answers)) {
    counts[personality]++;
  }
  let winner: PersonalityType = "Bold Adventurer";
  let max = -1;
  for (const [personality, count] of Object.entries(counts) as [PersonalityType, number][]) {
    if (count > max) {
      max = count;
      winner = personality;
    }
  }
  return winner;
}

export default function Home() {
  const [state, setState] = useState<QuizState>("intro");
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<string, PersonalityType>>({});
  const [result, setResult] = useState<PersonalityType | null>(null);

  function startQuiz() {
    setCurrentQ(0);
    setAnswers({});
    setResult(null);
    setState("quiz");
  }

  function handleAnswer(personality: PersonalityType) {
    const question = QUESTIONS[currentQ];
    const newAnswers = { ...answers, [question.id]: personality };
    setAnswers(newAnswers);

    if (currentQ + 1 < QUESTIONS.length) {
      setCurrentQ(currentQ + 1);
    } else {
      const winner = getWinner(newAnswers);
      setResult(winner);
      setState("result");
    }
  }

  const progress = ((currentQ) / QUESTIONS.length) * 100;

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      {state === "intro" && (
        <div
          className="w-full max-w-lg rounded-3xl p-10 text-center"
          style={{
            background: "#fffaf4",
            boxShadow: "0 8px 40px rgba(184,115,51,0.15)",
          }}
        >
          <div className="text-6xl mb-6">☕</div>
          <h1
            className="font-heading text-4xl font-bold mb-4 leading-tight"
            style={{ color: "#2d1a0e" }}
          >
            What's Your Coffee Personality?
          </h1>
          <p className="text-lg mb-8" style={{ color: "#7a5c44" }}>
            Answer 6 quick questions and discover the coffee that matches your vibe.
          </p>
          <button
            onClick={startQuiz}
            className="px-8 py-4 rounded-full text-white text-lg font-semibold transition-all duration-200 hover:scale-105 active:scale-95"
            style={{ background: "#b87333" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#9a6128")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#b87333")}
          >
            Start Quiz →
          </button>
        </div>
      )}

      {state === "quiz" && (
        <div
          className="w-full max-w-lg rounded-3xl overflow-hidden"
          style={{
            background: "#fffaf4",
            boxShadow: "0 8px 40px rgba(184,115,51,0.15)",
          }}
        >
          <div className="p-8 pb-6">
            <div className="flex justify-between items-center mb-6">
              <span className="text-sm font-medium" style={{ color: "#7a5c44" }}>
                Question {currentQ + 1} of {QUESTIONS.length}
              </span>
              <span className="text-sm font-medium" style={{ color: "#b87333" }}>
                ☕
              </span>
            </div>

            <h2
              className="font-heading text-2xl font-bold mb-6 leading-snug"
              style={{ color: "#2d1a0e" }}
            >
              {QUESTIONS[currentQ].text}
            </h2>

            <div className="flex flex-col gap-3">
              {QUESTIONS[currentQ].options.map((option) => (
                <button
                  key={option.personality}
                  onClick={() => handleAnswer(option.personality)}
                  className="w-full text-left px-5 py-4 rounded-2xl border-2 transition-all duration-150 hover:scale-[1.01] active:scale-[0.99] flex items-center gap-3"
                  style={{
                    borderColor: "#e8d5be",
                    background: "#fff8f2",
                    color: "#2d1a0e",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#b87333";
                    e.currentTarget.style.background = "#fff3e6";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "#e8d5be";
                    e.currentTarget.style.background = "#fff8f2";
                  }}
                >
                  <span className="text-2xl flex-shrink-0">{option.emoji}</span>
                  <span className="text-base leading-snug">{option.text}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Progress bar at bottom */}
          <div className="h-2 w-full" style={{ background: "#e8d5be" }}>
            <div
              className="h-2 transition-all duration-500"
              style={{ width: `${progress}%`, background: "#b87333" }}
            />
          </div>
        </div>
      )}

      {state === "result" && result && (
        <div
          className="w-full max-w-lg rounded-3xl p-10 text-center"
          style={{
            background: "#fffaf4",
            boxShadow: "0 8px 40px rgba(184,115,51,0.15)",
          }}
        >
          <div className="text-6xl mb-4">☕</div>
          <p className="text-sm font-medium uppercase tracking-widest mb-2" style={{ color: "#b87333" }}>
            Your result
          </p>
          <h2
            className="font-heading text-3xl font-bold mb-2 leading-tight"
            style={{ color: "#2d1a0e" }}
          >
            You're a {result}!
          </h2>
          <p className="text-xl font-semibold mb-1" style={{ color: "#b87333" }}>
            Your coffee: {PERSONALITY_MAP[result].coffee}
          </p>
          <p className="text-base mb-8 italic" style={{ color: "#7a5c44" }}>
            "{PERSONALITY_MAP[result].tagline}"
          </p>

          <button
            onClick={startQuiz}
            className="px-8 py-3 rounded-full border-2 text-base font-semibold transition-all duration-200 hover:scale-105 active:scale-95"
            style={{ borderColor: "#b87333", color: "#b87333", background: "transparent" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#b87333";
              e.currentTarget.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = "#b87333";
            }}
          >
            Retake Quiz
          </button>
        </div>
      )}
    </div>
  );
}
