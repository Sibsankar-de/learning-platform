"use client";

import React, { useState } from "react";
import { Button } from "../../../components/ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../components/ui/card";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  Mail,
  CheckCircle,
  Send
} from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsLoading(false);
    setIsSuccess(true);
  };



  return (
    <div className="max-w-md">
      <Card className="shadow-2xl border-0 bg-card/80 backdrop-blur-sm w-[25em]">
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
                      placeholder="user@example.com"
                      className="pl-10 h-12"
                      value={email}
                      onChange={(e) => setEmail(e)}
                      placeHolderClass="ml-10"
                      required
                    />
                  </div>
                </div>

                <Button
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
                  variant="outline"
                  onClick={() => router.push("/auth/login")}
                  className="h-12 justify-center"
                >
                  Back to Login
                </Button>
                <Button
                  onClick={() => {
                    setIsSuccess(false);
                    setEmail("");
                  }}
                  className="h-12 justify-center"
                >
                  Resend Email
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}