import { SearchResult, Category } from '../types';
import { animeRecommendations, bookRecommendations, movieRecommendations } from '../data/mockData';

export function searchItems(query: string): SearchResult[] {
  if (!query.trim()) return [];

  const searchTerm = query.toLowerCase();
  const results: SearchResult[] = [];

  // Search through anime
  animeRecommendations.forEach(stripe => {
    stripe.items.forEach(item => {
      if (
        item.title.toLowerCase().includes(searchTerm) ||
        item.genre.toLowerCase().includes(searchTerm) ||
        item.description.toLowerCase().includes(searchTerm)
      ) {
        results.push({ ...item, category: 'anime' as Category });
      }
    });
  });

  // Search through books
  bookRecommendations.forEach(stripe => {
    stripe.items.forEach(item => {
      if (
        item.title.toLowerCase().includes(searchTerm) ||
        item.genre.toLowerCase().includes(searchTerm) ||
        item.description.toLowerCase().includes(searchTerm)
      ) {
        results.push({ ...item, category: 'books' as Category });
      }
    });
  });

  // Search through movies
  movieRecommendations.forEach(stripe => {
    stripe.items.forEach(item => {
      if (
        item.title.toLowerCase().includes(searchTerm) ||
        item.genre.toLowerCase().includes(searchTerm) ||
        item.description.toLowerCase().includes(searchTerm)
      ) {
        results.push({ ...item, category: 'movies' as Category });
      }
    });
  });

  // Remove duplicates and limit results
  const uniqueResults = results.filter((result, index, self) =>
    index === self.findIndex(r => r.id === result.id)
  );

  return uniqueResults.slice(0, 20); // Limit to 20 results
}