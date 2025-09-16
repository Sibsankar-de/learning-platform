"use client";

import React, { useContext, useEffect, useState } from "react";
import { Button } from "../../../components/ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../components/ui/card";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { useRouter, useSearchParams } from "next/navigation";
import { Mail, Lock, User, CircleUser } from "lucide-react";
import { FaGithub, FaGoogle, FaLinkedin } from "react-icons/fa";
import { useDeviceDetails } from "@/hooks/device-details";
import AuthContext from "@/contexts/authcontext";
import { toast } from "react-toastify";


function page() {
  const router = useRouter();
  // get redirect uri
  const searchParam = useSearchParams();
  const redirectUri = searchParam.get('redirect') || '';

  const [formData, setFormData] = useState<Record<string, any>>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreeToTerms: false,
    rememberMe: false
  });

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // get device details
  const { deviceDetails, deviceId } = useDeviceDetails();


  // handle signup
  const { useSignup, isLoading } = useContext(AuthContext)!;

  const handleSignup = async () => {
    if (!formData.firstName || !formData.lastName) {
      toast.error("First and last names are required.");
      return;
    } else if (!formData.email) {
      toast.error("Email username is required.");
      return;
    } else if (formData.password.length < 8) {
      toast.error("Use 8 or more characters for your password.");
      return;
    } else if (formData.password !== formData.confirmPassword) {
      toast.error("Password and confirm password must be same.");
      return;
    }

    if (!deviceId) return;

    const payLoad = {
      ...formData,
      deviceId,
      deviceDetails
    }

    await useSignup(payLoad, redirectUri);

    return;
  };

  // set the page title
  useEffect(() => {
    document.title = "Signup | Quronest"
  }, []);

  return (
    <Card className="shadow-2xl border-0 bg-card/80 backdrop-blur-sm">
      <CardHeader className="text-center space-y-2">
        <CardTitle className="text-2xl">Create Account</CardTitle>
        <CardDescription>Create your learning path today</CardDescription>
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
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground z-1" />
                <Input
                  placeholder="John"
                  className="pl-10"
                  value={formData.firstName}
                  onChange={(e) => handleInputChange("firstName", e)}
                  placeHolderClass="ml-10"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground z-1" />
                <Input
                  placeholder="Doe"
                  className="pl-10"
                  value={formData.lastName}
                  onChange={(e) => handleInputChange("lastName", e)}
                  placeHolderClass="ml-10"
                  required
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground z-1" />
              <Input
                type="email"
                placeholder="user@example.com"
                className="pl-10"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e)}
                placeHolderClass="ml-10"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground z-1" />
              <Input
                type={"password"}
                placeholder="Enter your password"
                className="pl-10"
                value={formData.password}
                onChange={(e) => handleInputChange("password", e)}
                placeHolderClass="ml-10"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground z-1" />
              <Input
                type={"password"}
                placeholder="Confirm your password"
                className="pl-10"
                value={formData.confirmPassword}
                onChange={(e) => handleInputChange("confirmPassword", e)}
                placeHolderClass="ml-10"
                required
              />
            </div>
          </div>

          {/* Checkboxes */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={formData.agreeToTerms}
                onChange={(e) => handleInputChange("agreeToTerms", e.target.checked)}
                required
                className="h-4 w-4 accent-blue-600 rounded border-gray-300 focus:ring-2 focus:ring-blue-500" />

              <Label htmlFor="agreeToTerms" className="text-sm text-muted-foreground cursor-pointer mb-0">
                I agree to the{" "}
                <span className="text-primary hover:underline cursor-pointer" onClick={() => router.push("/termsandconditions")}>
                  Terms of Service
                </span>{" "}
                and{" "}
                <span className="text-primary hover:underline cursor-pointer" onClick={() => router.push("/privacy-policy")}>
                  Privacy Policy
                </span>
              </Label>
            </div>
          </div>

          <Button
            className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground flex items-center justify-center"
            disabled={isLoading || !formData.agreeToTerms || Object.keys(formData).some((e: string) => formData[e] === "")}
            onClick={handleSignup}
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
              onClick={() => router.push(`/auth/login?redirect=${redirectUri}`)}
            >
              Sign in
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default page