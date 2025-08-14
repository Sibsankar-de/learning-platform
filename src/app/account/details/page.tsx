"use client";

import { useState } from "react";
import { Button } from "../../../components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../components/ui/select";
import { useRouter } from "next/navigation";
import {
  User,
  Phone,
  ArrowLeft,
  CheckCircle,
  Github,
  Linkedin,
  Brain,
  Zap,
  Sparkles,
  Cpu,
  BookMarked,
  GraduationCap,
} from "lucide-react";

interface SocialAuthCompletePageProps {
  provider?: "google" | "github" | "linkedin";
}

export default function SocialAuthCompletePage({ provider = "google" }: SocialAuthCompletePageProps) {
  const router = useRouter();

  const [isLoading, setIsLoading] = useState(false);
  const [selectedCountryCode, setSelectedCountryCode] = useState("us");
  const [formData, setFormData] = useState({
    username: "",
    gender: "",
    phoneNumber: "",
    emailNotifications: true
  });

  const countryCodes = [
    { code: "us", name: "United States", flag: "🇺🇸", dialCode: "+1" },
    { code: "ca", name: "Canada", flag: "🇨🇦", dialCode: "+1" },
    { code: "gb", name: "United Kingdom", flag: "🇬🇧", dialCode: "+44" },
    { code: "au", name: "Australia", flag: "🇦🇺", dialCode: "+61" },
    { code: "de", name: "Germany", flag: "🇩🇪", dialCode: "+49" },
    { code: "fr", name: "France", flag: "🇫🇷", dialCode: "+33" },
    { code: "es", name: "Spain", flag: "🇪🇸", dialCode: "+34" },
    { code: "it", name: "Italy", flag: "🇮🇹", dialCode: "+39" },
    { code: "nl", name: "Netherlands", flag: "🇳🇱", dialCode: "+31" },
    { code: "se", name: "Sweden", flag: "🇸🇪", dialCode: "+46" },
    { code: "no", name: "Norway", flag: "🇳🇴", dialCode: "+47" },
    { code: "dk", name: "Denmark", flag: "🇩🇰", dialCode: "+45" },
    { code: "fi", name: "Finland", flag: "🇫🇮", dialCode: "+358" },
    { code: "jp", name: "Japan", flag: "🇯🇵", dialCode: "+81" },
    { code: "kr", name: "South Korea", flag: "🇰🇷", dialCode: "+82" },
    { code: "cn", name: "China", flag: "🇨🇳", dialCode: "+86" },
    { code: "in", name: "India", flag: "🇮🇳", dialCode: "+91" },
    { code: "sg", name: "Singapore", flag: "🇸🇬", dialCode: "+65" },
    { code: "hk", name: "Hong Kong", flag: "🇭🇰", dialCode: "+852" },
    { code: "nz", name: "New Zealand", flag: "🇳🇿", dialCode: "+64" },
    { code: "br", name: "Brazil", flag: "🇧🇷", dialCode: "+55" },
    { code: "mx", name: "Mexico", flag: "🇲🇽", dialCode: "+52" },
    { code: "ar", name: "Argentina", flag: "🇦🇷", dialCode: "+54" },
    { code: "cl", name: "Chile", flag: "🇨🇱", dialCode: "+56" },
    { code: "za", name: "South Africa", flag: "🇿🇦", dialCode: "+27" }
  ];

  const genderOptions = [
    { value: "male", label: "Male" },
    { value: "female", label: "Female" },
    { value: "non-binary", label: "Non-binary" },
    { value: "prefer-not-to-say", label: "Prefer not to say" },
    { value: "other", label: "Other" }
  ];

  const getProviderIcon = () => {
    switch (provider) {
      case "github":
        return <Github className="w-6 h-6" />;
      case "linkedin":
        return <Linkedin className="w-6 h-6" />;
      default:
        return (
          <svg viewBox="0 0 24 24" className="w-6 h-6">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
        );
    }
  };

  const getProviderName = () => {
    switch (provider) {
      case "github":
        return "GitHub";
      case "linkedin":
        return "LinkedIn";
      default:
        return "Google";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsLoading(false);
    // Navigate to home page after successful completion
    router.push("/");
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="min-h-screen bg-background bg-grid-pattern relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/20 rounded-full animate-slow-pulse" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-secondary/20 rounded-full animate-slow-pulse" style={{ animationDelay: "2s" }} />

        {/* Floating icons */}
        <div className="absolute top-1/4 left-1/4 text-primary/30 animate-slow-bounce">
          <Brain className="w-8 h-8" />
        </div>
        <div className="absolute top-1/3 right-1/4 text-primary/30 animate-slow-bounce" style={{ animationDelay: "1s" }}>
          <Zap className="w-6 h-6" />
        </div>
        <div className="absolute bottom-1/3 left-1/3 text-primary/30 animate-slow-bounce" style={{ animationDelay: "2s" }}>
          <Sparkles className="w-7 h-7" />
        </div>
        <div className="absolute bottom-1/4 right-1/3 text-primary/30 animate-slow-bounce" style={{ animationDelay: "3s" }}>
          <Cpu className="w-8 h-8" />
        </div>
        <div className="absolute top-1/2 left-1/6 text-primary/30 animate-slow-bounce" style={{ animationDelay: "4s" }}>
          <BookMarked className="w-6 h-6" />
        </div>
        <div className="absolute top-2/3 right-1/6 text-primary/30 animate-slow-bounce" style={{ animationDelay: "5s" }}>
          <GraduationCap className="w-8 h-8" />
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md">

          {/* Main card */}
          <Card className="bg-card/80 backdrop-blur-xl border-border/50 shadow-2xl">
            <CardHeader className="text-center space-y-4">
              <div className="flex items-center justify-center space-x-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-primary" />
                </div>
                <div className="p-2 bg-muted/50 rounded-lg">
                  {getProviderIcon()}
                </div>
              </div>
              <div>
                <CardTitle className="text-2xl text-foreground">
                  Complete Your Profile
                </CardTitle>
                <p className="text-muted-foreground mt-2">
                  Successfully authenticated with {getProviderName()}. Please provide additional information to complete your account setup.
                </p>
              </div>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Username */}
                <div className="space-y-2">
                  <Label htmlFor="username" className="text-foreground">
                    Username
                  </Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      id="username"
                      type="text"
                      placeholder="Enter your username"
                      value={formData.username}
                      onChange={(e) => handleInputChange("username", e)}
                      className="pl-10 h-12 bg-input-background border-border focus:border-primary"
                      required
                    />
                  </div>
                </div>

                {/* Gender */}
                <div className="space-y-2">
                  <Label htmlFor="gender" className="text-foreground">
                    Gender
                  </Label>
                  <Select value={formData.gender} onValueChange={(value) => handleInputChange("gender", value)}>
                    <SelectTrigger className="h-12 bg-input-background border-border focus:border-primary">
                      <SelectValue placeholder="Select your gender" />
                    </SelectTrigger>
                    <SelectContent>
                      {genderOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Phone Number */}
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-foreground">
                    Phone Number
                  </Label>
                  <div className="flex gap-2">
                    <Select value={selectedCountryCode} onValueChange={setSelectedCountryCode}>
                      <SelectTrigger className="w-32 h-12 bg-input-background border-border focus:border-primary">
                        <SelectValue>
                          {(() => {
                            const selectedCountry = countryCodes.find(c => c.code === selectedCountryCode);
                            return selectedCountry ? (
                              <div className="flex items-center gap-2">
                                <span className="text-base">{selectedCountry.flag}</span>
                                <span className="text-sm">{selectedCountry.dialCode}</span>
                              </div>
                            ) : null;
                          })()}
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        {countryCodes.map((country) => (
                          <SelectItem key={country.code} value={country.code}>
                            <div className="flex items-center gap-3">
                              <span className="text-base">{country.flag}</span>
                              <span className="text-sm">{country.dialCode}</span>
                              <span className="text-sm text-muted-foreground">{country.name}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <div className="relative flex-1">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="(555) 123-4567"
                        value={formData.phoneNumber}
                        onChange={(e) => handleInputChange("phoneNumber", e)}
                        className="pl-10 h-12 bg-input-background border-border focus:border-primary"
                        required
                      />
                    </div>
                  </div>
                </div>
                {/* Email notification */}
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="emailNotifications"
                      checked={formData.emailNotifications}
                      onChange={(e) => handleInputChange("emailNotifications", e.target.checked)}
                      className="w-4 h-4 accent-indigo-500 border-gray-300 rounded cursor-pointer focus:ring-2 focus:ring-indigo-500"
                    />
                    <label
                      htmlFor="emailNotifications"
                      className="text-foreground cursor-pointer flex items-center space-x-2"
                    >
                      <span>Receive email notifications for more updates</span>
                    </label>
                  </div>
                  <p className="text-sm text-muted-foreground ml-6">
                    Get notified about new courses, assignments, and important platform updates.
                    You can change this setting anytime in your preferences.
                  </p>
                </div>

                {/* Submit button */}
                <Button
                  className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground"
                  disabled={isLoading || !formData.username || !formData.gender || !formData.phoneNumber}
                >
                  {isLoading ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                      <span>Completing Setup...</span>
                    </div>
                  ) : (
                    "Complete Account Setup"
                  )}
                </Button>
              </form>

              {/* Provider indication */}
              <div className="mt-6 pt-6 border-t border-border/50">
                <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
                  <span>Authenticated via</span>
                  {getProviderIcon()}
                  <span>{getProviderName()}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}