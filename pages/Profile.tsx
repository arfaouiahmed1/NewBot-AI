import React from 'react';
import SampleData from '../components/SampleData';
import { ReadIcon, ViewedIcon, FollowedIcon } from '../components/icons/MoreIcons';

const Profile: React.FC = () => {
  const followedTopics = ['Geopolitics', 'Technology', 'Economics', 'AI Ethics', 'Climate Change'];

  return (
    <div className="p-8 text-white max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Profile</h1>
      <SampleData />

      {/* Profile Card */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-8 flex items-center space-x-8 mb-10">
        <div className="w-24 h-24 bg-slate-700 rounded-full flex items-center justify-center">
          <span className="text-4xl font-bold text-slate-400">G</span>
        </div>
        <div>
          <h2 className="text-2xl font-bold">Guest</h2>
          <p className="text-slate-400">guest@example.com</p>
          <p className="mt-2">
            <span className="px-3 py-1 text-sm font-semibold rounded-full bg-[#64FFDA]/20 text-[#64FFDA]">
              Pro Member
            </span>
          </p>
        </div>
        <button className="ml-auto bg-[#64FFDA]/10 text-[#64FFDA] font-semibold px-4 py-2 rounded-md hover:bg-[#64FFDA]/20 transition-colors duration-200">
          Edit Profile
        </button>
      </div>

      {/* Statistics Section */}
      <div className="mb-10">
        <h3 className="text-xl font-bold mb-4">Your Activity</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
            <ReadIcon />
            <p className="text-slate-400 text-sm">Articles Read</p>
            <p className="text-3xl font-bold text-white">142</p>
          </div>
          <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
            <ViewedIcon />
            <p className="text-slate-400 text-sm">Forecasts Viewed</p>
            <p className="text-3xl font-bold text-white">18</p>
          </div>
          <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
            <FollowedIcon />
            <p className="text-slate-400 text-sm">Topics Followed</p>
            <p className="text-3xl font-bold text-white">5</p>
          </div>
        </div>
      </div>

      {/* Preferences Section */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold">Followed Topics</h3>
          <button className="text-[#64FFDA] text-sm font-semibold hover:underline">
            Manage Topics
          </button>
        </div>
        <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6 flex flex-wrap gap-3">
          {followedTopics.map(topic => (
            <span key={topic} className="px-3 py-1 text-sm font-semibold rounded-full bg-blue-500/20 text-blue-300">
              {topic}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;