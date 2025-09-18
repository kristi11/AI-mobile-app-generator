
import React from 'react';
import type { AppConcept } from '../types';
import { FeatureIcon } from './icons/FeatureIcon';
import { LoyaltyIcon } from './icons/LoyaltyIcon';
import { NotificationIcon } from './icons/NotificationIcon';
import { StrategyIcon } from './icons/StrategyIcon';

interface ResultDisplayProps {
  concept: AppConcept | null;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ concept }) => {
  if (!concept) {
    return null;
  }

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div className="text-center p-6 bg-base-200 rounded-xl border border-base-300">
        <p className="text-sm uppercase tracking-wider text-brand-light">Your App Concept</p>
        <h2 className="text-4xl font-bold mt-2 text-transparent bg-clip-text bg-gradient-to-r from-brand-secondary to-brand-primary">{concept.appName}</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-base-200 p-6 rounded-xl border border-base-300 col-span-1 md:col-span-2">
            <div className="flex items-center gap-3">
                <StrategyIcon className="w-6 h-6 text-brand-primary" />
                <h3 className="text-xl font-semibold text-base-content">Engagement Strategy</h3>
            </div>
            <p className="mt-3 text-gray-300">{concept.engagementStrategy}</p>
        </div>

        <div className="bg-base-200 p-6 rounded-xl border border-base-300">
            <div className="flex items-center gap-3">
                <FeatureIcon className="w-6 h-6 text-brand-primary" />
                <h3 className="text-xl font-semibold text-base-content">Key Features</h3>
            </div>
            <ul className="mt-4 space-y-4">
            {concept.keyFeatures.map((feature, index) => (
                <li key={index} className="flex flex-col">
                <strong className="font-medium text-brand-light">{feature.name}</strong>
                <span className="text-gray-400 text-sm">{feature.description}</span>
                </li>
            ))}
            </ul>
        </div>
        
        <div className="bg-base-200 p-6 rounded-xl border border-base-300">
             <div className="flex items-center gap-3">
                <LoyaltyIcon className="w-6 h-6 text-brand-primary" />
                <h3 className="text-xl font-semibold text-base-content">Loyalty Program: <span className="text-brand-light">{concept.loyaltyProgram.name}</span></h3>
            </div>
            <p className="mt-3 text-gray-300">{concept.loyaltyProgram.description}</p>
        </div>
      </div>


      <div className="bg-base-200 p-6 rounded-xl border border-base-300">
        <div className="flex items-center gap-3">
            <NotificationIcon className="w-6 h-6 text-brand-primary" />
            <h3 className="text-xl font-semibold text-base-content">Smart Push Notifications</h3>
        </div>
        <ul className="mt-4 space-y-4">
          {concept.pushNotifications.map((notification, index) => (
            <li key={index} className="p-4 bg-base-300 rounded-lg">
              <strong className="font-medium text-brand-light">{notification.idea}</strong>
              <p className="text-gray-400 text-sm mt-1">{notification.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ResultDisplay;
