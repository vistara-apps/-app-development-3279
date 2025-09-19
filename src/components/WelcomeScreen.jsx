import React from 'react';
import { Sparkles, Camera, Share2, Coins } from 'lucide-react';

const WelcomeScreen = ({ onGetStarted }) => {
  const features = [
    {
      icon: Camera,
      title: 'Automated Scrapbook Curation',
      description: 'Upload photos, videos, and text. We automatically organize them into beautiful digital memory books.',
    },
    {
      icon: Sparkles,
      title: 'AI-Powered Storytelling',
      description: 'Get contextual prompts and questions to add rich narrative depth to your memories.',
    },
    {
      icon: Coins,
      title: 'One-Click NFT Minting',
      description: 'Turn your completed memory books into NFTs on the Base network with a single click.',
    },
    {
      icon: Share2,
      title: 'Selective Sharing & Gating',
      description: 'Control who can view your memories with public, private, or token-gated access.',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <div className="mb-8">
          <div className="w-24 h-24 bg-gradient-to-br from-accent to-primary rounded-xl mx-auto mb-6 flex items-center justify-center">
            <Camera size={40} className="text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
            Create Your Digital Memory Books
          </h1>
          <p className="text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
            Craft, share, and immortalize your memories as NFTs. Transform your photos and stories into beautiful digital keepsakes.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={onGetStarted}
            className="btn-primary text-lg px-8 py-4"
          >
            Create My First Book
          </button>
          <button className="btn-secondary text-lg px-8 py-4">
            Learn More
          </button>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-2 gap-8 mb-16">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <div key={index} className="card">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-accent/20 to-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon size={24} className="text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-text-secondary leading-6">{feature.description}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* CTA Section */}
      <div className="card text-center bg-gradient-to-r from-accent/10 to-primary/10 border border-accent/20">
        <h2 className="text-2xl font-bold mb-4">Ready to Start Creating?</h2>
        <p className="text-text-secondary mb-6">
          Connect your Base wallet and start building your first digital memory book today.
        </p>
        <button 
          onClick={onGetStarted}
          className="btn-primary"
        >
          Get Started Now
        </button>
      </div>
    </div>
  );
};

export default WelcomeScreen;