import React, { useState } from 'react';
import SampleData from '../components/SampleData';
import { ProfileIcon, ChatIcon, SettingsIcon } from '../components/icons/IconDefs';
import { AccountIcon, NotificationIcon, AppearanceIcon, ContentIcon, AccessibilityIcon, PrivacyIcon, InfoIcon } from '../components/icons/MoreIcons';

const ToggleSwitch: React.FC<{ label: string; enabled: boolean; onToggle: () => void, description?: string }> = ({ label, enabled, onToggle, description }) => (
  <div className="flex items-center justify-between py-4">
    <div>
        <span className="text-slate-300 font-medium">{label}</span>
        {description && <p className="text-sm text-slate-500">{description}</p>}
    </div>
    <button
      onClick={onToggle}
      className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors flex-shrink-0 ${enabled ? 'bg-[#64FFDA]' : 'bg-slate-600'}`}
    >
      <span
        className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${enabled ? 'translate-x-6' : 'translate-x-1'}`}
      />
    </button>
  </div>
);

const SettingsRadio: React.FC<{ options: string[], selected: string, onSelect: (value: string) => void }> = ({ options, selected, onSelect }) => (
    <div className="flex space-x-2">
        {options.map(option => (
             <button 
                key={option}
                onClick={() => onSelect(option)}
                className={`px-4 py-2 rounded-md font-semibold transition-colors text-sm ${selected === option ? 'bg-[#64FFDA] text-[#0A192F]' : 'bg-slate-700 hover:bg-slate-600'}`}>
                {option}
            </button>
        ))}
    </div>
);

const SettingsSelect: React.FC<{ label: string, options: string[], selected: string, onSelect: (value: string) => void }> = ({ label, options, selected, onSelect }) => (
    <div className="py-4">
        <label className="block text-slate-300 font-medium mb-2">{label}</label>
        <select 
            value={selected}
            onChange={(e) => onSelect(e.target.value)}
            className="w-full bg-slate-800 text-white p-2 rounded border border-slate-700 focus:outline-none focus:ring-2 focus:ring-[#64FFDA] form-select"
        >
            {options.map(option => <option key={option} value={option}>{option}</option>)}
        </select>
    </div>
);

const Settings: React.FC = () => {
    const [activeTab, setActiveTab] = useState('profile');
    
    // State for all settings
    const [notifications, setNotifications] = useState({
        breakingNews: true,
        dailySummary: true,
        weeklyNewsletter: false,
    });
    const [appearance, setAppearance] = useState({
        theme: 'Dark',
        contentDensity: 'Standard',
        fontSize: 'Medium'
    });
    const [content, setContent] = useState({
        region: 'Global',
    });
    const [accessibility, setAccessibility] = useState({
        reduceMotion: false,
    });
    const [privacy, setPrivacy] = useState({
        shareAnalytics: true,
    });

    const handleToggle = (key: keyof typeof notifications) => {
        setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
    }

    const handleClearChatHistory = () => {
        if (window.confirm("Are you sure you want to permanently delete all chat history? This action cannot be undone.")) {
            window.dispatchEvent(new Event('newsbot:clear-chats'));
            // Optionally, show a success toast here
        }
    }

    const navigationItems = [
        { id: 'profile', label: 'Profile & Account', icon: <ProfileIcon /> },
        { id: 'appearance', label: 'Appearance', icon: <AppearanceIcon /> },
        { id: 'notifications', label: 'Notifications', icon: <NotificationIcon /> },
        { id: 'content', label: 'Content & Personalization', icon: <ContentIcon /> },
        { id: 'assistant', label: 'Assistant', icon: <ChatIcon /> },
        { id: 'accessibility', label: 'Accessibility', icon: <AccessibilityIcon /> },
        { id: 'privacy', label: 'Privacy & Data', icon: <PrivacyIcon /> },
        { id: 'about', label: 'About', icon: <InfoIcon /> },
    ];

    const renderContent = () => {
        switch(activeTab) {
            case 'profile':
                return (
                    <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
                        <h2 className="text-xl font-bold border-b border-slate-700 pb-2 mb-4">Account Information</h2>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div><p className="font-semibold">Email Address</p><p className="text-slate-400">guest@example.com</p></div>
                                <button className="bg-slate-700 hover:bg-slate-600 text-white font-semibold px-4 py-2 rounded-md text-sm transition-colors">Change</button>
                            </div>
                            <div className="flex items-center justify-between">
                                <div><p className="font-semibold">Password</p><p className="text-slate-400">••••••••</p></div>
                                <button className="bg-slate-700 hover:bg-slate-600 text-white font-semibold px-4 py-2 rounded-md text-sm transition-colors">Change Password</button>
                            </div>
                            <div className="border-t border-slate-700 pt-4 mt-4">
                                <button className="text-red-400 hover:text-red-500 hover:underline">Delete Account</button>
                            </div>
                        </div>
                    </div>
                );
            case 'appearance':
                return (
                    <>
                        <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6 mb-6">
                            <h2 className="text-xl font-bold border-b border-slate-700 pb-2 mb-4">Interface</h2>
                            <div className="py-4"><p className="font-medium text-slate-300 mb-2">Theme</p><SettingsRadio options={['Dark', 'Light']} selected={appearance.theme} onSelect={(val) => setAppearance(p => ({...p, theme: val}))} /></div>
                            <div className="py-4"><p className="font-medium text-slate-300 mb-2">Content Density</p><SettingsRadio options={['Compact', 'Standard', 'Comfortable']} selected={appearance.contentDensity} onSelect={(val) => setAppearance(p => ({...p, contentDensity: val}))} /></div>
                        </div>
                        <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
                            <h2 className="text-xl font-bold border-b border-slate-700 pb-2 mb-4">Text</h2>
                            <div className="py-4"><p className="font-medium text-slate-300 mb-2">Font Size</p><SettingsRadio options={['Small', 'Medium', 'Large']} selected={appearance.fontSize} onSelect={(val) => setAppearance(p => ({...p, fontSize: val}))} /></div>
                        </div>
                    </>
                );
            case 'notifications':
                return (
                    <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
                        <h2 className="text-xl font-bold border-b border-slate-700 pb-2 mb-4">Email Notifications</h2>
                        <div className="divide-y divide-slate-800">
                            <ToggleSwitch label="Breaking News Alerts" enabled={notifications.breakingNews} onToggle={() => handleToggle('breakingNews')} description="Get notified instantly about major global events." />
                            <ToggleSwitch label="Daily Summary Email" enabled={notifications.dailySummary} onToggle={() => handleToggle('dailySummary')} description="A roundup of the day's top stories, delivered to your inbox."/>
                            <ToggleSwitch label="Weekly Insights Newsletter" enabled={notifications.weeklyNewsletter} onToggle={() => handleToggle('weeklyNewsletter')} description="A curated newsletter with deep dives and analysis."/>
                        </div>
                    </div>
                );
            case 'content':
                return (
                    <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
                         <h2 className="text-xl font-bold border-b border-slate-700 pb-2 mb-4">Feed Customization</h2>
                         <SettingsSelect label="News Region" options={['Global', 'United States', 'Europe', 'Asia', 'Africa']} selected={content.region} onSelect={(val) => setContent(p => ({...p, region: val}))} />
                         <div className="flex items-center justify-between py-4 border-t border-slate-800">
                            <div><p className="font-semibold">Followed Topics</p><p className="text-slate-400">Manage the topics that power your 'For You' feed.</p></div>
                            <button className="bg-slate-700 hover:bg-slate-600 text-white font-semibold px-4 py-2 rounded-md text-sm transition-colors">Manage Topics</button>
                        </div>
                         <div className="border-t border-slate-800 pt-4 mt-4">
                            <h3 className="font-semibold text-amber-400 mb-2">Reset Personalization</h3>
                            <p className="text-sm text-slate-400 mb-3">This will reset your 'For You' feed algorithm. Your followed topics will not be affected.</p>
                            <button className="bg-amber-500/20 text-amber-400 font-semibold px-4 py-2 rounded-md hover:bg-amber-500/30 transition-colors duration-200 text-sm">Reset Feed</button>
                        </div>
                    </div>
                );
            case 'assistant':
                return (
                     <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
                        <h2 className="text-xl font-bold border-b border-slate-700 pb-2 mb-4">Chat History</h2>
                        <div className="border-t border-red-500/30 bg-red-500/10 p-4 rounded-lg">
                            <h3 className="font-semibold text-red-400 mb-2">Clear History</h3>
                            <p className="text-sm text-slate-400 mb-3">This will permanently delete all your conversations with the NewsBot Assistant.</p>
                            <button onClick={handleClearChatHistory} className="bg-red-500/20 text-red-400 font-semibold px-4 py-2 rounded-md hover:bg-red-500/30 transition-colors duration-200 text-sm w-full text-center">Clear All Chats</button>
                        </div>
                    </div>
                );
            case 'accessibility':
                 return (
                    <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
                        <h2 className="text-xl font-bold border-b border-slate-700 pb-2 mb-4">Visuals</h2>
                        <div className="divide-y divide-slate-800">
                           <ToggleSwitch label="Reduce Motion" enabled={accessibility.reduceMotion} onToggle={() => setAccessibility(p => ({...p, reduceMotion: !p.reduceMotion}))} description="Disables decorative animations and transitions." />
                        </div>
                    </div>
                );
            case 'privacy':
                return (
                    <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
                        <h2 className="text-xl font-bold border-b border-slate-700 pb-2 mb-4">Data Management</h2>
                        <div className="divide-y divide-slate-800">
                           <ToggleSwitch label="Share Anonymized Analytics" enabled={privacy.shareAnalytics} onToggle={() => setPrivacy(p => ({...p, shareAnalytics: !p.shareAnalytics}))} description="Help us improve NewsBot AI by sharing anonymous usage data." />
                        </div>
                         <div className="flex items-center justify-between py-4 border-t border-slate-800">
                            <div><p className="font-semibold">Reading History</p><p className="text-slate-400">View or clear your reading history.</p></div>
                            <button className="bg-slate-700 hover:bg-slate-600 text-white font-semibold px-4 py-2 rounded-md text-sm transition-colors">Manage History</button>
                        </div>
                         <div className="flex items-center justify-between py-4 border-t border-slate-800">
                            <div><p className="font-semibold">Export Your Data</p><p className="text-slate-400">Download an archive of your data.</p></div>
                            <button className="bg-slate-700 hover:bg-slate-600 text-white font-semibold px-4 py-2 rounded-md text-sm transition-colors">Request Export</button>
                        </div>
                    </div>
                );
            case 'about':
                return (
                    <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
                        <h2 className="text-xl font-bold border-b border-slate-700 pb-2 mb-4">About NewsBot AI</h2>
                        <p className="text-slate-300">Version: 1.0.0</p>
                        <p className="text-slate-400 mt-2">A sophisticated news intelligence platform.</p>
                        <div className="mt-6 border-t border-slate-800 pt-4 space-x-4">
                            <a href="#" className="text-[#64FFDA] hover:underline">Terms of Service</a>
                            <a href="#" className="text-[#64FFDA] hover:underline">Privacy Policy</a>
                        </div>
                    </div>
                );
            default: return null;
        }
    }

    return (
        <div className="p-8 text-white h-screen overflow-hidden flex flex-col">
            <h1 className="text-3xl font-bold mb-8 flex-shrink-0">Settings</h1>
            <div className="flex-1 flex gap-12 overflow-hidden">
                {/* Left Navigation */}
                <aside className="w-1/4 flex-shrink-0">
                    <nav className="flex flex-col space-y-2">
                    {navigationItems.map(item => {
                        const isActive = activeTab === item.id;
                        return (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={`flex items-center space-x-3 p-3 rounded-lg text-left transition-colors duration-200 ${isActive ? 'bg-slate-700 text-[#64FFDA]' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
                        >
                            {React.cloneElement(item.icon, { className: `w-5 h-5 flex-shrink-0 ${isActive ? 'text-[#64FFDA]' : 'text-slate-400'}` })}
                            <span className="font-semibold">{item.label}</span>
                        </button>
                        );
                    })}
                    </nav>
                </aside>
                {/* Right Content */}
                <main className="flex-1 overflow-y-auto pb-24">
                   {renderContent()}
                </main>
            </div>
             {/* Save Button */}
            <div className="flex-shrink-0 sticky-footer">
                <div className="flex justify-end mt-4 border-t border-slate-700 pt-4 bg-gradient-to-br from-[#0A192F] to-[#122340]">
                    <button className="bg-[#64FFDA] text-[#0A192F] font-bold px-6 py-3 rounded-md hover:opacity-90 transition-opacity duration-200">
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Settings;