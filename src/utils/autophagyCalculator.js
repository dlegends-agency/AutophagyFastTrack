const ACTIVITY_MULTIPLIERS = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  veryActive: 1.9,
}

const DIFFICULTY_LABELS = ['Easy', 'Moderate', 'Hard', 'Extreme']

function toKg(weight, unit) {
  return unit === 'lbs' ? weight * 0.453592 : weight
}

function toCm(height, unit, feet = 0, inches = 0) {
  if (unit === 'cm') return height
  return feet * 30.48 + inches * 2.54
}

function calcBmr(weightKg, heightCm, age, gender) {
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age

  if (gender === 'male') return base + 5
  if (gender === 'female') return base - 161
  return base - 78
}

export function calculateAutophagy({
  fastingHours,
  weight,
  weightUnit,
  height,
  heightUnit,
  heightFeet,
  heightInches,
  age,
  gender,
  activityLevel,
  hasExperience,
}) {
  const weightKg = toKg(Number(weight), weightUnit)
  const heightCm = toCm(Number(height), heightUnit, Number(heightFeet), Number(heightInches))
  const hours = Number(fastingHours)
  const ageNum = Number(age)

  const bmr = calcBmr(weightKg, heightCm, ageNum, gender)
  const activityMult = ACTIVITY_MULTIPLIERS[activityLevel] ?? 1.55
  const caloriesBurned = Math.round(bmr * activityMult * (hours / 24) * 0.95)

  let autophagyStart = 16
  if (activityLevel === 'active' || activityLevel === 'veryActive') autophagyStart -= 1
  if (activityLevel === 'sedentary' || activityLevel === 'light') autophagyStart += 1
  if (ageNum >= 45) autophagyStart += 1
  if (hasExperience) autophagyStart -= 1
  autophagyStart = Math.max(12, Math.min(20, autophagyStart))

  let peakAutophagy = autophagyStart + 5
  if (hours >= 36) peakAutophagy = Math.min(peakAutophagy + 2, hours - 2)
  peakAutophagy = Math.min(peakAutophagy, hours)

  const waterLiters = Math.round((weightKg * 0.04 + hours * 0.04) * 10) / 10

  let difficultyScore = 0
  difficultyScore += Math.min(hours * 3.5, 70)
  if (ageNum >= 50) difficultyScore += 8
  if (activityLevel === 'veryActive' || activityLevel === 'active') difficultyScore += 6
  if (hasExperience) difficultyScore -= 15
  difficultyScore = Math.max(0, Math.min(100, difficultyScore))

  const difficultyIndex = Math.min(3, Math.floor(difficultyScore / 25))
  const difficulty = DIFFICULTY_LABELS[difficultyIndex]
  const difficultyPercent = difficultyScore

  const tips = buildTips(hours, hasExperience, difficultyIndex, waterLiters)

  return {
    autophagyStart,
    peakAutophagy,
    caloriesBurned,
    waterLiters,
    difficulty,
    difficultyPercent,
    tips,
  }
}

function buildTips(hours, hasExperience, difficultyIndex, waterLiters) {
  const tips = []

  if (!hasExperience) {
    tips.push('Start with shorter fasting windows and gradually increase duration.')
  } else {
    tips.push('Your fasting experience helps — stay consistent and listen to your body.')
  }

  tips.push(`Stay hydrated throughout your fast. Aim for about ${waterLiters} liters of water.`)

  if (hours >= 18) {
    tips.push('Light physical activity like walking can support autophagy without overtaxing your body.')
  }

  if (difficultyIndex >= 2) {
    tips.push('Extended fasts require rest — avoid intense exercise and prioritize sleep.')
  }

  if (hours >= 24) {
    tips.push('Break your fast gently with nutrient-dense, easy-to-digest foods.')
  }

  return tips.slice(0, 4)
}
