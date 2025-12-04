export interface Source {
  title: string;
  uri: string;
}

export interface NewsItem {
  id: string;
  headline: string;
  summary: string;
  date: string;
  weirdnessFactor: number; // 1-10
  tags: string[];
}

export interface GroundingMetadata {
  webSearchQueries?: string[];
  groundingChunks?: Array<{
    web?: {
      uri?: string;
      title?: string;
    };
  }>;
}

export interface FetchResponse {
  news: NewsItem[];
  sources: Source[];
}