"use client"

import { Button } from "../../components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";

import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Scale,
  BookOpen,
  Users,
  CreditCard,
  AlertTriangle,
  UserX,
  Gavel,
  FileText,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  Info,
  ExternalLink,
  Mail
} from "lucide-react";

export default function TermsAndConditionsPage() {
  const router = useRouter();
  const handleContactLegalTeam = () => {
    const subject = "Terms & Conditions Inquiry - EduPlatform";
    const body = "Hello Legal Team,\n\nI have a question regarding your Terms & Conditions:\n\n[Please describe your question or concern here]\n\nThank you for your time.\n\nBest regards,";
    const mailtoUrl = `mailto:legal@eduplatform.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Try to open email client
    window.location.href = mailtoUrl;
  };

  const handleReportViolation = () => {
    const subject = "Terms Violation Report - EduPlatform";
    const body = "Hello Legal Team,\n\nI would like to report a potential violation of your Terms & Conditions:\n\nDescription of violation:\n[Please provide details]\n\nUser/Content involved:\n[If applicable]\n\nDate/Time observed:\n[When did this occur]\n\nAdditional information:\n[Any other relevant details]\n\nThank you for your attention to this matter.\n\nBest regards,";
    const mailtoUrl = `mailto:legal@eduplatform.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Try to open email client
    window.location.href = mailtoUrl;
  };

  const handleDownloadTerms = () => {
    // Create a comprehensive Terms & Conditions document
    const termsContent = `
EDUPLATFORM TERMS & CONDITIONS
==============================

Last Updated: January 15, 2024
Effective Date: January 1, 2024

TABLE OF CONTENTS
-----------------
1. Acceptance of Terms
2. Platform Usage & Rules
3. User Accounts & Responsibilities
4. Payments & Billing
5. Prohibited Activities
6. Account Termination
7. Intellectual Property
8. Limitation of Liability

---

1. ACCEPTANCE OF TERMS
=====================

By accessing our educational platform, you agree to:
• Be bound by these terms and conditions
• Be at least 13 years old to create an account and use our services
• Accept that disagreement with any part means you may not use our platform
• Understand that continued use constitutes acceptance of updated terms

2. PLATFORM USAGE & RULES
=========================

Platform Guidelines:
• Use the platform solely for educational purposes and personal learning
• Respect intellectual property rights of course content and materials
• Maintain appropriate conduct in community forums and discussions
• Do not attempt to circumvent security measures or access unauthorized content

3. USER ACCOUNTS & RESPONSIBILITIES
==================================

Account Requirements:
• Provide accurate and complete information when creating your account
• Keep your login credentials secure and do not share account access
• You are responsible for all activities that occur under your account
• Notify us immediately if you suspect unauthorized access

4. PAYMENTS & BILLING
====================

Payment Terms:
• Course fees and subscription charges are clearly displayed before purchase
• All payments are processed securely through certified payment providers
• Refunds are available within 30 days of purchase if you're not satisfied
• Subscription renewals are automatic unless cancelled in settings

5. PROHIBITED ACTIVITIES
=======================

Forbidden Actions:
• Uploading malicious software, viruses, or harmful code to our platform
• Harassment, bullying, or discriminatory behavior toward other users
• Attempting to reverse engineer, copy, or redistribute copyrighted content
• Creating multiple accounts to abuse free trials or promotional offers

6. ACCOUNT TERMINATION
=====================

Termination Policies:
• You may delete your account at any time through your account settings
• We reserve the right to suspend accounts for violations of these terms
• Upon termination, your access to paid courses will end immediately
• We will retain some data as required by law, but personal data will be deleted

7. INTELLECTUAL PROPERTY
=======================

Content Ownership:
• All course content, platform features, and materials are our property
• You receive a limited license to access content for personal educational use
• You may not distribute, sell, or commercially exploit any course materials
• User-generated content in forums remains your property but grants us usage rights

8. LIMITATION OF LIABILITY
=========================

Legal Limitations:
• Our platform is provided 'as is' without warranties of any kind
• We are not liable for any indirect, incidental, or consequential damages
• Our total liability is limited to the amount paid for services in past 12 months
• Some jurisdictions may not allow these limitations

---

GOVERNING LAW
============

These terms are governed by the laws of [Your Jurisdiction]. Disputes will be
resolved through binding arbitration in [Your Location]. For EU residents,
this does not affect your statutory consumer rights.

CONTACT INFORMATION
==================

Legal Team: legal@eduplatform.com
General Support: hello@eduplatform.com
Phone: +1 (555) 123-4567

Changes to these terms will be communicated via email and platform notifications.
Continued use after changes constitutes acceptance of new terms.

© 2024 EduPlatform. All rights reserved.
Teaching Excellence | San Francisco, CA 94102
    `;

    // Create a blob and download link
    const blob = new Blob([termsContent], { type: 'text/plain;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Terms-and-Conditions.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);

    // Show a brief success message
    setTimeout(() => {
      alert('Terms & Conditions document has been downloaded successfully!');
    }, 100);
  };

  const sections = [
    {
      id: "acceptance-terms",
      title: "Acceptance of Terms",
      icon: Scale,
      content: [
        "By accessing our educational platform, you agree to be bound by these terms and conditions",
        "You must be at least 13 years old to create an account and use our services",
        "If you disagree with any part of these terms, you may not access or use our platform",
        "Your continued use of the platform constitutes acceptance of any updated terms"
      ]
    },
    {
      id: "platform-usage",
      title: "Platform Usage & Rules",
      icon: BookOpen,
      content: [
        "Use the platform solely for educational purposes and personal learning advancement",
        "Respect intellectual property rights of course content and educational materials",
        "Maintain appropriate conduct in community forums and course discussions",
        "Do not attempt to circumvent security measures or access unauthorized content"
      ]
    },
    {
      id: "user-accounts",
      title: "User Accounts & Responsibilities",
      icon: Users,
      content: [
        "Provide accurate and complete information when creating your account",
        "Keep your login credentials secure and do not share account access with others",
        "You are responsible for all activities that occur under your account",
        "Notify us immediately if you suspect unauthorized access to your account"
      ]
    },
    {
      id: "payment-billing",
      title: "Payments & Billing",
      icon: CreditCard,
      content: [
        "Course fees and subscription charges are clearly displayed before purchase",
        "All payments are processed securely through certified payment providers",
        "Refunds are available within 30 days of purchase if you're not satisfied",
        "Subscription renewals are automatic unless cancelled in your account settings"
      ]
    },
    {
      id: "prohibited-activities",
      title: "Prohibited Activities",
      icon: AlertTriangle,
      content: [
        "Uploading malicious software, viruses, or any harmful code to our platform",
        "Harassment, bullying, or discriminatory behavior toward other users",
        "Attempting to reverse engineer, copy, or redistribute copyrighted course content",
        "Creating multiple accounts to abuse free trials or promotional offers"
      ]
    },
    {
      id: "account-termination",
      title: "Account Termination",
      icon: UserX,
      content: [
        "You may delete your account at any time through your account settings",
        "We reserve the right to suspend accounts for violations of these terms",
        "Upon termination, your access to paid courses will end immediately",
        "We will retain some data as required by law, but personal data will be deleted"
      ]
    },
    {
      id: "intellectual-property",
      title: "Intellectual Property",
      icon: FileText,
      content: [
        "All course content, platform features, and educational materials are our property",
        "You receive a limited license to access content for your personal educational use",
        "You may not distribute, sell, or commercially exploit any course materials",
        "User-generated content in forums remains your property but grants us usage rights"
      ]
    },
    {
      id: "limitation-liability",
      title: "Limitation of Liability",
      icon: Gavel,
      content: [
        "Our platform is provided 'as is' without warranties of any kind",
        "We are not liable for any indirect, incidental, or consequential damages",
        "Our total liability is limited to the amount you paid for services in the past 12 months",
        "Some jurisdictions may not allow these limitations, so they may not apply to you"
      ]
    }
  ];

  const quickFacts = [
    { icon: CheckCircle, title: "30-Day Refund", description: "Full refund available within 30 days" },
    { icon: CheckCircle, title: "Account Control", description: "You can delete your account anytime" },
    { icon: CheckCircle, title: "Fair Usage", description: "Reasonable use policy for all users" },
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
                <Scale className="w-6 h-6 text-primary" />
              </div>
              <h1 className="text-4xl md:text-5xl bg-gradient-to-r from-foreground via-primary/80 to-foreground bg-clip-text">
                Terms & Conditions
              </h1>
            </div>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              These terms govern your use of our educational platform. By using our services, you agree to these conditions and our commitment to providing quality education.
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

        {/* Quick Facts */}
        <Card className="mb-12 bg-gradient-to-r from-green-50/50 via-transparent to-green-50/50 dark:from-green-900/10 dark:via-transparent dark:to-green-900/10 border-green-200/50 dark:border-green-800/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Info className="w-5 h-5 text-green-600 dark:text-green-400" />
              Key Terms Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {quickFacts.map((fact, index) => {
                const Icon = fact.icon;
                return (
                  <div key={index} className="flex items-start gap-3">
                    <Icon className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium mb-1">{fact.title}</h4>
                      <p className="text-sm text-muted-foreground">{fact.description}</p>
                    </div>
                  </div>
                );
              })}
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

        {/* Important Disclaimers */}
        <div className="mt-12 space-y-6">
          {/* Educational Disclaimer */}
          <div className="p-6 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
              <div className="text-sm">
                <p className="font-medium text-blue-800 dark:text-blue-200 mb-2">Educational Content Disclaimer</p>
                <p className="text-blue-700 dark:text-blue-300">
                  Our courses are designed for educational purposes. While we strive for accuracy, we make no guarantees about employment outcomes, 
                  certification validity in all jurisdictions, or professional advancement. Please consult relevant authorities for official requirements.
                </p>
              </div>
            </div>
          </div>

          {/* Legal Changes Notice */}
          <div className="p-6 rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
              <div className="text-sm">
                <p className="font-medium text-amber-800 dark:text-amber-200 mb-2">Changes to Terms</p>
                <p className="text-amber-700 dark:text-amber-300">
                  We may modify these terms at any time. Significant changes will be communicated via email and platform notifications. 
                  Continued use after changes constitutes acceptance of the new terms.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <Card className="mt-12 bg-gradient-to-br from-primary/5 via-card/90 to-purple-500/5 border-primary/20">
          <CardContent className="p-8 text-center">
            <div className="space-y-4">
              <div className="flex items-center justify-center gap-2">
                <Scale className="w-5 h-5 text-primary" />
                <h3 className="text-xl">Legal Questions or Concerns?</h3>
              </div>
              
              <p className="text-muted-foreground max-w-2xl mx-auto">
                If you have questions about these terms, need clarification on any provisions, or wish to report a violation, 
                our legal team is available to assist you.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 justify-center items-center pt-4">
                <Button 
                  className="bg-primary hover:bg-primary/90"
                  onClick={handleContactLegalTeam}
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Contact Legal Team
                </Button>
                <Button 
                  variant="outline" 
                  className="border-primary/20 hover:bg-primary/5"
                  onClick={handleDownloadTerms}
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Download Terms
                </Button>
                <Button 
                  variant="outline" 
                  className="border-primary/20 hover:bg-primary/5"
                  onClick={handleReportViolation}
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Report Violation
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Governing Law */}
        <div className="mt-8 text-center text-sm text-muted-foreground">
          <p>
            These terms are governed by the laws of [Your Jurisdiction]. Any disputes will be resolved through binding arbitration in [Your Location].
            For EU residents, this does not affect your statutory consumer rights.
          </p>
        </div>
      </div>
    </div>
  );
}