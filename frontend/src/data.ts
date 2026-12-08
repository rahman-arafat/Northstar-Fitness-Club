export const programs = [
  { title: 'Strength & conditioning', category: 'STRENGTH', duration: '45 min', level: 'All levels', image: 'photo-1583454110551-21f2fa2afe61', description: 'Build lasting strength with purposeful lifts, expert coaching, and a plan that grows with you.' },
  { title: 'Athletic performance', category: 'PERFORMANCE', duration: '50 min', level: 'Intermediate', image: 'photo-1534438327276-14e5300c3a48', description: 'Move quicker, jump higher, and feel more capable in every part of your life.' },
  { title: 'Reset & restore', category: 'MIND + BODY', duration: '60 min', level: 'All levels', image: 'photo-1544367567-0f2fcb009e0b', description: 'Find your focus with breath-led movement, mobility, and a little room to reset.' },
  { title: 'Engine room', category: 'CONDITIONING', duration: '40 min', level: 'All levels', image: 'photo-1534258936925-c58bed479fcb', description: 'A high-energy, low-ego session that builds cardiovascular fitness at your pace.' },
  { title: 'Personal training', category: 'ONE TO ONE', duration: '50 min', level: 'Personalised', image: 'photo-1571019613454-1cb2f99b2d8b', description: 'Work one-to-one with a coach who sees the whole you, not just the next rep.' },
  { title: 'Barbell club', category: 'WEIGHT TRAINING', duration: '55 min', level: 'Intermediate', image: 'photo-1581009146145-b5ef050c2e1e', description: 'Learn the fundamentals, sharpen your technique, and enjoy getting stronger together.' },
  { title: 'Everyday energy', category: 'FAT LOSS', duration: '45 min', level: 'All levels', image: 'photo-1517836357463-d25dfeac3438', description: 'A sustainable, coached approach to feeling lighter, fitter, and full of energy.' },
  { title: 'Build & belong', category: 'MUSCLE BUILDING', duration: '50 min', level: 'All levels', image: 'photo-1532029837206-abbe2b7620e3', description: 'Progressive training and a welcoming crew make showing up the easy part.' },
];

export const trainers = [
  { name: 'Jordan Lee', role: 'Head of Strength', specialty: 'Strength · Athletic performance', experience: '12 years coaching', image: 'photo-1506794778202-cad84cf45f1d', bio: 'Jordan makes strength training feel welcoming, no matter where your starting point is.' },
  { name: 'Amara Okafor', role: 'Mind + Body Coach', specialty: 'Yoga · Mobility · Recovery', experience: '9 years coaching', image: 'photo-1544005313-94ddf0286df2', bio: 'Amara brings mindful movement and practical mobility into a balanced training week.' },
  { name: 'Mateo Rivera', role: 'Performance Coach', specialty: 'Conditioning · HIIT · CrossFit', experience: '8 years coaching', image: 'photo-1500648767791-00dcc994a43e', bio: 'Mateo builds big energy and smart progress into every group session he leads.' },
  { name: 'Sophie Chen', role: 'Personal Trainer', specialty: 'Strength · Nutrition · Habit change', experience: '7 years coaching', image: 'photo-1534528741775-53994a69daeb', bio: 'Sophie helps members turn small, realistic habits into their strongest routines.' },
];

export const plans = [
  { name: 'Essential', monthly: 49, yearly: 39, description: 'Your space to start strong.', benefits: ['Full gym floor access', 'Premium equipment', 'Changing rooms + lockers', 'Member app + workout tracking'] },
  { name: 'All access', monthly: 79, yearly: 65, description: 'More ways to move, every week.', benefits: ['Everything in Essential', 'Unlimited group classes', 'Quarterly fitness assessment', 'Guest pass every month'], featured: true },
  { name: 'Founders club', monthly: 129, yearly: 109, description: 'A little more personal.', benefits: ['Everything in All access', '2 personal training sessions / month', 'Personalised training plan', 'Nutrition consultation'] },
];

export const faqs = [
  { question: 'Can I try the club before joining?', answer: 'Absolutely. Book a complimentary first visit and we’ll show you around, help you find your feet, and let you experience a class with no pressure to join.' },
  { question: 'I’m new to training. Will I feel out of place?', answer: 'Not here. Our coaches meet you where you are, every session has options for different levels, and our team will be happy to help you get started.' },
  { question: 'Can I pause or cancel my membership?', answer: 'Yes. Memberships are flexible with a simple 30-day notice period. If life gets busy, you can also pause your plan for up to two months each year.' },
  { question: 'What should I bring for my first session?', answer: 'Comfortable training clothes, clean indoor shoes, and a water bottle are all you need. We’ll take care of the rest.' },
];

export const photo = (id: string, width = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
