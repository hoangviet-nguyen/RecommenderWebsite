import { ArrowLeft, Star } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { SearchResult } from './types';

import { RecommendationItem, Category } from './types';

interface SearchResultsProps {
  query: string;
  results: SearchResult[];
  onBack: () => void;
  onItemClick: (item: RecommendationItem, category: Category) => void;
}

export function SearchResults({ query, results, onBack, onItemClick }: SearchResultsProps) {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'anime':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
      case 'books':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'movies':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  return (
    <section className="min-h-screen bg-background py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Button>
          <div className="border-l border-border h-6"></div>
          <div>
            <h1 className="text-3xl">Search Results</h1>
            <p className="text-muted-foreground mt-1">
              {results.length} results for "{query}"
            </p>
          </div>
        </div>

        {/* Results */}
        {results.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">No results found for "{query}"</p>
            <p className="text-sm text-muted-foreground">
              Try searching with different keywords or browse our categories instead.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {results.map((item) => (
              <Card 
                key={`${item.category}-${item.id}`} 
                className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => onItemClick(item, item.category)}
              >
                <div className="aspect-[3/4] relative">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 right-2 bg-black/60 text-white px-2 py-1 rounded-md flex items-center gap-1">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span className="text-xs">{item.rating.toFixed(1)}</span>
                  </div>
                  <div className="absolute top-2 left-2">
                    <Badge 
                      variant="secondary" 
                      className={`text-xs capitalize ${getCategoryColor(item.category)}`}
                    >
                      {item.category}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="mb-2 line-clamp-2 leading-tight">{item.title}</h3>
                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                    <span>{item.genre}</span>
                    {item.year && <span>{item.year}</span>}
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-3">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}