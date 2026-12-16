export interface NewsArticle {
  id: string;
  headline: string;
  source: string;
  trustScore: string;
  author: string;
  date: string;
  summary: string;
  topic: string;
}

export type Bias = 'Left' | 'Center-Left' | 'Center' | 'Center-Right' | 'Right';

export type Sentiment = 'negative' | 'neutral' | 'positive';

export interface Classification {
  label: Sentiment;
  probabilities: Record<Sentiment, number>;
  /** Present only when an explanation was asked for. */
  words?: { word: string; weight: number }[];
}

export interface PerspectiveArticle {
  id: string;
  sourceLogo: string;
  headline: string;
  bias: Bias;
  quote: string;
}

export interface ForecastOutcome {
    title: string;
    probability: number;
    explanation: string;
}

export interface ForecastNode {
    id: string;
    eventName: string;
    shortTerm: ForecastOutcome[];
    mediumTerm: ForecastOutcome[];
    keyDrivers: string[];
}

export interface TrendingTopic {
  id: string;
  name: string;
  articleCount: number;
  imageUrl: string;
}

export interface WebGroundingSource {
    uri: string;
    title: string;
}

export interface ChatMessage {
  sender: 'user' | 'bot';
  text: string;
  sources?: WebGroundingSource[];
}

export interface ChatSession {
    id: string;
    title: string;
    messages: ChatMessage[];
}
