import { useState } from 'react';
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { RecommendationsSection } from "./components/RecommendationsSection";
import { SearchResults } from "./components/SearchResults";
import { ItemDetail } from "./components/ItemDetail";
import { Category, SearchResult, ItemDetail as ItemDetailType, RecommendationItem } from "./components/types";
import { searchItems } from "./components/utils/searchUtils";

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [selectedItem, setSelectedItem] = useState<ItemDetailType | null>(null);
  const [userRatings, setUserRatings] = useState<Record<string, number>>({});

  const handleCategorySelect = (category: Category) => {
    setSelectedCategory(category);
    setSearchQuery('');
    setSearchResults([]);
    setSelectedItem(null);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setSelectedCategory(null);
    setSelectedItem(null);
    
    if (query.trim()) {
      const results = searchItems(query);
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  };

  const handleItemClick = (item: RecommendationItem, category: Category) => {
    const itemDetail: ItemDetailType = {
      ...item,
      category,
      userRating: userRatings[item.id]
    };
    setSelectedItem(itemDetail);
  };

  const handleRatingChange = (itemId: string, rating: number) => {
    setUserRatings(prev => ({
      ...prev,
      [itemId]: rating
    }));
    
    // Update the selected item if it's currently being viewed
    if (selectedItem && selectedItem.id === itemId) {
      setSelectedItem(prev => prev ? { ...prev, userRating: rating } : null);
    }
  };

  const handleBackToHome = () => {
    setSelectedCategory(null);
    setSearchQuery('');
    setSearchResults([]);
    setSelectedItem(null);
  };

  const handleBackFromItem = () => {
    setSelectedItem(null);
  };

  const getCurrentView = () => {
    if (selectedItem) {
      return (
        <ItemDetail
          item={selectedItem}
          onBack={handleBackFromItem}
          onRatingChange={handleRatingChange}
        />
      );
    }

    if (searchQuery && searchResults) {
      return (
        <SearchResults 
          query={searchQuery}
          results={searchResults}
          onBack={handleBackToHome}
          onItemClick={handleItemClick}
        />
      );
    }
    
    if (selectedCategory) {
      return (
        <RecommendationsSection 
          category={selectedCategory} 
          onBack={handleBackToHome}
          onItemClick={handleItemClick}
        />
      );
    }
    
    return <HeroSection />;
  };

  return (
    <div className="min-h-screen bg-background">
      <Header 
        selectedCategory={selectedCategory} 
        onCategorySelect={handleCategorySelect}
        onSearch={handleSearch}
        searchQuery={searchQuery}
      />
      <main>
        {getCurrentView()}
      </main>
    </div>
  );
}