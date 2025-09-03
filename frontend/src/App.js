import React, { useState, useEffect, useMemo } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import NewsCard from './components/NewsCard';
import AIToolsSection from './components/AIToolsSection';
import { aiNews, categories, trendingTopics, aiCompanies } from './data/mockData';
import { Button } from './components/ui/button';
import { Badge } from './components/ui/badge';
import { TrendingUp, Building2, Filter, SortDesc } from 'lucide-react';

const App = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [bookmarkedItems, setBookmarkedItems] = useState(new Set());
  const [showBookmarks, setShowBookmarks] = useState(false);
  const [sortBy, setSortBy] = useState('latest');

  // Filter and search logic
  const filteredNews = useMemo(() => {
    let filtered = aiNews;

    // Apply category filter
    if (selectedCategory !== 'all') {
      const categoryName = categories.find(cat => cat.id === selectedCategory)?.name;
      filtered = filtered.filter(article => article.category === categoryName);
    }

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(article =>
        article.title.toLowerCase().includes(query) ||
        article.summary.toLowerCase().includes(query) ||
        article.tags.some(tag => tag.toLowerCase().includes(query)) ||
        article.source.toLowerCase().includes(query)
      );
    }

    // Apply bookmarks filter
    if (showBookmarks) {
      filtered = filtered.filter(article => bookmarkedItems.has(article.id));
    }

    // Sort articles
    if (sortBy === 'latest') {
      filtered.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
    } else if (sortBy === 'trending') {
      filtered.sort((a, b) => (b.trending ? 1 : 0) - (a.trending ? 1 : 0));
    }

    return filtered;
  }, [searchQuery, selectedCategory, bookmarkedItems, showBookmarks, sortBy]);

  const handleBookmark = (articleId) => {
    setBookmarkedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(articleId)) {
        newSet.delete(articleId);
      } else {
        newSet.add(articleId);
      }
      return newSet;
    });
  };

  const MainContent = () => (
    <div className="min-h-screen bg-black">
      <Navbar
        onSearch={setSearchQuery}
        searchQuery={searchQuery}
        onToggleBookmarks={() => setShowBookmarks(!showBookmarks)}
        bookmarksOpen={showBookmarks}
      />
      
      <HeroSection />
      
      {/* AI Tools Section */}
      <AIToolsSection />
      
      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Main News Feed */}
          <div className="lg:col-span-3">
            {/* Filters and Controls */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
              <div className="flex items-center space-x-2">
                <Filter className="h-5 w-5 text-green-400" />
                <h2 className="text-2xl font-bold text-white">
                  {showBookmarks ? 'Berita Tersimpan' : 'Berita AI Terbaru'}
                </h2>
                {filteredNews.length > 0 && (
                  <Badge variant="outline" className="bg-green-400/10 text-green-400 border-green-500/20">
                    {filteredNews.length}
                  </Badge>
                )}
              </div>
              
              <div className="flex items-center space-x-2">
                <SortDesc className="h-4 w-4 text-gray-400" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-gray-900 border border-green-500/20 text-white rounded-lg px-3 py-2 text-sm focus:border-green-400 focus:outline-none transition-colors duration-200"
                >
                  <option value="latest">Terbaru</option>
                  <option value="trending">Trending</option>
                </select>
              </div>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 mb-8">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category.id)}
                  className={`transition-all duration-300 ${
                    selectedCategory === category.id
                      ? 'bg-green-400 text-black hover:bg-green-300'
                      : 'border-green-500/20 text-gray-300 hover:text-green-400 hover:border-green-400/40 hover:bg-green-400/10'
                  }`}
                >
                  {category.name}
                  {category.count > 0 && (
                    <Badge variant="secondary" className="ml-2 bg-gray-700 text-gray-200 text-xs">
                      {category.count}
                    </Badge>
                  )}
                </Button>
              ))}
            </div>

            {/* News Grid */}
            {filteredNews.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredNews.map((article, index) => (
                  <div
                    key={article.id}
                    className="animate-in fade-in slide-in-from-bottom-4 duration-500"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <NewsCard
                      article={article}
                      onBookmark={handleBookmark}
                      isBookmarked={bookmarkedItems.has(article.id)}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="bg-gray-900/50 rounded-2xl p-8 border border-green-500/20">
                  <h3 className="text-xl font-semibold text-white mb-2">Tidak ada artikel ditemukan</h3>
                  <p className="text-gray-400 mb-4">
                    {showBookmarks 
                      ? "Anda belum menyimpan artikel apapun." 
                      : "Coba sesuaikan pencarian atau kriteria filter."}
                  </p>
                  {(searchQuery || selectedCategory !== 'all' || showBookmarks) && (
                    <Button
                      onClick={() => {
                        setSearchQuery('');
                        setSelectedCategory('all');
                        setShowBookmarks(false);
                      }}
                      className="bg-green-400 text-black hover:bg-green-300 transition-colors duration-300"
                    >
                      Hapus Filter
                    </Button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Trending Topics */}
            <div className="bg-gradient-to-br from-gray-900/80 to-gray-800/50 backdrop-blur-xl border border-green-500/20 rounded-2xl p-6">
              <div className="flex items-center space-x-2 mb-4">
                <TrendingUp className="h-5 w-5 text-green-400" />
                <h3 className="text-lg font-semibold text-white">Topik Trending</h3>
              </div>
              <div className="space-y-3">
                {trendingTopics.map((topic, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-gray-800/30 rounded-lg hover:bg-gray-700/30 transition-colors duration-300 cursor-pointer group"
                  >
                    <div>
                      <p className="text-white font-medium group-hover:text-green-400 transition-colors duration-200">
                        #{topic.topic}
                      </p>
                      <p className="text-sm text-gray-400">{topic.count} sebutan</p>
                    </div>
                    <Badge variant="outline" className="bg-green-400/10 text-green-400 border-green-500/20">
                      {topic.change}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Companies */}
            <div className="bg-gradient-to-br from-gray-900/80 to-gray-800/50 backdrop-blur-xl border border-green-500/20 rounded-2xl p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Building2 className="h-5 w-5 text-green-400" />
                <h3 className="text-lg font-semibold text-white">Perusahaan AI</h3>
              </div>
              <div className="space-y-3">
                {aiCompanies.map((company, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-gray-800/30 rounded-lg hover:bg-gray-700/30 transition-colors duration-300 cursor-pointer group"
                  >
                    <div>
                      <p className="text-white font-medium group-hover:text-green-400 transition-colors duration-200">
                        {company.name}
                      </p>
                      <p className="text-sm text-gray-400">{company.marketCap}</p>
                    </div>
                    <Badge variant="outline" className="bg-green-400/10 text-green-400 border-green-500/20">
                      {company.change}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainContent />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;