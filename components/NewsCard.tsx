import React from 'react';
import { Link } from 'react-router-dom';
import type { NewsArticle } from '../types';
import { ShieldIcon } from './icons/IconDefs';
import { useClassification } from '../services/useClassification';

interface NewsCardProps {
  article: NewsArticle;
  index?: number;
}

const NewsCard: React.FC<NewsCardProps> = ({ article, index = 0 }) => {
  const { result, error } = useClassification(`${article.headline}. ${article.summary}`);
  const sentimentColors = {
    positive: 'bg-green-500/20 text-green-300',
    negative: 'bg-red-500/20 text-red-300',
    neutral: 'bg-slate-500/20 text-slate-300',
  };

  return (
    <div 
      className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-lg p-6 hover:border-[#64FFDA]/50 transition-all duration-300 hover:bg-slate-900/70 fade-in"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <h2 className="text-xl font-bold text-white mb-2">{article.headline}</h2>
      
      <div className="flex items-center text-sm text-slate-400 mb-4 space-x-4">
        <span>{article.source}</span>
        <div className="flex items-center space-x-1">
          <ShieldIcon />
          <span className="font-semibold text-[#64FFDA]">{article.trustScore}</span>
        </div>
      </div>
      
      <p className="text-slate-300 mb-4">
        <span className="font-semibold text-white">AI Summary: </span>{article.summary}
      </p>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className={`px-2 py-1 text-xs font-semibold rounded-full capitalize ${result ? sentimentColors[result.label] : 'bg-slate-500/20 text-slate-400'}`} title={error ?? undefined}>
            {result?.label ?? (error ? 'Not classified' : '…')}
          </span>
          <span className="px-2 py-1 text-xs font-semibold rounded-full bg-blue-500/20 text-blue-300">
            {article.topic}
          </span>
        </div>
        
        <Link 
          to={`/article/${article.id}`} 
          className="bg-[#64FFDA]/10 text-[#64FFDA] font-semibold px-4 py-2 rounded-md hover:bg-[#64FFDA]/20 transition-colors duration-200 text-sm">
          Deep Dive & Perspectives
        </Link>
      </div>
    </div>
  );
};

export default NewsCard;
