import { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';
import { RecommendationStripeComponent } from './RecommendationStripe';
import { Category, RecommendationItem, RecommendationStripe} from './types';
import { animeRecommendations, bookRecommendations, movieRecommendations } from './data/mockData';

interface RecommendationsSectionProps {
  category: Category;
  onBack: () => void;
  onItemClick: (item: RecommendationItem, category: Category) => void;
}

export function RecommendationsSection({ category, onBack, onItemClick }: RecommendationsSectionProps) {
  const [recommendations, setRecommendations] = useState<RecommendationStripe[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    setRecommendations([])

    const getRecommendations = async () => {
      let data: RecommendationStripe[] = [];

      switch (category) {
        case 'anime':
          data = await animeRecommendations();
          break;
        case 'books':
          data = bookRecommendations;
          break;
        case 'movies':
          data = movieRecommendations;
          break;
        default:
          return [];
      }
      
      setRecommendations(data);
      setLoading(false);
    };
    getRecommendations();
  }, [category]);

  const getCategoryTitle = () => {
    switch (category) {
      case 'anime':
        return 'Anime Recommendations';
      case 'books':
        return 'Book Recommendations';
      case 'movies':
        return 'Movie Recommendations';
      default:
        return 'Recommendations';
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
          <h1 className="text-3xl capitalize">{getCategoryTitle()}</h1>
        </div>

        {/* Recommendation Stripes */}
        <div className="space-y-8">
          {recommendations.map((stripe: RecommendationStripe) => (
            <RecommendationStripeComponent
              key={stripe.id} 
              stripe={stripe} 
              onItemClick={(item) => onItemClick(item, category)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
