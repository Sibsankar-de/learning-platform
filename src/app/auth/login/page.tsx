"use client";

import React, { useState } from "react";
import { Button } from "../../../components/ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../components/ui/card";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  Eye,
  EyeOff,
  ArrowLeft,
  Mail,
  Lock,
} from "lucide-react";
import { FaGithub, FaGoogle, FaLinkedin } from "react-icons/fa";

function page() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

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
  return (
    <React.Fragment>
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
          <CardTitle className="text-2xl">Create Account</CardTitle>
          <CardDescription>Join thousands of learners worldwide</CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Social Login Buttons - Icons Only */}
          <div className="grid grid-cols-3 gap-3">
            <Button
              variant="outline"
              className="bg-transparent justify-center hover:border-fuchsia-500 transition-all  border border-gray-700"
              // onClick={() => handleSocialAuth("google")}
              disabled={isLoading}
            >
              <FaGoogle className="w-5 h-5" />
              Google
            </Button>

            <Button
              variant="outline"
              className="h-12 bg-transparent justify-center hover:border-fuchsia-500 transition-all  border-gray-700"
              // onClick={() => handleSocialAuth("github")}
              disabled={isLoading}
            >
              <FaGithub className="w-5 h-5" />
              Github
            </Button>

            <Button
              variant="outline"
              className="h-12 bg-transparent justify-center hover:border-fuchsia-500 transition-all  border-gray-700"
              // onClick={() => handleSocialAuth("linkedin")}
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
          <form className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="user@example.com"
                  className="pl-10 h-12"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  required
                />
              </div>
            </div>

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
                  className="absolute right-0 top-0 h-12 px-3"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </Button>
              </div>
            </div>

            {/* Checkboxes */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="rememberMe"
                  checked={formData.rememberMe}
                  onChange={(e) => handleInputChange("rememberMe", e.target.checked)}
                  className="h-4 w-4 accent-blue-600 rounded border-gray-300 focus:ring-2 focus:ring-blue-500" />

                <Label htmlFor="rememberMe" className="text-sm text-muted-foreground cursor-pointer">
                  Remember me for 30 days
                </Label>
              </div>
            </div>

            <Button
              className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground flex items-center justify-center"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                  Signing in...
                </div>
              ) : "Sign In"
              }
            </Button>
          </form>

          {/* Forgot Password / Switch Mode */}
          <div className="text-center space-y-3 flex flex-col items-center">
            <Button
              variant="link"
              onClick={() => router.push("/account/reset-password")}
              className="text-primary hover:underline p-0 h-auto"
            >
              Forgot your password?
            </Button>

            <div className="text-sm text-muted-foreground flex items-center justify-center space-x-1">
              Don't have an account? {" "}
              <Button
                variant="link"
                className="text-primary hover:underline p-0 h-auto text-sm"
                onClick={() => router.push('/auth/signup')}
              >
                Sign up
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Footer */}
      <div className="text-center mt-8 text-xs text-muted-foreground">
        <p>© 2025 AILearning . All rights reserved.</p>
      </div>
    </React.Fragment>
  )
}

export default page