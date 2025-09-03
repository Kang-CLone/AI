import React, { useState } from 'react';
import { Clock, ExternalLink, Bookmark, BookmarkCheck, TrendingUp, Tag } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const NewsCard = ({ article, onBookmark, isBookmarked }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 48) return 'Yesterday';
    return date.toLocaleDateString();
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Model Release': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
      'Research': 'bg-purple-500/10 text-purple-400 border-purple-500/20',
      'Hardware': 'bg-orange-500/10 text-orange-400 border-orange-500/20',
      'Robotics': 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
      'Funding': 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
      'Enterprise': 'bg-green-500/10 text-green-400 border-green-500/20',
      'Creative AI': 'bg-pink-500/10 text-pink-400 border-pink-500/20'
    };
    return colors[category] || 'bg-gray-500/10 text-gray-400 border-gray-500/20';
  };

  return (
    <article className="group relative bg-gradient-to-br from-gray-900/80 to-gray-800/50 backdrop-blur-xl border border-green-500/10 rounded-2xl overflow-hidden hover:border-green-400/30 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-green-400/5">
      
      {/* Trending Badge */}
      {article.trending && (
        <div className="absolute top-4 left-4 z-10">
          <Badge className="bg-gradient-to-r from-green-400 to-green-300 text-black font-semibold px-3 py-1 animate-pulse">
            <TrendingUp className="h-3 w-3 mr-1" />
            Trending
          </Badge>
        </div>
      )}

      {/* Bookmark Button */}
      <Button
        variant="ghost"
        size="sm"
        onClick={() => onBookmark(article.id)}
        className="absolute top-4 right-4 z-10 bg-black/50 backdrop-blur-sm hover:bg-green-400/20 border border-green-500/20 hover:border-green-400/40 transition-all duration-300"
      >
        {isBookmarked ? (
          <BookmarkCheck className="h-4 w-4 text-green-400" />
        ) : (
          <Bookmark className="h-4 w-4 text-gray-400 group-hover:text-green-400" />
        )}
      </Button>

      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        {!imageError ? (
          <img
            src={article.image}
            alt={article.title}
            className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-110 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-400/10 rounded-full flex items-center justify-center mb-2 mx-auto">
                <Tag className="h-8 w-8 text-green-400/60" />
              </div>
              <p className="text-gray-500 text-sm">Image unavailable</p>
            </div>
          </div>
        )}
        
        {!imageLoaded && !imageError && (
          <div className="absolute inset-0 bg-gray-800 animate-pulse"></div>
        )}
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Category and Meta */}
        <div className="flex items-center justify-between mb-3">
          <Badge variant="outline" className={`${getCategoryColor(article.category)} transition-colors duration-300`}>
            {article.category}
          </Badge>
          <div className="flex items-center space-x-3 text-sm text-gray-500">
            <span className="hover:text-green-400 transition-colors duration-200">{article.source}</span>
            <div className="flex items-center space-x-1">
              <Clock className="h-3 w-3" />
              <span>{formatDate(article.publishedAt)}</span>
            </div>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-green-100 transition-colors duration-300 leading-tight">
          {article.title}
        </h3>

        {/* Summary */}
        <p className="text-gray-400 mb-4 line-clamp-3 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
          {article.summary}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {article.tags.slice(0, 3).map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 text-xs bg-green-400/10 text-green-300 rounded-full border border-green-500/20 hover:bg-green-400/20 hover:border-green-400/40 transition-all duration-300 cursor-pointer"
            >
              #{tag}
            </span>
          ))}
          {article.tags.length > 3 && (
            <span className="px-2 py-1 text-xs bg-gray-600/20 text-gray-400 rounded-full">
              +{article.tags.length - 3} more
            </span>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500 flex items-center space-x-1">
            <Clock className="h-3 w-3" />
            <span>{article.readTime}</span>
          </span>
          
          <Button
            variant="ghost"
            size="sm"
            className="text-green-400 hover:text-green-300 hover:bg-green-400/10 transition-all duration-300 group/btn"
          >
            <span className="mr-2">Read More</span>
            <ExternalLink className="h-3 w-3 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform duration-300" />
          </Button>
        </div>
      </div>

      {/* Hover Effect Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-green-400/0 via-green-400/5 to-green-400/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"></div>
    </article>
  );
};

export default NewsCard;