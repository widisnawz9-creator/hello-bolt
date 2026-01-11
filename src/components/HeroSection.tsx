import { useState } from 'react'

interface HeroSectionProps {
  serverStatus: { status: string; timestamp: number } | null
}

export default function HeroSection({ serverStatus }: HeroSectionProps) {
  const [isDeploying, setIsDeploying] = useState(false)
  const [deployed, setDeployed] = useState(false)

  const handleDeploy = () => {
    setIsDeploying(true)
    setTimeout(() => {
      setIsDeploying(false)
      setDeployed(true)
      setTimeout(() => setDeployed(false), 3000)
    }, 2000)
  }

  return (
    <section className="min-h-[90vh] flex items-center justify-center px-6 py-20">
      <div className="max-w-6xl mx-auto text-center">
        <div className="mb-6 inline-block">
          <span className="px-4 py-2 rounded-full bg-surface/50 backdrop-blur-sm border border-primary/30 text-primary text-sm font-medium">
            ✨ Next-Generation Demo Application
          </span>
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-6 leading-tight">
          <span className="text-gradient">Hello Bolt</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-textSecondary mb-12 max-w-3xl mx-auto leading-relaxed">
          A masterpiece of modern web development combining React 18, TypeScript, 
          Tailwind CSS, and Node.js Express in a production-ready architecture.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <button
            onClick={handleDeploy}
            disabled={isDeploying || deployed}
            className={`
              group relative px-8 py-4 rounded-2xl font-semibold text-lg
              transition-all duration-300 transform hover:scale-105
              ${deployed 
                ? 'bg-success text-white cursor-default' 
                : 'bg-gradient-to-r from-primary via-secondary to-accent text-white shadow-lg hover:shadow-2xl'
              }
              ${isDeploying ? 'opacity-75' : ''}
            `}
          >
            <span className="relative z-10 flex items-center gap-2">
              {isDeploying ? (
                <>
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Deploying...
                </>
              ) : deployed ? (
                <>
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Deployed Successfully!
                </>
              ) : (
                <>
                  Deploy to Production
                  <svg className="h-5 w-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </>
              )}
            </span>
            {!isDeploying && !deployed && (
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary via-secondary to-accent blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-300 -z-10" />
            )}
          </button>
        </div>

        {serverStatus && (
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-surface/30 backdrop-blur-sm border border-success/30">
            <div className="w-3 h-3 rounded-full bg-success animate-pulse" />
            <span className="text-textSecondary text-sm">
              Server Status: <span className="text-success font-medium">{serverStatus.status}</span>
            </span>
          </div>
        )}
      </div>
    </section>
  )
}
