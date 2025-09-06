import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Sparkles } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="/imgs/ruffy.png"
          alt="Anime themed background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <div className="flex justify-center mb-6">
          <Sparkles className="h-16 w-16 text-yellow-400" />
        </div>
        
        <h1 className="mb-6 text-5xl">
          Welcome to Your Ultimate
          <span className="block bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Entertainment Hub
          </span>
        </h1>
        
        <p className="mb-8 text-xl text-gray-200 max-w-2xl mx-auto">
          Discover amazing anime series, captivating books, and blockbuster movies all in one place. 
          Your next adventure awaits!
        </p>



        {/* Feature highlights */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
          <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
            <h3 className="mb-2">Latest Anime</h3>
            <p className="text-gray-300">Stay up to date with the newest releases and trending series</p>
          </div>
          <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
            <h3 className="mb-2">Bestselling Books</h3>
            <p className="text-gray-300">Discover must-read novels and manga from around the world</p>
          </div>
          <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
            <h3 className="mb-2">Popular Movies</h3>
            <p className="text-gray-300">Find your next favorite film across all genres</p>
          </div>
        </div>
      </div>
    </section>
  );
}