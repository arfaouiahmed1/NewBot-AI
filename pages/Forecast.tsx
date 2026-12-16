import React, { useState, useEffect } from 'react';
import SampleData from '../components/SampleData';
import { useParams } from 'react-router-dom';
import { MOCK_FORECASTS } from '../constants';
import type { ForecastNode, ForecastOutcome } from '../types';
import { ScenarioIcon, DriversIcon, DataPointIcon } from '../components/icons/MoreIcons';

const OutcomeCard: React.FC<{ outcome: ForecastOutcome, index: number }> = ({ outcome, index }) => (
  <div
    className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-lg p-5 flex items-start space-x-4 hover:border-[#64FFDA]/50 transition-all duration-300 hover:bg-slate-900/70 fade-in"
    style={{ animationDelay: `${index * 100}ms` }}
  >
    <div className="relative w-16 h-16 flex-shrink-0">
      <svg className="w-full h-full" viewBox="0 0 36 36">
        <path
          className="text-slate-700"
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          fill="none"
          strokeWidth="3"
        />
        <path
          className="text-[#64FFDA] transition-all duration-500 ease-in-out"
          strokeDasharray={`${outcome.probability}, 100`}
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          fill="none"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-lg font-bold text-white">{outcome.probability}%</span>
      </div>
    </div>
    <div>
      <h4 className="font-bold text-white">{outcome.title}</h4>
      <p className="text-sm text-slate-400 mt-1">{outcome.explanation}</p>
    </div>
  </div>
);

const Forecast: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [forecast, setForecast] = useState<ForecastNode | null>(null);
  const [scenarioKey, setScenarioKey] = useState(0);

  useEffect(() => {
    if (id) {
      setForecast(MOCK_FORECASTS[id] || null);
      setScenarioKey(0); // Reset key when ID changes
    }
  }, [id]);

  const handleScenarioChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const scenario = e.target.value;
    setScenarioKey(prev => prev + 1); // Force re-render for animations

    if (!scenario || !id) {
        if (id) setForecast(MOCK_FORECASTS[id] || null); // Reset
        return;
    }

    let newOutcomes: { shortTerm: ForecastOutcome[], mediumTerm: ForecastOutcome[] };

    switch (scenario) {
        case 'A new international trade agreement is signed, easing supply chains.':
            newOutcomes = {
                shortTerm: [
                    { title: 'Reduced Smartphone Prices', probability: 45, explanation: 'Increased chip supply lowers manufacturing costs, potentially passing savings to consumers.' },
                    { title: 'Automotive Production Accelerates', probability: 90, explanation: 'Factories can resume full production as chip availability is no longer a bottleneck.' },
                ],
                mediumTerm: [
                    { title: 'Slower Onshoring of Fab Plants', probability: 50, explanation: 'With stable global supply, the urgency for domestic production may decrease.' },
                    { title: 'Focus on Software Optimization', probability: 60, explanation: 'Abundant hardware allows companies to focus on more efficient software.' },
                ],
            };
            break;
        case 'A major geopolitical conflict disrupts key manufacturing regions.':
            newOutcomes = {
                shortTerm: [
                    { title: 'Soaring Electronics Prices', probability: 95, explanation: 'Extreme scarcity and supply chain collapse drive prices up significantly.' },
                    { title: 'Halt in Automotive Production', probability: 90, explanation: 'Lack of critical components forces major manufacturers to stop production lines.' },
                ],
                mediumTerm: [
                    { title: 'Aggressive Onshoring Push', probability: 95, explanation: 'Nations race to build domestic chip plants to ensure national security and economic stability.' },
                    { title: 'Rise of Black Market for Chips', probability: 65, explanation: 'High demand and low supply create a lucrative black market for essential components.' },
                ],
            };
            break;
        default: // Manufacturing Breakthrough
             newOutcomes = {
                shortTerm: [
                    { title: 'Component Prices Plummet', probability: 85, explanation: 'A surplus of next-gen chips floods the market, drastically reducing costs.' },
                    { title: 'Rapid Tech Obsolescence', probability: 75, explanation: 'Current devices become outdated quickly as new, more powerful products are released.' },
                ],
                mediumTerm: [
                    { title: 'New AI and Computing Paradigms', probability: 80, explanation: 'Vastly more powerful chips enable breakthroughs in AI that were previously impossible.' },
                    { title: 'Consolidation of Tech Giants', probability: 60, explanation: 'Companies that can leverage the new technology quickly will dominate the market.' },
                ],
            };
            break;
    }
    
    setForecast(prev => prev ? { ...prev, ...newOutcomes } : null);
  };

  if (!forecast) {
    return <div className="p-8 text-white">Forecast not found for event: {id}</div>;
  }

  return (
    <div className="flex w-full h-screen p-8 space-x-8">
      {/* Central View */}
      <div className="flex-1 flex flex-col h-full overflow-y-auto">
        <header className="mb-8 flex-shrink-0">
          <h1 className="text-3xl font-bold text-white">Forecast</h1>
          <SampleData />
        </header>

        <div className="flex-1 flex flex-col items-center justify-center space-y-10">
            <div className="text-center p-6 bg-slate-900 border-2 border-[#64FFDA] rounded-full shadow-lg shadow-teal-500/30">
                <p className="text-slate-400 text-sm">Current Event</p>
                <h2 className="text-2xl font-bold text-[#64FFDA]">{forecast.eventName}</h2>
            </div>
            
            <div key={scenarioKey} className="w-full grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-8">
                <div>
                    <h3 className="text-xl font-semibold text-white mb-6 text-center">Short-Term Outlook</h3>
                    <div className="space-y-6">
                        {forecast.shortTerm.map((outcome, i) => <OutcomeCard key={outcome.title} outcome={outcome} index={i} />)}
                    </div>
                </div>
                <div>
                    <h3 className="text-xl font-semibold text-white mb-6 text-center">Medium-Term Outlook</h3>
                    <div className="space-y-6">
                        {forecast.mediumTerm.map((outcome, i) => <OutcomeCard key={outcome.title} outcome={outcome} index={i} />)}
                    </div>
                </div>
            </div>
        </div>
        
        <div className="mt-auto bg-slate-900/50 border border-slate-800 rounded-lg p-6 flex-shrink-0">
          <h3 className="flex items-center space-x-2 text-xl font-bold text-white mb-4">
            <ScenarioIcon />
            <span>Run a "What-If" Scenario</span>
          </h3>
          <p className="text-slate-400 mb-4">Select a hypothetical event to see how this forecast might change.</p>
          <select 
            onChange={handleScenarioChange}
            className="w-full bg-slate-800 text-white p-2 rounded border border-slate-700 focus:outline-none focus:ring-2 focus:ring-[#64FFDA]"
          >
            <option value="">Select Scenario...</option>
            <option value="A new international trade agreement is signed, easing supply chains.">New Trade Agreement Signed</option>
            <option value="A major geopolitical conflict disrupts key manufacturing regions.">Geopolitical Conflict Erupts</option>
            <option value="A breakthrough in chip manufacturing technology doubles efficiency.">Manufacturing Breakthrough</option>
          </select>
        </div>
      </div>

      {/* Right Sidebar */}
      <aside className="w-80 bg-slate-900/50 border border-slate-800 rounded-lg p-6 flex-shrink-0 h-full overflow-y-auto">
        <h3 className="flex items-center space-x-2 text-xl font-bold text-white mb-4">
            <DriversIcon />
            <span>Key Drivers & Data Points</span>
        </h3>
        <ul className="space-y-3">
          {forecast.keyDrivers.map(driver => (
            <li key={driver} className="flex items-center space-x-3 text-slate-300 bg-slate-800 p-2 rounded cursor-pointer hover:bg-slate-700 transition-colors">
              <DataPointIcon />
              <span>{driver}</span>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
};

export default Forecast;