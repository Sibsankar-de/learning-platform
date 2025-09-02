"use client"

import { Button } from "../../components/ui/Button";
import { useRouter } from "next/navigation";
import { ArrowLeft, Mail, FileText } from "lucide-react";

export default function PrivacyPolicyPage() {
  const router = useRouter();

  const handleContactPrivacyTeam = () => {
    const subject = "Privacy Policy Inquiry - EduPlatform";
    const body = "Hello Privacy Team,\n\nI have a question regarding your Privacy Policy:\n\n[Please describe your question or concern here]\n\nThank you for your time.\n\nBest regards,";
    const mailtoUrl = `mailto:privacy@eduplatform.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
  };

//   const handleDownloadPDF = () => {
//     const pdfContent = `
// EDUPLATFORM PRIVACY POLICY
// ===========================

// Last Updated: January 15, 2024
// Effective Date: January 1, 2024

// TABLE OF CONTENTS
// -----------------
// 1. Information We Collect
// 2. How We Use Your Information
// 3. Data Protection & Security
// 4. Information Sharing
// 5. Your Rights & Controls
// 6. Cookies & Tracking

// ---

// 1. INFORMATION WE COLLECT
// ========================

// Personal Information:
// • Personal information you provide when creating an account (name, email, profile picture)
// • Learning progress and course completion data to track your educational journey
// • Device information and usage analytics to improve our platform performance
// • Communication preferences and notification settings you choose

// 2. HOW WE USE YOUR INFORMATION
// =============================

// We use your information to:
// • Provide personalized learning experiences and course recommendations
// • Track your progress and maintain learning statistics and achievements
// • Send important updates about courses, platform features, and account security
// • Improve our educational content and platform functionality based on usage patterns

// 3. DATA PROTECTION & SECURITY
// =============================

// Security Measures:
// • Industry-standard encryption for all data transmission and storage
// • Regular security audits and vulnerability assessments of our systems
// • Strict access controls limiting who can view your personal information
// • Automated backup systems to prevent data loss and ensure continuity

// 4. INFORMATION SHARING
// =====================

// Our Policies:
// • We never sell your personal information to third parties or advertisers
// • Course instructors may see your progress in their specific courses only
// • Anonymous, aggregated data may be used for educational research purposes
// • Legal authorities may request information only when required by law

// 5. YOUR RIGHTS & CONTROLS
// ========================

// You Have the Right To:
// • Access and download all your personal data at any time through settings
// • Delete your account and all associated data with our account deletion tool
// • Update or correct your personal information whenever needed
// • Opt out of non-essential communications while keeping important security alerts

// 6. COOKIES & TRACKING
// ====================

// Cookie Usage:
// • Essential cookies for login sessions and platform functionality
// • Analytics cookies to understand how users interact with our platform
// • Preference cookies to remember your settings and customizations
// • You can manage cookie preferences through your browser settings

// ---

// CONTACT INFORMATION
// ==================

// Privacy Team: privacy@eduplatform.com
// General Support: hello@eduplatform.com
// Phone: +1 (555) 123-4567

// This policy may be updated periodically. We will notify you of significant changes
// via email or platform notifications.

// © 2024 EduPlatform. All rights reserved.
// Teaching Excellence | San Francisco, CA 94102
//     `;

//     const blob = new Blob([pdfContent], { type: 'text/plain;charset=utf-8' });
//     const url = window.URL.createObjectURL(blob);
//     const link = document.createElement('a');
//     link.href = url;
//     link.download = 'EduPlatform-Privacy-Policy.txt';
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//     window.URL.revokeObjectURL(url);

//     setTimeout(() => {
//       alert('✅ Privacy Policy document has been downloaded successfully!');
//     }, 100);
//   };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          {/* <Button 
            variant="ghost" 
            onClick={() => router.push("/")}
            className="mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button> */}
          
          <h1 className="mb-4 text-4xl font-bold">Privacy Policy</h1>
          <p className="text-muted-foreground mb-4  p-2 text-[1.15rem]">
            Your privacy is fundamental to our educational mission. We're committed to protecting your personal information and being transparent about how we use it.
          </p>
          <p className="text-muted-foreground  p-2 text-[1.01rem]">
            Last updated: January 15, 2024 | Effective: January 1, 2024
          </p>
        </div>

        {/* Content */}
        <div className="space-y-8">
          {/* Information We Collect */}
          <section>
            <h2 className="mb-4 text-2xl">Information We Collect</h2>
            <ul className="space-y-2 text-muted-foreground p-2 text-[1.15rem]">
              <li>• Personal information you provide when creating an account (name, email, profile picture)</li>
              <li>• Learning progress and course completion data to track your educational journey</li>
              <li>• Device information and usage analytics to improve our platform performance</li>
              <li>• Communication preferences and notification settings you choose</li>
            </ul>
          </section>

          {/* How We Use Your Information */}
          <section>
            <h2 className="mb-4 text-2xl">How We Use Your Information</h2>
            <p className="text-muted-foreground mb-3 text-[1.2rem]">We use your information to:</p>
            <ul className="space-y-2 text-muted-foreground  p-2 text-[1.15rem]">
              <li>• Provide personalized learning experiences and course recommendations</li>
              <li>• Track your progress and maintain learning statistics and achievements</li>
              <li>• Send important updates about courses, platform features, and account security</li>
              <li>• Improve our educational content and platform functionality based on usage patterns</li>
            </ul>
          </section>

          {/* Data Protection & Security */}
          <section>
            <h2 className="mb-4 text-2xl">Data Protection & Security</h2>
            <p className="text-muted-foreground mb-3 text-[1.2rem]">Our security measures include:</p>
            <ul className="space-y-2 text-muted-foreground p-2 text-[1.15rem]">
              <li>• Industry-standard encryption for all data transmission and storage</li>
              <li>• Regular security audits and vulnerability assessments of our systems</li>
              <li>• Strict access controls limiting who can view your personal information</li>
              <li>• Automated backup systems to prevent data loss and ensure continuity</li>
            </ul>
          </section>

          {/* Information Sharing */}
          <section>
            <h2 className="mb-4 text-2xl">Information Sharing</h2>
            <ul className="space-y-2 text-muted-foreground  p-2 text-[1.15rem]">
              <li>• We never sell your personal information to third parties or advertisers</li>
              <li>• Course instructors may see your progress in their specific courses only</li>
              <li>• Anonymous, aggregated data may be used for educational research purposes</li>
              <li>• Legal authorities may request information only when required by law</li>
            </ul>
          </section>

          {/* Your Rights & Controls */}
          <section>
            <h2 className="mb-4 text-2xl">Your Rights & Controls</h2>
            <p className="text-muted-foreground mb-3 text-[1.2rem]">You have the right to:</p>
            <ul className="space-y-2 text-muted-foreground  p-2 text-[1.15rem]">
              <li>• Access and download all your personal data at any time through settings</li>
              <li>• Delete your account and all associated data with our account deletion tool</li>
              <li>• Update or correct your personal information whenever needed</li>
              <li>• Opt out of non-essential communications while keeping important security alerts</li>
            </ul>
          </section>

          {/* Cookies & Tracking */}
          <section>
            <h2 className="mb-4 text-2xl">Cookies & Tracking</h2>
            <p className="text-muted-foreground mb-3 text-[1.2rem]">We use cookies for:</p>
            <ul className="space-y-2 text-muted-foreground  p-2 text-[1.15rem]">
              <li>• Essential cookies for login sessions and platform functionality</li>
              <li>• Analytics cookies to understand how users interact with our platform</li>
              <li>• Preference cookies to remember your settings and customizations</li>
              <li>• You can manage cookie preferences through your browser settings</li>
            </ul>
          </section>
        </div>

        {/* Contact Section */}
        <div className="mt-12 p-6 border rounded-lg">
          <h3 className="mb-3 text-2xl text-[1.2rem]">Questions About Your Privacy?</h3>
          <p className="text-muted-foreground mb-6  p-2 text-[1.15rem]">
            If you have any questions about this Privacy Policy or how we handle your personal information, 
            we're here to help. Our privacy team is committed to addressing your concerns promptly.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <Button onClick={handleContactPrivacyTeam}>
              <Mail className="w-4 h-4 mr-2" />
              Contact Privacy Team
            </Button>
            {/* <Button variant="outline" onClick={handleDownloadPDF}>
              <FileText className="w-4 h-4 mr-2" />
              Download PDF Version
            </Button> */}
          </div>
        </div>

        {/* Important Notice */}
        <div className="mt-8 p-4 border border-amber-200 rounded-lg bg-amber-50 dark:bg-amber-900/20 dark:border-amber-800">
          <p className="text-md">
            <strong>Important Notice:</strong> This privacy policy may be updated periodically to reflect changes in our practices or legal requirements. 
            We will notify you of any significant changes via email or platform notifications.
          </p>
        </div>

        {/* Footer */}
        <div className="mt-8 pt-6 border-t text-center text-sm text-muted-foreground">
          <p>© 2024 EduPlatform. All rights reserved.</p>
          <p>Teaching Excellence | privacy@eduplatform.com | +1 (555) 123-4567</p>
        </div>
      </div>
    </div>
  );
}