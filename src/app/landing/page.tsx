'use client'

import React, { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { TextPlugin } from 'gsap/TextPlugin'
import { Button } from '@/components/ui/Button'
import { useRouter } from "next/navigation";
// import dynamic from 'next/dynamic';

// Dynamically import Three.js components to avoid SSR issues
// const ThreeScene = dynamic(() => import('@/components/ThreeScene'), { 
//   ssr: false 
// });

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, TextPlugin)
}

interface Feature {
  icon: string
  title: string
  description: string
  gradient: string
}

interface Testimonial {
  name: string
  role: string
  content: string
  avatar: string
  rating: number
}

interface PricingPlan {
  name: string
  price: string
  period: string
  features: string[]
  popular?: boolean
  gradient: string
}

const Landing: React.FC = () => {
  const Router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeAccordion, setActiveAccordion] = useState<number | null>(null)
  
  const heroRef = useRef<HTMLElement>(null)
  const featuresRef = useRef<HTMLElement>(null)
  const statsRef = useRef<HTMLElement>(null)
  const coursesRef = useRef<HTMLElement>(null)
  const ctaRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLSpanElement>(null)
  const logoRef = useRef<HTMLSpanElement>(null)
  const navRef = useRef<HTMLElement>(null)

  const features: Feature[] = [
    {
      icon: '🤖',
      title: 'AI-Powered Teaching',
      description: 'Get personalized guidance from our advanced AI tutors available 24/7',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      icon: '🎯',
      title: 'Custom Roadmaps',
      description: 'Create your own learning path tailored to your goals and pace',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    {
      icon: '📱',
      title: 'Mobile First',
      description: 'Learn anywhere, anytime with our fully responsive platform',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    {
      icon: '🎓',
      title: 'Certifications',
      description: 'Earn recognized certificates upon course completion',
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
    },
    {
      icon: '📊',
      title: 'Interactive Quizzes',
      description: 'Test your knowledge with AI-generated assessments',
      gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
    },
    {
      icon: '✨',
      title: 'AI Course Maker',
      description: 'Generate complete courses on any topic instantly',
      gradient: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)'
    }
  ]

  const testimonials: Testimonial[] = [
    {
      name: 'Sarah Chen',
      role: 'Software Developer',
      content: 'EduTrack transformed my learning journey. The AI tutor is like having a personal mentor available 24/7!',
      avatar: '👩‍💻',
      rating: 5
    },
    {
      name: 'Michael Rodriguez',
      role: 'Data Scientist',
      content: 'The custom roadmaps feature helped me transition careers in just 6 months. Absolutely incredible!',
      avatar: '👨‍🔬',
      rating: 5
    },
    {
      name: 'Priya Sharma',
      role: 'UX Designer',
      content: 'Mobile-friendly and intuitive. I can learn during my commute. This platform is a game-changer!',
      avatar: '👩‍🎨',
      rating: 5
    }
  ]

  const pricingPlans: PricingPlan[] = [
    {
      name: 'Starter',
      price: 'Free',
      period: 'Forever',
      features: [
        '5 AI-assisted courses/month',
        'Basic quizzes',
        'Community support',
        'Mobile access'
      ],
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      name: 'Pro',
      price: '$19',
      period: '/month',
      features: [
        'Unlimited AI courses',
        'Custom roadmaps',
        'Priority AI tutor',
        'Certificates',
        'Advanced analytics',
        'Offline downloads'
      ],
      popular: true,
      gradient: 'linear-gradient(135deg, #9054ff 0%, #e5bfff 100%)'
    },
    {
      name: 'Enterprise',
      price: '$49',
      period: '/month',
      features: [
        'Everything in Pro',
        'Team collaboration',
        'API access',
        'Custom branding',
        'Dedicated support',
        'Advanced AI features'
      ],
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    }
  ]

  const faqs = [
    {
      question: 'How does the AI tutor work?',
      answer: 'Our AI tutor uses advanced language models to provide personalized explanations, answer questions, and guide you through complex topics at your own pace.'
    },
    {
      question: 'Can I really create custom courses?',
      answer: 'Yes! Our AI Course Maker allows you to generate complete, structured courses on any topic. Just describe what you want to learn, and the AI creates a comprehensive curriculum.'
    },
    {
      question: 'Are the certificates recognized?',
      answer: 'Our certificates are blockchain-verified and recognized by many employers. They include a unique verification code and showcase your completed coursework.'
    },
    {
      question: 'Is it really mobile-friendly?',
      answer: 'Absolutely! EduTrack is built mobile-first. Every feature works seamlessly on smartphones, tablets, and desktops. Learn anywhere, anytime!'
    }
  ]

  useEffect(() => {
    // Initial animations
    const tl = gsap.timeline()
    
    // Logo animation
    gsap.from(logoRef.current, {
      y: -20,
      opacity: 0,
      duration: 1,
      ease: "power3.out"
    })
    
    // Nav items animation
    gsap.from(".nav-item", {
      y: -20,
      opacity: 0,
      stagger: 0.1,
      duration: 0.8,
      delay: 0.5,
      ease: "power3.out"
    })
    
    // Animated background elements
    gsap.to('.bg-particle-1', {
      x: 100,
      y: -50,
      duration: 20,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut'
    })
    
    gsap.to('.bg-particle-2', {
      x: -80,
      y: 70,
      duration: 25,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut'
    })
    
    gsap.to('.bg-particle-3', {
      x: 60,
      y: -30,
      duration: 18,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut'
    })
    
    gsap.to('.bg-particle-4', {
      x: -40,
      y: 40,
      duration: 22,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut'
    })

    // Hero animations
    tl.from('.hero-title', {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    })
    .from('.hero-subtitle', {
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out'
    }, '-=0.5')
    .from('.hero-buttons > *', {
      y: 20,
      opacity: 0,
      duration: 0.6,
      stagger: 0.2,
      ease: 'power3.out'
    }, '-=0.3')
    .from('.floating-card', {
      scale: 0,
      opacity: 0,
      duration: 1,
      stagger: 0.1,
      ease: 'back.out(1.7)'
    }, '-=0.5')

    // Animated text effect
    gsap.to('.animated-text', {
      backgroundPosition: '200% 0%',
      duration: 10,
      repeat: -1,
      ease: 'linear'
    })
    
    // Typewriter effect for hero subtitle
    gsap.to('.typewriter', {
      text: {
        value: "Your personal AI tutor, custom roadmaps, and interactive courses - all in one platform. Start your learning journey today!",
        speed: 1,
      },
      duration: 3,
      ease: "none"
    })

    // Scroll-triggered animations
    gsap.utils.toArray('.feature-card').forEach((card: any, i) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        },
        y: 60,
        opacity: 0,
        duration: 0.8,
        delay: i * 0.1,
        ease: 'power3.out'
      })
    })

    // Stats counter animation
    gsap.utils.toArray('.stat-number').forEach((stat: any) => {
      const target = stat.getAttribute('data-target')
      gsap.from(stat, {
        scrollTrigger: {
          trigger: stat,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        },
        textContent: 0,
        duration: 2,
        ease: 'power2.out',
        snap: { textContent: 1 },
        modifiers: {
          textContent: (value: string) => {
            return parseInt(value).toLocaleString()
          }
        }
      })
    })

    // Parallax effect for floating elements
    gsap.to('.float-1', {
      y: -20,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut'
    })
    
    gsap.to('.float-2', {
      y: 20,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut'
    })

    // Testimonial cards animation
    gsap.utils.toArray('.testimonial-card').forEach((card: any, i) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: 'top 85%'
        },
        x: i % 2 === 0 ? -50 : 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
      })
    })

    // Pricing cards animation
    gsap.utils.toArray('.pricing-card').forEach((card: any, i) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: 'top 85%'
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        delay: i * 0.2,
        ease: 'power3.out'
      })
    })

    // FAQ animation
    gsap.utils.toArray('.faq-item').forEach((item: any, i) => {
      gsap.from(item, {
        scrollTrigger: {
          trigger: item,
          start: 'top 90%'
        },
        x: i % 2 === 0 ? -30 : 30,
        opacity: 0,
        duration: 0.6,
        delay: i * 0.1,
        ease: 'power3.out'
      })
    })
    
    // Navbar scroll effect
    gsap.to(navRef.current, {
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        toggleActions: 'play none reverse none',
        scrub: true
      },
      backdropFilter: 'blur(10px)',
      backgroundColor: 'rgba(39, 26, 74, 0.9)',
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
      duration: 0.5
    })

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <style jsx>{`
        .hero-gradient {
          background: linear-gradient(135deg, #9054ff 0%, #e5bfff 100%);
        }
        .text-gradient {
          background: linear-gradient(135deg, #9054ff 0%, #e5bfff 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .animated-text {
          background: linear-gradient(
            to right,
            #9054ff 20%,
            #e5bfff 30%,
            #9054ff 70%,
            #e5bfff 80%
          );
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          background-size: 200% auto;
        }
        .glass-effect {
          background: rgba(39, 26, 74, 0.6);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(184, 166, 255, 0.2);
        }
        .card-hover {
          transition: all 0.3s ease;
        }
        .card-hover:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(144, 84, 255, 0.3);
        }
        .pulse-animation {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        .gradient-border {
          position: relative;
          background: linear-gradient(135deg, #9054ff 0%, #e5bfff 100%);
          padding: 2px;
        }
        .gradient-border > * {
          background: #271a4a;
          height: 100%;
          width: 100%;
        }
        .bg-grid {
          background-image: 
            linear-gradient(rgba(144, 84, 255, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(144, 84, 255, 0.1) 1px, transparent 1px);
          background-size: 50px 50px;
        }
        .nav-glass {
          background: rgba(39, 26, 74, 0.8);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(184, 166, 255, 0.1);
        }
        .logo-3d {
          text-shadow: 0 4px 8px rgba(144, 84, 255, 0.4),
                       0 8px 16px rgba(144, 84, 255, 0.2);
          transform: perspective(500px) rotateX(10deg);
        }
        .floating {
          animation: floating 6s ease-in-out infinite;
        }
        @keyframes floating {
          0% { transform: translate(0, 0px) rotate(0deg); }
          50% { transform: translate(0, -15px) rotate(5deg); }
          100% { transform: translate(0, 0px) rotate(0deg); }
        }
        .morphing-blob {
          animation: morph 10s ease-in-out infinite;
          border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
        }
        @keyframes morph {
          0% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
          50% { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; }
          100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
        }
      `}</style>

      {/* Enhanced Background */}
      <div className="fixed inset-0 bg-grid z-0"></div>
      <div className="fixed inset-0 z-0 overflow-hidden">
        <div className="bg-particle-1 absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        <div className="bg-particle-2 absolute top-3/4 left-3/4 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        <div className="bg-particle-3 absolute top-1/3 left-2/3 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        <div className="bg-particle-4 absolute top-2/3 left-1/3 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
      </div>

      {/* Navigation */}
      {/* <nav ref={navRef} className="fixed top-0 w-full z-50 nav-glass transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span ref={logoRef} className="text-2xl font-bold text-gradient logo-3d">EDUTRACK</span>
            </div>
            
            {/* Desktop Menu */}
            {/* <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="nav-item hover:text-primary transition relative group px-3 py-2 rounded-lg hover:bg-white/5">
                Features
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
              </a>
              <a href="#courses" className="nav-item hover:text-primary transition relative group px-3 py-2 rounded-lg hover:bg-white/5">
                Courses
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
              </a>
              <a href="#pricing" className="nav-item hover:text-primary transition relative group px-3 py-2 rounded-lg hover:bg-white/5">
                Pricing
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
              </a>
              <a href="#testimonials" className="nav-item hover:text-primary transition relative group px-3 py-2 rounded-lg hover:bg-white/5">
                Reviews
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
              </a>
              <Button onClick={()=>Router.push('/auth/signup')} className="nav-item px-6 py-2 bg-primary text-white rounded-full hover:bg-primary-dark transition transform hover:scale-105 shadow-lg glow-button">
                Get Started
              </Button>
            </div> */}

            {/* Mobile Menu Button */}
            {/* <button 
              className="md:hidden nav-item"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div> */}

          {/* Mobile Menu */}
      {/* //     {isMenuOpen && ( */}
      {/* //       <div className="md:hidden pb-4 glass-effect rounded-lg mt-2 p-4">
      //         <a href="#features" className="block py-3 px-4 hover:text-primary transition rounded-lg hover:bg-white/5">Features</a>
      //         <a href="#courses" className="block py-3 px-4 hover:text-primary transition rounded-lg hover:bg-white/5">Courses</a>
      //         <a href="#pricing" className="block py-3 px-4 hover:text-primary transition rounded-lg hover:bg-white/5">Pricing</a>
      //         <a href="#testimonials" className="block py-3 px-4 hover:text-primary transition rounded-lg hover:bg-white/5">Reviews</a>
      //         <button className="w-full mt-4 px-6 py-3 bg-primary text-white rounded-full hover:bg-primary-dark transition">
      //           Get Started
      //         </button>
      //       </div>
      //     )}
      //   </div> */}
      {/* // </nav>  */}

      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center pt-16">
        {/* 3D Background Element */}
        {/* <div className="absolute inset-0 z-0">
          <ThreeScene />
        </div> */}

        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden z-1">
          <div className="float-1 absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          <div className="float-2 absolute bottom-20 right-10 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          
          {/* Floating 3D-like elements */}
          <div className="floating absolute top-1/4 left-1/4 w-20 h-20 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 opacity-40"></div>
          <div className="floating absolute top-1/3 right-1/4 w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 opacity-40" style={{animationDelay: '2s'}}></div>
          <div className="floating absolute bottom-1/3 left-1/3 w-24 h-24 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 opacity-40" style={{animationDelay: '4s'}}></div>
        </div>

        <div className="relative flex items-center justify-center flex-col z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="morphing-blob w-64 h-64 absolute bg-gradient-to-r from-purple-500/10 to-pink-500/10 filter blur-xl opacity-30"></div>
          
          <h1 className="hero-title text-5xl md:text-7xl font-bold mb-6">
            Learn Smarter with
            <span ref={titleRef} className="animated-text"> AI-Powered</span> Education
          </h1>
          
          <p className="hero-subtitle text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90 typewriter">
            {/* Text will be animated by GSAP */}
          </p>
          
          <div className="hero-buttons flex flex-col sm:flex-row gap-4 items-center">
            <Button 
              className='pr-8 pl-8 pt-3 pb-3 rounded-full text-lg font-semibold glow-button transform hover:scale-105 transition-all duration-300'
              onClick={()=>Router.push('/auth/signup')}
            >
              Start Learning Free
            </Button>
            <Button 
              variant="outline"
              className='pr-8 pl-8 pt-3 pb-3 rounded-full text-lg font-semibold border-primary text-primary hover:bg-primary/10 transform hover:scale-105 transition-all duration-300'
              onClick={()=>Router.push('/auth/login')}
            >
              Explore Courses
            </Button>
          </div>
          
          {/* Trusted by section */}
          {/* <div className="mt-12 glass-effect rounded-2xl p-6 max-w-2xl">
            <p className="text-sm uppercase tracking-wider mb-4 opacity-70">Trusted by learners at</p>
            <div className="flex flex-wrap justify-center gap-6 opacity-80">
              {['Google', 'Microsoft', 'Stanford', 'MIT', 'Amazon', 'Netflix'].map((company, i) => (
                <div key={i} className="flex items-center">
                  <span className="font-medium">{company}</span>
                </div>
              ))}
            </div>
          </div> */}
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 z-10">
          <div className="flex flex-col items-center">
            <div className="w-6 h-10 border-2 border-primary/30 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-primary/60 rounded-full mt-2 animate-bounce"></div>
            </div>
            <span className="text-sm mt-2">Scroll to explore</span>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section ref={statsRef} className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Active Learners', value: 50000 },
              { label: 'Courses Created', value: 10000 },
              { label: 'Certificates Issued', value: 25000 },
              { label: 'Success Rate', value: 95 }
            ].map((stat, i) => (
              <div key={i} className="text-center glass-effect rounded-2xl p-6 card-hover">
                <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">
                  <span className="stat-number" data-target={stat.value}>0</span>
                  {stat.label === 'Success Rate' && '%'}
                  {stat.label === 'Active Learners' && '+'}
                </div>
                <p className="text-gray-400 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section ref={featuresRef} id="features" className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Everything You Need to <span className="text-gradient">Succeed</span>
            </h2>
            <p className="text-xl opacity-80 max-w-2xl mx-auto">Powerful features designed for modern learners, with AI-powered tools that adapt to your unique learning style</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <div key={i} className="feature-card glass-effect rounded-2xl p-8 card-hover group relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-transparent to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div 
                  className="w-16 h-16 rounded-xl flex items-center justify-center text-3xl mb-4 transform group-hover:scale-110 transition-transform relative z-10"
                  style={{ background: feature.gradient }}
                >
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3 relative z-10">{feature.title}</h3>
                <p className="opacity-80 relative z-10">{feature.description}</p>
                <div className="w-0 h-0.5 bg-primary mt-4 transition-all duration-300 group-hover:w-full relative z-10"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Course Maker Showcase */}
      <section ref={coursesRef} id="courses" className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-effect rounded-3xl p-8 md:p-12 relative overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-72 h-72 bg-purple-500 rounded-full -translate-y-1/2 translate-x-1/2"></div>
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-500 rounded-full translate-y-1/2 -translate-x-1/2"></div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                  Create Courses in <span className="animated-text">Seconds</span>
                </h2>
                <p className="text-xl mb-8 opacity-80">
                  Our AI Course Maker generates complete, structured courses on any topic. 
                  Just tell us what you want to learn!
                </p>
                <div className="space-y-4">
                  {['Instant course generation', 'Structured curriculum', 'Interactive exercises', 'Progress tracking'].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                        <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="font-medium">{item}</span>
                    </div>
                  ))}
                </div>
                <Button 
                className="mt-8 px-8 py-4 bg-primary text-white rounded-full text-lg font-semibold hover:bg-primary-dark transition transform hover:scale-105 shadow-lg glow-button"
                onClick={()=>Router.push('/auth/signup')}>
                  Try AI Course Maker
                </Button>
              </div>
              <div className="relative">
                <div className="glass-effect rounded-2xl p-6 transform rotate-3 hover:rotate-0 transition-transform duration-300 shadow-xl floating" style={{animationDuration: '8s'}}>
                  <div className="space-y-4">
                    <div className="h-4 bg-primary/30 rounded w-3/4"></div>
                    <div className="h-4 bg-primary/20 rounded w-full"></div>
                    <div className="h-4 bg-primary/20 rounded w-5/6"></div>
                    <div className="h-32 bg-gradient-to-br from-primary/20 to-primary/10 rounded-xl flex items-center justify-center">
                      <svg className="w-12 h-12 text-primary/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div className="h-4 bg-primary/20 rounded w-2/3"></div>
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 glass-effect rounded-2xl p-4 transform -rotate-3 shadow-lg">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white">
                      ✓
                    </div>
                    <span className="text-sm font-medium">Course Generated!</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

     

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Loved by <span className="text-gradient">Learners Worldwide</span>
            </h2>
            <p className="text-xl opacity-80">See what our community says about EduTrack</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <div key={i} className="testimonial-card glass-effect rounded-2xl p-8 card-hover group">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <svg key={j} className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="mb-6 italic opacity-90">"{testimonial.content}"</p>
                <div className="flex items-center gap-3">
                  <div className="text-3xl transform group-hover:scale-110 transition-transform">{testimonial.avatar}</div>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm opacity-70">{testimonial.role}</p>
                  </div>
                </div>
                <div className="w-0 h-0.5 bg-primary mt-4 transition-all duration-300 group-hover:w-full"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Frequently Asked <span className="text-gradient">Questions</span>
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="faq-item glass-effect rounded-xl overflow-hidden group">
                <button
                  className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-primary/10 transition"
                  onClick={() => setActiveAccordion(activeAccordion === i ? null : i)}
                >
                  <span className="font-semibold">{faq.question}</span>
                  <svg 
                    className={`w-5 h-5 transition-transform ${activeAccordion === i ? 'rotate-180' : ''}`} 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {activeAccordion === i && (
                  <div className="px-6 pb-4">
                    <p className="opacity-80">{faq.answer}</p>
                  </div>
                )}
                <div className="w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section ref={ctaRef} className="py-20 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="hero-gradient rounded-3xl p-12 text-center relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full translate-x-1/2 translate-y-1/2"></div>
            
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 ">
                Ready to Transform Your Learning?
              </h2>
              <p className="text-xl mb-8 text-white/90">
                Join thousands of learners already using EduTrack to achieve their goals
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button onClick={()=>Router.push('/auth/login')} className="px-10 py-4 text-center bg-white text-primary rounded-full text-lg font-semibold hover:bg-gray-100 transition transform hover:scale-105 shadow-lg">
                  Login 
                </Button>
                <Button onClick={()=>Router.push('/auth/signup')} className="px-8 py-4 border-2 text-center text-white rounded-full text-lg font-semibold hover:scale-105 transition transform hover:scale-105">
                 Get Started
                </Button>
              </div>
              <p className="mt-6 text-white/80 text-sm">No credit card required • Free forever plan available</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-primary/20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold text-gradient mb-4">EduTrack</h3>
              <p className="opacity-80 text-sm">
                Empowering learners worldwide with AI-powered education
              </p>
              <div className="flex gap-4 mt-4">
                {['📧', '🐦', '💼', '📷'].map((icon, i) => (
                  <button key={i} className="w-10 h-10 glass-effect rounded-full flex items-center justify-center hover:bg-primary/20 transition transform hover:scale-110">
                    <span>{icon}</span>
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li><a href="#" className="hover:text-primary transition">Features</a></li>
                {/* <li><a href="#" className="hover:text-primary transition">AI Tutor</a></li>
                <li><a href="#" className="hover:text-primary transition">Course Maker</a></li> */}
                <li><a href="#" className="hover:text-primary transition">Pricing</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li><a href="#" className="hover:text-primary transition">About Us</a></li>
                <li><a href="#" className="hover:text-primary transition">Careers</a></li>
                <li><a href="#" className="hover:text-primary transition">Blog</a></li>
                <li><a href="#" className="hover:text-primary transition">Press</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li><a href="#" className="hover:text-primary transition">Help Center</a></li>
                <li><a href="#" className="hover:text-primary transition">Contact Us</a></li>
                <li><a href="#" className="hover:text-primary transition">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary transition">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-primary/20 pt-8 text-center text-sm opacity-80">
            <p>&copy; 2024 EduTrack. All rights reserved. Made with 💜 for learners everywhere.</p>
          </div>
        </div>
      </footer>

      {/* Floating Action Button */}
      {/* <button className="fixed bottom-8 right-8 w-14 h-14 bg-primary text-white rounded-full shadow-lg hover:bg-primary-dark transition transform hover:scale-110 flex items-center justify-center pulse-animation z-40">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      </button> */}
    </div>
  )
}

export default Landing