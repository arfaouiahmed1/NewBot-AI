import React, { useState, useEffect } from 'react';
import SampleData from '../components/SampleData';
import NewsCard from '../components/NewsCard';
import type { NewsArticle } from '../types';
import { MOCK_NEWS_ARTICLES } from '../constants';
import { TopicIcon } from '../components/icons/MoreIcons';

const Dashboard: React.FC = () => {
  const [articles, setArticles] = useState<NewsArticle[]>(MOCK_NEWS_ARTICLES);
  const [topics, setTopics] = useState<string[]>([]);

  useEffect(() => {
    // Derive topics from the mock articles
    const uniqueTopics = [...new Set(MOCK_NEWS_ARTICLES.map(a => a.topic))];
    setTopics(uniqueTopics);
  }, []);

  return (
    <div className="w-full h-screen overflow-y-auto p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-white">Good evening.</h1>
        <p className="text-slate-400">Demo headlines. Only the sentiment badge comes from the model.</p>
      </header>

      <div className="mb-8">
          <h2 className="text-xl font-semibold text-white mb-3">Top Topics</h2>
          <div className="flex flex-wrap gap-3">
              {topics.map(topic => (
                  <button key={topic} className="flex items-center px-4 py-2 text-sm font-semibold rounded-full bg-slate-800/70 text-slate-300 hover:bg-slate-700 hover:text-white transition-colors">
                      <TopicIcon />
                      {topic}
                  </button>
              ))}
          </div>
      </div>

      <div className="space-y-6">
          {articles.map((article, index) => (
              <NewsCard key={article.id} article={article} index={index} />
          ))}
      </div>
    </div>
  );
};

export default Dashboard;