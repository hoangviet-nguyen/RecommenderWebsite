import { ArrowLeft, Star } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { StarRating } from './StarRating';
import { ItemDetail as ItemDetailType } from './types';

interface ItemDetailProps {
  item: ItemDetailType;
  onBack: () => void;
  onRatingChange: (itemId: string, rating: number) => void;
}

export function ItemDetail({ item, onBack, onRatingChange }: ItemDetailProps) {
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

  const handleRatingChange = (rating: number) => {
    onRatingChange(item.id, rating);
  };

  return (
    <section className="min-h-screen bg-background py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
        </div>

        <Card className="overflow-hidden">
          <div className="grid md:grid-cols-5 gap-8">
            {/* Image Section */}
            <div className="md:col-span-2">
              <div className="aspect-[3/4] relative">
                <ImageWithFallback
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover rounded-lg"
                />
                <div className="absolute top-4 right-4 bg-black/60 text-white px-3 py-2 rounded-md flex items-center gap-2">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span>{item.rating.toFixed(1)}</span>
                </div>
                <div className="absolute top-4 left-4">
                  <Badge 
                    variant="secondary" 
                    className={`capitalize ${getCategoryColor(item.category)}`}
                  >
                    {item.category}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Content Section */}
            <div className="md:col-span-3">
              <CardContent className="p-8">
                <div className="space-y-6">
                  {/* Title and Genre */}
                  <div>
                    <h1 className="mb-2">{item.title}</h1>
                    <div className="flex items-center gap-4 text-muted-foreground">
                      <span>{item.genre}</span>
                      {item.year && (
                        <>
                          <span>•</span>
                          <span>{item.year}</span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Rating Section */}
                  <div className="space-y-3">
                    <div>
                      <h3 className="mb-2">Average Rating</h3>
                      <div className="flex items-center gap-2">
                        <div className="flex">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`h-5 w-5 ${
                                star <= Math.round(item.rating)
                                  ? 'fill-yellow-400 text-yellow-400'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-sm text-muted-foreground">
                          ({item.rating.toFixed(1)})
                        </span>
                      </div>
                    </div>

                    <div>
                      <h3 className="mb-2">Your Rating</h3>
                      <div className="flex items-center gap-3">
                        <StarRating
                          rating={item.userRating || 0}
                          onRatingChange={handleRatingChange}
                          size="md"
                        />
                        {item.userRating && (
                          <span className="text-sm text-muted-foreground">
                            You rated this {item.userRating} star{item.userRating !== 1 ? 's' : ''}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <h3 className="mb-3">Description</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}