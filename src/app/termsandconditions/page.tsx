"use client"

import { Button } from "../../components/ui/Button";
import { useRouter } from "next/navigation";
import { ArrowLeft, Mail, FileText, ExternalLink } from "lucide-react";

export default function TermsAndConditionsPage() {
  const router = useRouter();

  const handleContactLegalTeam = () => {
    const subject = "Terms & Conditions Inquiry - EduPlatform";
    const body = "Hello Legal Team,\n\nI have a question regarding your Terms & Conditions:\n\n[Please describe your question or concern here]\n\nThank you for your time.\n\nBest regards,";
    const mailtoUrl = `mailto:legal@eduplatform.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
  };

  const handleReportViolation = () => {
    const subject = "Terms Violation Report - EduPlatform";
    const body = "Hello Legal Team,\n\nI would like to report a potential violation of your Terms & Conditions:\n\nDescription of violation:\n[Please provide details]\n\nUser/Content involved:\n[If applicable]\n\nDate/Time observed:\n[When did this occur]\n\nAdditional information:\n[Any other relevant details]\n\nThank you for your attention to this matter.\n\nBest regards,";
    const mailtoUrl = `mailto:legal@eduplatform.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
  };

//   const handleDownloadTerms = () => {
// //     const termsContent = `
// // EDUPLATFORM TERMS & CONDITIONS
// // ==============================

// // Last Updated: January 15, 2024
// // Effective Date: January 1, 2024

// // TABLE OF CONTENTS
// // -----------------
// // 1. Acceptance of Terms
// // 2. Platform Usage & Rules
// // 3. User Accounts & Responsibilities
// // 4. Payments & Billing
// // 5. Prohibited Activities
// // 6. Account Termination
// // 7. Intellectual Property
// // 8. Limitation of Liability

// // ---

// // 1. ACCEPTANCE OF TERMS
// // =====================

// // By accessing our educational platform, you agree to:
// // • Be bound by these terms and conditions
// // • Be at least 13 years old to create an account and use our services
// // • Accept that disagreement with any part means you may not use our platform
// // • Understand that continued use constitutes acceptance of updated terms

// // 2. PLATFORM USAGE & RULES
// // =========================

// // Platform Guidelines:
// // • Use the platform solely for educational purposes and personal learning
// // • Respect intellectual property rights of course content and materials
// // • Maintain appropriate conduct in community forums and discussions
// // • Do not attempt to circumvent security measures or access unauthorized content

// // 3. USER ACCOUNTS & RESPONSIBILITIES
// // ==================================

// // Account Requirements:
// // • Provide accurate and complete information when creating your account
// // • Keep your login credentials secure and do not share account access
// // • You are responsible for all activities that occur under your account
// // • Notify us immediately if you suspect unauthorized access

// // 4. PAYMENTS & BILLING
// // ====================

// // Payment Terms:
// // • Course fees and subscription charges are clearly displayed before purchase
// // • All payments are processed securely through certified payment providers
// // • Refunds are available within 30 days of purchase if you're not satisfied
// // • Subscription renewals are automatic unless cancelled in settings

// // 5. PROHIBITED ACTIVITIES
// // =======================

// // Forbidden Actions:
// // • Uploading malicious software, viruses, or harmful code to our platform
// // • Harassment, bullying, or discriminatory behavior toward other users
// // • Attempting to reverse engineer, copy, or redistribute copyrighted content
// // • Creating multiple accounts to abuse free trials or promotional offers

// // 6. ACCOUNT TERMINATION
// // =====================

// // Termination Policies:
// // • You may delete your account at any time through your account settings
// // • We reserve the right to suspend accounts for violations of these terms
// // • Upon termination, your access to paid courses will end immediately
// // • We will retain some data as required by law, but personal data will be deleted

// // 7. INTELLECTUAL PROPERTY
// // =======================

// // Content Ownership:
// // • All course content, platform features, and materials are our property
// // • You receive a limited license to access content for personal educational use
// // • You may not distribute, sell, or commercially exploit any course materials
// // • User-generated content in forums remains your property but grants us usage rights

// // 8. LIMITATION OF LIABILITY
// // =========================

// // Legal Limitations:
// // • Our platform is provided 'as is' without warranties of any kind
// // • We are not liable for any indirect, incidental, or consequential damages
// // • Our total liability is limited to the amount paid for services in past 12 months
// // • Some jurisdictions may not allow these limitations

// // ---

// // GOVERNING LAW
// // ============

// // These terms are governed by the laws of [Your Jurisdiction]. Disputes will be
// // resolved through binding arbitration in [Your Location]. For EU residents,
// // this does not affect your statutory consumer rights.

// // CONTACT INFORMATION
// // ==================

// // Legal Team: legal@eduplatform.com
// // General Support: hello@eduplatform.com
// // Phone: +1 (555) 123-4567

// // Changes to these terms will be communicated via email and platform notifications.
// // Continued use after changes constitutes acceptance of new terms.

// // © 2024 EduPlatform. All rights reserved.
// // Teaching Excellence | San Francisco, CA 94102
// //     `;

//     const blob = new Blob([termsContent], { type: 'text/plain;charset=utf-8' });
//     const url = window.URL.createObjectURL(blob);
//     const link = document.createElement('a');
//     link.href = url;
//     link.download = 'EduPlatform-Terms-and-Conditions.txt';
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//     window.URL.revokeObjectURL(url);

//     setTimeout(() => {
//       alert('✅ Terms & Conditions document has been downloaded successfully!');
//     }, 100);
//   };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          
          <h1 className="mb-4 text-4xl font-bold">Terms & Conditions</h1>
          <p className="text-muted-foreground mb-4  p-2 text-[1.15rem]">
            These terms govern your use of our educational platform. By using our services, you agree to these conditions and our commitment to providing quality education.
          </p>
          <p className="text-md text-muted-foreground">
            Last updated: January 15, 2024 | Effective: January 1, 2024
          </p>
        </div>

        {/* Key Terms Summary */}
        <div className="mb-8 p-4 border border-green-200 rounded-lg bg-green-50 dark:bg-green-900/20 dark:border-green-800">
          <h3 className="mb-3 text-[1.2rem] font-semibold">Key Terms Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <h4 className="mb-1 text-[1.1rem]">30-Day Refund</h4>
              <p className="text-[1.01rem] text-muted-foreground">Full refund available within 30 days</p>
            </div>
            <div>
              <h4 className="mb-1 text-[1.1rem]">Account Control</h4>
              <p className="text-[1.01rem] text-muted-foreground">You can delete your account anytime</p>
            </div>
            <div>
              <h4 className="mb-1 text-[1.1rem]">Fair Usage</h4>
              <p className="text-[1.01rem] text-muted-foreground">Reasonable use policy for all users</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-8">
          {/* Acceptance of Terms */}
          <section>
            <h2 className="mb-4 text-2xl">Acceptance of Terms</h2>
            <p className="text-muted-foreground mb-3 text-[1.2rem]">By accessing our educational platform, you agree to:</p>
            <ul className="space-y-2 text-muted-foreground p-2 text-[1.15rem]">
              <li>• Be bound by these terms and conditions</li>
              <li>• Be at least 13 years old to create an account and use our services</li>
              <li>• Accept that disagreement with any part means you may not use our platform</li>
              <li>• Understand that continued use constitutes acceptance of updated terms</li>
            </ul>
          </section>

          {/* Platform Usage & Rules */}
          <section>
            <h2 className="mb-4 text-2xl">Platform Usage & Rules</h2>
            <p className="text-muted-foreground mb-3 text-[1.2rem]">Platform guidelines:</p>
            <ul className="space-y-2 text-muted-foreground p-2 text-[1.15rem]">
              <li>• Use the platform solely for educational purposes and personal learning advancement</li>
              <li>• Respect intellectual property rights of course content and educational materials</li>
              <li>• Maintain appropriate conduct in community forums and course discussions</li>
              <li>• Do not attempt to circumvent security measures or access unauthorized content</li>
            </ul>
          </section>

          {/* User Accounts & Responsibilities */}
          <section>
            <h2 className="mb-4 text-2xl">User Accounts & Responsibilities</h2>
            <p className="text-muted-foreground mb-3 text-[1.2rem]">Account requirements:</p>
            <ul className="space-y-2 text-muted-foreground p-2 text-[1.15rem]">
              <li>• Provide accurate and complete information when creating your account</li>
              <li>• Keep your login credentials secure and do not share account access with others</li>
              <li>• You are responsible for all activities that occur under your account</li>
              <li>• Notify us immediately if you suspect unauthorized access to your account</li>
            </ul>
          </section>

          {/* Payments & Billing */}
          <section>
            <h2 className="mb-4 text-2xl">Payments & Billing</h2>
            <p className="text-muted-foreground mb-3 text-[1.2rem]">Payment terms:</p>
            <ul className="space-y-2 text-muted-foreground p-2 text-[1.15rem]">
              <li>• Course fees and subscription charges are clearly displayed before purchase</li>
              <li>• All payments are processed securely through certified payment providers</li>
              <li>• Refunds are available within 30 days of purchase if you're not satisfied</li>
              <li>• Subscription renewals are automatic unless cancelled in your account settings</li>
            </ul>
          </section>

          {/* Prohibited Activities */}
          <section>
            <h2 className="mb-4 text-2xl">Prohibited Activities</h2>
            <p className="text-muted-foreground mb-3 text-[1.2rem]">Forbidden actions include:</p>
            <ul className="space-y-2 text-muted-foreground p-2 text-[1.15rem]">
              <li>• Uploading malicious software, viruses, or any harmful code to our platform</li>
              <li>• Harassment, bullying, or discriminatory behavior toward other users</li>
              <li>• Attempting to reverse engineer, copy, or redistribute copyrighted course content</li>
              <li>• Creating multiple accounts to abuse free trials or promotional offers</li>
            </ul>
          </section>

          {/* Account Termination */}
          <section>
            <h2 className="mb-4 text-2xl">Account Termination</h2>
            <p className="text-muted-foreground mb-3 text-[1.2rem]">Termination policies:</p>
            <ul className="space-y-2 text-muted-foreground p-2 text-[1.15rem]">
              <li>• You may delete your account at any time through your account settings</li>
              <li>• We reserve the right to suspend accounts for violations of these terms</li>
              <li>• Upon termination, your access to paid courses will end immediately</li>
              <li>• We will retain some data as required by law, but personal data will be deleted</li>
            </ul>
          </section>

          {/* Intellectual Property */}
          <section>
            <h2 className="mb-4 text-2xl">Intellectual Property</h2>
            <p className="text-muted-foreground mb-3 text-[1.2rem]">Content ownership:</p>
            <ul className="space-y-2 text-muted-foreground p-2 text-[1.15rem]">
              <li>• All course content, platform features, and educational materials are our property</li>
              <li>• You receive a limited license to access content for your personal educational use</li>
              <li>• You may not distribute, sell, or commercially exploit any course materials</li>
              <li>• User-generated content in forums remains your property but grants us usage rights</li>
            </ul>
          </section>

          {/* Limitation of Liability */}
          <section>
            <h2 className="mb-4 text-2xl">Limitation of Liability</h2>
            <p className="text-muted-foreground mb-3 text-[1.2rem]">Legal limitations:</p>
            <ul className="space-y-2 text-muted-foreground p-2 text-[1.15rem]">
              <li>• Our platform is provided 'as is' without warranties of any kind</li>
              <li>• We are not liable for any indirect, incidental, or consequential damages</li>
              <li>• Our total liability is limited to the amount you paid for services in the past 12 months</li>
              <li>• Some jurisdictions may not allow these limitations, so they may not apply to you</li>
            </ul>
          </section>
        </div>

        {/* Important Disclaimers */}
        <div className="mt-12 space-y-4">
          <div className="p-4 border border-blue-200 rounded-lg bg-blue-50 dark:bg-blue-900/20 dark:border-blue-800">
            <p className="text-[1.05rem]">
              <strong>Educational Content Disclaimer:</strong> Our courses are designed for educational purposes. While we strive for accuracy, we make no guarantees about employment outcomes, 
              certification validity in all jurisdictions, or professional advancement. Please consult relevant authorities for official requirements.
            </p>
          </div>

          <div className="p-4 border border-amber-200 rounded-lg bg-amber-50 dark:bg-amber-900/20 dark:border-amber-800">
            <p className="text-[1.05rem]">
              <strong>Changes to Terms:</strong> We may modify these terms at any time. Significant changes will be communicated via email and platform notifications. 
              Continued use after changes constitutes acceptance of the new terms.
            </p>
          </div>
        </div>

        {/* Contact Section */}
        <div className="mt-12 p-6 border rounded-lg">
          <h3 className="mb-3 text-2xl">Legal Questions or Concerns?</h3>
          <p className="text-muted-foreground mb-6">
            If you have questions about these terms, need clarification on any provisions, or wish to report a violation, 
            our legal team is available to assist you.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <Button onClick={handleContactLegalTeam}>
              <Mail className="w-4 h-4 mr-2" />
              Contact Legal Team
            </Button>
            {/* <Button variant="outline" onClick={handleDownloadTerms}>
              <FileText className="w-4 h-4 mr-2" />
              Download Terms
            </Button> */}
            <Button variant="outline" onClick={handleReportViolation}>
              <ExternalLink className="w-4 h-4 mr-2" />
              Report Violation
            </Button>
          </div>
        </div>

        {/* Governing Law */}
        <div className="mt-8 p-4 border rounded-lg bg-muted/50">
          <p className="text-[1.05rem] text-muted-foreground">
            <strong>Governing Law:</strong> These terms are governed by the laws of [Your Jurisdiction]. Any disputes will be resolved through binding arbitration in [Your Location].
            For EU residents, this does not affect your statutory consumer rights.
          </p>
        </div>

        {/* Footer */}
        <div className="mt-8 pt-6 border-t text-center text-sm text-muted-foreground">
          <p>© 2024 EduPlatform. All rights reserved.</p>
          <p>Teaching Excellence | legal@eduplatform.com | +1 (555) 123-4567</p>
        </div>
      </div>
    </div>
  );
}