"use client"

import { Button } from "../../components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";

import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Shield,
  Eye,
  Lock,
  Database,
  UserCheck,
  Bell,
  Globe,
  Mail,
  Calendar,
  FileText,
  AlertCircle,
  CheckCircle,
  Info,
  Clock
} from "lucide-react";

export default function PrivacyPolicyPage() {
 const router = useRouter();

  const handleContactPrivacyTeam = () => {
    const subject = "Privacy Policy Inquiry - EduPlatform";
    const body = "Hello Privacy Team,\n\nI have a question regarding your Privacy Policy:\n\n[Please describe your question or concern here]\n\nThank you for your time.\n\nBest regards,";
    const mailtoUrl = `mailto:privacy@eduplatform.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Try to open email client
    window.location.href = mailtoUrl;
  };

  const handleDownloadPDF = () => {
    // Create a comprehensive PDF content with proper formatting
    const pdfContent = `
EDUPLATFORM PRIVACY POLICY
===========================

Last Updated: January 15, 2024
Effective Date: January 1, 2024

TABLE OF CONTENTS
-----------------
1. Information We Collect
2. How We Use Your Information
3. Data Protection & Security
4. Information Sharing
5. Your Rights & Controls
6. Cookies & Tracking

---

1. INFORMATION WE COLLECT
========================

Personal Information:
• Personal information you provide when creating an account (name, email, profile picture)
• Learning progress and course completion data to track your educational journey
• Device information and usage analytics to improve our platform performance
• Communication preferences and notification settings you choose

2. HOW WE USE YOUR INFORMATION
=============================

We use your information to:
• Provide personalized learning experiences and course recommendations
• Track your progress and maintain learning statistics and achievements
• Send important updates about courses, platform features, and account security
• Improve our educational content and platform functionality based on usage patterns

3. DATA PROTECTION & SECURITY
=============================

Security Measures:
• Industry-standard encryption for all data transmission and storage
• Regular security audits and vulnerability assessments of our systems
• Strict access controls limiting who can view your personal information
• Automated backup systems to prevent data loss and ensure continuity

4. INFORMATION SHARING
=====================

Our Policies:
• We never sell your personal information to third parties or advertisers
• Course instructors may see your progress in their specific courses only
• Anonymous, aggregated data may be used for educational research purposes
• Legal authorities may request information only when required by law

5. YOUR RIGHTS & CONTROLS
========================

You Have the Right To:
• Access and download all your personal data at any time through settings
• Delete your account and all associated data with our account deletion tool
• Update or correct your personal information whenever needed
• Opt out of non-essential communications while keeping important security alerts

6. COOKIES & TRACKING
====================

Cookie Usage:
• Essential cookies for login sessions and platform functionality
• Analytics cookies to understand how users interact with our platform
• Preference cookies to remember your settings and customizations
• You can manage cookie preferences through your browser settings

---

CONTACT INFORMATION
==================

Privacy Team: privacy@eduplatform.com
General Support: hello@eduplatform.com
Phone: +1 (555) 123-4567

This policy may be updated periodically. We will notify you of significant changes
via email or platform notifications.

© 2024 EduPlatform. All rights reserved.
Teaching Excellence | San Francisco, CA 94102
    `;

    // Create a blob and download link
    const blob = new Blob([pdfContent], { type: 'text/plain;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Privacy-Policy.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);

    // Show a brief success message using browser alert
    setTimeout(() => {
      alert('Privacy Policy document has been downloaded successfully!');
    }, 100);
  };

  const sections = [
    {
      id: "information-collection",
      title: "Information We Collect",
      icon: Database,
      content: [
        "Personal information you provide when creating an account (name, email, profile picture)",
        "Learning progress and course completion data to track your educational journey",
        "Device information and usage analytics to improve our platform performance",
        "Communication preferences and notification settings you choose"
      ]
    },
    {
      id: "information-use",
      title: "How We Use Your Information",
      icon: UserCheck,
      content: [
        "Provide personalized learning experiences and course recommendations",
        "Track your progress and maintain learning statistics and achievements",
        "Send important updates about courses, platform features, and account security",
        "Improve our educational content and platform functionality based on usage patterns"
      ]
    },
    {
      id: "data-protection",
      title: "Data Protection & Security",
      icon: Lock,
      content: [
        "Industry-standard encryption for all data transmission and storage",
        "Regular security audits and vulnerability assessments of our systems",
        "Strict access controls limiting who can view your personal information",
        "Automated backup systems to prevent data loss and ensure continuity"
      ]
    },
    {
      id: "sharing-disclosure",
      title: "Information Sharing",
      icon: Globe,
      content: [
        "We never sell your personal information to third parties or advertisers",
        "Course instructors may see your progress in their specific courses only",
        "Anonymous, aggregated data may be used for educational research purposes",
        "Legal authorities may request information only when required by law"
      ]
    },
    {
      id: "user-rights",
      title: "Your Rights & Controls",
      icon: Shield,
      content: [
        "Access and download all your personal data at any time through settings",
        "Delete your account and all associated data with our account deletion tool",
        "Update or correct your personal information whenever needed",
        "Opt out of non-essential communications while keeping important security alerts"
      ]
    },
    {
      id: "cookies-tracking",
      title: "Cookies & Tracking",
      icon: Eye,
      content: [
        "Essential cookies for login sessions and platform functionality",
        "Analytics cookies to understand how users interact with our platform",
        "Preference cookies to remember your settings and customizations",
        "You can manage cookie preferences through your browser settings"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/6 w-64 h-64 bg-gradient-to-r from-primary/8 via-primary/4 to-transparent rounded-full blur-3xl animate-slow-pulse"></div>
        <div className="absolute bottom-1/4 right-1/6 w-80 h-80 bg-gradient-to-l from-purple-500/6 via-primary/3 to-transparent rounded-full blur-3xl animate-slow-ping"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-primary/4 via-transparent to-purple-600/3 rounded-full blur-3xl animate-slow-bounce"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 max-w-7xl">
        {/* Header Section */}
        <div className="text-center mb-12 space-y-6">
          {/* <Button 
            variant="ghost" 
            onClick={() => router.push("/")}
            className="mb-4 hover:bg-primary/10"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button> */}
          
          <div className="space-y-4">
            <div className="flex items-center justify-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-primary/20 via-primary/10 to-purple-500/5 rounded-full flex items-center justify-center">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h1 className="text-4xl md:text-5xl bg-gradient-to-r from-foreground via-primary/80 to-foreground bg-clip-text">
                Privacy Policy
              </h1>
            </div>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Your privacy is fundamental to our educational mission. We're committed to protecting your personal information and being transparent about how we use it.
            </p>
            
            <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>Last updated: January 15, 2024</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>Effective: January 1, 2024</span>
              </div>
            </div>
          </div>
        </div>

        {/* Key Highlights */}
        <Card className="mb-12 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Info className="w-5 h-5 text-primary" />
              Key Privacy Highlights
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-medium mb-1">No Data Selling</h4>
                  <p className="text-sm text-muted-foreground">We never sell your personal information to third parties</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-medium mb-1">Full Control</h4>
                  <p className="text-sm text-muted-foreground">Access, modify, or delete your data anytime</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-medium mb-1">Secure Storage</h4>
                  <p className="text-sm text-muted-foreground">Industry-standard encryption protects your information</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Content Sections */}
        <div className="space-y-8">
          {sections.map((section, index) => {
            const Icon = section.icon;
            return (
              <Card
                key={section.id}
                className="group hover:shadow-xl transition-all duration-500 bg-card/70 backdrop-blur-sm border border-primary/10 hover:border-primary/20"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary/15 via-primary/10 to-purple-500/5 rounded-full flex items-center justify-center group-hover:from-primary/25 group-hover:via-primary/15 group-hover:to-purple-500/10 transition-all duration-300">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    {section.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {section.content.map((item, itemIndex) => (
                      <div 
                        key={itemIndex}
                        className="flex items-start gap-3 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors duration-200"
                      >
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                        <p className="text-sm leading-relaxed">{item}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Contact Section */}
        <Card className="mt-12 bg-gradient-to-br from-primary/5 via-card/90 to-purple-500/5 border-primary/20">
          <CardContent className="p-8 text-center">
            <div className="space-y-4">
              <div className="flex items-center justify-center gap-2">
                <Mail className="w-5 h-5 text-primary" />
                <h3 className="text-xl">Questions About Your Privacy?</h3>
              </div>
              
              <p className="text-muted-foreground max-w-2xl mx-auto">
                If you have any questions about this Privacy Policy or how we handle your personal information, 
                we're here to help. Our privacy team is committed to addressing your concerns promptly.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 justify-center items-center pt-4">
                <Button 
                  className="bg-primary hover:bg-primary/90"
                  onClick={handleContactPrivacyTeam}
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Contact Privacy Team
                </Button>
                <Button 
                  variant="outline" 
                  className="border-primary/20 hover:bg-primary/5"
                  onClick={handleDownloadPDF}
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Download PDF Version
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Important Notice */}
        <div className="mt-8 p-4 rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
            <div className="text-sm">
              <p className="font-medium text-amber-800 dark:text-amber-200 mb-1">Important Notice</p>
              <p className="text-amber-700 dark:text-amber-300">
                This privacy policy may be updated periodically to reflect changes in our practices or legal requirements. 
                We will notify you of any significant changes via email or platform notifications.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}