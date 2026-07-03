// Exercise types are referenced by exerciseId string lookups

export interface TrainingDay {
  name: string;
  exercises: {
    exerciseId: string;
    sets: number;
    reps: string;
    rest: string;
  }[];
}

export interface TrainingPlan {
  id: string;
  name: string;
  goal: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  description: string;
  daysPerWeek: number;
  schedule: TrainingDay[];
}

export const trainingPlans: TrainingPlan[] = [
  // ===== 减脂计划 =====
  {
    id: 'fat-loss-beginner',
    name: '新手减脂计划',
    goal: '减脂',
    level: 'beginner',
    description: '适合刚接触健身的减脂人群，以全身训练为主，配合有氧运动。每周4天训练，强度适中。',
    daysPerWeek: 4,
    schedule: [
      {
        name: 'Day 1 - 全身力量',
        exercises: [
          { exerciseId: 'pushup', sets: 3, reps: '8-12次', rest: '60秒' },
          { exerciseId: 'squat', sets: 3, reps: '12-15次', rest: '60秒' },
          { exerciseId: 'lat-pulldown', sets: 3, reps: '12-15次', rest: '60秒' },
          { exerciseId: 'lateral-raise', sets: 3, reps: '15次', rest: '45秒' },
          { exerciseId: 'plank', sets: 3, reps: '30秒', rest: '30秒' },
          { exerciseId: 'lunge', sets: 3, reps: '每侧10次', rest: '45秒' },
        ],
      },
      {
        name: 'Day 2 - 有氧日',
        exercises: [
          { exerciseId: 'jump-rope', sets: 1, reps: '15分钟', rest: '-' },
          { exerciseId: 'high-knees', sets: 3, reps: '40秒', rest: '20秒' },
          { exerciseId: 'jumping-jack', sets: 3, reps: '40秒', rest: '20秒' },
          { exerciseId: 'mountain-climber', sets: 3, reps: '30秒', rest: '20秒' },
          { exerciseId: 'burpee', sets: 3, reps: '10次', rest: '30秒' },
          { exerciseId: 'crunch', sets: 3, reps: '20次', rest: '30秒' },
        ],
      },
      {
        name: 'Day 3 - 全身力量',
        exercises: [
          { exerciseId: 'dumbbell-press', sets: 3, reps: '12-15次', rest: '60秒' },
          { exerciseId: 'seated-row', sets: 3, reps: '12-15次', rest: '60秒' },
          { exerciseId: 'leg-press', sets: 3, reps: '15次', rest: '60秒' },
          { exerciseId: 'ohp', sets: 3, reps: '12次', rest: '60秒' },
          { exerciseId: 'russian-twist', sets: 3, reps: '每侧15次', rest: '30秒' },
          { exerciseId: 'calf-raise', sets: 3, reps: '20次', rest: '30秒' },
        ],
      },
      {
        name: 'Day 4 - HIIT',
        exercises: [
          { exerciseId: 'jump-rope', sets: 1, reps: '5分钟热身', rest: '-' },
          { exerciseId: 'burpee', sets: 4, reps: '15次', rest: '30秒' },
          { exerciseId: 'mountain-climber', sets: 4, reps: '40秒', rest: '20秒' },
          { exerciseId: 'thruster', sets: 4, reps: '12次', rest: '30秒' },
          { exerciseId: 'jumping-jack', sets: 4, reps: '40秒', rest: '20秒' },
          { exerciseId: 'bicycle-crunch', sets: 3, reps: '20次', rest: '30秒' },
        ],
      },
    ],
  },
  {
    id: 'fat-loss-intermediate',
    name: '进阶减脂计划',
    goal: '减脂',
    level: 'intermediate',
    description: '适合有一定基础的减脂人群，三分化力量训练+每天有氧，每周5-6天训练。',
    daysPerWeek: 6,
    schedule: [
      {
        name: 'Day 1 - 上肢推力 + 有氧',
        exercises: [
          { exerciseId: 'bench-press', sets: 4, reps: '10-12次', rest: '60秒' },
          { exerciseId: 'incline-press', sets: 3, reps: '12次', rest: '60秒' },
          { exerciseId: 'ohp', sets: 4, reps: '10-12次', rest: '60秒' },
          { exerciseId: 'lateral-raise', sets: 4, reps: '15次', rest: '45秒' },
          { exerciseId: 'tricep-pushdown', sets: 3, reps: '15次', rest: '45秒' },
          { exerciseId: 'jump-rope', sets: 1, reps: '20分钟', rest: '-' },
        ],
      },
      {
        name: 'Day 2 - 下肢力量',
        exercises: [
          { exerciseId: 'squat', sets: 4, reps: '10-12次', rest: '90秒' },
          { exerciseId: 'romanian-dl', sets: 4, reps: '12次', rest: '60秒' },
          { exerciseId: 'bulgarian-split', sets: 3, reps: '每侧10次', rest: '60秒' },
          { exerciseId: 'leg-curl', sets: 3, reps: '15次', rest: '45秒' },
          { exerciseId: 'calf-raise', sets: 4, reps: '20次', rest: '30秒' },
          { exerciseId: 'dead-bug', sets: 3, reps: '每侧10次', rest: '30秒' },
        ],
      },
      {
        name: 'Day 3 - 上肢拉力 + 有氧',
        exercises: [
          { exerciseId: 'deadlift', sets: 4, reps: '8-10次', rest: '90秒' },
          { exerciseId: 'pullup', sets: 4, reps: '尽力', rest: '90秒' },
          { exerciseId: 'seated-row', sets: 3, reps: '12次', rest: '60秒' },
          { exerciseId: 'face-pull', sets: 3, reps: '15次', rest: '45秒' },
          { exerciseId: 'barbell-curl', sets: 3, reps: '12次', rest: '45秒' },
          { exerciseId: 'jump-rope', sets: 1, reps: '20分钟', rest: '-' },
        ],
      },
      {
        name: 'Day 4 - HIIT + 核心',
        exercises: [
          { exerciseId: 'jump-rope', sets: 1, reps: '5分钟热身', rest: '-' },
          { exerciseId: 'burpee', sets: 5, reps: '15次', rest: '30秒' },
          { exerciseId: 'mountain-climber', sets: 4, reps: '40秒', rest: '20秒' },
          { exerciseId: 'kettlebell-swing', sets: 4, reps: '20次', rest: '30秒' },
          { exerciseId: 'plank', sets: 3, reps: '60秒', rest: '30秒' },
          { exerciseId: 'bicycle-crunch', sets: 4, reps: '25次', rest: '30秒' },
        ],
      },
      {
        name: 'Day 5 - 全身力量',
        exercises: [
          { exerciseId: 'squat', sets: 4, reps: '10-12次', rest: '60秒' },
          { exerciseId: 'bench-press', sets: 4, reps: '10-12次', rest: '60秒' },
          { exerciseId: 'barbell-row', sets: 4, reps: '10-12次', rest: '60秒' },
          { exerciseId: 'ohp', sets: 3, reps: '12次', rest: '60秒' },
          { exerciseId: 'lunge', sets: 3, reps: '每侧12次', rest: '45秒' },
          { exerciseId: 'hanging-leg-raise', sets: 3, reps: '15次', rest: '45秒' },
        ],
      },
      {
        name: 'Day 6 - 有氧日',
        exercises: [
          { exerciseId: 'jump-rope', sets: 1, reps: '30分钟', rest: '-' },
          { exerciseId: 'high-knees', sets: 3, reps: '45秒', rest: '15秒' },
          { exerciseId: 'jumping-jack', sets: 3, reps: '45秒', rest: '15秒' },
          { exerciseId: 'box-jump', sets: 3, reps: '12次', rest: '30秒' },
          { exerciseId: 'crunch', sets: 3, reps: '25次', rest: '30秒' },
        ],
      },
    ],
  },

  // ===== 增肌计划 =====
  {
    id: 'muscle-gain-beginner',
    name: '新手增肌计划（三分化）',
    goal: '增肌',
    level: 'beginner',
    description: '经典的三分化训练（推/拉/腿），每周训练6天，每次训练集中在特定肌群，适合增肌新手。',
    daysPerWeek: 6,
    schedule: [
      {
        name: 'Day 1 - 推力日（胸+肩+三头）',
        exercises: [
          { exerciseId: 'bench-press', sets: 4, reps: '8-10次', rest: '90秒' },
          { exerciseId: 'incline-press', sets: 3, reps: '10-12次', rest: '60秒' },
          { exerciseId: 'ohp', sets: 3, reps: '8-10次', rest: '90秒' },
          { exerciseId: 'lateral-raise', sets: 4, reps: '12-15次', rest: '45秒' },
          { exerciseId: 'tricep-pushdown', sets: 3, reps: '12-15次', rest: '45秒' },
          { exerciseId: 'close-grip-press', sets: 3, reps: '10-12次', rest: '60秒' },
        ],
      },
      {
        name: 'Day 2 - 拉力日（背+二头+后肩）',
        exercises: [
          { exerciseId: 'deadlift', sets: 3, reps: '6-8次', rest: '120秒' },
          { exerciseId: 'lat-pulldown', sets: 4, reps: '8-10次', rest: '90秒' },
          { exerciseId: 'seated-row', sets: 3, reps: '10-12次', rest: '60秒' },
          { exerciseId: 'face-pull', sets: 3, reps: '15次', rest: '45秒' },
          { exerciseId: 'barbell-curl', sets: 4, reps: '10-12次', rest: '45秒' },
          { exerciseId: 'hammer-curl', sets: 3, reps: '12-15次', rest: '45秒' },
        ],
      },
      {
        name: 'Day 3 - 腿部日',
        exercises: [
          { exerciseId: 'squat', sets: 4, reps: '8-10次', rest: '120秒' },
          { exerciseId: 'leg-press', sets: 3, reps: '10-12次', rest: '90秒' },
          { exerciseId: 'romanian-dl', sets: 3, reps: '10-12次', rest: '90秒' },
          { exerciseId: 'leg-curl', sets: 3, reps: '12-15次', rest: '60秒' },
          { exerciseId: 'calf-raise', sets: 4, reps: '15-20次', rest: '45秒' },
          { exerciseId: 'crunch', sets: 3, reps: '20次', rest: '30秒' },
        ],
      },
      {
        name: 'Day 4 - 推力日2',
        exercises: [
          { exerciseId: 'dumbbell-press', sets: 4, reps: '10-12次', rest: '60秒' },
          { exerciseId: 'dumbbell-fly', sets: 3, reps: '12-15次', rest: '45秒' },
          { exerciseId: 'arnold-press', sets: 3, reps: '10-12次', rest: '60秒' },
          { exerciseId: 'lateral-raise', sets: 4, reps: '15次', rest: '45秒' },
          { exerciseId: 'tricep-pushdown', sets: 4, reps: '12-15次', rest: '45秒' },
          { exerciseId: 'pushup', sets: 3, reps: '力竭', rest: '60秒' },
        ],
      },
      {
        name: 'Day 5 - 拉力日2',
        exercises: [
          { exerciseId: 'barbell-row', sets: 4, reps: '8-10次', rest: '90秒' },
          { exerciseId: 'pullup', sets: 3, reps: '尽力', rest: '90秒' },
          { exerciseId: 'seated-row', sets: 3, reps: '12次', rest: '60秒' },
          { exerciseId: 'rear-delt-fly', sets: 3, reps: '15次', rest: '45秒' },
          { exerciseId: 'preacher-curl', sets: 3, reps: '12次', rest: '45秒' },
          { exerciseId: 'concentration-curl', sets: 3, reps: '12-15次', rest: '45秒' },
        ],
      },
      {
        name: 'Day 6 - 腿部日2',
        exercises: [
          { exerciseId: 'squat', sets: 4, reps: '10-12次', rest: '90秒' },
          { exerciseId: 'bulgarian-split', sets: 3, reps: '每侧10次', rest: '60秒' },
          { exerciseId: 'leg-press', sets: 3, reps: '12-15次', rest: '60秒' },
          { exerciseId: 'lunge', sets: 3, reps: '每侧12次', rest: '45秒' },
          { exerciseId: 'calf-raise', sets: 4, reps: '20次', rest: '30秒' },
          { exerciseId: 'plank', sets: 3, reps: '60秒', rest: '30秒' },
        ],
      },
    ],
  },
  {
    id: 'muscle-gain-advanced',
    name: '进阶增肌计划（五分化）',
    goal: '增肌',
    level: 'advanced',
    description: '经典的五分化训练（胸/背/腿/肩/臂），每个肌群每周训练一次，强度大容量大。',
    daysPerWeek: 5,
    schedule: [
      {
        name: 'Day 1 - 胸部',
        exercises: [
          { exerciseId: 'bench-press', sets: 5, reps: '6-10次', rest: '120秒' },
          { exerciseId: 'incline-press', sets: 4, reps: '8-12次', rest: '90秒' },
          { exerciseId: 'dumbbell-fly', sets: 4, reps: '12-15次', rest: '60秒' },
          { exerciseId: 'cable-fly', sets: 3, reps: '15次', rest: '45秒' },
          { exerciseId: 'chest-dip', sets: 3, reps: '10-12次', rest: '60秒' },
          { exerciseId: 'pushup', sets: 3, reps: '力竭', rest: '60秒' },
        ],
      },
      {
        name: 'Day 2 - 背部',
        exercises: [
          { exerciseId: 'deadlift', sets: 4, reps: '5-8次', rest: '120秒' },
          { exerciseId: 'pullup', sets: 4, reps: '8-12次', rest: '90秒' },
          { exerciseId: 'barbell-row', sets: 4, reps: '8-10次', rest: '90秒' },
          { exerciseId: 'seated-row', sets: 3, reps: '10-12次', rest: '60秒' },
          { exerciseId: 'lat-pulldown', sets: 3, reps: '12次', rest: '60秒' },
          { exerciseId: 'face-pull', sets: 3, reps: '15次', rest: '45秒' },
        ],
      },
      {
        name: 'Day 3 - 肩部',
        exercises: [
          { exerciseId: 'ohp', sets: 5, reps: '6-10次', rest: '90秒' },
          { exerciseId: 'lateral-raise', sets: 5, reps: '12-15次', rest: '45秒' },
          { exerciseId: 'front-raise', sets: 3, reps: '12-15次', rest: '45秒' },
          { exerciseId: 'rear-delt-fly', sets: 4, reps: '15次', rest: '45秒' },
          { exerciseId: 'arnold-press', sets: 3, reps: '10-12次', rest: '60秒' },
          { exerciseId: 'face-pull', sets: 3, reps: '15次', rest: '45秒' },
        ],
      },
      {
        name: 'Day 4 - 腿部',
        exercises: [
          { exerciseId: 'squat', sets: 5, reps: '6-10次', rest: '120秒' },
          { exerciseId: 'romanian-dl', sets: 4, reps: '8-10次', rest: '90秒' },
          { exerciseId: 'leg-press', sets: 4, reps: '10-12次', rest: '90秒' },
          { exerciseId: 'bulgarian-split', sets: 3, reps: '每侧10次', rest: '60秒' },
          { exerciseId: 'leg-curl', sets: 4, reps: '12-15次', rest: '60秒' },
          { exerciseId: 'calf-raise', sets: 5, reps: '15-20次', rest: '45秒' },
        ],
      },
      {
        name: 'Day 5 - 手臂',
        exercises: [
          { exerciseId: 'barbell-curl', sets: 4, reps: '8-10次', rest: '60秒' },
          { exerciseId: 'hammer-curl', sets: 3, reps: '10-12次', rest: '45秒' },
          { exerciseId: 'preacher-curl', sets: 3, reps: '12-15次', rest: '45秒' },
          { exerciseId: 'close-grip-press', sets: 4, reps: '8-10次', rest: '60秒' },
          { exerciseId: 'tricep-pushdown', sets: 4, reps: '12-15次', rest: '45秒' },
          { exerciseId: 'concentration-curl', sets: 3, reps: '12-15次', rest: '45秒' },
        ],
      },
    ],
  },

  // ===== 塑形计划 =====
  {
    id: 'toning',
    name: '塑形紧致计划',
    goal: '塑形',
    level: 'intermediate',
    description: '中等强度训练，兼顾力量和有氧，适合想要塑形紧致身材的人群。每周5天训练。',
    daysPerWeek: 5,
    schedule: [
      {
        name: 'Day 1 - 上肢 + 核心',
        exercises: [
          { exerciseId: 'dumbbell-press', sets: 3, reps: '12-15次', rest: '60秒' },
          { exerciseId: 'seated-row', sets: 3, reps: '12-15次', rest: '60秒' },
          { exerciseId: 'lateral-raise', sets: 3, reps: '15次', rest: '45秒' },
          { exerciseId: 'tricep-pushdown', sets: 3, reps: '15次', rest: '45秒' },
          { exerciseId: 'barbell-curl', sets: 3, reps: '15次', rest: '45秒' },
          { exerciseId: 'plank', sets: 3, reps: '45秒', rest: '30秒' },
          { exerciseId: 'russian-twist', sets: 3, reps: '每侧15次', rest: '30秒' },
        ],
      },
      {
        name: 'Day 2 - 下肢',
        exercises: [
          { exerciseId: 'squat', sets: 3, reps: '15次', rest: '60秒' },
          { exerciseId: 'lunge', sets: 3, reps: '每侧12次', rest: '45秒' },
          { exerciseId: 'romanian-dl', sets: 3, reps: '12-15次', rest: '60秒' },
          { exerciseId: 'leg-press', sets: 3, reps: '15次', rest: '60秒' },
          { exerciseId: 'calf-raise', sets: 3, reps: '20次', rest: '30秒' },
          { exerciseId: 'dead-bug', sets: 3, reps: '每侧12次', rest: '30秒' },
        ],
      },
      {
        name: 'Day 3 - 有氧 + 核心',
        exercises: [
          { exerciseId: 'jump-rope', sets: 1, reps: '20分钟', rest: '-' },
          { exerciseId: 'jumping-jack', sets: 3, reps: '40秒', rest: '20秒' },
          { exerciseId: 'mountain-climber', sets: 3, reps: '35秒', rest: '20秒' },
          { exerciseId: 'crunch', sets: 3, reps: '20次', rest: '30秒' },
          { exerciseId: 'bicycle-crunch', sets: 3, reps: '20次', rest: '30秒' },
          { exerciseId: 'plank', sets: 3, reps: '60秒', rest: '30秒' },
        ],
      },
      {
        name: 'Day 4 - 全身力量',
        exercises: [
          { exerciseId: 'thruster', sets: 3, reps: '12次', rest: '60秒' },
          { exerciseId: 'pushup', sets: 3, reps: '12-15次', rest: '45秒' },
          { exerciseId: 'lat-pulldown', sets: 3, reps: '12-15次', rest: '60秒' },
          { exerciseId: 'squat', sets: 3, reps: '15次', rest: '60秒' },
          { exerciseId: 'ohp', sets: 3, reps: '12次', rest: '60秒' },
          { exerciseId: 'face-pull', sets: 3, reps: '15次', rest: '45秒' },
        ],
      },
      {
        name: 'Day 5 - 瑜伽/拉伸 + 轻有氧',
        exercises: [
          { exerciseId: 'jump-rope', sets: 1, reps: '10分钟', rest: '-' },
          { exerciseId: 'high-knees', sets: 3, reps: '30秒', rest: '30秒' },
          { exerciseId: 'jumping-jack', sets: 3, reps: '30秒', rest: '30秒' },
          { exerciseId: 'dead-bug', sets: 3, reps: '每侧10次', rest: '30秒' },
          { exerciseId: 'plank', sets: 3, reps: '45秒', rest: '30秒' },
        ],
      },
    ],
  },

  // ===== 家庭训练（无器械） =====
  {
    id: 'home-beginner',
    name: '家庭训练计划（无器械）',
    goal: '综合',
    level: 'beginner',
    description: '完全不需要器械，在家就能完成的全面训练计划。适合没有健身房条件的健身爱好者。',
    daysPerWeek: 4,
    schedule: [
      {
        name: 'Day 1 - 上肢 + 核心',
        exercises: [
          { exerciseId: 'pushup', sets: 4, reps: '10-15次', rest: '60秒' },
          { exerciseId: 'plank', sets: 3, reps: '45秒', rest: '30秒' },
          { exerciseId: 'crunch', sets: 3, reps: '20次', rest: '30秒' },
          { exerciseId: 'bicycle-crunch', sets: 3, reps: '20次', rest: '30秒' },
          { exerciseId: 'russian-twist', sets: 3, reps: '每侧15次', rest: '30秒' },
        ],
      },
      {
        name: 'Day 2 - 下肢',
        exercises: [
          { exerciseId: 'squat', sets: 4, reps: '15-20次', rest: '60秒' },
          { exerciseId: 'lunge', sets: 3, reps: '每侧12次', rest: '45秒' },
          { exerciseId: 'bulgarian-split', sets: 3, reps: '每侧10次', rest: '45秒' },
          { exerciseId: 'calf-raise', sets: 3, reps: '25次', rest: '30秒' },
          { exerciseId: 'dead-bug', sets: 3, reps: '每侧10次', rest: '30秒' },
        ],
      },
      {
        name: 'Day 3 - 有氧HIIT',
        exercises: [
          { exerciseId: 'jumping-jack', sets: 1, reps: '3分钟热身', rest: '-' },
          { exerciseId: 'burpee', sets: 4, reps: '12次', rest: '30秒' },
          { exerciseId: 'mountain-climber', sets: 4, reps: '30秒', rest: '20秒' },
          { exerciseId: 'high-knees', sets: 4, reps: '30秒', rest: '20秒' },
          { exerciseId: 'jumping-jack', sets: 3, reps: '40秒', rest: '20秒' },
        ],
      },
      {
        name: 'Day 4 - 全身综合',
        exercises: [
          { exerciseId: 'burpee', sets: 3, reps: '10次', rest: '45秒' },
          { exerciseId: 'pushup', sets: 3, reps: '12-15次', rest: '45秒' },
          { exerciseId: 'squat', sets: 3, reps: '20次', rest: '45秒' },
          { exerciseId: 'mountain-climber', sets: 3, reps: '30秒', rest: '20秒' },
          { exerciseId: 'plank', sets: 3, reps: '60秒', rest: '30秒' },
          { exerciseId: 'crunch', sets: 3, reps: '25次', rest: '30秒' },
        ],
      },
    ],
  },
];

export function getPlansByGoal(goal: string): TrainingPlan[] {
  return trainingPlans.filter(p => p.goal === goal);
}

export function getPlansByLevel(level: string): TrainingPlan[] {
  return trainingPlans.filter(p => p.level === level);
}
