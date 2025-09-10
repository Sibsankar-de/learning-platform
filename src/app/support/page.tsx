"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader } from '../../components/ui/card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/input';
import { Textarea } from '../../components/ui/textarea';
import { Label } from '../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Badge } from '../../components/ui/badge';
import { useRouter } from 'next/navigation';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  Headphones,
  Shield,
  Zap,
  CheckCircle,
  ArrowRight,
  User,
  FileText
} from 'lucide-react';

export default function Contact() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: '',
    subject: '',
    message: '',
    priority: 'medium'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    // You can add form submission logic here
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email Support",
      description: "Get help via email within 24 hours",
      contact: "support@eduplatform.com",
      available: "24/7 available"
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Phone Support",
      description: "Speak directly with our support team",
      contact: "+1 (555) 123-4567",
      available: "Mon-Fri, 9AM-6PM IST"
    },
    // {
    //   icon: <MessageCircle className="w-6 h-6" />,
    //   title: "Live Chat",
    //   description: "Chat with us in real-time",
    //   contact: "Available on website",
    //   available: "Mon-Sun, 8AM-10PM PST"
    // }
  ];

  const features = [
    {
      icon: <Headphones className="w-5 h-5 text-primary" />,
      text: "Expert Support Team"
    },
    {
      icon: <Zap className="w-5 h-5 text-primary" />,
      text: "Fast Response Time"
    },
    {
      icon: <Shield className="w-5 h-5 text-primary" />,
      text: "Secure & Private"
    },
    {
      icon: <CheckCircle className="w-5 h-5 text-primary" />,
      text: "99% Satisfaction Rate"
    }
  ];

  return (
    <div className="min-h-screen bg-contact-animated relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="contact-orb orb-1"></div>
        <div className="contact-orb orb-2"></div>
        <div className="contact-orb orb-3"></div>
        <div className="contact-orb orb-4"></div>
        <div className="contact-wave wave-1"></div>
        <div className="contact-wave wave-2"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        {/* Hero Section */}
        <div className="text-center mb-16">
          {/* <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 text-lg px-4 py-2">
            Contact Support
          </Badge>
           */}
          <h1 className="mb-6 text-5xl font-semibold lg:text-6xl bg-gradient-to-r from-primary via-violet-600 to-purple-600 bg-clip-text text-transparent animate-fade-in-up">
            We're Here to Help
          </h1>
          
          <p className="text-xl lg:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto animate-slide-in-left">
            Have a question or need assistance? Our support team is ready to help you succeed 
            on your learning journey.
          </p>

          <div className="flex flex-wrap justify-center gap-6 mb-12">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-2 text-muted-foreground">
                {feature.icon}
                <span className="text-sm">{feature.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            <h2 className="text-2xl text-semibold mb-6">Get in Touch</h2>
            
            {contactInfo.map((info, index) => (
              <Card key={index} className="bg-card/60 backdrop-blur-sm border-primary/10 hover:border-primary/20 transition-all duration-300 hover:scale-105 group">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <div className="text-primary">
                        {info.icon}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="mb-2 group-hover:text-primary transition-colors">
                        {info.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                        {info.description}
                      </p>
                      <div className="space-y-1">
                        <p className="text-sm">{info.contact}</p>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3 text-primary" />
                          <span className="text-xs text-muted-foreground">{info.available}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Quick Links */}
            <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
              <CardHeader>
                <h3 className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-primary" />
                  Quick Resources
                </h3>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  variant="ghost" 
                  className="w-full justify-start text-left h-auto p-3"
                  onClick={() => router.push('/')}
                >
                  <div>
                    <div className="font-medium">Browse Courses</div>
                    <div className="text-xs text-muted-foreground">Explore our course catalog</div>
                  </div>
                  <ArrowRight className="w-4 h-4 ml-auto" />
                </Button>
                <Button 
                  variant="ghost" 
                  className="w-full justify-start text-left h-auto p-3"
                  onClick={() => router.push('/assistant')}
                >
                  <div>
                    <div className="font-medium">AI Assistant</div>
                    <div className="text-xs text-muted-foreground">Learn in depth with our AI Assistant</div>
                  </div>
                  <ArrowRight className="w-4 h-4 ml-auto" />
                </Button>
                <Button 
                  variant="ghost" 
                  className="w-full justify-start text-left h-auto p-3"
                  onClick={() => router.push('/about')}
                >
                  <div>
                    <div className="font-medium">About Us</div>
                    <div className="text-xs text-muted-foreground">Learn more about EduPlatform</div>
                  </div>
                  <ArrowRight className="w-4 h-4 ml-auto" />
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="bg-card/60 backdrop-blur-sm border-primary/10 shadow-2xl">
              <CardHeader className="text-center pb-8">
                <h2 className="text-3xl mb-4">Send us a Message</h2>
                <p className="text-muted-foreground">
                  Fill out the form below and we'll get back to you as soon as possible.
                </p>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name and Email Row */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="flex items-center gap-2">
                        <User className="w-4 h-4 text-primary" />
                        Full Name *
                      </Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        placeholder="Jane Doe"
                        className="bg-input-background border-primary/20 focus:border-primary/40 transition-colors"
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email" className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-primary" />
                        Email Address *
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder="username@email.com"
                        className="bg-input-background border-primary/20 focus:border-primary/40 transition-colors"
                        required
                      />
                    </div>
                  </div>

                  {/* Category and Priority Row */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Support Category *</Label>
                      <Select onValueChange={(value) => handleInputChange('category', value)}>
                        <SelectTrigger className="bg-input-background border-primary/20 focus:border-primary/40">
                          <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="technical">Technical Issues</SelectItem>
                          <SelectItem value="billing">Billing & Payments</SelectItem>
                          <SelectItem value="course">Course Content</SelectItem>
                          <SelectItem value="account">Account Management</SelectItem>
                          <SelectItem value="feature">Feature Request</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label>Priority Level</Label>
                      <Select 
                        defaultValue="medium" 
                        onValueChange={(value) => handleInputChange('priority', value)}
                      >
                        <SelectTrigger className="bg-input-background border-primary/20 focus:border-primary/40">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                          <SelectItem value="urgent">Urgent</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject *</Label>
                    <Input
                      id="subject"
                      value={formData.subject}
                      onChange={(e) => handleInputChange('subject', e.target.value)}
                      placeholder="Brief description of your issue"
                      className="bg-input-background border-primary/20 focus:border-primary/40 transition-colors"
                      required
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      placeholder="Please provide detailed information about your question or issue..."
                      className="bg-input-background border-primary/20 focus:border-primary/40 transition-colors min-h-32 resize-none"
                      required
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4">
                    <Button 
                      type="submit" 
                      size="lg" 
                      className="w-full flex items-center justify-center bg-gradient-to-r from-primary to-violet-600 hover:from-primary/90 hover:to-violet-600/90 text-lg py-6"
                    >
                      <Send className="w-5 h-5 mr-2" />
                      Send Message
                    </Button>
                  </div>
                </form>

                {/* Additional Info */}
                <div className="pt-6 border-t border-primary/10">
                  <div className="bg-primary/5 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle className="w-3 h-3 text-primary" />
                      </div>
                      <div className="text-sm text-muted-foreground">
                        <p className="mb-1">
                          <span className="text-foreground">Response Time:</span> We typically respond within 2-4 hours during business hours.
                        </p>
                        <p>
                          For urgent issues, please call our support line or use live chat for immediate assistance.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}