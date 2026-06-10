export interface TravelData {
  route: string;
  bestBits: string;
  theStay?: string;
  packThis: string;
  theWallet: string;
  gallery: (string | { url: string; caption: string })[];
}

export interface StudioData {
  backgroundImage?: string;
  story?: string;
  process?: (string | { url: string; caption: string })[];
  supplies?: { name: string; link?: string }[];
  gallery?: (string | { url: string; caption: string })[];
}

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  section: "travel" | "lifestyle" | "cooking" | "thoughts";
  date: string;
  readTime: string;
  image: string;
  color: string;
  tags?: string[];
  difficulty?: string;
  cookTime?: string;
  mood?: string;
  template?: "travel" | "studio" | "journal" | "fitness" | "bookshelf" | "recipe" | "showcase" | "default";
  travelData?: TravelData;
  studioData?: StudioData;
  journalData?: {
    body: string;
    signOff?: string;
  };
  fitnessData?: {
    type: string;
    duration: string;
    difficulty: string;
    body: string;
    verdict?: string;
  };
  bookData?: {
    author: string;
    rating: number;
    body: string;
    favoriteQuote?: string;
    readThisIf?: string;
  };
  recipeData?: {
    story?: string;
    prepTime?: string;
    cookTime2?: string;
    servings?: string;
    difficulty2?: string;
    ingredients: string[];
    steps: string[];
    tips?: string;
    gallery?: (string | { url: string; caption: string })[];
  };
  showcaseData?: {
    intro?: string;
    items: {
      name: string;
      images: string[];
      description: string;
    }[];
  };
}
