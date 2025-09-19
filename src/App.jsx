import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import AppShell from './components/AppShell';
import WelcomeScreen from './components/WelcomeScreen';
import MemoryBookCreator from './components/MemoryBookCreator';
import MyBooks from './components/MyBooks';
import { BookOpen, Plus, Library } from 'lucide-react';

function App() {
  const { isConnected } = useAccount();
  const [currentView, setCurrentView] = useState('welcome');
  const [memoryBooks, setMemoryBooks] = useState([]);

  const navigation = [
    { id: 'welcome', label: 'Home', icon: BookOpen },
    { id: 'create', label: 'Create', icon: Plus },
    { id: 'books', label: 'My Books', icon: Library },
  ];

  const renderContent = () => {
    switch (currentView) {
      case 'create':
        return (
          <MemoryBookCreator 
            onBookCreated={(book) => {
              setMemoryBooks(prev => [...prev, book]);
              setCurrentView('books');
            }}
          />
        );
      case 'books':
        return <MyBooks books={memoryBooks} />;
      default:
        return <WelcomeScreen onGetStarted={() => setCurrentView('create')} />;
    }
  };

  return (
    <AppShell
      navigation={navigation}
      currentView={currentView}
      onNavigate={setCurrentView}
      connectButton={<ConnectButton />}
      isConnected={isConnected}
    >
      {renderContent()}
    </AppShell>
  );
}

export default App;