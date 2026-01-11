import { useState, useEffect, useRef } from 'react'

export default function AnimatedCounter() {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.5 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return

    const duration = 2000
    const startTimestamp = Date.now()
    const startValue = 0
    const endValue = 100

    const animate = () => {
      const now = Date.now()
      const progress = Math.min((now - startTimestamp) / duration, 1)
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      setCount(Math.floor(startValue + (endValue - startValue) * easeOutQuart))

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    animate()
  }, [isVisible])

  return (
    <section 
      ref={sectionRef}
      className="py-24 px-6 relative"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-gradient">
            Performance Counter
          </h2>
          <div className="relative inline-block">
            <div className="text-8xl md:text-9xl font-bold text-gradient glow-effect rounded-3xl px-8 py-6">
              {count}%
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-3xl blur-2xl -z-10" />
          </div>
          <p className="mt-8 text-textSecondary text-lg md:text-xl max-w-2xl mx-auto">
            Experience lightning-fast performance with cutting-edge optimization techniques
            and modern infrastructure.
          </p>
        </div>
      </div>
    </section>
  )
}
