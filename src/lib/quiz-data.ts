export interface Question {
  id: number;
  text: string;
  category: 'economic' | 'social' | 'authority' | 'foreign' | 'technology' | 'environment' | 'identity' | 'justice';
}

export interface Answer {
  value: number;
  label: string;
}

export const answers: Answer[] = [
  { value: -2, label: 'Strongly Disagree' },
  { value: -1, label: 'Disagree' },
  { value: 0, label: 'Neutral' },
  { value: 1, label: 'Agree' },
  { value: 2, label: 'Strongly Agree' },
];

export const categoryLabels: Record<Question['category'], string> = {
  economic: 'Economy',
  social: 'Society',
  authority: 'Authority',
  foreign: 'Foreign Policy',
  technology: 'Technology',
  environment: 'Environment',
  identity: 'National Identity',
  justice: 'Justice System',
};

export const questions: Question[] = [
  // Economic Questions (1-10)
  { id: 1, text: "The free market should be allowed to operate with minimal government regulation.", category: 'economic' },
  { id: 2, text: "Wealthy individuals should pay significantly higher taxes to fund social programs.", category: 'economic' },
  { id: 3, text: "Universal healthcare should be provided by the government to all citizens.", category: 'economic' },
  { id: 4, text: "Private property rights are more important than collective ownership.", category: 'economic' },
  { id: 5, text: "Minimum wage laws do more harm than good to the economy.", category: 'economic' },
  { id: 6, text: "The government should break up large corporations to prevent monopolies.", category: 'economic' },
  { id: 7, text: "Inheritance tax should be increased to reduce wealth inequality.", category: 'economic' },
  { id: 8, text: "Workers should have ownership stakes in the companies they work for.", category: 'economic' },
  { id: 9, text: "Banks and financial institutions need strict government oversight.", category: 'economic' },
  { id: 10, text: "Free trade agreements benefit ordinary workers more than they harm them.", category: 'economic' },

  // Social Questions (11-20)
  { id: 11, text: "Traditional values and institutions are essential for a stable society.", category: 'social' },
  { id: 12, text: "Same-sex couples should have the same rights as heterosexual couples.", category: 'social' },
  { id: 13, text: "Immigration enriches our culture and should be encouraged.", category: 'social' },
  { id: 14, text: "Abortion should remain legal and accessible.", category: 'social' },
  { id: 15, text: "Religion should play a significant role in government policy.", category: 'social' },
  { id: 16, text: "All drugs should be decriminalized.", category: 'social' },
  { id: 17, text: "Gender identity should be a matter of personal choice, not biology.", category: 'social' },
  { id: 18, text: "Affirmative action programs are necessary to address historical inequalities.", category: 'social' },
  { id: 19, text: "Marriage should only be between a man and a woman.", category: 'social' },
  { id: 20, text: "Society should embrace multiculturalism rather than assimilation.", category: 'social' },

  // Authority Questions (21-30)
  { id: 21, text: "A strong leader who can bypass democratic processes is sometimes necessary.", category: 'authority' },
  { id: 22, text: "Civil liberties should never be sacrificed for security.", category: 'authority' },
  { id: 23, text: "The death penalty is an appropriate punishment for certain crimes.", category: 'authority' },
  { id: 24, text: "Citizens should have the right to own firearms without restrictions.", category: 'authority' },
  { id: 25, text: "Government surveillance is acceptable if it keeps us safe.", category: 'authority' },
  { id: 26, text: "Peaceful protests should be protected even when they disrupt public order.", category: 'authority' },
  { id: 27, text: "The military deserves more funding and respect.", category: 'authority' },
  { id: 28, text: "Police should have broad powers to maintain law and order.", category: 'authority' },
  { id: 29, text: "Censorship of hate speech is justified to protect vulnerable groups.", category: 'authority' },
  { id: 30, text: "Direct democracy is preferable to representative democracy.", category: 'authority' },

  // Foreign Policy Questions (31-40)
  { id: 31, text: "My country should prioritize its own interests over international cooperation.", category: 'foreign' },
  { id: 32, text: "International organizations like the UN are essential for world peace.", category: 'foreign' },
  { id: 33, text: "Free trade benefits all nations involved.", category: 'foreign' },
  { id: 34, text: "Military intervention in other countries is sometimes justified.", category: 'foreign' },
  { id: 35, text: "Foreign aid to developing countries should be increased.", category: 'foreign' },
  { id: 36, text: "Border security should be significantly strengthened.", category: 'foreign' },
  { id: 37, text: "My country should accept more refugees from conflict zones.", category: 'foreign' },
  { id: 38, text: "Economic sanctions are an effective tool for changing foreign governments.", category: 'foreign' },
  { id: 39, text: "NATO and military alliances are essential for national security.", category: 'foreign' },
  { id: 40, text: "Globalization has been more beneficial than harmful to my country.", category: 'foreign' },

  // Technology Questions (41-50)
  { id: 41, text: "Big tech companies have too much power and need to be regulated.", category: 'technology' },
  { id: 42, text: "Artificial intelligence will create more jobs than it destroys.", category: 'technology' },
  { id: 43, text: "Social media platforms should be held responsible for user-generated content.", category: 'technology' },
  { id: 44, text: "Cryptocurrency should be embraced as an alternative to traditional banking.", category: 'technology' },
  { id: 45, text: "Online privacy is more important than national security concerns.", category: 'technology' },
  { id: 46, text: "Automation of jobs should be taxed to fund universal basic income.", category: 'technology' },
  { id: 47, text: "The government should provide free internet access to all citizens.", category: 'technology' },
  { id: 48, text: "Genetic modification of humans should be strictly prohibited.", category: 'technology' },
  { id: 49, text: "Technology companies should be broken up to prevent monopolies.", category: 'technology' },
  { id: 50, text: "Data collected by companies should belong to the users, not the corporations.", category: 'technology' },

  // Environment Questions (51-60)
  { id: 51, text: "Climate change is the most pressing issue facing humanity today.", category: 'environment' },
  { id: 52, text: "Environmental protection should take priority over economic growth.", category: 'environment' },
  { id: 53, text: "Nuclear energy is essential for addressing climate change.", category: 'environment' },
  { id: 54, text: "Carbon taxes are an effective way to reduce emissions.", category: 'environment' },
  { id: 55, text: "Individual lifestyle changes can meaningfully address climate change.", category: 'environment' },
  { id: 56, text: "Animal agriculture should be heavily restricted to protect the environment.", category: 'environment' },
  { id: 57, text: "Developing nations should not be held to the same environmental standards.", category: 'environment' },
  { id: 58, text: "The government should subsidize renewable energy over fossil fuels.", category: 'environment' },
  { id: 59, text: "Economic growth and environmental protection are fundamentally incompatible.", category: 'environment' },
  { id: 60, text: "Public transportation should be prioritized over private car ownership.", category: 'environment' },

  // National Identity Questions (61-70)
  { id: 61, text: "National identity is important for social cohesion.", category: 'identity' },
  { id: 62, text: "Immigrants should be required to learn the national language.", category: 'identity' },
  { id: 63, text: "A country has the right to preserve its cultural heritage through immigration policy.", category: 'identity' },
  { id: 64, text: "Patriotism is a positive force in society.", category: 'identity' },
  { id: 65, text: "Dual citizenship should be discouraged.", category: 'identity' },
  { id: 66, text: "Schools should prioritize teaching national history over world history.", category: 'identity' },
  { id: 67, text: "Cultural appropriation is a legitimate concern.", category: 'identity' },
  { id: 68, text: "My country's interests should always come before international interests.", category: 'identity' },
  { id: 69, text: "Indigenous peoples deserve special recognition and rights.", category: 'identity' },
  { id: 70, text: "A strong sense of national pride leads to dangerous nationalism.", category: 'identity' },

  // Justice System Questions (71-80)
  { id: 71, text: "Rehabilitation should be prioritized over punishment in the criminal justice system.", category: 'justice' },
  { id: 72, text: "Mandatory minimum sentences are necessary for serious crimes.", category: 'justice' },
  { id: 73, text: "The prison system should focus on reintegrating offenders into society.", category: 'justice' },
  { id: 74, text: "Victims should have more say in the sentencing of criminals.", category: 'justice' },
  { id: 75, text: "Private prisons are fundamentally unethical.", category: 'justice' },
  { id: 76, text: "Non-violent drug offenders should not face prison time.", category: 'justice' },
  { id: 77, text: "The justice system is systemically biased against minorities.", category: 'justice' },
  { id: 78, text: "White-collar crimes should be punished as severely as violent crimes.", category: 'justice' },
  { id: 79, text: "Three-strikes laws are an effective deterrent against repeat offenders.", category: 'justice' },
  { id: 80, text: "Restorative justice programs are more effective than traditional punishment.", category: 'justice' },
];

export interface Ideology {
  name: string;
  description: string;
  color: string;
  economicRange: [number, number];
  socialRange: [number, number];
  figures: string[];
}

export const ideologies: Ideology[] = [
  {
    name: "Libertarian",
    description: "You value individual freedom above all else. You believe in free markets, minimal government intervention, and maximum personal liberty in both economic and social matters. You trust individuals to make their own choices without state interference.",
    color: "#FFD700",
    economicRange: [40, 100],
    socialRange: [40, 100],
    figures: ["Milton Friedman", "Ron Paul", "Friedrich Hayek", "Ayn Rand"]
  },
  {
    name: "Classical Liberal",
    description: "You believe in individual rights, free markets, and limited government. You support civil liberties and economic freedom while acknowledging some role for government in protecting rights and providing public goods.",
    color: "#FFA500",
    economicRange: [20, 60],
    socialRange: [20, 60],
    figures: ["John Locke", "Adam Smith", "John Stuart Mill", "Thomas Jefferson"]
  },
  {
    name: "Progressive",
    description: "You advocate for social reform and believe in using government to address inequality. You support civil liberties, social justice, and economic policies that help the disadvantaged while promoting environmental protection.",
    color: "#4CAF50",
    economicRange: [-70, -20],
    socialRange: [30, 100],
    figures: ["Bernie Sanders", "Alexandria Ocasio-Cortez", "Elizabeth Warren", "Noam Chomsky"]
  },
  {
    name: "Social Democrat",
    description: "You believe in a mixed economy with strong social safety nets. You support regulated capitalism that ensures fairness, equality, and universal public services while maintaining democratic institutions.",
    color: "#E91E63",
    economicRange: [-60, -10],
    socialRange: [0, 50],
    figures: ["Franklin D. Roosevelt", "Nordic leaders", "Clement Attlee", "Willy Brandt"]
  },
  {
    name: "Democratic Socialist",
    description: "You advocate for democratic ownership of the means of production and believe that capitalism is fundamentally flawed. You support worker cooperatives, public ownership, and radical economic democracy.",
    color: "#F44336",
    economicRange: [-100, -50],
    socialRange: [20, 70],
    figures: ["Eugene V. Debs", "Salvador Allende", "Jeremy Corbyn", "Rosa Luxemburg"]
  },
  {
    name: "Conservative",
    description: "You value tradition, order, and established institutions. You favor free-market economics while supporting traditional social values, a strong national defense, and incremental rather than radical change.",
    color: "#1976D2",
    economicRange: [30, 80],
    socialRange: [-60, -10],
    figures: ["Ronald Reagan", "Margaret Thatcher", "Edmund Burke", "William F. Buckley Jr."]
  },
  {
    name: "Traditionalist Conservative",
    description: "You believe strongly in preserving cultural traditions, religious values, and established social hierarchies. You are skeptical of rapid social change and prioritize stability and continuity over progress.",
    color: "#3F51B5",
    economicRange: [10, 60],
    socialRange: [-100, -40],
    figures: ["Russell Kirk", "Roger Scruton", "Pat Buchanan", "Joseph de Maistre"]
  },
  {
    name: "Nationalist Conservative",
    description: "You prioritize national sovereignty, cultural preservation, and strong borders. You believe in protecting national interests and traditional values against globalization and cultural change.",
    color: "#1A237E",
    economicRange: [-20, 50],
    socialRange: [-100, -50],
    figures: ["Viktor Orbán", "Marine Le Pen", "Nigel Farage", "Tucker Carlson"]
  },
  {
    name: "Authoritarian Left",
    description: "You believe in collective ownership and strong government control to achieve economic equality. You prioritize social order and centralized authority to implement socialist or communist policies.",
    color: "#D32F2F",
    economicRange: [-100, -40],
    socialRange: [-100, -30],
    figures: ["Karl Marx", "Vladimir Lenin", "Mao Zedong", "Fidel Castro"]
  },
  {
    name: "Authoritarian Right",
    description: "You believe in strong central authority, traditional hierarchies, and nationalist economics. You support order, discipline, and may favor corporatist or state-directed economic policies.",
    color: "#424242",
    economicRange: [0, 60],
    socialRange: [-100, -50],
    figures: ["Francisco Franco", "Augusto Pinochet", "Lee Kuan Yew"]
  },
  {
    name: "Centrist",
    description: "You take a balanced approach, drawing ideas from across the political spectrum. You believe in pragmatic solutions and tend to evaluate issues on a case-by-case basis rather than adhering to ideology.",
    color: "#9E9E9E",
    economicRange: [-20, 20],
    socialRange: [-20, 20],
    figures: ["Tony Blair", "Emmanuel Macron", "Angela Merkel", "Bill Clinton"]
  },
  {
    name: "Left-Libertarian",
    description: "You combine left-wing economics with libertarian social values. You support worker ownership, mutual aid, and decentralized socialism while opposing state authority and hierarchy.",
    color: "#8BC34A",
    economicRange: [-80, -30],
    socialRange: [50, 100],
    figures: ["Mikhail Bakunin", "Murray Bookchin", "Peter Kropotkin", "Noam Chomsky"]
  },
  {
    name: "Anarcho-Capitalist",
    description: "You believe that all government is unnecessary and that free markets can provide all services including law and defense. You advocate for voluntary exchange and the complete abolition of the state.",
    color: "#FFEB3B",
    economicRange: [70, 100],
    socialRange: [60, 100],
    figures: ["Murray Rothbard", "Hans-Hermann Hoppe", "David Friedman", "Lysander Spooner"]
  },
  {
    name: "Green/Eco-Socialist",
    description: "You believe that environmental protection and social justice are inseparable. You advocate for radical economic transformation to address climate change and ecological destruction while promoting equality.",
    color: "#2E7D32",
    economicRange: [-80, -30],
    socialRange: [20, 70],
    figures: ["Greta Thunberg", "Vandana Shiva", "Murray Bookchin", "Jill Stein"]
  },
  {
    name: "Neoliberal",
    description: "You believe in free markets, free trade, and globalization as drivers of prosperity. You support deregulation, privatization, and international institutions while maintaining liberal democratic values.",
    color: "#00BCD4",
    economicRange: [30, 70],
    socialRange: [0, 40],
    figures: ["Milton Friedman", "Alan Greenspan", "Larry Summers", "Paul Volcker"]
  },
  {
    name: "Populist",
    description: "You believe in championing the common people against elite interests. You may draw from both left and right economically but emphasize anti-establishment sentiment and direct democratic participation.",
    color: "#FF5722",
    economicRange: [-40, 40],
    socialRange: [-40, 40],
    figures: ["Juan Perón", "Bernie Sanders", "Donald Trump", "Hugo Chávez"]
  },
  {
    name: "Communitarian",
    description: "You emphasize the importance of community and social bonds over pure individualism. You support policies that strengthen families, neighborhoods, and civic institutions while balancing rights with responsibilities.",
    color: "#795548",
    economicRange: [-30, 30],
    socialRange: [-40, 20],
    figures: ["Amitai Etzioni", "Michael Sandel", "Alasdair MacIntyre", "Robert Bellah"]
  },
  {
    name: "Techno-Progressive",
    description: "You believe technology can solve humanity's problems and advocate for using innovation to address social issues. You support science-based policy, digital rights, and technological solutions to political challenges.",
    color: "#673AB7",
    economicRange: [-40, 20],
    socialRange: [30, 80],
    figures: ["Andrew Yang", "Elon Musk", "Peter Thiel", "Sam Altman"]
  },
  {
    name: "Paleoconservative",
    description: "You advocate for traditional values, non-interventionist foreign policy, and immigration restriction. You are skeptical of free trade, neoconservatism, and prioritize America-first nationalism.",
    color: "#5D4037",
    economicRange: [-10, 40],
    socialRange: [-80, -30],
    figures: ["Pat Buchanan", "Sam Francis", "Thomas Fleming", "Paul Gottfried"]
  },
  {
    name: "Third Way/New Democrat",
    description: "You support a blend of market economics with social liberalism. You believe in fiscal responsibility, free trade, and social investment while moving away from traditional left-wing economics.",
    color: "#03A9F4",
    economicRange: [0, 40],
    socialRange: [10, 50],
    figures: ["Bill Clinton", "Tony Blair", "Barack Obama", "Gerhard Schröder"]
  }
];

export function calculateResults(answers: Record<number, number>): {
  economic: number;
  social: number;
  ideology: Ideology;
} {
  let economicScore = 0;
  let socialScore = 0;
  let authorityScore = 0;
  let foreignScore = 0;
  let technologyScore = 0;
  let environmentScore = 0;
  let identityScore = 0;
  let justiceScore = 0;
  
  // Economic: positive = free market (right), negative = state control (left)
  const economicQuestions = [1, 4, 5, 10, -2, -3, -6, -7, -8, -9];
  // Social: positive = progressive, negative = conservative
  const socialQuestions = [-11, 12, 13, 14, -15, 16, 17, 18, -19, 20];
  // Authority: positive = libertarian, negative = authoritarian
  const authorityQuestions = [-21, 22, -23, 24, -25, 26, -27, -28, -29, 30];
  // Foreign: positive = internationalist, negative = nationalist
  const foreignQuestions = [-31, 32, 33, -34, 35, -36, 37, 38, 39, 40];
  // Technology: positive = tech optimist/deregulation, negative = tech skeptic/regulation
  const technologyQuestions = [-41, 42, -43, 44, 45, -46, -47, -48, -49, 50];
  // Environment: positive = environmentalist, negative = growth priority
  const environmentQuestions = [51, 52, 53, 54, 55, 56, -57, 58, 59, 60];
  // Identity: positive = nationalist, negative = cosmopolitan
  const identityQuestions = [61, 62, 63, 64, 65, 66, -67, 68, -69, -70];
  // Justice: positive = rehabilitative, negative = punitive
  const justiceQuestions = [71, -72, 73, -74, 75, 76, 77, 78, -79, 80];
  
  economicQuestions.forEach(q => {
    const qId = Math.abs(q);
    const multiplier = q > 0 ? 1 : -1;
    economicScore += (answers[qId] || 0) * multiplier;
  });
  
  socialQuestions.forEach(q => {
    const qId = Math.abs(q);
    const multiplier = q > 0 ? 1 : -1;
    socialScore += (answers[qId] || 0) * multiplier;
  });
  
  authorityQuestions.forEach(q => {
    const qId = Math.abs(q);
    const multiplier = q > 0 ? 1 : -1;
    authorityScore += (answers[qId] || 0) * multiplier;
  });
  
  foreignQuestions.forEach(q => {
    const qId = Math.abs(q);
    const multiplier = q > 0 ? 1 : -1;
    foreignScore += (answers[qId] || 0) * multiplier;
  });

  technologyQuestions.forEach(q => {
    const qId = Math.abs(q);
    const multiplier = q > 0 ? 1 : -1;
    technologyScore += (answers[qId] || 0) * multiplier;
  });

  environmentQuestions.forEach(q => {
    const qId = Math.abs(q);
    const multiplier = q > 0 ? 1 : -1;
    environmentScore += (answers[qId] || 0) * multiplier;
  });

  identityQuestions.forEach(q => {
    const qId = Math.abs(q);
    const multiplier = q > 0 ? 1 : -1;
    identityScore += (answers[qId] || 0) * multiplier;
  });

  justiceQuestions.forEach(q => {
    const qId = Math.abs(q);
    const multiplier = q > 0 ? 1 : -1;
    justiceScore += (answers[qId] || 0) * multiplier;
  });
  
  // Economic axis: combine economic + technology scores
  const economicPercent = ((economicScore + technologyScore * 0.3) / 26) * 100;
  
  // Social axis: combine social + authority + foreign + environment + identity + justice
  const socialPercent = ((socialScore + authorityScore + foreignScore * 0.5 + justiceScore * 0.5 - identityScore * 0.3) / 50) * 100;
  
  let matchedIdeology = ideologies.find(i => i.name === "Centrist") || ideologies[10];
  let minDistance = Infinity;
  
  for (const ideology of ideologies) {
    const ecoMid = (ideology.economicRange[0] + ideology.economicRange[1]) / 2;
    const socMid = (ideology.socialRange[0] + ideology.socialRange[1]) / 2;
    
    const inEcoRange = economicPercent >= ideology.economicRange[0] && economicPercent <= ideology.economicRange[1];
    const inSocRange = socialPercent >= ideology.socialRange[0] && socialPercent <= ideology.socialRange[1];
    
    if (inEcoRange && inSocRange) {
      const distance = Math.sqrt(Math.pow(economicPercent - ecoMid, 2) + Math.pow(socialPercent - socMid, 2));
      if (distance < minDistance) {
        minDistance = distance;
        matchedIdeology = ideology;
      }
    }
  }
  
  // If no perfect match, find closest ideology
  if (minDistance === Infinity) {
    for (const ideology of ideologies) {
      const ecoMid = (ideology.economicRange[0] + ideology.economicRange[1]) / 2;
      const socMid = (ideology.socialRange[0] + ideology.socialRange[1]) / 2;
      const distance = Math.sqrt(Math.pow(economicPercent - ecoMid, 2) + Math.pow(socialPercent - socMid, 2));
      if (distance < minDistance) {
        minDistance = distance;
        matchedIdeology = ideology;
      }
    }
  }
  
  return {
    economic: Math.max(-100, Math.min(100, economicPercent)),
    social: Math.max(-100, Math.min(100, socialPercent)),
    ideology: matchedIdeology
  };
}
