import type { MbtiTypeData } from '@/types'

export const mbtiTypes: Record<string, MbtiTypeData> = {
	INTJ: {
		type: 'INTJ',
		nickname: 'The Architect',
		emoji: '🏛️',
		color: '#4f46e5',
		summary:
			'Strategic, independent, and driven by a long-term vision. INTJs are masterminds who approach life with an analytical lens, constantly seeking to improve systems and ideas around them.',
		detail:
			'INTJs are rare individuals who combine intellectual curiosity with a relentless drive for improvement. They are natural strategists, always thinking several steps ahead and building mental models of how the world works. INTJs hold themselves and others to high standards, which can make them demanding but also deeply competent. They are intensely private and selective about who they let into their inner world, but those relationships are built on deep trust and mutual respect. INTJs thrive in environments where they have autonomy, are given complex problems to solve, and can see the long-term impact of their work.',
		strengths: ['Strategic thinking', 'Independent and self-sufficient', 'Determined and confident', 'Innovative problem-solver', 'High standards and competence'],
		weaknesses: ['Can appear arrogant or dismissive', 'Overly critical of self and others', 'Difficulty expressing emotions', 'Perfectionistic tendencies', 'May struggle in highly social environments'],
		dos: [
			'Set ambitious long-term goals and work toward them systematically',
			'Embrace regular solitude to recharge and think deeply',
			'Seek roles with autonomy and complex intellectual challenges',
			'Continuously invest in learning and expanding your expertise',
			'Communicate your reasoning openly to build trust with others',
		],
		donts: [
			'Don\'t dismiss others\' emotions and concerns as irrelevant',
			'Avoid being overly critical in ways that discourage collaboration',
			'Don\'t neglect relationships in pursuit of intellectual goals',
			'Avoid stubbornly rejecting feedback due to overconfidence',
			'Don\'t forget to celebrate progress and milestones',
		],
		careers: ['Software Architect', 'Scientist', 'Strategic Planner', 'Financial Analyst', 'Engineer', 'Academic Researcher'],
		relationships:
			'INTJs are deeply committed in relationships but may struggle to express emotions openly. They value intellectual compatibility and honesty above all. They need partners who respect their need for independence and alone time.',
		famousExamples: ['Elon Musk', 'Friedrich Nietzsche', 'Christopher Nolan', 'Nikola Tesla'],
		compatibleTypes: ['ENFP', 'ENTP', 'INTJ', 'INFJ'],
	},

	INTP: {
		type: 'INTP',
		nickname: 'The Logician',
		emoji: '🔬',
		color: '#0891b2',
		summary:
			'Innovative, analytical, and endlessly curious. INTPs are intellectual explorers who love theories, patterns, and abstract ideas more than the mundane details of everyday life.',
		detail:
			'INTPs are driven by an insatiable curiosity about how things work. They excel at spotting logical inconsistencies and love to dissect complex problems into their fundamental components. An INTP\'s mind is always working, exploring hypotheticals and theoretical models. While they may appear detached, they are deeply passionate about their interests and can talk for hours about a topic that captivates them. They prefer flexible environments where they can follow their curiosity without strict deadlines or rigid routines.',
		strengths: ['Analytical and logical', 'Creative and innovative', 'Objective thinker', 'Open-minded', 'Passionate about learning'],
		weaknesses: ['Difficulty with routine tasks', 'Can be insensitive', 'Prone to overthinking', 'May struggle to follow through', 'Uncomfortable with strong emotions'],
		dos: [
			'Pursue fields that reward original and theoretical thinking',
			'Allow yourself structured exploration time each day',
			'Practice articulating your ideas so others can benefit from them',
			'Build routines for tasks that don\'t require deep thinking',
			'Seek feedback to refine your ideas',
		],
		donts: [
			'Don\'t dismiss practical concerns as beneath you',
			'Avoid getting so lost in theory that you fail to execute',
			'Don\'t ignore emotional needs in your relationships',
			'Avoid procrastination by setting small, actionable deadlines',
			'Don\'t isolate yourself so much that you miss valuable perspectives',
		],
		careers: ['Software Developer', 'Data Scientist', 'Philosopher', 'Mathematician', 'Physicist', 'Systems Analyst'],
		relationships:
			'INTPs value intellectual connection in relationships. They need partners who can engage in deep conversation and tolerate their need for large amounts of alone time. They may seem emotionally distant but are fiercely loyal.',
		famousExamples: ['Albert Einstein', 'Bill Gates', 'Charles Darwin', 'Isaac Newton'],
		compatibleTypes: ['ENTJ', 'ESTJ', 'INFJ', 'ENFJ'],
	},

	ENTJ: {
		type: 'ENTJ',
		nickname: 'The Commander',
		emoji: '⚡',
		color: '#dc2626',
		summary:
			'Bold, decisive, and natural-born leaders. ENTJs thrive on challenges and are driven to organize people and systems to achieve ambitious goals.',
		detail:
			'ENTJs are high-energy strategists who love being in charge and seeing their vision come to life. They have an extraordinary ability to see the most efficient path to a goal and can mobilize others to get there. ENTJs are direct and confident, sometimes to the point of being perceived as domineering, but their intentions are to achieve the best possible outcomes. They are energized by competition and thrive in high-stakes environments. ENTJs are natural executives who are not afraid to make hard decisions.',
		strengths: ['Natural leadership', 'Strategic vision', 'Decisive and confident', 'Efficient and results-driven', 'Excellent communicator'],
		weaknesses: ['Can be domineering', 'Impatient with inefficiency', 'Emotionally insensitive', 'Arrogant at times', 'Workaholic tendencies'],
		dos: [
			'Embrace leadership roles that let you set and drive vision',
			'Balance your drive for results with genuine care for your team',
			'Practice active listening before making decisions',
			'Set aside time to recharge and maintain personal relationships',
			'Mentor others to amplify your impact',
		],
		donts: [
			'Don\'t steamroll others\' ideas without consideration',
			'Avoid neglecting emotional intelligence in your leadership',
			'Don\'t be so focused on goals that you miss the human element',
			'Avoid micromanaging – trust your team',
			'Don\'t let perfectionism delay decisions unnecessarily',
		],
		careers: ['CEO / Executive', 'Management Consultant', 'Lawyer', 'Entrepreneur', 'Investment Banker', 'Military Officer'],
		relationships:
			'ENTJs take relationships seriously and seek partners who are intellectually equal and ambitious. They can be demanding but are deeply invested in their partner\'s growth and success.',
		famousExamples: ['Steve Jobs', 'Napoleon Bonaparte', 'Margaret Thatcher', 'Gordon Ramsay'],
		compatibleTypes: ['INTP', 'ISTP', 'INFP', 'ENFP'],
	},

	ENTP: {
		type: 'ENTP',
		nickname: 'The Debater',
		emoji: '💡',
		color: '#ea580c',
		summary:
			'Quick-witted, imaginative, and never afraid of a good debate. ENTPs are innovators who love challenging assumptions and exploring possibilities.',
		detail:
			'ENTPs are energetic and inventive, constantly generating new ideas and challenging the status quo. They have a knack for seeing multiple sides of any argument and can play devil\'s advocate masterfully. ENTPs are at their best in brainstorming sessions or when given a complex problem to crack. They can sometimes lose interest once a challenge has been solved, preferring to move on to the next big idea rather than handle routine implementation. ENTPs thrive on intellectual sparring and mental stimulation.',
		strengths: ['Innovative and creative', 'Quick thinker', 'Charismatic and energetic', 'Open to new ideas', 'Excellent debater'],
		weaknesses: ['Can be argumentative', 'Struggles with follow-through', 'May insensitively challenge others', 'Difficulty with routine', 'Can overlook feelings'],
		dos: [
			'Channel your energy into roles that reward innovation and ideas',
			'Build a team to handle implementation while you focus on ideation',
			'Practice choosing your battles in debate – not everything needs a challenge',
			'Develop follow-through habits to see projects to completion',
			'Use your persuasive skills to bring others along on your vision',
		],
		donts: [
			'Don\'t debate just for the sake of it at others\' expense',
			'Avoid abandoning projects prematurely when novelty fades',
			'Don\'t ignore others\' emotional needs in your intellectual pursuits',
			'Avoid over-committing to multiple projects without capacity',
			'Don\'t dismiss feedback that challenges your ideas',
		],
		careers: ['Entrepreneur', 'Lawyer', 'Creative Director', 'Product Manager', 'Inventor', 'Journalist'],
		relationships:
			'ENTPs need partners who can match their intellectual energy and tolerate – and even enjoy – their love of debate. They are playful and creative in relationships but need to learn emotional attunement.',
		famousExamples: ['Leonardo da Vinci', 'Mark Twain', 'Tom Hanks', 'Socrates'],
		compatibleTypes: ['INTJ', 'INFJ', 'ENFJ', 'ENTJ'],
	},

	INFJ: {
		type: 'INFJ',
		nickname: 'The Advocate',
		emoji: '🌿',
		color: '#059669',
		summary:
			'Idealistic, empathetic, and deeply insightful. INFJs are rare visionaries who are driven by a deep sense of purpose and a desire to make a meaningful difference in the world.',
		detail:
			'INFJs are the rarest personality type, combining deep empathy with strategic thinking. They have an uncanny ability to read people and situations, often understanding others\' motivations before they are expressed. INFJs are idealistic but practical – they don\'t just dream, they act. They are fiercely private and selective with their close relationships, but once committed, they are among the most caring and devoted of all types. INFJs often feel a tension between their rich inner life and the practical demands of the outer world.',
		strengths: ['Deeply empathetic', 'Insightful and intuitive', 'Committed to values', 'Creative and visionary', 'Inspiring to others'],
		weaknesses: ['Prone to burnout from over-giving', 'Can be a perfectionist', 'Difficulty with confrontation', 'Overly private', 'Sensitive to criticism'],
		dos: [
			'Pursue work aligned with your core values and sense of purpose',
			'Set clear personal boundaries to protect your energy',
			'Share your insights – the world needs your perspective',
			'Allow yourself to receive support, not just give it',
			'Practice self-compassion and acknowledge your achievements',
		],
		donts: [
			'Don\'t absorb others\' pain to the point of neglecting yourself',
			'Avoid bottling up frustrations – learn to express needs directly',
			'Don\'t sacrifice your values for the sake of harmony',
			'Avoid isolation when feeling overwhelmed – reach out',
			'Don\'t set unrealistic standards for yourself and others',
		],
		careers: ['Counselor / Therapist', 'Writer', 'Social Worker', 'Non-profit Leader', 'Human Resources', 'Teacher / Professor'],
		relationships:
			'INFJs seek deep, meaningful connections and have high standards for their relationships. They are devoted partners who want genuine emotional intimacy and shared values.',
		famousExamples: ['Nelson Mandela', 'Martin Luther King Jr.', 'Mahatma Gandhi', 'J.K. Rowling'],
		compatibleTypes: ['ENFP', 'ENTP', 'INTJ', 'INFP'],
	},

	INFP: {
		type: 'INFP',
		nickname: 'The Mediator',
		emoji: '🦋',
		color: '#7c3aed',
		summary:
			'Imaginative, idealistic, and deeply authentic. INFPs are passionate dreamers guided by a strong personal value system who seek meaning and connection in everything they do.',
		detail:
			'INFPs are guided by a deep sense of personal integrity and a desire to live authentically. They have a rich and vivid inner world and are often drawn to creative expression as a way to make sense of their emotions and share them with others. INFPs care deeply about causes and people, and can be fiercely principled when their values are challenged. They are empathetic and non-judgmental, making them natural confidants. INFPs thrive in environments that allow for creativity and personal expression, and struggle in rigid or overly competitive settings.',
		strengths: ['Deeply empathetic', 'Creative and imaginative', 'Authentic and principled', 'Open-minded', 'Passionate about causes'],
		weaknesses: ['Can be impractical', 'Self-critical', 'Difficulty with conflict', 'Overly idealistic', 'Prone to emotional overwhelm'],
		dos: [
			'Honor your creativity through regular practice and expression',
			'Find causes that align with your values and contribute meaningfully',
			'Build relationships with people who respect your sensitivity',
			'Set practical goals alongside your idealistic ones',
			'Practice self-compassion – perfection is not required',
		],
		donts: [
			'Don\'t let fear of criticism silence your creative voice',
			'Avoid getting lost in idealism without taking real-world action',
			'Don\'t neglect self-care in service of others',
			'Avoid over-personalizing neutral feedback or events',
			'Don\'t isolate yourself when you\'re struggling',
		],
		careers: ['Writer / Author', 'Artist', 'Counselor', 'Teacher', 'UX Designer', 'Social Worker'],
		relationships:
			'INFPs seek deep emotional connections and need partners who honor their sensitivity and authenticity. They can be intensely devoted but need space to maintain their rich inner life.',
		famousExamples: ['William Shakespeare', 'J.R.R. Tolkien', 'Frédéric Chopin', 'Princess Diana'],
		compatibleTypes: ['ENFJ', 'ENTJ', 'INFJ', 'INTJ'],
	},

	ENFJ: {
		type: 'ENFJ',
		nickname: 'The Protagonist',
		emoji: '🌟',
		color: '#d97706',
		summary:
			'Charismatic, empathetic, and natural leaders. ENFJs are born mentors who inspire and uplift those around them, driven by a vision for a better world.',
		detail:
			'ENFJs are warm, empathetic, and highly attuned to the emotions of those around them. They are natural leaders who motivate others not through authority but through inspiration and genuine care. ENFJs are big-picture thinkers who can rally people around a common cause with remarkable effectiveness. They have a gift for seeing the potential in others and nurturing it. ENFJs are sociable and enjoy bringing people together but may neglect their own needs in the process of caring for everyone else.',
		strengths: ['Charismatic and inspiring', 'Empathetic and caring', 'Natural leader', 'Organized and reliable', 'Excellent communicator'],
		weaknesses: ['Over-idealistic', 'Overly sensitive to criticism', 'Tendency to over-sacrifice', 'Too focused on others\' needs', 'Can be manipulative unintentionally'],
		dos: [
			'Leverage your leadership to build teams around meaningful goals',
			'Practice saying no and protecting your own energy',
			'Invest in your personal goals alongside your commitment to others',
			'Use your communication skills to facilitate important conversations',
			'Celebrate your own accomplishments, not just those of others',
		],
		donts: [
			'Don\'t neglect your own emotional needs while caring for others',
			'Avoid taking on too many responsibilities at once',
			'Don\'t manipulate situations to achieve harmony artificially',
			'Avoid being overly controlling of outcomes in your relationships',
			'Don\'t take it personally when people don\'t share your vision',
		],
		careers: ['Teacher', 'Coach / Mentor', 'HR Manager', 'Non-profit Director', 'Counselor', 'Politician'],
		relationships:
			'ENFJs are devoted, attentive partners who prioritize their partner\'s happiness and growth. They seek deep emotional connection and can sometimes idealize partners, needing to be careful not to lose themselves in relationships.',
		famousExamples: ['Barack Obama', 'Oprah Winfrey', 'Maya Angelou', 'Nelson Mandela'],
		compatibleTypes: ['INFP', 'ISFP', 'INFJ', 'INTJ'],
	},

	ENFP: {
		type: 'ENFP',
		nickname: 'The Campaigner',
		emoji: '✨',
		color: '#db2777',
		summary:
			'Enthusiastic, creative, and fiercely independent. ENFPs are free spirits who see life as full of possibilities and inspire others with their infectious energy and warmth.',
		detail:
			'ENFPs are people-centered innovators with a boundless enthusiasm for life. They see potential everywhere – in people, ideas, and opportunities – and have a natural gift for bringing out the best in those around them. ENFPs are creative thinkers who thrive on novelty and meaning. They are deeply empathetic and care intensely about the people in their lives. However, they can struggle with following through on projects and may overextend themselves by taking on too many exciting ventures at once.',
		strengths: ['Enthusiastic and energetic', 'Creative and imaginative', 'Deeply empathetic', 'Excellent people skills', 'Inspirational and optimistic'],
		weaknesses: ['Poor follow-through', 'Overly emotional', 'Easily stressed', 'Difficulty with routine', 'Can overthink'],
		dos: [
			'Channel your energy into projects that combine creativity and people',
			'Build support systems to help you follow through on commitments',
			'Honor your need for variety while maintaining core commitments',
			'Use your empathy to build deep, authentic connections',
			'Trust your instincts while also gathering concrete data',
		],
		donts: [
			'Don\'t overcommit to more projects than you can realistically handle',
			'Avoid making big decisions based purely on emotion',
			'Don\'t neglect practical responsibilities in pursuit of big ideas',
			'Avoid overthinking to the point of inaction',
			'Don\'t ignore your own needs in the drive to help others',
		],
		careers: ['Creative Director', 'Journalist', 'Actor', 'Counselor', 'Marketing Manager', 'Entrepreneur'],
		relationships:
			'ENFPs are passionate, affectionate partners who bring fun and depth to relationships. They need partners who appreciate their spontaneity while providing enough stability to keep them grounded.',
		famousExamples: ['Robin Williams', 'Walt Disney', 'Mark Twain', 'Ellen DeGeneres'],
		compatibleTypes: ['INTJ', 'INFJ', 'ENTJ', 'ENFJ'],
	},

	ISTJ: {
		type: 'ISTJ',
		nickname: 'The Logistician',
		emoji: '📋',
		color: '#374151',
		summary:
			'Reliable, organized, and deeply responsible. ISTJs are the backbone of any team or family – dependable individuals who honor their commitments and value tradition and stability.',
		detail:
			'ISTJs are thorough, orderly, and hardworking individuals who take their responsibilities seriously. They have a remarkable ability to manage complex logistics and follow through on commitments with consistency and precision. ISTJs respect established systems and procedures and often thrive in structured environments where their reliability is valued. They are private and reserved but deeply loyal to those they care about. ISTJs believe in doing things right and can be critical when others fall short of their own high standards.',
		strengths: ['Highly reliable and responsible', 'Thorough and detail-oriented', 'Organized and efficient', 'Loyal and devoted', 'Calm under pressure'],
		weaknesses: ['Resistance to change', 'Can be inflexible', 'May be overly reserved', 'Difficulty with ambiguity', 'Can be judgmental'],
		dos: [
			'Leverage your organizational skills in roles that require dependability',
			'Develop flexibility by intentionally exposing yourself to new experiences',
			'Express appreciation openly to those you care about',
			'Use your eye for detail to improve processes and systems',
			'Allow yourself to adapt when circumstances change',
		],
		donts: [
			'Don\'t let adherence to tradition prevent necessary change',
			'Avoid being overly critical when others work differently than you',
			'Don\'t suppress emotions so deeply that they build into resentment',
			'Avoid micromanaging others out of a desire for perfection',
			'Don\'t dismiss new methods without giving them fair consideration',
		],
		careers: ['Accountant', 'Project Manager', 'Military Officer', 'Judge', 'Inspector', 'Database Administrator'],
		relationships:
			'ISTJs are loyal, stable, and committed partners who show love through actions rather than words. They need partners who appreciate their reliability and who communicate needs clearly, as ISTJs may not always pick up on emotional cues.',
		famousExamples: ['Angela Merkel', 'Warren Buffett', 'George Washington', 'Jeff Bezos'],
		compatibleTypes: ['ESTJ', 'ESFJ', 'ISFJ', 'ENTJ'],
	},

	ISFJ: {
		type: 'ISFJ',
		nickname: 'The Defender',
		emoji: '🛡️',
		color: '#0f766e',
		summary:
			'Warm, caring, and endlessly dedicated. ISFJs are compassionate protectors who find deep satisfaction in looking after the people and things they care about.',
		detail:
			'ISFJs are warm-hearted individuals who combine remarkable memory for people and details with a deep commitment to service. They are the unsung heroes who work tirelessly behind the scenes to support others. ISFJs are highly perceptive of others\' emotional needs and go out of their way to meet them. They hold tradition and routine in high regard and are deeply uncomfortable with change for its own sake. Despite their giving nature, ISFJs can struggle to assert their own needs and may accumulate resentment if they feel unappreciated.',
		strengths: ['Caring and supportive', 'Reliable and patient', 'Observant of details', 'Loyal and committed', 'Practical and hardworking'],
		weaknesses: ['Overly self-sacrificing', 'Difficulty asserting needs', 'Resistant to change', 'Too modest', 'Takes criticism personally'],
		dos: [
			'Honor your natural gift for creating nurturing, supportive environments',
			'Practice expressing your own needs directly rather than hoping others notice',
			'Set healthy boundaries to avoid over-giving',
			'Acknowledge your own accomplishments – you deserve recognition',
			'Allow yourself to adapt to change, trusting that stability can be rebuilt',
		],
		donts: [
			'Don\'t sacrifice your own well-being to avoid conflict',
			'Avoid dismissing your needs as less important than others\'',
			'Don\'t hold silent grievances – communicate frustrations early',
			'Avoid overly rigid attachment to how things "should" be done',
			'Don\'t forget that accepting help is a strength, not a weakness',
		],
		careers: ['Nurse / Healthcare Worker', 'Teacher', 'Social Worker', 'Administrative Assistant', 'Librarian', 'Interior Designer'],
		relationships:
			'ISFJs are devoted, thoughtful partners who create warmth and stability in their relationships. They need to feel appreciated and may become resentful if taken for granted. They need partners who reciprocate care.',
		famousExamples: ['Mother Teresa', 'Queen Elizabeth II', 'Beyoncé', 'Rosa Parks'],
		compatibleTypes: ['ESFP', 'ESTP', 'ISTJ', 'ESTJ'],
	},

	ESTJ: {
		type: 'ESTJ',
		nickname: 'The Executive',
		emoji: '📊',
		color: '#1d4ed8',
		summary:
			'Organized, assertive, and committed to order. ESTJs are natural administrators who believe in doing things properly, upholding standards, and leading others with confidence.',
		detail:
			'ESTJs are decisive, organized, and dedicated to maintaining structure and order. They have a clear sense of right and wrong, and they take their responsibilities as leaders and community members seriously. ESTJs are excellent at managing projects and people, applying logic and established procedures to get results efficiently. They are direct communicators who value honesty and have little patience for ambiguity or indirection. ESTJs can be inflexible when it comes to changing established ways of doing things.',
		strengths: ['Strong leadership', 'Organized and efficient', 'Reliable and consistent', 'Direct communicator', 'Committed to community'],
		weaknesses: ['Inflexible', 'Judgmental', 'Uncomfortable with emotions', 'Too focused on status', 'May be bossy'],
		dos: [
			'Use your organizational talent to build teams that achieve consistent results',
			'Practice flexibility by intentionally seeking different perspectives',
			'Develop emotional intelligence to complement your logical strengths',
			'Recognize and reward creativity, even when it challenges existing processes',
			'Set high standards for yourself before expecting them of others',
		],
		donts: [
			'Don\'t insist on your way without genuinely considering alternatives',
			'Avoid dismissing emotional concerns as irrelevant or weak',
			'Don\'t use rules and procedures as a substitute for thoughtful judgment',
			'Avoid being so focused on productivity that you neglect relationships',
			'Don\'t mistake stubbornness for principle',
		],
		careers: ['Manager / Director', 'Military Officer', 'Judge', 'Financial Officer', 'Politician', 'School Principal'],
		relationships:
			'ESTJs are loyal, dependable partners who take their commitments seriously. They demonstrate love through providing and protecting, but need to consciously develop emotional expressiveness and flexibility.',
		famousExamples: ['Hillary Clinton', 'Judge Judy', 'Lyndon B. Johnson', 'Frank Sinatra'],
		compatibleTypes: ['ISTP', 'ISFP', 'ISTJ', 'ISFJ'],
	},

	ESFJ: {
		type: 'ESFJ',
		nickname: 'The Consul',
		emoji: '🤝',
		color: '#f59e0b',
		summary:
			'Social, caring, and popular. ESFJs are the glue that holds communities together – warm, organized hosts who take genuine pleasure in bringing people happiness.',
		detail:
			'ESFJs are sociable, warm, and deeply aware of others\' needs. They thrive in roles where they can support and care for people, whether as a parent, teacher, manager, or friend. ESFJs have a strong sense of duty and work hard to maintain harmony in their relationships and environments. They are practical givers who notice what others need and act to meet those needs, often before being asked. ESFJs value tradition and social norms and can feel unsettled when established expectations are violated.',
		strengths: ['Warm and caring', 'Loyal and devoted', 'Organized and reliable', 'Excellent social skills', 'Practical problem-solver'],
		weaknesses: ['Needy of approval', 'Inflexible with tradition', 'Overly self-sacrificing', 'Sensitive to criticism', 'Can be controlling'],
		dos: [
			'Invest in relationships that reciprocate your care and attention',
			'Build structures and routines that support those you love',
			'Use your social intelligence to mediate and harmonize',
			'Allow yourself to receive care as well as give it',
			'Celebrate your natural gift for creating community',
		],
		donts: [
			'Don\'t seek validation for every decision you make',
			'Avoid using social pressure to enforce conformity',
			'Don\'t take it personally when others have different ways of doing things',
			'Avoid over-scheduling social obligations at the expense of self-care',
			'Don\'t suppress your own opinions to maintain false harmony',
		],
		careers: ['Teacher', 'Nurse', 'Event Planner', 'HR Specialist', 'Sales Manager', 'Healthcare Administrator'],
		relationships:
			'ESFJs are attentive and devoted partners who thrive when they feel appreciated and needed. They bring warmth and practicality to their relationships and are at their best with partners who are openly affectionate and communicative.',
		famousExamples: ['Taylor Swift', 'Bill Clinton', 'Jennifer Garner', 'Tyra Banks'],
		compatibleTypes: ['ISFP', 'ISTP', 'ESFJ', 'ESTJ'],
	},

	ISTP: {
		type: 'ISTP',
		nickname: 'The Virtuoso',
		emoji: '🔧',
		color: '#4b5563',
		summary:
			'Bold, practical, and curious. ISTPs are hands-on problem solvers with a natural talent for understanding how things work, thriving on variety and real-world challenges.',
		detail:
			'ISTPs are observant, analytical, and deeply practical. They are the ultimate "make it work" type – masters at improvising solutions in the moment with the tools and resources at hand. ISTPs have a cool detachment that lets them analyze problems without being pulled into emotional drama. They are intensely curious about how things work – mechanical systems, processes, or even human behavior – and enjoy deconstructing and rebuilding. ISTPs need freedom and variety, and they resist being boxed into rigid routines or long-term planning.',
		strengths: ['Excellent problem-solver', 'Calm under pressure', 'Practical and hands-on', 'Adaptable and flexible', 'Independent'],
		weaknesses: ['Can be emotionally distant', 'Commitment-averse', 'Insensitive to others\' feelings', 'Risk-prone', 'Unpredictable'],
		dos: [
			'Seek roles that involve hands-on problem-solving and variety',
			'Develop your communication skills to share your insights with others',
			'Build at least a few long-term commitments to anchor your freedom',
			'Use your calm demeanor to be a steadying force in crises',
			'Let people into your inner world – your depth is a strength',
		],
		donts: [
			'Don\'t dismiss others\' emotional needs as irrational',
			'Avoid bailing on commitments when the novelty wears off',
			'Don\'t take unnecessary risks that endanger yourself or others',
			'Avoid excessive independence that leads to isolation',
			'Don\'t suppress your own feelings indefinitely',
		],
		careers: ['Mechanic / Engineer', 'Pilot', 'Surgeon', 'Programmer', 'Forensic Scientist', 'Carpenter'],
		relationships:
			'ISTPs are independent partners who need significant personal space. They show affection through actions and shared activities rather than words, and need partners who respect their autonomy and enjoy adventure.',
		famousExamples: ['Clint Eastwood', 'Bruce Lee', 'Michael Jordan', 'Tom Cruise'],
		compatibleTypes: ['ESTJ', 'ESFJ', 'ENTJ', 'ENFJ'],
	},

	ISFP: {
		type: 'ISFP',
		nickname: 'The Adventurer',
		emoji: '🎨',
		color: '#16a34a',
		summary:
			'Artistic, sensitive, and free-spirited. ISFPs are quiet explorers who live fully in the present moment, expressing themselves through creativity and genuine care for others.',
		detail:
			'ISFPs are gentle, sensitive souls who experience the world through their senses with remarkable depth. They have an innate aesthetic appreciation and often express their values through creative endeavors. ISFPs are deeply empathetic and kind, but prefer to show care through actions rather than words. They are fiercely committed to their personal values and will push back strongly if those values are violated. ISFPs need flexibility and dislike being constrained by rules or long-term planning. They live in the present and find beauty in ordinary moments.',
		strengths: ['Artistic and creative', 'Empathetic and kind', 'Flexible and spontaneous', 'Charming and observant', 'Passionate about values'],
		weaknesses: ['Overly private', 'Unpredictable', 'Difficulty with conflict', 'Self-critical', 'Easily stressed'],
		dos: [
			'Invest in creative pursuits that allow you to express your unique worldview',
			'Practice communicating your needs directly in relationships',
			'Explore and define your values – they are your greatest strength',
			'Embrace short-term planning to balance your love of spontaneity',
			'Share your empathy with the world through service or creative work',
		],
		donts: [
			'Don\'t withdraw into isolation when hurt – reach out to trusted people',
			'Avoid defining your worth by others\' reactions to your creative work',
			'Don\'t let conflict avoidance build up unresolved issues',
			'Avoid making major decisions impulsively without reflection',
			'Don\'t suppress your genuine feelings to keep the peace',
		],
		careers: ['Artist / Illustrator', 'Musician', 'Fashion Designer', 'Veterinarian', 'Physical Therapist', 'Chef'],
		relationships:
			'ISFPs are gentle, devoted partners who show deep love through thoughtful gestures and care. They need partners who respect their need for space and personal freedom while providing a warm, stable emotional environment.',
		famousExamples: ['Michael Jackson', 'Frida Kahlo', 'Bob Dylan', 'Lana Del Rey'],
		compatibleTypes: ['ESFJ', 'ESTJ', 'ENFJ', 'ENTJ'],
	},

	ESTP: {
		type: 'ESTP',
		nickname: 'The Entrepreneur',
		emoji: '🚀',
		color: '#b45309',
		summary:
			'Energetic, perceptive, and bold. ESTPs are action-oriented thrill-seekers who live in the moment and have a remarkable talent for reading people and situations.',
		detail:
			'ESTPs are bold, pragmatic go-getters who are at their best when dealing with real-world, immediate problems. They have incredible perceptual acuity – they notice what others miss and can read a room or a person with uncanny accuracy. ESTPs are natural entrepreneurs and salespeople, able to charm and persuade with ease. They are energized by activity and variety and can become bored with routine or long-term theoretical planning. ESTPs take calculated risks and learn best by doing.',
		strengths: ['Bold and direct', 'Perceptive and observant', 'Excellent people skills', 'Action-oriented', 'Flexible and adaptable'],
		weaknesses: ['Insensitive', 'Risk-prone', 'Impatient', 'Defiant of rules', 'Difficulty with long-term planning'],
		dos: [
			'Pursue roles that reward quick thinking and real-world problem solving',
			'Use your people skills to build strong networks and teams',
			'Develop patience for the planning and follow-through phase',
			'Channel risk-taking into measured, strategic moves',
			'Take time to consider long-term consequences of your actions',
		],
		donts: [
			'Don\'t dismiss emotional concerns as weakness',
			'Avoid taking risks that could harm others for personal gain',
			'Don\'t ignore rules so consistently that you lose credibility',
			'Avoid moving so fast that you leave your team behind',
			'Don\'t mistake action for progress – sometimes strategy matters more',
		],
		careers: ['Entrepreneur', 'Sales Director', 'Police Officer', 'Athlete', 'Paramedic', 'Stock Trader'],
		relationships:
			'ESTPs are exciting, attentive partners who bring fun and energy to relationships. They need partners who can match their pace and enjoy spontaneity, and who communicate directly rather than expecting them to intuit emotional needs.',
		famousExamples: ['Donald Trump', 'Ernest Hemingway', 'Jack Nicholson', 'Madonna'],
		compatibleTypes: ['ISFJ', 'ISTJ', 'INFJ', 'INTJ'],
	},

	ESFP: {
		type: 'ESFP',
		nickname: 'The Entertainer',
		emoji: '🎭',
		color: '#e11d48',
		summary:
			'Spontaneous, energetic, and fun-loving. ESFPs are the ultimate free spirits who live in the present moment and bring joy and excitement to everyone around them.',
		detail:
			'ESFPs are vivacious, enthusiastic, and deeply people-oriented. They love life and want those around them to share their joy. ESFPs are highly observant of their immediate environment and are masterful at reading social cues and adapting to them. They are generous and caring, often using their charm and humor to lift others\' spirits. ESFPs thrive on variety and can struggle with routine, structure, and long-term planning. They learn best through direct experience and are at their most alive when they are in the middle of the action.',
		strengths: ['Enthusiastic and entertaining', 'Generous and caring', 'Excellent social skills', 'Adaptable and playful', 'Observant of people'],
		weaknesses: ['Sensitive to criticism', 'Easily bored', 'Poor long-term planning', 'Conflict-averse', 'May focus too much on fun'],
		dos: [
			'Bring your natural joy and enthusiasm to work that involves people',
			'Use your observational skills to genuinely help others feel seen',
			'Develop basic long-term planning habits to complement your spontaneity',
			'Build relationships with complementary types who provide structure',
			'Let your generous heart lead you into meaningful service',
		],
		donts: [
			'Don\'t let the fear of conflict prevent you from having necessary conversations',
			'Avoid overspending or overcommitting in the excitement of the moment',
			'Don\'t ignore long-term responsibilities in favor of present enjoyment',
			'Avoid seeking constant validation – learn to trust your own judgment',
			'Don\'t dismiss practical concerns as killjoys',
		],
		careers: ['Actor / Performer', 'Event Planner', 'Tour Guide', 'Childcare Worker', 'Flight Attendant', 'Sales Representative'],
		relationships:
			'ESFPs are passionate, generous partners who love to shower affection and create joyful shared experiences. They need partners who appreciate their spontaneity and don\'t try to over-structure or constrain them.',
		famousExamples: ['Marilyn Monroe', 'Elvis Presley', 'Jamie Oliver', 'Adele'],
		compatibleTypes: ['ISFJ', 'ISTJ', 'INFJ', 'INTJ'],
	},
}
