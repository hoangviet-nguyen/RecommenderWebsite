export type Category = 'anime' | 'books' | 'movies';

export interface RecommendationItem {
  id: string;
  title: string;
  image: string;
  rating: number;
  genre: string;
  year?: number;
  description: string;
  category?: Category;
}

export interface RecommendationStripe {
  id: string;
  title: string;
  items: RecommendationItem[];
}

export interface SearchResult extends RecommendationItem {
  category: Category;
}

export interface ItemDetail extends RecommendationItem {
  category: Category;
  userRating?: number;
}