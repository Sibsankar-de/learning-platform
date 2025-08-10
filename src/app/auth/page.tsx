"use client";
import { useState } from "react";
import { Button } from "../../components/ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { useRouter } from "next/navigation";
import { 
  BookOpen, 
  Eye, 
  EyeOff, 
  ArrowLeft,
  Mail,
  Lock,
  User,
  Phone,
  Brain,
  Zap,
  Sparkles,
  Cpu,
  BookMarked,
  GraduationCap
} from "lucide-react";
import { FaGithub, FaGoogle, FaLinkedin } from "react-icons/fa";

interface AuthPageProps {
  mode?: "login" | "signup";
}

export default function AuthPage({ mode = "login" }: AuthPageProps) {
  const [authMode, setAuthMode] = useState(mode);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

    const handleClick = () => {
    if (authMode === "login") {
      router.push("/auth/signup");
    } else {
      router.push("/auth/login");
    }
  };

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    agreeToTerms: false,
    rememberMe: false
  });

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsLoading(false);
    
    // Navigate to home page after successful authentication
    router.push("/");
  };

  const handleSocialAuth = async (provider: string) => {
    setIsLoading(true);
    
    // Simulate social auth
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsLoading(false);
    router.push("/"); // Redirect to home after social auth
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
              AI-Powered Learning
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
                    <h3 className="text-sm text-foreground/80">Smart Learning</h3>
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
                    <h3 className="text-sm text-foreground/80">AI Insights</h3>
                    <p className="text-xs text-muted-foreground">Personalized learning analytics</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Section - Auth Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-4 lg:p-12 relative z-10 bg-gradient-to-l from-background via-background to-transparent">
        <div className="w-full max-w-md">
          {/* Back to Home Button */}
          <Button
            variant="none"
            onClick={() => router.push("/")}
            className="mb-6 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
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
              <CardTitle className="text-2xl">
                {authMode === "login" ? "Welcome Back" : "Create Account"}
              </CardTitle>
              <CardDescription>
                {authMode === "login" 
                  ? "Sign in to continue your learning journey" 
                  : "Join thousands of learners worldwide"
                }
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* Social Login Buttons - Icons Only */}
              <div className="grid grid-cols-3 gap-3">
                <Button
                  type="button"
                  variant="outline"
                  className=" bg-transparent hover:border-fuchsia-500 hover:font-bold transition-all  border border-gray-700"
                  onClick={() => handleSocialAuth("google")}
                  disabled={isLoading}
                >
                  <FaGoogle className="w-5 h-5" />
                  Google
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  className="h-12 bg-transparent hover:border-fuchsia-500 hover:font-bold transition-all  border-gray-700"
                  onClick={() => handleSocialAuth("github")}
                  disabled={isLoading}
                >
                  <FaGithub className="w-5 h-5" />
                  Github
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  className="h-12 bg-transparent hover:border-fuchsia-500 hover:font-bold transition-all  border-gray-700"
                  onClick={() => handleSocialAuth("linkedin")}
                  disabled={isLoading}
                >
                  <FaLinkedin className="w-5 h-5 " />
                  Linkedin
                </Button>
              </div>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
             <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">
                    Or continue with email
                  </span>
                </div>
              </div>

              {/* Email/Password Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {authMode === "signup" && (
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="firstName"
                          placeholder="John"
                          className="pl-10 h-12"
                          value={formData.firstName}
                          onChange={(e) => handleInputChange("firstName", e.target.value)}
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="lastName"
                          placeholder="Doe"
                          className="pl-10 h-12"
                          value={formData.lastName}
                          onChange={(e) => handleInputChange("lastName", e.target.value)}
                          required
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="arka@example.com"
                      className="pl-10 h-12"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      required
                    />
                  </div>
                </div>

                {authMode === "signup" && (
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+1 (555) 123-4567"
                        className="pl-10 h-12"
                        value={formData.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      className="pl-10 pr-10 h-12"
                      value={formData.password}
                      onChange={(e) => handleInputChange("password", e.target.value)}
                      required
                    />
                    <Button
                      variant="none"
                      size="icon"
                      className="absolute right-0 top-0 h-12 px-3"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </Button>
                  </div>
                </div>

                {authMode === "signup" && (
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Confirm Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Confirm your password"
                        className="pl-10 pr-10 h-12"
                        value={formData.confirmPassword}
                        onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                        required
                      />
                      <Button
                        variant="none"
                        size="icon"
                        className="absolute right-0 top-0 h-12 px-3"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      >
                        {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </Button>
                    </div>
                  </div>
                )}

                {/* Checkboxes */}
                <div className="space-y-3">
                  {authMode === "login" && (
                    <div className="flex items-center space-x-2">
                      <input
                         type="checkbox"
                        id="rememberMe"
                        checked={formData.rememberMe}
                        onChange={(e) => handleInputChange("rememberMe", e.target.checked)}
                        className="h-4 w-4 accent-blue-600 rounded border-gray-300 focus:ring-2 focus:ring-blue-500"/>

                      <Label htmlFor="rememberMe" className="text-sm text-muted-foreground cursor-pointer">
                        Remember me for 30 days
                      </Label>
                    </div>
                  )}

                  {authMode === "signup" && (
                    <div className="flex items-center space-x-2">
                    <input
                        type="checkbox"
                        id="agreeToTerms"
                        checked={formData.agreeToTerms}
                        onChange={(e) => handleInputChange("agreeToTerms", e.target.checked)}
                        required
                        className="h-4 w-4 accent-blue-600 rounded border-gray-300 focus:ring-2 focus:ring-blue-500"/>

                      <Label htmlFor="agreeToTerms" className="text-sm text-muted-foreground cursor-pointer">
                        I agree to the{" "}
                        <span className="text-primary hover:underline cursor-pointer" >
                          Terms of Service
                        </span>{" "}
                        and{" "}
                        <span className="text-primary hover:underline cursor-pointer">
                          Privacy Policy
                        </span>
                      </Label>
                    </div>
                  )}
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground flex items-center justify-center"
                  disabled={isLoading || (authMode === "signup" && !formData.agreeToTerms)}
                >
                  {isLoading ? (
                    <div className="flex items-center">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                      {authMode === "login" ? "Signing in..." : "Creating account..."}
                    </div>
                  ) : (
                    authMode === "login" ? "Sign In" : "Create Account"
                  )}
                </Button>
              </form>

              {/* Forgot Password / Switch Mode */}
              <div className="text-center space-y-3 flex flex-col items-center">
                {authMode === "login" && (
                  <Button
                    type="button"
                    variant="link"
                    onClick={() => router.push("/auth/forgotpassword")}
                    className="text-primary hover:underline p-0 h-auto"
                  >
                    Forgot your password?
                  </Button>
                )}

                <div className="text-sm text-muted-foreground flex items-center justify-center space-x-1">
                {authMode === "login"
                ? "Don't have an account?" : "Already have an account?"}{" "}
                     <Button
                     type="button"
                     variant="link"
                     className="text-primary hover:underline p-0 h-auto text-sm"
                     onClick={handleClick}>
        {authMode === "login" ? "Sign up" : "Sign in"}
      </Button>
    </div>
              </div>
            </CardContent>
          </Card>

          {/* Footer */}
          <div className="text-center mt-8 text-xs text-muted-foreground">
            <p>© 2025 AILearning . All rights reserved.</p>
          </div>
        </div>
      </div>
    </div>
  );
}