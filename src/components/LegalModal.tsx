import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/Button";
import { ScrollArea } from "./ui/scroll-area";
import { Shield, FileText, Calendar, Mail } from "lucide-react";

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: "terms" | "privacy" | null;
}

export function LegalModal({ isOpen, onClose, type }: LegalModalProps) {
  const renderTermsContent = () => (
    <div className="space-y-6">

      <div className="space-y-6 text-sm leading-relaxed">
        <section>
          <h3 className="text-base text-foreground mb-3">1. Acceptance of Terms</h3>
          <p className="text-muted-foreground mb-4">
            By accessing and using EduPlatform ("the Service"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
          </p>
        </section>

        <section>
          <h3 className="text-base text-foreground mb-3">2. Description of Service</h3>
          <p className="text-muted-foreground mb-4">
            EduPlatform is an AI-powered educational platform that provides personalized learning experiences, interactive courses, assessments, and educational content. Our service uses artificial intelligence to adapt content delivery and provide personalized learning paths.
          </p>
        </section>

        <section>
          <h3 className="text-base text-foreground mb-3">3. User Accounts and Registration</h3>
          <div className="text-muted-foreground space-y-2">
            <p>To access certain features of our Service, you must register for an account. When you register, you agree to:</p>
            <ul className="list-disc ml-6 space-y-1">
              <li>Provide accurate, current, and complete information</li>
              <li>Maintain and update your information to keep it accurate</li>
              <li>Maintain the security of your password and account</li>
              <li>Accept all risks of unauthorized access to your account</li>
            </ul>
          </div>
        </section>

        <section>
          <h3 className="text-base text-foreground mb-3">4. Educational Content and Intellectual Property</h3>
          <p className="text-muted-foreground mb-4">
            All educational content, including but not limited to courses, videos, assessments, and AI-generated materials, are protected by copyright and other intellectual property laws. You may access and use the content solely for personal, non-commercial educational purposes.
          </p>
        </section>

        <section>
          <h3 className="text-base text-foreground mb-3">5. AI-Powered Features</h3>
          <p className="text-muted-foreground mb-4">
            Our platform uses artificial intelligence to personalize learning experiences. By using our service, you understand that AI algorithms analyze your learning patterns, progress, and interactions to provide customized content recommendations and assessments.
          </p>
        </section>

        <section>
          <h3 className="text-base text-foreground mb-3">6. User Conduct</h3>
          <div className="text-muted-foreground space-y-2">
            <p>You agree not to:</p>
            <ul className="list-disc ml-6 space-y-1">
              <li>Use the service for any unlawful purpose</li>
              <li>Share account credentials with others</li>
              <li>Attempt to reverse engineer or copy our AI algorithms</li>
              <li>Upload malicious content or spam</li>
              <li>Violate any applicable laws or regulations</li>
            </ul>
          </div>
        </section>

        <section>
          <h3 className="text-base text-foreground mb-3">7. Payment and Subscriptions</h3>
          <p className="text-muted-foreground mb-4">
            Certain features of our service may require payment. All fees are charged in advance and are non-refundable except as required by law. We reserve the right to change our pricing at any time with reasonable notice.
          </p>
        </section>

        <section>
          <h3 className="text-base text-foreground mb-3">8. Limitation of Liability</h3>
          <p className="text-muted-foreground mb-4">
            EduPlatform shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly.
          </p>
        </section>

        <section>
          <h3 className="text-base text-foreground mb-3">9. Termination</h3>
          <p className="text-muted-foreground mb-4">
            We may terminate or suspend your account and bar access to the service immediately, without prior notice or liability, for any reason whatsoever, including breach of these Terms.
          </p>
        </section>

        <section>
          <h3 className="text-base text-foreground mb-3">10. Contact Information</h3>
          <div className="text-muted-foreground space-y-2">
            <p>If you have any questions about these Terms of Service, please contact us at:</p>
            <div className="bg-muted/50 border border-border rounded-lg p-3">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-primary" />
                <span className="text-primary">legal@eduplatform.com</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );

  const renderPrivacyContent = () => (
    <div className="space-y-6">

      <div className="space-y-6 text-sm leading-relaxed">
        <section>
          <h3 className="text-base text-foreground mb-3">1. Information We Collect</h3>
          <div className="text-muted-foreground space-y-3">
            <div>
              <h4 className="text-sm text-foreground mb-2">Personal Information:</h4>
              <ul className="list-disc ml-6 space-y-1">
                <li>Name, email address, and contact information</li>
                <li>Account credentials and profile information</li>
                <li>Payment information (processed securely by third-party providers)</li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm text-foreground mb-2">Educational Data:</h4>
              <ul className="list-disc ml-6 space-y-1">
                <li>Learning progress and course completion data</li>
                <li>Quiz scores and assessment results</li>
                <li>Learning preferences and engagement metrics</li>
                <li>Content interaction and time spent on platform</li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-base text-foreground mb-3">2. How We Use Your Information</h3>
          <div className="text-muted-foreground space-y-2">
            <p>We use collected information to:</p>
            <ul className="list-disc ml-6 space-y-1">
              <li>Provide personalized learning experiences through AI algorithms</li>
              <li>Track learning progress and provide performance insights</li>
              <li>Improve our educational content and platform features</li>
              <li>Send important updates about your courses and account</li>
              <li>Provide customer support and respond to inquiries</li>
              <li>Conduct research to enhance our AI-powered features</li>
            </ul>
          </div>
        </section>

        <section>
          <h3 className="text-base text-foreground mb-3">3. AI and Machine Learning</h3>
          <p className="text-muted-foreground mb-4">
            Our AI systems analyze your learning patterns, preferences, and performance to create personalized educational experiences. This includes recommending courses, adapting difficulty levels, and providing customized feedback. All AI processing is designed to enhance your learning experience while protecting your privacy.
          </p>
        </section>

        <section>
          <h3 className="text-base text-foreground mb-3">4. Data Sharing and Disclosure</h3>
          <div className="text-muted-foreground space-y-2">
            <p>We do not sell your personal information. We may share information in the following circumstances:</p>
            <ul className="list-disc ml-6 space-y-1">
              <li>With your explicit consent</li>
              <li>To comply with legal obligations</li>
              <li>With trusted service providers who assist in platform operations</li>
              <li>In case of business transfer or merger</li>
            </ul>
          </div>
        </section>

        <section>
          <h3 className="text-base text-foreground mb-3">5. Data Security</h3>
          <p className="text-muted-foreground mb-4">
            We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. This includes encryption, secure servers, and regular security audits.
          </p>
        </section>

        <section>
          <h3 className="text-base text-foreground mb-3">6. Data Retention</h3>
          <p className="text-muted-foreground mb-4">
            We retain your personal information only as long as necessary to provide services and fulfill legal obligations. Educational progress data may be retained longer to maintain learning continuity and provide historical insights.
          </p>
        </section>

        <section>
          <h3 className="text-base text-foreground mb-3">7. Your Rights</h3>
          <div className="text-muted-foreground space-y-2">
            <p>You have the right to:</p>
            <ul className="list-disc ml-6 space-y-1">
              <li>Access and review your personal information</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your account and data</li>
              <li>Export your learning data</li>
              <li>Opt out of certain data processing activities</li>
            </ul>
          </div>
        </section>

        <section>
          <h3 className="text-base text-foreground mb-3">8. Cookies and Tracking</h3>
          <p className="text-muted-foreground mb-4">
            We use cookies and similar technologies to enhance your experience, remember preferences, and analyze platform usage. You can control cookie settings through your browser preferences.
          </p>
        </section>

        <section>
          <h3 className="text-base text-foreground mb-3">9. Children's Privacy</h3>
          <p className="text-muted-foreground mb-4">
            Our service is not intended for children under 13. We do not knowingly collect personal information from children under 13. If we become aware of such collection, we will take steps to delete the information.
          </p>
        </section>

        <section>
          <h3 className="text-base text-foreground mb-3">10. Contact Us</h3>
          <div className="text-muted-foreground space-y-2">
            <p>For privacy-related questions or requests, contact us at:</p>
            <div className="bg-muted/50 border border-border rounded-lg p-3">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-primary" />
                <span className="text-primary">privacy@eduplatform.com</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] p-0 gap-0 bg-card/95 backdrop-blur-md border border-border/50 m-4">
        <DialogHeader className="p-6 pb-4">
          <DialogTitle className="text-xl text-foreground flex items-center space-x-3">
            {type === "terms" ? (
              <>
                <FileText className="w-5 h-5 text-primary" />
                <span>Terms of Service</span>
              </>
            ) : (
              <>
                <Shield className="w-5 h-5 text-primary" />
                <span>Privacy Policy</span>
              </>
            )}
          </DialogTitle>
        </DialogHeader>
        
       <div className="w-full border-t border-gray-300"></div>
        
        <ScrollArea className="flex-1 max-h-[calc(90vh-200px)] modal-scrollbar">
          <div className="p-6 pr-10">
            {type === "terms" ? renderTermsContent() : renderPrivacyContent()}
          </div>
        </ScrollArea>

        <div className="w-full border-t border-gray-300"></div>
        
        <div className="p-6 pt-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-xs text-muted-foreground">
              <Calendar className="w-3 h-3" />
              <span>Last updated: January 15, 2024</span>
            </div>
            <Button onClick={onClose} className="px-6">
              I Understand
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}