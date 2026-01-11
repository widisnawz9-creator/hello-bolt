import { useState, useEffect } from 'react'
import AnimatedCounter from './components/AnimatedCounter'
import HeroSection from './components/HeroSection'
import Footer from './components/Footer'

function App() {
  const [serverStatus, setServerStatus] = useState<{ status: string; timestamp: number } | null>(null);

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const response = await fetch('/api/status');
        const data = await response.json();
        setServerStatus(data);
      } catch (error) {
        console.error('Failed to fetch server status:', error);
      }
    };
    
    fetchStatus();
    const interval = setInterval(fetchStatus, 5000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-animated flex flex-col relative overflow-hidden">
      {/* Ambient background effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-3/4 left-1/2 w-72 h-72 bg-accent/15 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }} />
      </div>

      {/* Main content */}
      <main className="relative z-10 flex-1">
        <HeroSection serverStatus={serverStatus} />
        <AnimatedCounter />
      </main>

      <Footer />
    </div>
  )
}

export default App
