import { PreAuthRoute } from "@/components/RouteMiddlewares";
import {
  Brain,
  Zap,
  Sparkles,
  Cpu,
  BookMarked,
  GraduationCap
} from "lucide-react";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <PreAuthRoute>
      <div className="min-h-[calc(100vh-63px)] bg-gradient-to-r from-primary/15 via-background to-background flex">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>

        {/* Left Section - AI Learning Animation (Hidden on mobile) */}
        <div className="hidden lg:flex lg:w-1/2 z-10 p-12 flex-col items-center">
          <div className="max-w-md text-center space-y-8 sticky top-[20%]">
            {/* Animated AI Brain Icon */}
            <div className="relative">
              <div className="flex items-center justify-center w-32 h-32 mx-auto mb-8">
                <div className="absolute inset-0 bg-primary/10 rounded-full animate-slow-pulse"></div>
                <div className="absolute inset-4 bg-primary/15 rounded-full animate-slow-ping"></div>
                <div className="relative flex items-center justify-center w-20 h-20 bg-primary rounded-full">
                  <Brain className="w-10 h-10 text-primary-foreground" />
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -left-4 w-8 h-8 bg-primary/25 rounded-full flex items-center justify-center animate-slow-bounce">
                <Sparkles className="w-4 h-4 text-primary" />
              </div>
              <div className="absolute -top-2 -right-6 w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center animate-slow-bounce" style={{ animationDelay: '1s' }}>
                <Zap className="w-3 h-3 text-primary" />
              </div>
              <div className="absolute -bottom-2 -left-6 w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center animate-slow-bounce" style={{ animationDelay: '2s' }}>
                <Cpu className="w-3 h-3 text-primary" />
              </div>
              <div className="absolute -bottom-4 -right-4 w-8 h-8 bg-primary/25 rounded-full flex items-center justify-center animate-slow-bounce" style={{ animationDelay: '3s' }}>
                <BookMarked className="w-4 h-4 text-primary" />
              </div>
            </div>

            <div className="space-y-6">
              <h1 className="text-4xl text-foreground/90">
                Quronest
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Experience the future of education with personalized learning paths, intelligent assessments, and adaptive content delivery.
              </p>

              {/* Feature Cards */}
              <div className="grid grid-cols-1 gap-4 mt-8">
                <div className="bg-card/10 backdrop-blur-sm rounded-lg p-4 border border-primary/15">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                      <GraduationCap className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-sm text-foreground/80 text-start">Smart Learning</h3>
                      <p className="text-xs text-muted-foreground">Adaptive content for every learner</p>
                    </div>
                  </div>
                </div>

                <div className="bg-card/10 backdrop-blur-sm rounded-lg p-4 border border-primary/15">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                      <Brain className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-sm text-foreground/80 text-start">AI Insights</h3>
                      <p className="text-xs text-muted-foreground">Personalized learning analytics</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section - Auth Form */}
        <div className="w-full lg:w-1/2 flex flex-col items-center justify-center p-4 lg:p-12 relative z-10 bg-gradient-to-l from-background via-background to-transparent">
          <div className="w-full max-w-md"></div>
          {children}
        </div>
      </div>
    </PreAuthRoute>
  );
};

export default Layout;
