import { title } from 'process';
import { RecommendationStripe } from '../types';

export async function animeRecommendations(): Promise<RecommendationStripe[]> {
  console.log("Fetching");
  const response = await fetch('http://localhost:8080/anime/random?limit=10');
  const data = await response.json();
  console.log(data);
  const processed = data.map(anime => {
    return {
      id:           anime.apiId,
      title:        anime.title,
      image:        anime.poster.imgSrc,
      rating:       anime.rating,
      description:  anime.description
    };
  })
  return [{
    id: "random", 
    title: "Random Anime",
    items: processed
  }]
}

export const bookRecommendations: RecommendationStripe[] = [
  {
    id: 'featured',
    title: 'Featured Books',
    items: Array.from({ length: 10 }, (_, i) => ({
      id: `book-${i + 1}`,
      title: `Featured Book ${i + 1}`,
      image: 'https://images.unsplash.com/photo-1592496431122-2349e0fbc666?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib29rJTIwY292ZXJ8ZW58MXx8fHwxNzU3MTQ0OTc5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 4.0 + Math.random(),
      genre: ['Fiction', 'Mystery', 'Romance', 'Sci-Fi', 'Fantasy'][i % 5],
      year: 2020 + i,
      description: `Captivating story that will keep you hooked`
    }))
  },
  {
    id: 'top-recommendations',
    title: 'Your Top Recommendations',
    items: Array.from({ length: 10 }, (_, i) => ({
      id: `top-book-${i + 1}`,
      title: `Top Book ${i + 1}`,
      image: 'https://images.unsplash.com/photo-1592496431122-2349e0fbc666?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib29rJTIwY292ZXJ8ZW58MXx8fHwxNzU3MTQ0OTc5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 4.2 + Math.random() * 0.8,
      genre: ['Literary Fiction', 'Historical', 'Biography', 'Self-Help'][i % 4],
      year: 2018 + i,
      description: `Highly recommended based on your reading history`
    }))
  },
  {
    id: 'related-items',
    title: 'Related Items',
    items: Array.from({ length: 10 }, (_, i) => ({
      id: `related-book-${i + 1}`,
      title: `Related Book ${i + 1}`,
      image: 'https://images.unsplash.com/photo-1592496431122-2349e0fbc666?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib29rJTIwY292ZXJ8ZW58MXx8fHwxNzU3MTQ0OTc5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 3.8 + Math.random() * 1.2,
      genre: ['Thriller', 'Drama', 'Adventure', 'Comedy'][i % 4],
      year: 2019 + i,
      description: `Similar to books you've enjoyed`
    }))
  },
  {
    id: 'because-you-read',
    title: 'Because You Read "The Great Gatsby"',
    items: Array.from({ length: 10 }, (_, i) => ({
      id: `read-${i + 1}`,
      title: `Similar Book ${i + 1}`,
      image: 'https://images.unsplash.com/photo-1592496431122-2349e0fbc666?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib29rJTIwY292ZXJ8ZW58MXx8fHwxNzU3MTQ0OTc5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 4.1 + Math.random() * 0.9,
      genre: ['Classic Literature', 'American Fiction', 'Social Commentary', 'Drama'][i % 4],
      year: 1920 + i * 10,
      description: `Recommended because you enjoyed The Great Gatsby`
    }))
  }
];

export const movieRecommendations: RecommendationStripe[] = [
  {
    id: 'featured',
    title: 'Featured Movies',
    items: Array.from({ length: 10 }, (_, i) => ({
      id: `movie-${i + 1}`,
      title: `Featured Movie ${i + 1}`,
      image: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3ZpZSUyMHBvc3RlcnxlbnwxfHx8fDE3NTcxNDQ5Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 7.0 + Math.random() * 2,
      genre: ['Action', 'Comedy', 'Drama', 'Thriller', 'Sci-Fi'][i % 5],
      year: 2020 + i,
      description: `Blockbuster hit that's perfect for movie night`
    }))
  },
  {
    id: 'top-recommendations',
    title: 'Your Top Recommendations',
    items: Array.from({ length: 10 }, (_, i) => ({
      id: `top-movie-${i + 1}`,
      title: `Top Movie ${i + 1}`,
      image: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3ZpZSUyMHBvc3RlcnxlbnwxfHx8fDE3NTcxNDQ5Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 8.0 + Math.random() * 1.5,
      genre: ['Adventure', 'Fantasy', 'Romance', 'Horror'][i % 4],
      year: 2018 + i,
      description: `Highly rated movie based on your preferences`
    }))
  },
  {
    id: 'related-items',
    title: 'Related Items',
    items: Array.from({ length: 10 }, (_, i) => ({
      id: `related-movie-${i + 1}`,
      title: `Related Movie ${i + 1}`,
      image: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3ZpZSUyMHBvc3RlcnxlbnwxfHx8fDE3NTcxNDQ5Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 7.2 + Math.random() * 1.8,
      genre: ['Crime', 'Mystery', 'Biography', 'Documentary'][i % 4],
      year: 2019 + i,
      description: `Similar to movies you've watched`
    }))
  },
  {
    id: 'because-you-watched',
    title: 'Because You Watched "Inception"',
    items: Array.from({ length: 10 }, (_, i) => ({
      id: `watched-movie-${i + 1}`,
      title: `Similar Movie ${i + 1}`,
      image: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3ZpZSUyMHBvc3RlcnxlbnwxfHx8fDE3NTcxNDQ5Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 8.2 + Math.random() * 1.3,
      genre: ['Mind-bending', 'Psychological', 'Neo-noir', 'Heist'][i % 4],
      year: 2010 + i,
      description: `Mind-bending movie like Inception`
    }))
  }
];