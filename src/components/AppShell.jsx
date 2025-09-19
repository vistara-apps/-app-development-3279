import React from 'react';

const AppShell = ({ 
  children, 
  navigation, 
  currentView, 
  onNavigate, 
  connectButton, 
  isConnected 
}) => {
  return (
    <div className="min-h-screen bg-bg text-text-primary">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-surface border-b border-bg">
        <div className="max-w-screen-xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">MV</span>
            </div>
            <h1 className="text-xl font-bold text-text-primary">MemoryVault</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            {connectButton}
          </div>
        </div>
      </header>

      {/* Navigation */}
      {isConnected && (
        <nav className="bg-surface border-b border-bg">
          <div className="max-w-screen-xl mx-auto px-4">
            <div className="flex space-x-8">
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = currentView === item.id;
                
                return (
                  <button
                    key={item.id}
                    onClick={() => onNavigate(item.id)}
                    className={`flex items-center space-x-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                      isActive
                        ? 'border-primary text-primary'
                        : 'border-transparent text-text-secondary hover:text-text-primary hover:border-text-secondary'
                    }`}
                  >
                    <Icon size={16} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </nav>
      )}

      {/* Main Content */}
      <main className="max-w-screen-xl mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  );
};

export default AppShell;