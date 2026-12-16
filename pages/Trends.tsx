import React, { useState, useEffect } from 'react';
import SampleData from '../components/SampleData';
import { MOCK_TRENDING_TOPICS, MOCK_NEWS_ARTICLES } from '../constants';
import type { TrendingTopic, NewsArticle } from '../types';
import NewsCard from '../components/NewsCard';
import { ViewAllIcon, ShowLessIcon } from '../components/icons/MoreIcons';

const TrendingTopicCard: React.FC<{ topic: TrendingTopic }> = ({ topic }) => (
  <div className="relative rounded-lg overflow-hidden group fade-in">
    <img src={topic.imageUrl} alt={topic.name} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
    <div className="absolute bottom-0 left-0 p-4">
      <h3 className="text-xl font-bold text-white">{topic.name}</h3>
      <p className="text-sm text-slate-300">{topic.articleCount} articles</p>
    </div>
  </div>
);

const Trends: React.FC = () => {
    const [topics] = useState<TrendingTopic[]>(MOCK_TRENDING_TOPICS);
    const [articles, setArticles] = useState<NewsArticle[]>([]);
    const [showAllTopics, setShowAllTopics] = useState(false);

    useEffect(() => {
        // Filter some mock articles to show that are related to the trending topics
        const relatedArticles = MOCK_NEWS_ARTICLES.filter(
            article => article.topic === 'Technology' || article.topic === 'Economics' || article.topic === 'Health'
        ).slice(0, 3);
        setArticles(relatedArticles);
    }, []);

    const visibleTopics = showAllTopics ? topics : topics.slice(0, 6);

  return (
    <div className="p-8 text-white h-screen overflow-y-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-white">Trending Topics</h1>
        <p className="text-slate-400">Discover what's capturing the world's attention right now.</p>
        <SampleData />
      </header>

      {/* Top Trending Topics */}
      <section className="mb-12">
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-white">Top Trending Topics</h2>
            <button 
                onClick={() => setShowAllTopics(!showAllTopics)}
                className="flex items-center bg-slate-800/70 text-slate-300 px-4 py-2 rounded-lg hover:bg-slate-700 hover:text-white transition-colors text-sm font-semibold"
            >
                {showAllTopics ? <ShowLessIcon /> : <ViewAllIcon />}
                <span>{showAllTopics ? 'Show Less' : 'View All Topics'}</span>
            </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleTopics.map(topic => (
                <TrendingTopicCard key={topic.id} topic={topic} />
            ))}
        </div>
      </section>

      {/* Trending Articles */}
      <section>
        <h2 className="text-2xl font-bold text-white mb-6">Trending Articles</h2>
            <div className="space-y-6">
                {articles.map((article, index) => (
                    <NewsCard key={article.id} article={article} index={index} />
                ))}
            </div>
      </section>
    </div>
  );
};

export default Trends;