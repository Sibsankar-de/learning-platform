"use client";

import { useState } from "react";
import { Button } from "../../../components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { useRouter, useSearchParams } from "next/navigation";
import {
  User,
  Phone,
  CheckCircle,
  Github,
  Linkedin,
} from "lucide-react";
import { CountryCodeSelector, getDialCodeAndCountryName } from "@/components/countryCodeSelector";
import { GenderSelector } from "@/components/genderSelector";
import axios from "axios";
import { useDeviceDetails } from "@/hooks/device-details";
import { toast } from "react-toastify";


export default function SocialAuthCompletePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const provider = searchParams.get('authBy');
  const redirectUri = searchParams.get('ridirect') || '';

  // get country details
  const { countryDetails } = useDeviceDetails();

  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<Record<string, any>>({
    userName: "",
    gender: "",
    countryCode: "IN",
    phoneNumber: "",
    emailNotifications: true
  });


  // provider icons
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

  // provider names
  const getProviderName = () => {
    switch (provider) {
      case "github":
        return "GitHub";
      case "linkedin":
        return "LinkedIn";
      case "google":
        return "Google";
      default:
        return "Email";
    }
  };

  // submit handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.userName) {
      toast.error("Username is required");
      return;
    } else if (!formData.gender || !formData.countryCode || !formData.phoneNumber) {
      toast.error("All fields are required");
      return;
    } else if (formData.phoneNumber.length !== 10) {
      toast.error("Phone number must contain 10 digits");
      return;
    }


    // Simulate API call
    try {
      setIsLoading(true);
      const payLoad = {
        ...formData,
        dialCode: getDialCodeAndCountryName(formData.countryCode).dialCode,
        countryName: getDialCodeAndCountryName(formData.countryCode).dialCode
      };
      await axios.patch('/api/user/add-details', payLoad)
        .then(res => {
          window.location.href = `${window.location.origin}/${redirectUri}`;
        })
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const status = error.response?.status as number;
        if (status >= 400 && status < 500) toast.error(error.response?.data.message);
      } else {
        toast.error("Account completion failed! Please try again");
      }
    }

    setIsLoading(false);
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="max-w-md">
      <Card className="bg-card/80 backdrop-blur-xl border-border/50 shadow-2xl">
        <CardHeader className="text-center space-y-4">
          <div className="flex items-center justify-center space-x-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <CheckCircle className="w-6 h-6 text-primary" />
            </div>
            {provider !== 'email' && <div className="p-2 bg-muted/50 rounded-lg">
              {getProviderIcon()}
            </div>}
          </div>
          <div>
            <CardTitle className="text-2xl text-foreground">Complete Your Profile</CardTitle>
            <p className="text-muted-foreground mt-2 text-sm">
              Successfully authenticated with {getProviderName()}. Please provide additional information to complete your account setup.
            </p>
          </div>
        </CardHeader>

        <CardContent>
          <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
            {/* Username */}
            <div className="space-y-2">
              <Label htmlFor="username" className="text-foreground">Username</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4 z-2" />
                <Input
                  id="username"
                  type="text"
                  placeholder="Enter your username"
                  value={formData.userName}
                  onChange={(e) => handleInputChange("userName", e)}
                  className="pl-10"
                  placeHolderClass="ml-10"
                  required
                />
              </div>
            </div>

            {/* Gender */}
            <div className="space-y-2">
              <Label htmlFor="gender" className="text-foreground">Gender</Label>
              <GenderSelector gender={formData.gender} onChange={(e) => handleInputChange("gender", e)} className="!h-12" />
            </div>

            {/* Phone Number */}
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-foreground">Phone Number</Label>
              <div className="flex gap-2">
                <CountryCodeSelector countryCode={formData.countryCode} onChange={(e) => handleInputChange("countryCode", e)} className="!h-12" />
                <div className="relative flex-1">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4 z-2" />
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="(555) 123-4567"
                    value={formData.phoneNumber}
                    onChange={(e) => handleInputChange("phoneNumber", e)}
                    className="pl-10"
                    placeHolderClass="ml-10"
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
                <label htmlFor="emailNotifications" className="text-foreground cursor-pointer flex items-center space-x-2">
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
              className="w-full h-12 justify-center"
              variant="primary"
              disabled={isLoading || Object.keys(formData).some((e: string) => formData[e] === "")}
              onClick={handleSubmit}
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
          {provider !== 'email' && <div className="mt-6 pt-6 border-t border-border/50">
            <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
              <span>Authenticated via</span>
              {getProviderIcon()}
              <span>{getProviderName()}</span>
            </div>
          </div>}
        </CardContent>
      </Card>
    </div>
  );
}