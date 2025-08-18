"use client"

import { Button } from "../components/ui/Button";
import { Card, CardContent } from "../components/ui/card";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Home,
  BookOpen,
  Bot,
  Sparkles,
  Zap,
  Star
} from "lucide-react";

export default function NotFound() {
  const router = useRouter();

  const quickActions = [
    { id: "home", name: "Home", icon: Home, route: "/" },
    { id: "ai-course", name: "AI Course Creator", icon: Bot, route: "ai-course" },
    { id: "courses", name: "Browse Courses", icon: BookOpen, route: "/" }
  ];

  return (
    <div className="min-h-screen bg-background bg-404-pattern flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Geometric shapes */}
        <div className="geometric-shapes absolute inset-0"></div>
        
        {/* Floating orbs with improved gradients */}
        <div className="absolute top-1/4 left-1/6 w-64 h-64 bg-gradient-to-r from-primary/8 via-primary/4 to-transparent rounded-full blur-3xl animate-slow-pulse"></div>
        <div className="absolute bottom-1/4 right-1/6 w-80 h-80 bg-gradient-to-l from-purple-500/6 via-primary/3 to-transparent rounded-full blur-3xl animate-slow-ping"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-primary/4 via-transparent to-purple-600/3 rounded-full blur-3xl animate-slow-bounce"></div>
        
        {/* Additional decorative elements */}
        <div className="absolute top-1/6 right-1/4 w-32 h-32 bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-2xl animate-slow-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-1/6 left-1/3 w-48 h-48 bg-gradient-to-tr from-purple-400/5 to-primary/8 rounded-full blur-2xl animate-slow-bounce" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 max-w-2xl mx-auto text-center space-y-12">
        {/* Enhanced 404 Illustration */}
        <div className="space-y-8">
          <div className="flex items-center justify-center">
            <div className="relative">
              {/* Large 404 text with enhanced styling */}
              <div className="text-[7rem] md:text-[11rem] lg:text-[13rem] leading-none select-none text-404 tracking-tighter">
                404
              </div>
              
              {/* Enhanced floating decorative elements */}
              <div className="absolute top-4 left-4 w-5 h-5 bg-gradient-to-br from-primary/60 to-purple-500/40 rounded-full animate-slow-bounce shadow-lg shadow-primary/20">
                <div className="w-full h-full bg-gradient-to-br from-white/20 to-transparent rounded-full"></div>
              </div>
              <div className="absolute top-1/3 right-8 w-3 h-3 bg-gradient-to-br from-primary/50 to-purple-600/30 rounded-full animate-slow-pulse shadow-md shadow-primary/30">
                <Sparkles className="w-2 h-2 text-white/80 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
              </div>
              <div className="absolute bottom-8 left-1/4 w-6 h-6 bg-gradient-to-br from-purple-400/40 to-primary/30 rounded-full animate-slow-ping shadow-lg shadow-purple-500/20">
                <Star className="w-3 h-3 text-white/70 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
              </div>
              <div className="absolute top-1/4 left-1/2 w-4 h-4 bg-gradient-to-br from-primary/45 to-purple-500/25 rounded-full animate-slow-bounce shadow-md shadow-primary/25" style={{ animationDelay: '0.5s' }}>
                <Zap className="w-2 h-2 text-white/75 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
              </div>
              
              {/* Enhanced center icon */}
             
            </div>
          </div>

          <div className="space-y-4">
            <h1 className="text-3xl md:text-4xl text-foreground bg-gradient-to-r from-foreground via-primary/80 to-foreground bg-clip-text">
              Page Not Found
            </h1>
            <p className="text-lg text-muted-foreground max-w-md mx-auto">
              The page you're looking for doesn't exist. Let's get you back on track.
            </p>
          </div>
        </div>

        {/* Enhanced Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Card 
                key={action.id}
                className="group hover:shadow-xl transition-all duration-500 hover:scale-105 cursor-pointer bg-card/70 backdrop-blur-md border border-primary/15 hover:border-primary/40 shadow-lg hover:shadow-primary/10"
                onClick={() => router.push(action.route as any)}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6 text-center space-y-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary/15 via-primary/10 to-purple-500/5 rounded-full flex items-center justify-center mx-auto group-hover:from-primary/25 group-hover:via-primary/15 group-hover:to-purple-500/10 transition-all duration-300 shadow-lg group-hover:shadow-xl group-hover:shadow-primary/20">
                    <Icon className="w-6 h-6 text-primary drop-shadow-sm" />
                  </div>
                  <h4 className="text-sm font-medium bg-gradient-to-r from-foreground to-primary/70 bg-clip-text">{action.name}</h4>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Enhanced Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
          <Button 
            onClick={() => router.push("/")}
            className="bg-gradient-to-r from-primary via-primary to-purple-600 hover:from-primary/90 hover:via-primary/90 hover:to-purple-600/90 text-primary-foreground min-w-[140px] shadow-lg hover:shadow-xl hover:shadow-primary/25 transition-all duration-300"
            size="lg"
          >
            <Home className="w-4 h-4 mr-2" />
            Go Home
          </Button>
          
          <Button 
            variant="outline" 
            onClick={() => window.history.back()}
            size="lg"
            className="min-w-[140px] border-primary/30 hover:bg-primary/10 bg-card/50 backdrop-blur-sm shadow-md hover:shadow-lg hover:shadow-primary/10 transition-all duration-300"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go Back
          </Button>
        </div>

        {/* Enhanced Subtle Footer */}
        <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <div className="w-3 h-3 bg-gradient-to-br from-primary/40 to-purple-500/20 rounded-full flex items-center justify-center">
            <Sparkles className="w-2 h-2 text-white/80" />
          </div>
          <span>Error 404 • EduPlatform</span>
        </div>
      </div>
    </div>
  );
}