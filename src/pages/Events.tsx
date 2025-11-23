import React, { useState } from 'react';
import { Users, BookOpen, Video, Sparkles, Calendar } from 'lucide-react';
import JoinTab from '../components/JoinTab';
import LivestreamTab from '../components/LivestreamTab';
import OrganizeTab from '../components/OrganizeTab';
import MemoriesTab from '../components/MemoriesTab';

type TabId = 'join' | 'livestream' | 'organize' | 'memories';

interface Tab {
  id: TabId;
  label: string;
  icon: React.ReactNode;
  description: string;
}

export default function Events() {
  const [activeTab, setActiveTab] = useState<TabId>('join');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const tabs: Tab[] = [
    {
      id: 'join',
      label: 'Join',
      icon: <Users className="w-5 h-5" />,
      description: 'Discover and join upcoming events',
    },
    {
      id: 'livestream',
      label: 'Live',
      icon: <Video className="w-5 h-5" />,
      description: 'Watch events streaming live',
    },
    {
      id: 'organize',
      label: 'Organize',
      icon: <Calendar className="w-5 h-5" />,
      description: 'Create events and book services',
    },
    {
      id: 'memories',
      label: 'Memories',
      icon: <Sparkles className="w-5 h-5" />,
      description: 'Share and relive event moments',
    },
  ];

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div className="flex-1">
              <h1 className="text-4xl md:text-5xl font-playfair font-bold text-white mb-3">
                Events & Experiences
              </h1>
              <p className="text-gray-300 text-lg">
                Discover, organize, and share amazing events with our community.
              </p>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="mb-10">
          <div className="flex flex-col sm:flex-row gap-3 overflow-x-auto pb-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className={`flex-shrink-0 flex items-center space-x-3 px-6 py-4 rounded-xl font-semibold transition-all duration-300 whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-rose-500 to-purple-600 text-white shadow-lg'
                    : 'glass-effect text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {tab.icon}
                <div className="flex flex-col items-start gap-0.5">
                  <span className="text-sm md:text-base">{tab.label}</span>
                  <span className="text-xs text-gray-400 md:hidden">{tab.description}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Description for larger screens */}
        {activeTab !== 'join' && (
          <div className="mb-8 hidden md:block">
            <p className="text-gray-400 text-sm">
              {tabs.find((t) => t.id === activeTab)?.description}
            </p>
          </div>
        )}

        {/* Tab Content */}
        <div className="animate-fadeIn">
          {activeTab === 'join' && (
            <JoinTab
              searchQuery={searchQuery}
              selectedCategory={selectedCategory}
              onSearchChange={setSearchQuery}
              onCategoryChange={setSelectedCategory}
            />
          )}

          {activeTab === 'livestream' && (
            <LivestreamTab
              searchQuery={searchQuery}
              selectedCategory={selectedCategory}
              onSearchChange={setSearchQuery}
              onCategoryChange={setSelectedCategory}
            />
          )}

          {activeTab === 'organize' && <OrganizeTab />}

          {activeTab === 'memories' && <MemoriesTab />}
        </div>
      </div>
    </div>
  );
}
