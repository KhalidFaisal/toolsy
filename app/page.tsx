'use client';

import { Suspense } from 'react';
import { Search, Sparkles } from 'lucide-react';
import { ToolCard } from '@/components/ToolCard';
import { getAllTools, getCategories, getToolsByCategory, searchTools } from '@/lib/tools';
import { Input } from '@/components/ui/input';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';

function HomeContent() {
  const searchParams = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [filteredTools, setFilteredTools] = useState(getAllTools());

  useEffect(() => {
    if (searchQuery.trim()) {
      setFilteredTools(searchTools(searchQuery));
    } else {
      setFilteredTools(getAllTools());
    }
  }, [searchQuery]);

  useEffect(() => {
    setSearchQuery(initialSearch);
  }, [initialSearch]);

  const categories = getCategories();

  return (
    <div className="container px-4 py-12">
      {/* Hero Section */}
      <section className="text-center mb-16 space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
          <Sparkles className="w-4 h-4" />
          <span>Free Online Tools Collection</span>
        </div>

        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
          Welcome to Toolsy
        </h1>

        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Your one-stop destination for fast, free, and easy-to-use online utilities.
          No registration required.
        </p>

        {/* Mobile Search */}
        <div className="md:hidden max-w-md mx-auto mt-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search tools..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 w-full"
            />
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      {searchQuery.trim() ? (
        <section>
          <h2 className="text-2xl font-bold mb-6">
            Search Results
            {filteredTools.length > 0 && (
              <span className="text-muted-foreground ml-2">
                ({filteredTools.length} {filteredTools.length === 1 ? 'tool' : 'tools'})
              </span>
            )}
          </h2>
          {filteredTools.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No tools found matching your search.</p>
            </div>
          )}
        </section>
      ) : (
        categories.map((category) => {
          const categoryTools = getToolsByCategory(category);
          return (
            <section key={category} className="mb-12">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <span className="w-1 h-6 bg-primary rounded-full"></span>
                {category}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {categoryTools.map((tool) => (
                  <ToolCard key={tool.id} tool={tool} />
                ))}
              </div>
            </section>
          );
        })
      )}
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={
      <div className="container px-4 py-12">
        <div className="text-center">Loading...</div>
      </div>
    }>
      <HomeContent />
    </Suspense>
  );
}
