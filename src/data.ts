export type Category = "strength" | "cardio" | "yoga" | "hiit";
export type Tone = "green" | "blue" | "violet" | "orange";

export type Exercise = { name: string; detail: string };
export type Day = { label: string; exercises: Exercise[] };

export type Program = {
  id: string;
  category: Category;
  kicker: string;
  title: string;
  lede: string;
  weeks: number;
  perWeek: string;
  minutes: number;
  countLabel: string;
  unit: "sessions" | "runs" | "days";
  seedDone: number;
  tone: Tone;
  days: Day[];
};

export const categoryMeta: Record<Category, { label: string; tone: Tone }> = {
  strength: { label: "Strength", tone: "green" },
  cardio: { label: "Cardio", tone: "blue" },
  yoga: { label: "Yoga", tone: "violet" },
  hiit: { label: "HIIT", tone: "orange" },
};

export const filters: { id: "all" | Category; label: string }[] = [
  { id: "all", label: "All" },
  { id: "strength", label: "Strength" },
  { id: "cardio", label: "Cardio" },
  { id: "yoga", label: "Yoga" },
  { id: "hiit", label: "HIIT" },
];

export const programs: Program[] = [
  {
    id: "strength",
    category: "strength",
    kicker: "STRENGTH · 6-WEEK PROGRAM",
    title: "Strength foundations",
    lede: "Four sessions a week that build squat, push, pull and carry strength.",
    weeks: 6,
    perWeek: "4× / week",
    minutes: 32,
    countLabel: "6 exercises",
    unit: "sessions",
    seedDone: 1,
    tone: "green",
    days: [
      {
        label: "Day 1",
        exercises: [
          { name: "Goblet squat", detail: "3 × 10 reps · 12 kg · 4 min" },
          { name: "Dumbbell bench press", detail: "3 × 8 reps · 16 kg · 5 min" },
          { name: "Bent-over row", detail: "3 × 12 reps · 14 kg · 4 min" },
          { name: "Farmer carry", detail: "3 rounds × 40 m · 20 kg · 3 min" },
          { name: "Romanian deadlift", detail: "3 × 10 reps · 16 kg · 4 min" },
          { name: "Front plank", detail: "3 × 45 sec · 3 min" },
        ],
      },
      {
        label: "Day 2",
        exercises: [
          { name: "Split squat", detail: "3 × 8 reps each leg · 10 kg · 5 min" },
          { name: "Overhead press", detail: "3 × 8 reps · 12 kg · 4 min" },
          { name: "Lat pulldown", detail: "3 × 12 reps · 30 kg · 4 min" },
          { name: "Step-up", detail: "3 × 10 reps each leg · 8 kg · 4 min" },
          { name: "Hip thrust", detail: "3 × 12 reps · 24 kg · 4 min" },
          { name: "Side plank", detail: "3 × 30 sec each side · 3 min" },
        ],
      },
      {
        label: "Day 3",
        exercises: [
          { name: "Dumbbell deadlift", detail: "4 × 8 reps · 20 kg · 5 min" },
          { name: "Incline press", detail: "3 × 10 reps · 14 kg · 4 min" },
          { name: "Single-arm row", detail: "3 × 12 reps · 16 kg · 4 min" },
          { name: "Walking lunge", detail: "3 × 12 steps · 8 kg · 4 min" },
          { name: "Suitcase carry", detail: "3 rounds × 30 m · 18 kg · 3 min" },
          { name: "Dead bug", detail: "3 × 12 reps · 3 min" },
        ],
      },
      {
        label: "Day 4",
        exercises: [
          { name: "Front squat", detail: "4 × 8 reps · 16 kg · 5 min" },
          { name: "Push press", detail: "3 × 8 reps · 12 kg · 4 min" },
          { name: "Chest-supported row", detail: "3 × 12 reps · 14 kg · 4 min" },
          { name: "Box step-over", detail: "3 × 10 reps each side · 3 min" },
          { name: "Glute bridge", detail: "3 × 15 reps · 3 min" },
          { name: "Hollow hold", detail: "3 × 30 sec · 3 min" },
        ],
      },
    ],
  },
  {
    id: "cardio",
    category: "cardio",
    kicker: "CARDIO · 8-WEEK PROGRAM",
    title: "5K runner build",
    lede: "Three runs a week that take you from walk-run intervals to a full 5K.",
    weeks: 8,
    perWeek: "3× / week",
    minutes: 48,
    countLabel: "6 exercises",
    unit: "runs",
    seedDone: 1,
    tone: "blue",
    days: [
      {
        label: "Day A",
        exercises: [
          { name: "Warm-up walk", detail: "5 min · easy pace" },
          { name: "Run 2 min", detail: "4 rounds · easy pace" },
          { name: "Walk 2 min", detail: "Between each run" },
          { name: "Stride drill", detail: "4 × 20 sec · full recovery" },
          { name: "Hill walk", detail: "6 min · steady climb" },
          { name: "Cool-down stretch", detail: "5 min · calves and hips" },
        ],
      },
      {
        label: "Day B",
        exercises: [
          { name: "Easy jog", detail: "10 min · talk pace" },
          { name: "Tempo run", detail: "3 × 4 min · 2 min walk" },
          { name: "Run 3 min", detail: "3 rounds · steady" },
          { name: "Walk recovery", detail: "90 sec between rounds" },
          { name: "Skipping drill", detail: "4 × 30 sec" },
          { name: "Cool-down walk", detail: "5 min" },
        ],
      },
      {
        label: "Day C",
        exercises: [
          { name: "Warm-up jog", detail: "5 min" },
          { name: "Interval 400 m", detail: "6 rounds · fast" },
          { name: "Walk 200 m", detail: "Between each interval" },
          { name: "Steady run", detail: "8 min · moderate" },
          { name: "Calf raise", detail: "2 × 15 reps" },
          { name: "Cool-down stretch", detail: "5 min" },
        ],
      },
      {
        label: "Long run",
        exercises: [
          { name: "Warm-up walk", detail: "5 min" },
          { name: "Long run", detail: "25 min · easy pace" },
          { name: "Walk break", detail: "2 min at halfway" },
          { name: "Finish strong", detail: "3 min · steady" },
          { name: "Hip mobility", detail: "5 min" },
          { name: "Cool-down walk", detail: "5 min" },
        ],
      },
    ],
  },
  {
    id: "yoga",
    category: "yoga",
    kicker: "YOGA · 3-WEEK PROGRAM",
    title: "Morning mobility",
    lede: "Short daily flows that open hips, spine and shoulders before the day starts.",
    weeks: 3,
    perWeek: "Daily",
    minutes: 20,
    countLabel: "6 poses",
    unit: "days",
    seedDone: 2,
    tone: "violet",
    days: [
      {
        label: "Day 1",
        exercises: [
          { name: "Cat-cow", detail: "8 slow rounds · 2 min" },
          { name: "Downward dog", detail: "5 breaths · 2 min" },
          { name: "Low lunge", detail: "45 sec each side" },
          { name: "Seated twist", detail: "30 sec each side" },
          { name: "Butterfly fold", detail: "1 min" },
          { name: "Child's pose", detail: "2 min" },
        ],
      },
      {
        label: "Day 2",
        exercises: [
          { name: "Neck rolls", detail: "1 min · slow" },
          { name: "Thread the needle", detail: "5 breaths each side" },
          { name: "Cobra", detail: "3 × 20 sec" },
          { name: "Pigeon pose", detail: "45 sec each side" },
          { name: "Half lord of the fishes", detail: "30 sec each side" },
          { name: "Savasana", detail: "3 min" },
        ],
      },
      {
        label: "Day 3",
        exercises: [
          { name: "Sun salutation A", detail: "5 rounds · 5 min" },
          { name: "Warrior II", detail: "5 breaths each side" },
          { name: "Triangle pose", detail: "4 breaths each side" },
          { name: "Wide-legged fold", detail: "1 min" },
          { name: "Bridge pose", detail: "3 × 20 sec" },
          { name: "Reclined twist", detail: "45 sec each side" },
        ],
      },
      {
        label: "Day 4",
        exercises: [
          { name: "Shoulder circles", detail: "1 min" },
          { name: "Puppy pose", detail: "1 min" },
          { name: "Gate pose", detail: "40 sec each side" },
          { name: "Lizard lunge", detail: "40 sec each side" },
          { name: "Happy baby", detail: "1 min" },
          { name: "Legs up the wall", detail: "3 min" },
        ],
      },
    ],
  },
  {
    id: "hiit",
    category: "hiit",
    kicker: "HIIT · 4-WEEK PROGRAM",
    title: "HIIT burn 20",
    lede: "Twenty minutes of work-rest intervals that keep your heart rate high.",
    weeks: 4,
    perWeek: "3× / week",
    minutes: 20,
    countLabel: "6 rounds",
    unit: "sessions",
    seedDone: 0,
    tone: "orange",
    days: [
      {
        label: "Day A",
        exercises: [
          { name: "Jump rope", detail: "40 sec work · 20 sec rest" },
          { name: "Burpee", detail: "40 sec work · 20 sec rest" },
          { name: "Mountain climber", detail: "40 sec work · 20 sec rest" },
          { name: "Squat jump", detail: "40 sec work · 20 sec rest" },
          { name: "High knees", detail: "40 sec work · 20 sec rest" },
          { name: "Plank shoulder tap", detail: "40 sec work · 20 sec rest" },
        ],
      },
      {
        label: "Day B",
        exercises: [
          { name: "Skater jump", detail: "40 sec work · 20 sec rest" },
          { name: "Push-up", detail: "40 sec work · 20 sec rest" },
          { name: "Jump lunge", detail: "40 sec work · 20 sec rest" },
          { name: "Bear crawl", detail: "40 sec work · 20 sec rest" },
          { name: "Sprint in place", detail: "40 sec work · 20 sec rest" },
          { name: "Hollow rock", detail: "40 sec work · 20 sec rest" },
        ],
      },
      {
        label: "Day C",
        exercises: [
          { name: "Box jump", detail: "40 sec work · 20 sec rest" },
          { name: "Dumbbell thruster", detail: "40 sec work · 20 sec rest" },
          { name: "Rowing sprint", detail: "40 sec work · 20 sec rest" },
          { name: "Burpee broad jump", detail: "40 sec work · 20 sec rest" },
          { name: "Wall sit", detail: "40 sec work · 20 sec rest" },
          { name: "V-up", detail: "40 sec work · 20 sec rest" },
        ],
      },
      {
        label: "Test day",
        exercises: [
          { name: "Warm-up", detail: "4 min · easy" },
          { name: "Max burpees", detail: "60 sec · count reps" },
          { name: "Rest", detail: "2 min" },
          { name: "Max jump rope", detail: "60 sec · count reps" },
          { name: "Rest", detail: "2 min" },
          { name: "Max plank hold", detail: "1 attempt · count time" },
        ],
      },
    ],
  },
];

export function findProgram(id: string): Program {
  return programs.find((p) => p.id === id) ?? programs[0];
}
