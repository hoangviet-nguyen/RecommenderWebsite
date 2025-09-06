import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Category } from "./types";

interface HeaderProps {
  selectedCategory: Category | null;
  onCategorySelect: (category: Category) => void;
  onSearch: (query: string) => void;
  searchQuery: string;
}

export function Header({ selectedCategory, onCategorySelect, onSearch, searchQuery }: HeaderProps) {
  const [inputValue, setInputValue] = useState(searchQuery);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(inputValue.trim());
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  return (
    <header className="w-full bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center gap-4">
          {/* Search Bar */}
          <form onSubmit={handleSubmit} className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              value={inputValue}
              onChange={handleInputChange}
              placeholder="Search for anime, books, movies..."
              className="pl-10 bg-input-background"
            />
          </form>
          
          {/* Category Buttons */}
          <div className="flex items-center gap-2">
            <Button 
              variant={selectedCategory === 'anime' ? 'default' : 'ghost'} 
              className="hover:bg-accent"
              onClick={() => onCategorySelect('anime')}
            >
              Anime
            </Button>
            <Button 
              variant={selectedCategory === 'books' ? 'default' : 'ghost'} 
              className="hover:bg-accent"
              onClick={() => onCategorySelect('books')}
            >
              Books
            </Button>
            <Button 
              variant={selectedCategory === 'movies' ? 'default' : 'ghost'} 
              className="hover:bg-accent"
              onClick={() => onCategorySelect('movies')}
            >
              Movies
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}