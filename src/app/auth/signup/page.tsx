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
  Mail,
  Lock,
  User,
  Phone,
  CircleUser,
} from "lucide-react";
import { FaGithub, FaGoogle, FaLinkedin } from "react-icons/fa";
import { CountryCodeSelector } from "@/components/countryCodeSelector";
import SocialAuthCompletePage from "../../account/details/page";


function page() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    userName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    agreeToTerms: false,
    rememberMe: false,
    countryCode: "IN" // by default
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
              className=" bg-transparent justify-center hover:border-fuchsia-500 transition-all  border border-gray-700"
              // onClick={() => handleSocialAuth("google")}
              // onClick={() => SocialAuthCompletePage({provider: "google"})}
              disabled={isLoading}
            >
              <FaGoogle className="w-5 h-5" />
              Google
            </Button>

            <Button
              variant="outline"
              className="h-12 bg-transparent justify-center hover:border-fuchsia-500 transition-all  border-gray-700"
              // onClick={() => handleSocialAuth("github")}
              // onClick={() => SocialAuthCompletePage({provider: "github"})}
              disabled={isLoading}
            >
              <FaGithub className="w-5 h-5" />
              Github
            </Button>

            <Button
              variant="outline"
              className="h-12 bg-transparent justify-center hover:border-fuchsia-500 transition-all  border-gray-700"
              // onClick={() => handleSocialAuth("linkedin")}
              // onClick={() => SocialAuthCompletePage({provider: "linkedin"})}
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
              <span className="bg-card px-2 text-muted-foreground">Or continue with email</span>
            </div>
          </div>

          {/* Email/Password Form */}
          <form className="space-y-4">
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

            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <div className="relative">
                <CircleUser className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="username"
                  type="text"
                  placeholder="jhon910"
                  className="pl-10 h-12"
                  value={formData.userName}
                  onChange={(e) => handleInputChange("userName", e.target.value)}
                  required
                />
              </div>
            </div>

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
              <Label htmlFor="phone">Phone Number</Label>
              <div className="flex items-center gap-2">
                <CountryCodeSelector className="!h-12" countryCode={formData.countryCode} onChange={e => setFormData({ ...formData, countryCode: e })} />
                <div className="relative w-full">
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
                  className="absolute right-0 top-0 h-12 px-3"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </Button>
              </div>
            </div>

            {/* Checkboxes */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="agreeToTerms"
                  checked={formData.agreeToTerms}
                  onChange={(e) => handleInputChange("agreeToTerms", e.target.checked)}
                  required
                  className="h-4 w-4 accent-blue-600 rounded border-gray-300 focus:ring-2 focus:ring-blue-500" />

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
            </div>

            <Button
              className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground flex items-center justify-center"
              disabled={isLoading || !formData.agreeToTerms}
            >
              {isLoading ? (
                <div className="flex items-center">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                  Creating account...
                </div>
              ) : "Create Account"
              }
            </Button>
          </form>

          {/* Forgot Password / Switch Mode */}
          <div className="text-center space-y-3 flex flex-col items-center">
            <div className="text-sm text-muted-foreground flex items-center justify-center space-x-1">
              Already have an account?{" "}
              <Button
                variant="link"
                className="text-primary hover:underline p-0 h-auto text-sm"
                onClick={() => router.push('/auth/login')}
              >
                Sign in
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