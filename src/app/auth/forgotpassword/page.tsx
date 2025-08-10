"use client";

import { useState } from "react";
import { Button } from "../../../components/ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../components/ui/card";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { useRouter } from "next/navigation";
import { 
  BookOpen, 
  ArrowLeft,
  Mail,
  Brain,
  Zap,
  Sparkles,
  Cpu,
  BookMarked,
  GraduationCap,
  CheckCircle,
  Send
} from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const router= useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsLoading(false);
    setIsSuccess(true);
  };



  return (
    <div className="min-h-screen bg-gradient-to-r from-primary/15 via-background to-background flex">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      {/* Left Section - AI Learning Animation (Hidden on mobile) */}
      <div className="hidden lg:flex lg:w-1/2 relative z-10 p-12 flex-col justify-center items-center">
        <div className="max-w-md text-center space-y-8">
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
              Secure Account Recovery
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Don't worry! Password recovery is quick and secure. We'll help you get back to your personalized learning journey.
            </p>
            
            {/* Feature Cards */}
            <div className="grid grid-cols-1 gap-4 mt-8">
              <div className="bg-card/10 backdrop-blur-sm rounded-lg p-4 border border-primary/15">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                    <Mail className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-sm text-foreground/80">Secure Email</h3>
                    <p className="text-xs text-muted-foreground">Protected password reset link</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-card/10 backdrop-blur-sm rounded-lg p-4 border border-primary/15">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                    <GraduationCap className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-sm text-foreground/80">Quick Access</h3>
                    <p className="text-xs text-muted-foreground">Resume learning in minutes</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Section - Forgot Password Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-4 lg:p-12 relative z-10 bg-gradient-to-l from-background via-background to-transparent">
        <div className="w-full max-w-md">
          {/* Back to Login Button */}
          <Button
            variant="none"
            onClick={()=> router.push("/auth/login")}
            className="mb-6 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Login
          </Button>

          {/* Logo and Brand */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-12 h-12 bg-primary rounded-2xl shadow-lg">
                <BookOpen className="w-7 h-7 text-primary-foreground" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl text-foreground">EduPlatform</span>
                <span className="text-sm text-muted-foreground">Teaching Excellence</span>
              </div>
            </div>
          </div>

          <Card className="shadow-2xl border-0 bg-card/80 backdrop-blur-sm">
            <CardHeader className="text-center space-y-2">
              <CardTitle className="text-2xl flex items-center justify-center space-x-2">
                {!isSuccess ? (
                  <>
                    <Mail className="w-6 h-6 text-primary" />
                    <span>Reset Password</span>
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-6 h-6 text-green-500" />
                    <span>Email Sent</span>
                  </>
                )}
              </CardTitle>
              <CardDescription>
                {!isSuccess 
                  ? "Enter your email address and we'll send you a link to reset your password"
                  : "Check your email for password reset instructions"
                }
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              {!isSuccess ? (
                <>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="email"
                          type="email"
                          placeholder="arka@example.com"
                          className="pl-10 h-12"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <Button
                      type="submit"
                      className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground flex items-center justify-center"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <div className="flex items-center">
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                          Sending Reset Link...
                        </div>
                      ) : (
                        <div className="flex items-center">
                          <Send className="w-4 h-4 mr-2" />
                          Send Reset Link
                        </div>
                      )}
                    </Button>
                  </form>

                  <div className="text-center">
                    <p className="text-sm text-muted-foreground flex items-center justify-center ">
                      Remember your password?{" "}
                      <Button
                        type="button"
                        variant="link"
                        className="text-primary hover:underline p-0 h-auto text-sm"
                        onClick={()=> router.push("/auth/login")}
                      >
                        Sign in
                      </Button>
                    </p>
                  </div>
                </>
              ) : (
                <div className="space-y-6">
                  <div className="text-center space-y-4">
                    <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle className="w-8 h-8 text-green-500" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg text-foreground">Check Your Email</h3>
                      <p className="text-sm text-muted-foreground">
                        We've sent password reset instructions to:
                      </p>
                      <p className="text-sm text-foreground bg-muted px-3 py-2 rounded-lg">
                        {email}
                      </p>
                    </div>
                  </div>

                  <div className="bg-muted/50 border border-border rounded-lg p-4">
                    <h4 className="text-sm text-foreground mb-2">What's next?</h4>
                    <ul className="text-xs text-muted-foreground space-y-1">
                      <li>• Check your email inbox (and spam folder)</li>
                      <li>• Click the reset link within 15 minutes</li>
                      <li>• Create a new secure password</li>
                      <li>• Sign in with your new password</li>
                    </ul>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => router.push("/auth/login")}
                      className="h-12"
                    >
                      Back to Login
                    </Button>
                    <Button
                      type="button"
                      onClick={() => {
                        setIsSuccess(false);
                        setEmail("");
                      }}
                      className="h-12"
                    >
                      Resend Email
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Footer */}
          <div className="text-center mt-8 text-xs text-muted-foreground">
            <p>© 2024 EduPlatform. All rights reserved.</p>
          </div>
        </div>
      </div>
    </div>
  );
}