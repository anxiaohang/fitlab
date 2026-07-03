export interface MealFood { name: string; amount: string; cals: number; }
export interface Meal { name: string; time: string; foods: MealFood[]; totalCals: number; }
export interface DayMealPlan { name: string; meals: Meal[]; }

export interface MealPlan {
  id: string; goal: string; name: string; calories: number;
  description: string; protein: string; carbs: string; fat: string;
  days: DayMealPlan[];
}

export const mealPlans: MealPlan[] = [
  {
    id:'fat-loss-meal', goal:'减脂', name:'减脂餐单', calories: 1500,
    description:'低热量高蛋白，控制碳水，适量健康脂肪。每日约1500kcal。',
    protein:'35%', carbs:'35%', fat:'30%',
    days: [
      {
        name:'Day 1', meals: [
          { name:'早餐', time:'7:30', totalCals:380, foods:[
            {name:'全麦面包',amount:'2片',cals:160},{name:'煮鸡蛋',amount:'2个',cals:144},{name:'无糖豆浆',amount:'300ml',cals:31},{name:'蓝莓',amount:'50g',cals:28}]},
          { name:'午餐', time:'12:00', totalCals:480, foods:[
            {name:'糙米饭',amount:'150g',cals:167},{name:'鸡胸肉',amount:'150g',cals:200},{name:'西兰花',amount:'150g',cals:54},{name:'凉拌黄瓜',amount:'100g',cals:30}]},
          { name:'加餐', time:'15:30', totalCals:130, foods:[
            {name:'希腊酸奶',amount:'150g',cals:97},{name:'杏仁',amount:'10g',cals:33}]},
          { name:'晚餐', time:'18:30', totalCals:390, foods:[
            {name:'红薯',amount:'200g',cals:172},{name:'巴沙鱼',amount:'150g',cals:123},{name:'清炒时蔬',amount:'200g',cals:52},{name:'紫菜蛋花汤',amount:'250ml',cals:25}]},
        ]
      },
      {
        name:'Day 2', meals: [
          { name:'早餐', time:'7:30', totalCals:350, foods:[
            {name:'燕麦片',amount:'50g',cals:188},{name:'蛋白',amount:'3个',cals:51},{name:'脱脂牛奶',amount:'200ml',cals:27},{name:'苹果',amount:'半个',cals:53}]},
          { name:'午餐', time:'12:00', totalCals:460, foods:[
            {name:'紫米饭',amount:'150g',cals:174},{name:'虾仁',amount:'150g',cals:140},{name:'蒜蓉青菜',amount:'200g',cals:55},{name:'蒸蛋',amount:'1个',cals:72}]},
          { name:'加餐', time:'15:30', totalCals:120, foods:[
            {name:'猕猴桃',amount:'2个',cals:122}]},
          { name:'晚餐', time:'18:30', totalCals:400, foods:[
            {name:'玉米',amount:'1根',cals:112},{name:'牛肉(瘦)',amount:'120g',cals:150},{name:'番茄',amount:'1个',cals:15},{name:'凉拌海带丝',amount:'100g',cals:23},{name:'蛋花汤',amount:'250ml',cals:38}]},
        ]
      },
      {
        name:'Day 3', meals: [
          { name:'早餐', time:'7:30', totalCals:340, foods:[
            {name:'奇亚籽燕麦',amount:'50g',cals:200},{name:'煮鸡蛋',amount:'1个',cals:72},{name:'草莓',amount:'100g',cals:32},{name:'黑咖啡',amount:'250ml',cals:5}]},
          { name:'午餐', time:'12:00', totalCals:470, foods:[
            {name:'荞麦面',amount:'150g',cals:180},{name:'鸡胸肉',amount:'150g',cals:200},{name:'菠菜',amount:'150g',cals:42},{name:'凉拌木耳',amount:'50g',cals:18}]},
          { name:'加餐', time:'15:30', totalCals:110, foods:[
            {name:'蛋白棒',amount:'半根',cals:100},{name:'圣女果',amount:'100g',cals:22}]},
          { name:'晚餐', time:'18:30', totalCals:420, foods:[
            {name:'紫薯',amount:'200g',cals:164},{name:'清蒸鱼',amount:'200g',cals:140},{name:'清炒时蔬',amount:'250g',cals:65},{name:'番茄蛋汤',amount:'250ml',cals:40}]},
        ]
      },
    ]
  },
  {
    id:'muscle-gain-meal', goal:'增肌', name:'增肌餐单', calories: 2500,
    description:'高热量高蛋白，足量碳水支撑训练，促进肌肉合成。每日约2500kcal。',
    protein:'30%', carbs:'45%', fat:'25%',
    days: [
      {
        name:'Day 1', meals: [
          { name:'早餐', time:'7:30', totalCals:600, foods:[
            {name:'全麦面包',amount:'3片',cals:240},{name:'全蛋',amount:'2个',cals:144},{name:'蛋白',amount:'2个',cals:34},{name:'全脂牛奶',amount:'300ml',cals:78},{name:'香蕉',amount:'1根',cals:93}]},
          { name:'午餐', time:'12:00', totalCals:700, foods:[
            {name:'糙米饭',amount:'300g',cals:333},{name:'牛肉(瘦)',amount:'200g',cals:250},{name:'西兰花',amount:'150g',cals:54},{name:'炒蛋',amount:'1个',cals:90}]},
          { name:'训练前', time:'16:00', totalCals:250, foods:[
            {name:'香蕉',amount:'1根',cals:93},{name:'黑咖啡',amount:'250ml',cals:5},{name:'全麦面包',amount:'1片',cals:123}]},
          { name:'训练后', time:'18:30', totalCals:350, foods:[
            {name:'蛋白粉(乳清)',amount:'1勺(30g)',cals:120},{name:'脱脂牛奶',amount:'300ml',cals:41},{name:'希腊酸奶',amount:'150g',cals:97},{name:'蓝莓',amount:'100g',cals:57}]},
          { name:'晚餐', time:'19:30', totalCals:550, foods:[
            {name:'红薯',amount:'250g',cals:215},{name:'鸡腿肉',amount:'200g',cals:242},{name:'清炒时蔬',amount:'200g',cals:52},{name:'蛋花汤',amount:'250ml',cals:38}]},
        ]
      },
      {
        name:'Day 2', meals: [
          { name:'早餐', time:'7:30', totalCals:620, foods:[
            {name:'燕麦片',amount:'80g',cals:302},{name:'全蛋',amount:'2个',cals:144},{name:'蛋白',amount:'2个',cals:34},{name:'全脂牛奶',amount:'250ml',cals:65},{name:'核桃',amount:'15g',cals:49}]},
          { name:'午餐', time:'12:00', totalCals:720, foods:[
            {name:'白米饭',amount:'350g',cals:271},{name:'三文鱼',amount:'200g',cals:278},{name:'炒蔬菜',amount:'200g',cals:70},{name:'豆腐',amount:'100g',cals:81}]},
          { name:'训练前', time:'16:00', totalCals:220, foods:[
            {name:'香蕉',amount:'1根',cals:93},{name:'蛋白棒',amount:'半根',cals:100},{name:'黑咖啡',amount:'250ml',cals:5}]},
          { name:'训练后', time:'18:30', totalCals:340, foods:[
            {name:'蛋白粉',amount:'1勺',cals:120},{name:'脱脂牛奶',amount:'300ml',cals:41},{name:'全麦面包',amount:'1片',cals:123},{name:'草莓',amount:'100g',cals:32}]},
          { name:'晚餐', time:'19:30', totalCals:550, foods:[
            {name:'意面',amount:'200g',cals:316},{name:'虾仁',amount:'150g',cals:140},{name:'番茄酱汁',amount:'50g',cals:15},{name:'清炒时蔬',amount:'150g',cals:52}]},
        ]
      },
    ]
  },
  {
    id:'balanced-meal', goal:'塑形', name:'均衡餐单', calories: 1900,
    description:'均衡营养，适量蛋白和碳水，维持体型。每日约1900kcal。',
    protein:'30%', carbs:'40%', fat:'30%',
    days: [
      {
        name:'Day 1', meals: [
          { name:'早餐', time:'7:30', totalCals:450, foods:[
            {name:'全麦面包',amount:'2片',cals:160},{name:'牛油果',amount:'半个',cals:80},{name:'煮鸡蛋',amount:'2个',cals:144},{name:'拿铁',amount:'300ml',cals:100}]},
          { name:'午餐', time:'12:00', totalCals:550, foods:[
            {name:'紫米饭',amount:'200g',cals:232},{name:'牛肉(瘦)',amount:'120g',cals:150},{name:'西兰花',amount:'150g',cals:54},{name:'凉拌木耳',amount:'100g',cals:35},{name:'番茄蛋汤',amount:'250ml',cals:40}]},
          { name:'加餐', time:'15:30', totalCals:180, foods:[
            {name:'希腊酸奶',amount:'150g',cals:97},{name:'蓝莓',amount:'50g',cals:28},{name:'杏仁',amount:'10g',cals:33}]},
          { name:'晚餐', time:'18:30', totalCals:500, foods:[
            {name:'红薯',amount:'200g',cals:172},{name:'清蒸鱼',amount:'200g',cals:140},{name:'清炒时蔬',amount:'200g',cals:52},{name:'豆腐',amount:'100g',cals:81}]},
        ]
      },
    ]
  },
  {
    id:'low-carb-meal', goal:'减脂', name:'低碳餐单', calories: 1400,
    description:'严格控碳，高蛋白高纤维，快速减脂期使用。每日约1400kcal。',
    protein:'40%', carbs:'25%', fat:'35%',
    days: [
      {
        name:'Day 1', meals: [
          { name:'早餐', time:'7:30', totalCals:380, foods:[
            {name:'牛油果',amount:'1个',cals:160},{name:'煮鸡蛋',amount:'2个',cals:144},{name:'蛋白',amount:'2个',cals:34},{name:'黑咖啡',amount:'250ml',cals:5}]},
          { name:'午餐', time:'12:00', totalCals:450, foods:[
            {name:'鸡胸肉',amount:'200g',cals:266},{name:'西兰花',amount:'200g',cals:72},{name:'橄榄油',amount:'10ml',cals:90},{name:'凉拌海带丝',amount:'100g',cals:23}]},
          { name:'加餐', time:'15:30', totalCals:130, foods:[
            {name:'希腊酸奶',amount:'200g',cals:130}]},
          { name:'晚餐', time:'18:30', totalCals:380, foods:[
            {name:'巴沙鱼',amount:'200g',cals:164},{name:'菠菜',amount:'200g',cals:56},{name:'香菇',amount:'100g',cals:26},{name:'蛋花汤',amount:'300ml',cals:45},{name:'黄瓜',amount:'1根',cals:16}]},
        ]
      },
    ]
  },
];

export function getMealPlanByGoal(goal: string): MealPlan[] {
  return mealPlans.filter(p => p.goal === goal);
}
