"use client"

import { useState } from "react";
import { Button } from "../../components/ui/Button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { 
  Check, 
  Sparkles, 
  Crown, 
  Zap, 
  Shield, 
  Star, 
  Calendar, 
  Package, 
  MessageCircle, 
  TestTube, 
  FileText, 
  BookOpen, 
  TrendingUp, 
  Clock
} from "lucide-react";

interface DurationPlan {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: string;
  features: string[];
  popular?: boolean;
  icon: React.ReactNode;
  buttonText: string;
  buttonVariant: "default" | "outline" | "secondary";
}

interface QuantityPlan {
  id: string;
  name: string;
  description: string;
  price: number;
  type: string;
  features: string[];
  quantities: string[];
  icon: React.ReactNode;
  buttonText: string;
  buttonVariant: "default" | "outline" | "secondary";
}

const durationPlans: DurationPlan[] = [
  {
    id: "basic",
    name: "Basic",
    description: "Essential tools for personalized learning",
    price: 199,
    duration: "per month",
    features: [
      "Personalised Course Generator",
      "In-lecture doubt solving",
      "Progress tracking",
      "Mobile app access",
      "Basic analytics"
    ],
    icon: <Sparkles className="w-6 h-6" />,
    buttonText: "Get Started",
    buttonVariant: "outline"
  },
  {
    id: "standard",
    name: "Standard",
    description: "Comprehensive learning with advanced features",
    price: 299,
    duration: "per month",
    features: [
      "All Basic features",
      "Test Series Generator",
      "Single Lecture Generation",
      "Advanced doubt resolution",
      "Priority support",
      "Detailed performance reports"
    ],
    popular: true,
    icon: <Crown className="w-6 h-6" />,
    buttonText: "Upgrade to Standard",
    buttonVariant: "default"
  },
  {
    id: "premium",
    name: "Premium",
    description: "Complete learning ecosystem with AI insights",
    price: 449,
    duration: "per month",
    features: [
      "All Standard features",
      "Interactive AI Discussion Notebook",
      "Insights and Performance Analytics",
      "Advanced AI recommendations",
      "Unlimited content generation",
      "Premium support",
      "Custom learning paths"
    ],
    icon: <Shield className="w-6 h-6" />,
    buttonText: "Go Premium",
    buttonVariant: "secondary"
  }
];
  const faqs = [
    {
      question: 'Why is the Basic Plan priced at ₹199/month?',
      answer: 'The Basic Plan covers the cost of creating personalized courses (~30 lectures + quizzes) while offering in-lecture doubt solving. ₹199 is affordable for students and still ensures sustainable quality.'
    },
    {
      question: 'What if I don’t want a monthly subscription?',
      answer: 'We offer a Flexi Pack (one-time purchase) with 3 courses, 3 test series, and 5 single lectures—perfect for students who prefer pay-per-need instead of recurring plans.'
    },
    {
      question: 'Can I upgrade or downgrade my plan later?',
      answer: 'Yes, students can easily switch between Basic, Standard, and Premium plans at any time.'
    },
    {
      question: 'What makes the Premium Plan special?',
      answer: 'The Premium Plan includes the Interactive AI Discussion Notebook and personalized insights, giving a human-like learning experience and tailored recommendations for improvement.'
    },
    {
        question:'Are doubt-solving and AI tutoring included in all plans?',
        answer: 'Yes. In-lecture doubt solving and personalized course generation are available in every plan, even the Basic one.'
    },
    {
        question:'How is QuroNest different from other platforms that offer free courses?',
        answer:'Unlike free platforms, QuroNest offers personalized courses, real-time AI tutoring, test series, and insights—features that are usually missing in free content.'
    },
    {
        question:'Can institutions or groups use these subscriptions?',
        answer:'Yes, we can create custom bulk packages for colleges, coaching centers, or study groups.'
    }
  ]
const quantityPlans: QuantityPlan[] = [
  {
    id: "flexi",
    name: "Flexi Pack",
    description: "Perfect for targeted learning goals",
    price: 449,
    type: "One-time payment",
    features: [
      "Personalised Course Generator",
      "In-lecture doubt solving",
      "Progress tracking",
      "Mobile app access",
      "Basic analytics"
    ],
    quantities: [
      "3 Personalised Courses",
      "3 Test Series",
      "5 Single Lectures"
    ],
    icon: <Package className="w-6 h-6" />,
    buttonText: "Buy Flexi Pack",
    buttonVariant: "default"
  }
];

export default function SubscriptionPage() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("duration");
  const [activeAccordion, setActiveAccordion] = useState<number | null>(null)

  const formatPrice = (price: number) => {
    return `₹${price}`;
  };

  return (
    <div className="min-h-screen bg-subscription-animated relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating Orbs */}
        <div className="subscription-orb orb-1" />
        <div className="subscription-orb orb-2" />
        <div className="subscription-orb orb-3" />
        <div className="subscription-orb orb-4" />
        <div className="subscription-orb orb-5" />
        
        {/* Floating Particles */}
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className={`subscription-particle particle-${i % 6 + 1}`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 20}s`,
            }}
          />
        ))}
        
        {/* Glow Effects */}
        <div className="subscription-glow glow-1" />
        <div className="subscription-glow glow-2" />
        <div className="subscription-glow glow-3" />
        
        {/* Gradient Waves */}
        <div className="subscription-wave wave-1" />
        <div className="subscription-wave wave-2" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-16">
        {/* Header Section */}
        <div className="text-center mb-16">
          {/* <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
            <Star className="w-4 h-4" />
            <span>Choose Your Learning Journey</span>
          </div> */}
          <h1 className="mb-6 bg-gradient-to-r from-primary via-purple-600 to-primary bg-clip-text text-transparent text-5xl md:text-6xl font-bold">
            Subscription Plans
          </h1>
          <p className="max-w-2xl mx-auto text-muted-foreground mb-8">
            Unlock your learning potential with our flexible subscription plans. 
            Choose between duration-based monthly plans or quantity-based packs.
          </p>
        </div>

        {/* Plan Type Toggle */}
        <div className="w-full mb-16">
          <div className="flex justify-center mb-8">
            <div className="grid grid-cols-2 bg-card/50 backdrop-blur-sm border border-border/50 rounded-lg p-1 max-w-md w-full">
              <button
                onClick={() => setActiveTab("duration")}
                className={`flex items-center justify-center gap-2 px-4 py-2 rounded-md transition-all duration-200 ${
                  activeTab === "duration" 
                    ? "bg-primary text-primary-foreground shadow-sm" 
                    : "text-muted-foreground hover:text-foreground hover:bg-background/50"
                }`}
              >
                <Calendar className="w-4 h-4" />
                Monthly Plans
              </button>
              <button
                onClick={() => setActiveTab("quantity")}
                className={`flex items-center justify-center gap-2 px-4 py-2 rounded-md transition-all duration-200 ${
                  activeTab === "quantity" 
                    ? "bg-primary text-primary-foreground shadow-sm" 
                    : "text-muted-foreground hover:text-foreground hover:bg-background/50"
                }`}
              >
                <Package className="w-4 h-4" />
                Flexi Pack
              </button>
            </div>
          </div>

          {/* Duration-Based Plans */}
          {activeTab === "duration" && (
            <div className="mt-12">
              <div className="text-center mb-8">
                <h2 className="mb-4 bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                  Duration-Based Plans
                </h2>
                <p className="text-muted-foreground">
                  Recurring monthly subscriptions with unlimited access
                </p>
              </div>
              
              <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                {durationPlans.map((plan) => (
                  <Card
                    key={plan.id}
                    className={`relative overflow-hidden transition-all duration-300 hover:scale-105 backdrop-blur-sm ${
                      plan.popular 
                        ? 'border-primary/50 bg-gradient-to-b from-primary/5 to-transparent shadow-2xl shadow-primary/20' 
                        : 'border-border/50 bg-card/30 hover:border-primary/30'
                    } ${hoveredCard === plan.id ? 'shadow-xl shadow-primary/20' : ''}`}
                    onMouseEnter={() => setHoveredCard(plan.id)}
                    onMouseLeave={() => setHoveredCard(null)}
                  >
                    {plan.popular && (
                      <div className="absolute top-0 left-0 right-0">
                        <div className="bg-gradient-to-r from-primary to-purple-600 text-primary-foreground text-center py-2 relative">
                          <span className="relative z-10 flex items-center justify-center gap-2">
                            <Crown className="w-4 h-4" />
                            Most Popular
                          </span>
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse" />
                        </div>
                      </div>
                    )}
                    
                    <CardHeader className={plan.popular ? "pt-14" : ""}>
                      <div className="flex items-center gap-3 mb-4">
                        <div className={`p-3 rounded-lg ${plan.popular ? 'bg-primary/20' : 'bg-muted/50'}`}>
                          {plan.icon}
                        </div>
                        <div>
                          <CardTitle className="flex items-center gap-2">
                            {plan.name}
                          </CardTitle>
                          <CardDescription className="mt-1">
                            {plan.description}
                          </CardDescription>
                        </div>
                      </div>
                      
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                          {formatPrice(plan.price)}
                        </span>
                        <div className="text-sm text-muted-foreground">
                          <span>{plan.duration}</span>
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <ul className="space-y-3">
                        {plan.features.map((feature, index) => (
                          <li key={index} className="flex items-center gap-3">
                            <div className="p-1 rounded-full bg-green-100 dark:bg-green-900/20">
                              <Check className="w-3 h-3 text-green-600 dark:text-green-400" />
                            </div>
                            <span className="text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>

                    <CardFooter>
                      <Button
                      
                        className="w-full relative flex justify-center align-center overflow-hidden group"
                      >
                        <span className="relative z-10 flex items-center gap-2">
                          {plan.id === "standard" && <Zap className="w-4 h-4" />}
                          {plan.id === "premium" && <TrendingUp className="w-4 h-4" />}
                          {plan.buttonText}
                        </span>
                        {plan.popular && (
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                        )}
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Quantity-Based Plans */}
          {activeTab === "quantity" && (
            <div className="mt-12">
              <div className="text-center mb-8">
                <h2 className="mb-4 bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                  Quantity-Based Plans
                </h2>
                <p className="text-muted-foreground">
                  One-time payment for specific learning resources
                </p>
              </div>
              
              <div className="flex justify-center">
                <div className="w-full max-w-md">
                  {quantityPlans.map((plan) => (
                    <Card
                      key={plan.id}
                      className="relative overflow-hidden transition-all duration-300 hover:scale-105 backdrop-blur-sm border-primary/50 bg-gradient-to-b from-primary/5 to-transparent shadow-2xl shadow-primary/20"
                      onMouseEnter={() => setHoveredCard(plan.id)}
                      onMouseLeave={() => setHoveredCard(null)}
                    >
                      <div className="absolute top-0 left-0 right-0">
                        <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white text-center py-2 relative">
                          <span className="relative z-10 flex items-center justify-center gap-2">
                            <Clock className="w-4 h-4" />
                            Limited Time Offer
                          </span>
                        </div>
                      </div>
                      
                      <CardHeader className="pt-14">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="p-3 rounded-lg bg-primary/20">
                            {plan.icon}
                          </div>
                          <div>
                            <CardTitle className="flex items-center gap-2">
                              {plan.name}
                            </CardTitle>
                            <CardDescription className="mt-1">
                              {plan.description}
                            </CardDescription>
                          </div>
                        </div>
                        
                        <div className="flex items-baseline gap-2">
                          <span className="text-4xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                            {formatPrice(plan.price)}
                          </span>
                          <div className="text-sm text-muted-foreground">
                            <span>{plan.type}</span>
                          </div>
                        </div>
                      </CardHeader>

                      <CardContent className="space-y-6">
                        <div>
                          <h4 className="font-medium mb-3 text-primary">Base Features:</h4>
                          <ul className="space-y-2">
                            {plan.features.map((feature, index) => (
                              <li key={index} className="flex items-center gap-3">
                                <div className="p-1 rounded-full bg-green-100 dark:bg-green-900/20">
                                  <Check className="w-3 h-3 text-green-600 dark:text-green-400" />
                                </div>
                                <span className="text-sm">{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="font-medium mb-3 text-primary">Included Quantities:</h4>
                          <ul className="space-y-2">
                            {plan.quantities.map((quantity, index) => (
                              <li key={index} className="flex items-center gap-3">
                                <div className="p-1 rounded-full bg-blue-100 dark:bg-blue-900/20">
                                  <Package className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                                </div>
                                <span className="text-sm font-medium">{quantity}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </CardContent>

                      <CardFooter>
                        <Button
                          className="w-full flex justify-center align-center relative overflow-hidden group"
                        >
                          <span className="relative z-10 flex items-center gap-2">
                            <Zap className="w-4 h-4" />
                            {plan.buttonText}
                          </span>
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Compact FAQ Section */}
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
      </div>
    </div>
  );
}