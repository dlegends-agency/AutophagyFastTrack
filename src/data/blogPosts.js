export const blogPosts = [
  {
    slug: 'when-does-autophagy-actually-start',
    tag: 'Fasting Basics',
    title: 'When Does Autophagy Actually Start? A Science-Backed Guide',
    excerpt:
      "Autophagy doesn't begin the moment you stop eating. Learn the real timeline and how to optimize your fasts for cellular healing.",
    image: '/images/blog/autophagy-guide.png',
    imageAlt: 'Abstract cellular renewal illustration in purple and pink',
    readTime: '6 min read',
    date: 'July 12, 2025',
    sections: [
      {
        heading: 'What Happens in the First Hours of a Fast',
        paragraphs: [
          'When you stop eating, your body doesn\'t immediately switch into repair mode. For the first several hours, it continues burning glucose from your bloodstream and glycogen stored in your liver and muscles. Insulin levels begin to drop, but autophagy — your body\'s cellular cleanup process — typically hasn\'t started yet.',
          'Most people enter a meaningful autophagy window somewhere between 14 and 20 hours into a fast, depending on factors like activity level, age, metabolic health, and prior fasting experience.',
        ],
      },
      {
        heading: 'The Science Behind Autophagy Timing',
        paragraphs: [
          'Autophagy is triggered when nutrient sensors in your cells detect lower energy availability. As glycogen stores deplete and insulin falls, your body shifts toward fat burning and activates pathways like AMPK that signal cells to break down damaged components and recycle them.',
          'Research suggests autophagy increases progressively during extended fasts, often peaking between 24 and 48 hours for many healthy adults — though individual timelines vary significantly.',
        ],
      },
      {
        heading: 'How to Optimize Your Fast for Autophagy',
        paragraphs: [
          'Consistency matters more than occasional extreme fasts. Regular 16–18 hour daily fasting windows can be more sustainable and effective than rare 48-hour attempts.',
        ],
        list: [
          'Stay hydrated with water, black coffee, or plain tea',
          'Avoid intense exercise during longer fasts if you\'re new to fasting',
          'Use a personalized calculator based on your body stats for better estimates',
          'Break your fast gently with nutrient-dense, easy-to-digest foods',
        ],
      },
    ],
  },
  {
    slug: '12-12-vs-16-8-vs-20-4-which-schedule',
    tag: 'Fasting Method',
    title: '12:12 vs 16:8 vs 20:4 — Which Schedule Is Right for You?',
    excerpt:
      'Not all fasting windows work for everyone. Compare the most popular schedules and find the one that fits your lifestyle.',
    image: '/images/blog/fasting-schedules.png',
    imageAlt: 'Fasting schedule comparison with clock arcs',
    readTime: '5 min read',
    date: 'June 28, 2025',
    sections: [
      {
        heading: '12:12 — The Beginner-Friendly Start',
        paragraphs: [
          'A 12-hour fasting window mirrors a natural overnight fast. You might finish dinner at 7 PM and eat again at 7 AM. This schedule is ideal for beginners because it requires minimal lifestyle disruption while still giving your digestive system a meaningful break.',
        ],
      },
      {
        heading: '16:8 — The Most Popular Intermittent Fast',
        paragraphs: [
          'The 16:8 method — fasting for 16 hours and eating within an 8-hour window — is the sweet spot for many people. It\'s long enough to encourage fat burning and autophagy for most healthy adults, while still fitting around a typical work and social schedule.',
          'A common pattern is skipping breakfast and eating between 12 PM and 8 PM, though you can shift the window to match your routine.',
        ],
      },
      {
        heading: '20:4 — For Experienced Fasters',
        paragraphs: [
          'Also known as the Warrior Diet approach, 20:4 compresses eating into a 4-hour window. This can deepen autophagy benefits for experienced fasters but requires more discipline and may not suit everyone\'s social or energy needs.',
        ],
      },
      {
        heading: 'How to Choose the Right Window',
        paragraphs: [
          'The best schedule is the one you can maintain consistently. Start with 12:12 or 14:10 if you\'re new, progress to 16:8 over several weeks, and only move to tighter windows if you feel good and your goals support it.',
        ],
        list: [
          'Beginners: 12:12 or 14:10',
          'Intermediate: 16:8',
          'Advanced: 18:6 or 20:4',
          'Always listen to your body and consult a doctor if you have health conditions',
        ],
      },
    ],
  },
  {
    slug: '5-ways-to-beat-fasting-cravings',
    tag: 'Mind Wellness',
    title: '5 Ways to Beat Fasting Cravings Without Breaking Your Fast',
    excerpt:
      'Cravings hit hardest in the first few hours. Here are proven distraction techniques to keep you on track.',
    image: '/images/blog/beat-cravings.png',
    imageAlt: 'Mindful wellness illustration for beating cravings',
    readTime: '4 min read',
    date: 'June 15, 2025',
    sections: [
      {
        heading: '1. Drink Water First',
        paragraphs: [
          'Hunger and thirst signals can feel similar. When a craving hits, drink a full glass of water and wait 15 minutes. Often the urge passes once your body is hydrated.',
        ],
      },
      {
        heading: '2. Stay Busy During Peak Craving Hours',
        paragraphs: [
          'Cravings are strongest in the first 2–4 hours after your usual mealtime. Schedule a walk, a work task, or a phone call during those windows so your mind has something else to focus on.',
        ],
      },
      {
        heading: '3. Use Black Coffee or Herbal Tea',
        paragraphs: [
          'Plain coffee and unsweetened herbal tea can suppress appetite without breaking your fast. Green tea in particular may support fat oxidation during fasting periods.',
        ],
      },
      {
        heading: '4. Practice Mindful Breathing',
        paragraphs: [
          'A 2-minute breathing exercise — inhale for 4 counts, hold for 4, exhale for 6 — activates your parasympathetic nervous system and reduces stress-driven eating urges.',
        ],
      },
      {
        heading: '5. Track Your Progress',
        paragraphs: [
          'Seeing how far you\'ve come reinforces motivation. Use Autophagy FastTrack to log your fast, watch your autophagy timeline progress, and celebrate milestones. Visual progress makes cravings easier to ride out.',
        ],
      },
    ],
  },
]

export function getPostBySlug(slug) {
  return blogPosts.find((post) => post.slug === slug)
}
