export interface ParagraphPlan {
  name: string;
  purpose: string;
}

export interface Topic {
  id: string;
  title: string;
  genre: string;
  prompt: string;
  mindWebCategories: string[];
  questions: string[];
  wordBank: string[];
  phraseBank: string[];
  paragraphPlan: ParagraphPlan[];
  sentenceStarters: Record<string, string[]>;
}

export const topicLibrary: Topic[] = [
  {
    id: "future-self",
    title: "What I Can Do Today to Build a Better Future",
    genre: "opinion",
    prompt: "Think about choices you can make now that may help you later.",
    mindWebCategories: ["Goals", "Habits", "Skills", "People Who Help Me", "Why It Matters"],
    questions: [
      "What is one thing you can start doing today?",
      "Why is this important for your future?",
      "What habit would help you the most?",
      "Who can support you or encourage you?",
      "What good result may happen later if you keep doing it?",
    ],
    wordBank: ["future", "goal", "habit", "practice", "improve", "responsible", "prepare", "successful", "confident", "effort"],
    phraseBank: ["one step at a time", "build a strong future", "practice every day", "reach my goals", "make wise choices", "help me improve"],
    paragraphPlan: [
      { name: "Introduction", purpose: "State your opinion and topic." },
      { name: "Body Paragraph 1", purpose: "Give your first main reason with an example." },
      { name: "Body Paragraph 2", purpose: "Give your second main reason or future result." },
      { name: "Conclusion", purpose: "Wrap up your ideas and restate your opinion." },
    ],
    sentenceStarters: {
      Introduction: [
        "I believe that what I do today can shape my future.",
        "There are many things I can do now to build a better future.",
      ],
      "Body Paragraph 1": [
        "One important thing I can do is...",
        "A good way to prepare for the future is...",
      ],
      "Body Paragraph 2": [
        "Another reason this matters is...",
        "This choice can help me in the future because...",
      ],
      Conclusion: [
        "In conclusion, small actions today can make a big difference later.",
        "Overall, the habits I build now can help me have a brighter future.",
      ],
    },
  },
  {
    id: "dream-pet",
    title: "My Dream Pet",
    genre: "descriptive",
    prompt: "Describe the perfect pet and explain why it would be special.",
    mindWebCategories: ["Looks", "Personality", "Actions", "Home", "Why I Love It"],
    questions: [
      "What animal is your dream pet?",
      "What does it look like?",
      "How does it act?",
      "What fun things would you do together?",
      "Why would this pet be perfect for you?",
    ],
    wordBank: ["fluffy", "playful", "gentle", "friendly", "adorable", "curious", "soft", "clever", "energetic", "loyal"],
    phraseBank: ["bright shiny eyes", "soft as a cloud", "full of energy", "always by my side", "fun to play with", "perfect companion"],
    paragraphPlan: [
      { name: "Introduction", purpose: "Introduce your dream pet." },
      { name: "Body Paragraph 1", purpose: "Describe how it looks and acts." },
      { name: "Body Paragraph 2", purpose: "Explain what you would do together and why you love it." },
      { name: "Conclusion", purpose: "Finish with why it would be the best pet." },
    ],
    sentenceStarters: {
      Introduction: [
        "If I could have any pet, I would choose...",
        "My dream pet would be the most amazing...",
      ],
      "Body Paragraph 1": [
        "It would look...",
        "My pet would be special because it would...",
      ],
      "Body Paragraph 2": [
        "We would have fun together by...",
        "I would love this pet because...",
      ],
      Conclusion: [
        "That is why this would be the perfect pet for me.",
        "For all of these reasons, my dream pet would be wonderful.",
      ],
    },
  },
  {
    id: "best-day",
    title: "The Best Day Ever",
    genre: "narrative",
    prompt: "Tell a story about an exciting and memorable day.",
    mindWebCategories: ["Beginning", "Setting", "Problem or Surprise", "Best Moment", "Ending"],
    questions: [
      "Where did this day take place?",
      "Who were you with?",
      "What happened first?",
      "What was the most exciting part?",
      "How did the day end?",
    ],
    wordBank: ["exciting", "memorable", "amazing", "wonderful", "incredible", "surprised", "joyful", "thrilling", "unforgettable", "adventure"],
    phraseBank: ["the best part was", "I could not believe", "my heart was racing", "I will never forget", "it was a dream come true", "what a day"],
    paragraphPlan: [
      { name: "Introduction", purpose: "Set the scene and hook the reader." },
      { name: "Body Paragraph 1", purpose: "Describe the beginning of the day and setting." },
      { name: "Body Paragraph 2", purpose: "Tell about the most exciting moment." },
      { name: "Conclusion", purpose: "End the story and share how you felt." },
    ],
    sentenceStarters: {
      Introduction: [
        "It all started on a bright, sunny morning when...",
        "I never expected that this day would become the best day ever.",
      ],
      "Body Paragraph 1": [
        "First, we went to...",
        "The day began when...",
      ],
      "Body Paragraph 2": [
        "The most exciting part was when...",
        "Suddenly, something amazing happened...",
      ],
      Conclusion: [
        "By the end of the day, I felt...",
        "That is why this was the best day I have ever had.",
      ],
    },
  },
  {
    id: "superpower",
    title: "If I Had a Superpower",
    genre: "creative",
    prompt: "Imagine you could have any superpower. What would it be and what would you do?",
    mindWebCategories: ["The Power", "How It Works", "Helping Others", "Adventures", "Why I Want It"],
    questions: [
      "What superpower would you choose?",
      "How would it work?",
      "How would you help people with it?",
      "What adventure would you go on?",
      "Why is this the best superpower?",
    ],
    wordBank: ["invisible", "powerful", "heroic", "brave", "soar", "transform", "rescue", "protect", "amazing", "unstoppable"],
    phraseBank: ["in a flash", "save the day", "use my power for good", "fly through the sky", "nothing could stop me", "the world would be better"],
    paragraphPlan: [
      { name: "Introduction", purpose: "Tell what superpower you would choose." },
      { name: "Body Paragraph 1", purpose: "Explain how the power works and what you would do." },
      { name: "Body Paragraph 2", purpose: "Describe how you would help others or go on adventures." },
      { name: "Conclusion", purpose: "Explain why this is the perfect superpower for you." },
    ],
    sentenceStarters: {
      Introduction: [
        "If I could have any superpower, I would choose...",
        "Imagine waking up one day and discovering you could...",
      ],
      "Body Paragraph 1": [
        "With this power, I could...",
        "My superpower would let me...",
      ],
      "Body Paragraph 2": [
        "I would use my power to help others by...",
        "One amazing adventure I would have is...",
      ],
      Conclusion: [
        "That is why this superpower would be perfect for me.",
        "With this power, I could make the world a better place.",
      ],
    },
  },
  {
    id: "favorite-season",
    title: "My Favorite Season",
    genre: "descriptive",
    prompt: "Describe your favorite season and why you love it.",
    mindWebCategories: ["Weather", "Activities", "Food & Drinks", "Feelings", "Special Moments"],
    questions: [
      "What is your favorite season?",
      "What does the weather feel like?",
      "What fun activities do you do?",
      "What special foods or drinks do you enjoy?",
      "What makes this season better than the others?",
    ],
    wordBank: ["breezy", "cozy", "warm", "chilly", "blooming", "sparkling", "colorful", "refreshing", "peaceful", "magical"],
    phraseBank: ["the air feels fresh", "the sky is bright", "I love the feeling of", "my favorite thing about", "it makes me feel", "nothing compares to"],
    paragraphPlan: [
      { name: "Introduction", purpose: "Name your favorite season and why you love it." },
      { name: "Body Paragraph 1", purpose: "Describe what the season looks and feels like." },
      { name: "Body Paragraph 2", purpose: "Share activities and special things you enjoy." },
      { name: "Conclusion", purpose: "Sum up why this season is the best." },
    ],
    sentenceStarters: {
      Introduction: [
        "Out of all four seasons, my favorite is...",
        "When I think of the perfect time of year, I always think of...",
      ],
      "Body Paragraph 1": [
        "During this season, the weather is...",
        "Everything looks so beautiful because...",
      ],
      "Body Paragraph 2": [
        "One of my favorite things to do is...",
        "I also love this season because...",
      ],
      Conclusion: [
        "That is why I think this is the best season of all.",
        "No other season can make me feel as happy as...",
      ],
    },
  },
];
