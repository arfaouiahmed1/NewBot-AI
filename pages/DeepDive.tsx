import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MOCK_NEWS_ARTICLES, MOCK_PERSPECTIVES } from '../constants';
import type { NewsArticle, PerspectiveArticle } from '../types';
import { BackArrowIcon, QuoteIcon } from '../components/icons/IconDefs';
import { SummaryIcon, SentimentIcon, EntityIcon, PerspectiveIcon, PollIcon } from '../components/icons/MoreIcons';
import { useClassification } from '../services/useClassification';

const BiasMeter: React.FC<{ bias: PerspectiveArticle['bias'] }> = ({ bias }) => {
    const positions = {
        'Left': '10%',
        'Center-Left': '30%',
        'Center': '50%',
        'Center-Right': '70%',
        'Right': '90%'
    };
    return (
        <div className="w-full bg-slate-700 rounded-full h-2.5 my-2 relative">
            <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-red-500 h-2.5 rounded-full"></div>
            <div 
                className="absolute top-[-4px] w-4 h-4 bg-white rounded-full border-2 border-[#64FFDA]" 
                style={{ left: `calc(${positions[bias]} - 8px)` }}
                title={`Bias: ${bias}`}
            ></div>
        </div>
    );
};

const AlternativePerspectives: React.FC<{ perspectives: PerspectiveArticle[] }> = ({ perspectives }) => {
    const [selectedId, setSelectedId] = useState<string | null>('p3');
    const biasPositions: { [key in PerspectiveArticle['bias']]: string } = {
        'Left': '10%',
        'Center-Left': '30%',
        'Center': '50%',
        'Center-Right': '70%',
        'Right': '90%'
    };

    return (
        <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6 h-full">
            <h3 className="flex items-center space-x-2 text-xl font-bold text-white mb-4">
                <PerspectiveIcon />
                <span>Perspectives Spectrum</span>
            </h3>
            <div className="relative pt-12 min-h-[180px]">
                {/* Spectrum Line */}
                <div className="absolute top-4 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-red-500 rounded-full"></div>
                <div className="absolute top-3 w-full flex justify-between text-xs text-slate-400">
                    <span>Left</span>
                    <span>Center</span>
                    <span>Right</span>
                </div>

                {/* Perspective Cards */}
                {perspectives.map(p => (
                    <div 
                        key={p.id} 
                        className="absolute w-48" 
                        style={{ left: `calc(${biasPositions[p.bias]} - 96px)` }}
                        onClick={() => setSelectedId(p.id)}
                    >
                        <div className={`relative bg-slate-800 p-3 rounded-lg shadow-lg hover:border-[#64FFDA] transition-all cursor-pointer group border ${selectedId === p.id ? 'border-[#64FFDA]' : 'border-slate-700'}`}>
                             {/* Connecting Line */}
                            <div className={`absolute bottom-full left-1/2 w-0.5 h-8 group-hover:bg-[#64FFDA] transition-colors ${selectedId === p.id ? 'bg-[#64FFDA]' : 'bg-slate-700'}`}></div>
                            <p className="font-semibold text-white text-sm">{p.sourceLogo}</p>
                            <p className="text-slate-300 text-xs mb-2">{p.headline}</p>
                            <div className="flex items-start space-x-2 text-slate-400 border-t border-slate-700 pt-2 mt-2">
                                <QuoteIcon/>
                                <p className="text-xs italic">"{p.quote}"</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const CommunityPoll: React.FC = () => (
    <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6 h-full">
        <h3 className="flex items-center space-x-2 text-xl font-bold text-white mb-4">
            <PollIcon />
            <span>Community Poll</span>
        </h3>
        <p className="text-slate-300 mb-4 text-sm">After reading multiple perspectives, has your opinion on this topic shifted?</p>
        <div className="flex space-x-2">
            <button className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-bold py-2 px-3 rounded transition-colors text-sm">Yes</button>
            <button className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-bold py-2 px-3 rounded transition-colors text-sm">No</button>
            <button className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-bold py-2 px-3 rounded transition-colors text-sm">Unsure</button>
        </div>
    </div>
);


const EntityTag: React.FC<{ label: string; type: string }> = ({ label, type }) => {
    const colors: { [key: string]: string } = {
        'Person': 'bg-green-500/20 text-green-300',
        'Organization': 'bg-sky-500/20 text-sky-300',
        'Location': 'bg-amber-500/20 text-amber-300',
        'Topic': 'bg-purple-500/20 text-purple-300',
        'Other': 'bg-slate-500/20 text-slate-300',
    };
    const colorClass = colors[type] || colors['Other'];
    return (
        <div className="flex items-center space-x-2 bg-slate-800 rounded-full px-3 py-1">
            <span className={`w-2 h-2 rounded-full ${colorClass.split(' ')[0]}`}></span>
            <span className="text-sm font-medium text-slate-300">{label}</span>
            <span className="text-xs text-slate-500">{type}</span>
        </div>
    )
};

const SampleData: React.FC = () => (
    <p className="text-xs text-amber-300/80 mb-2">Sample data, not a model output.</p>
);

const SentimentPanel: React.FC<{ text: string }> = ({ text }) => {
    const { result, error } = useClassification(text, true);
    if (error) return <p className="text-sm text-slate-400">{error}</p>;
    if (!result) return <p className="text-sm text-slate-400">Classifying…</p>;
    const colors = { positive: 'bg-green-500', neutral: 'bg-slate-400', negative: 'bg-red-500' };
    return (
        <div className="space-y-3">
            <div className="w-full bg-slate-700 rounded-full h-4 flex overflow-hidden">
                {(['positive', 'neutral', 'negative'] as const).map(label => (
                    <div key={label} className={`${colors[label]} h-full`} style={{ width: `${result.probabilities[label] * 100}%` }} title={`${label}: ${(result.probabilities[label] * 100).toFixed(0)}%`} />
                ))}
            </div>
            <p className="text-sm text-slate-300">
                Predicted <span className="font-bold text-white">{result.label}</span> ({(result.probabilities[result.label] * 100).toFixed(0)}%).
            </p>
            <p className="text-sm text-slate-400">
                Words that moved it (LIME): {result.words?.map(w => `${w.word} ${w.weight > 0 ? '+' : ''}${w.weight.toFixed(2)}`).join(', ')}
            </p>
            <p className="text-xs text-slate-500">The model learned from financial news, so treat other topics with caution.</p>
        </div>
    );
};

interface EntityData {
    label: string;
    type: 'Person' | 'Organization' | 'Location' | 'Topic' | 'Other';
}

const DeepDive: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [article, setArticle] = useState<NewsArticle | null>(null);
  const [activeTab, setActiveTab] = useState('Summary');

  const [summaryPoints, setSummaryPoints] = useState<string[]>([]);
  const [entities, setEntities] = useState<EntityData[]>([]);

  const fullArticleText = `
    GENEVA – In a landmark decision aimed at shaping the future of artificial intelligence, leaders from the Group of Seven (G7) nations concluded a multi-day summit by signing the historic Global AI Accord. The agreement, brokered after intense negotiations, represents the first major international effort to establish guardrails for the rapidly advancing technology.
    The core of the accord focuses on three pillars: transparency, safety, and accountability. Tech companies developing powerful "frontier" models will be expected to adhere to new transparency standards, including disclosing key aspects of their training data and model architecture. This move is intended to provide regulators and the public with greater insight into how these complex systems operate.
    Furthermore, the pact establishes a new international body, provisionally named the Global AI Safety Institute, which will be tasked with developing standardized testing protocols and auditing high-risk AI systems. "We are entering a new era of technology, and it requires a new era of global cooperation," stated one of the lead negotiators. "This institute will be crucial in ensuring that AI is developed and deployed in a manner that is safe, secure, and beneficial to all of humanity."
    Despite the celebratory tone, some critics have pointed out that the accord's provisions are not legally binding. Its success hinges on the voluntary commitment of signatory nations and the tech giants within their borders. Experts suggest that while it is a vital first step, the true test will be in its implementation and the willingness of all parties to translate its principles into concrete actions.
  `;

  const analysisTabs = [
    { name: 'Summary', icon: <SummaryIcon /> },
    { name: 'Bias & Sentiment', icon: <SentimentIcon /> },
    { name: 'Key Entities', icon: <EntityIcon /> },
  ];

  useEffect(() => {
    const foundArticle = MOCK_NEWS_ARTICLES.find(a => a.id === id) || null;
    setArticle(foundArticle);
    
    if (foundArticle) {
        setSummaryPoints([
            'G7 nations sign the historic Global AI Accord to regulate artificial intelligence.',
            'The accord is built on three pillars: transparency, safety, and accountability.',
            'A new international body, the Global AI Safety Institute, will be formed for testing and auditing.',
            'The agreement is not legally binding and relies on voluntary commitment from nations and tech companies.',
            'Critics view it as a crucial first step, but its success depends on implementation.'
        ]);

        setEntities([
            { label: 'Group of Seven (G7)', type: 'Organization' },
            { label: 'Global AI Accord', type: 'Topic' },
            { label: 'Geneva', type: 'Location' },
            { label: 'Global AI Safety Institute', type: 'Organization' },
            { label: 'Artificial Intelligence', type: 'Topic' },
            { label: 'Humanity', type: 'Other' },
        ]);
    }
    setActiveTab('Summary');
  }, [id]);

  if (!article) {
    return <div className="p-8 text-white">Article not found.</div>;
  }

  const renderTabContent = () => {
    switch (activeTab) {
        case 'Summary':
            return <><SampleData /><ul className="list-disc list-inside space-y-2 text-slate-300">
                {summaryPoints.map((point, index) => <li key={index}>{point}</li>)}
            </ul></>;
        case 'Bias & Sentiment':
            return <div className="text-slate-300 space-y-4">
                <div>
                    <h4 className="font-semibold text-white mb-2">Sentiment Analysis</h4>
                    <SentimentPanel text={`${article.headline}. ${article.summary}`} />
                </div>
                <div>
                    <h4 className="font-semibold text-white mb-2">Source Political Bias</h4>
                    <SampleData />
                    <BiasMeter bias='Center'/>
                    <p className="text-sm text-slate-400 mt-2">Reuters is rated as a <span className="font-bold text-white">Center</span> source, known for objective reporting with minimal partisan lean.</p>
                </div>
            </div>;
        case 'Key Entities':
            return <div className="text-slate-300 flex flex-wrap gap-3">
                <div className="w-full"><SampleData /></div>
                {entities.map(entity => <EntityTag key={entity.label} label={entity.label} type={entity.type} />)}
            </div>;
        default:
            return null;
    }
  };

  return (
    <div className="w-full h-screen overflow-y-auto p-8">
        <Link to="/" className="inline-flex items-center space-x-2 text-slate-400 hover:text-[#64FFDA] mb-6">
          <BackArrowIcon />
          <span>Back to Home</span>
        </Link>
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">{article.headline}</h1>
          <p className="text-slate-400">{article.source} • {article.author} • {article.date}</p>
        </header>
        
        <div className="grid grid-cols-12 gap-8">
            {/* Left Column (AI Analysis) */}
            <div className="col-span-12 lg:col-span-3">
                <div className="sticky top-8">
                    <div className="bg-slate-900/50 border border-slate-800 rounded-lg">
                      <div className="flex flex-col border-slate-800">
                        {analysisTabs.map(tab => (
                          <button key={tab.name}
                            onClick={() => setActiveTab(tab.name)}
                            className={`flex items-center space-x-2 w-full px-4 py-3 font-semibold transition-colors duration-200 text-left border-l-4 ${activeTab === tab.name ? 'text-[#64FFDA] bg-slate-800 border-[#64FFDA]' : 'text-slate-400 hover:text-white border-transparent hover:bg-slate-800/50'}`}>
                            {tab.icon}
                            <span>{tab.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="p-6 min-h-[220px] bg-slate-900/50 border border-slate-800 rounded-lg mt-4">
                        {renderTabContent()}
                    </div>
                </div>
            </div>

            {/* Middle Column (Article) */}
            <div className="col-span-12 lg:col-span-9">
                <article className="prose prose-invert max-w-none text-slate-300 bg-slate-900/50 border border-slate-800 rounded-lg p-8">
                  <h3 className="text-white">Full Article</h3>
                  <p>{fullArticleText}</p>
                </article>
            </div>

            {/* Perspectives section */}
            <div className="col-span-12 lg:col-span-9">
                <AlternativePerspectives perspectives={MOCK_PERSPECTIVES} />
            </div>

            {/* Poll section */}
            <div className="col-span-12 lg:col-span-3">
                <CommunityPoll />
            </div>
        </div>
    </div>
  );
};

export default DeepDive;
