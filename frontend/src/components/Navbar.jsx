import React, { useState } from 'react';
import { Search, Menu, X, Zap, Bookmark, Settings } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

const Navbar = ({ onSearch, searchQuery, onToggleBookmarks, bookmarksOpen }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-black/95 backdrop-blur-xl border-b border-green-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3 group cursor-pointer">
            <div className="relative">
              <Zap className="h-8 w-8 text-green-400 group-hover:text-green-300 transition-all duration-300 transform group-hover:scale-110 group-hover:rotate-12" />
              <div className="absolute inset-0 bg-green-400/20 rounded-full blur-lg group-hover:bg-green-300/30 transition-all duration-300"></div>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-green-400 to-green-300 bg-clip-text text-transparent group-hover:from-green-300 group-hover:to-green-200 transition-all duration-300">
              AI Indonesia
            </span>
          </div>

          {/* Desktop Search */}
          <div className="hidden md:flex items-center flex-1 max-w-lg mx-8">
            <div className="relative w-full group">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-green-400/60 group-hover:text-green-400 transition-colors duration-200" />
              <Input
                type="text"
                placeholder="Cari berita AI, perusahaan, topik..."
                value={searchQuery}
                onChange={(e) => onSearch(e.target.value)}
                className="pl-10 bg-gray-900/50 border-green-500/20 text-white placeholder-gray-400 focus:border-green-400 focus:ring-green-400/20 transition-all duration-300 hover:bg-gray-900/70"
              />
              <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-green-400/0 via-green-400/5 to-green-400/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggleBookmarks}
              className={`text-gray-300 hover:text-green-400 hover:bg-green-400/10 transition-all duration-300 ${
                bookmarksOpen ? 'text-green-400 bg-green-400/10' : ''
              }`}
            >
              <Bookmark className="h-4 w-4 mr-2" />
              Bookmark
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-gray-300 hover:text-green-400 hover:bg-green-400/10 transition-all duration-300"
            >
              <Settings className="h-4 w-4 mr-2" />
              Setelan
            </Button>
            <div className="h-6 w-px bg-green-500/20"></div>
            <div className="flex items-center space-x-2">
              <div className="h-2 w-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm text-green-400 font-medium">Live</span>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden text-gray-300 hover:text-green-400"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-green-500/20 py-4 animate-in slide-in-from-top-2 duration-300">
            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-green-400/60" />
                <Input
                  type="text"
                  placeholder="Cari berita AI..."
                  value={searchQuery}
                  onChange={(e) => onSearch(e.target.value)}
                  className="pl-10 bg-gray-900/50 border-green-500/20 text-white placeholder-gray-400 focus:border-green-400"
                />
              </div>
              <div className="flex flex-col space-y-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onToggleBookmarks}
                  className="justify-start text-gray-300 hover:text-green-400 hover:bg-green-400/10"
                >
                  <Bookmark className="h-4 w-4 mr-2" />
                  Bookmark
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="justify-start text-gray-300 hover:text-green-400 hover:bg-green-400/10"
                >
                  <Settings className="h-4 w-4 mr-2" />
                  Setelan
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;