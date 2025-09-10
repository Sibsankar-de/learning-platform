"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader } from '../../components/ui/card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/input';
import { Textarea } from '../../components/ui/textarea';
import { Label } from '../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
// import { Badge } from '../../components/ui/badge';
import { RadioGroup, RadioGroupItem } from '../../components/ui/radio-group';
import { useRouter } from 'next/navigation';
// import { toast } from 'react-toastify';
import {
  Heart,
  Star,
  Send,
  MessageSquare,
  Lightbulb,
  Bug,
  Zap,
  Target,
  Smile,
  Meh,
  Frown,
  ThumbsUp,
  ThumbsDown,
  CheckCircle,
  AlertCircle,
  Sparkles,
  ArrowRight
} from 'lucide-react';

export default function FeedbackPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    rating: '',
    category: '',
    subject: '',
    description: '',
    email: '',
    anonymous: false,
    followUp: false,
    satisfaction: '',
    recommendation: ''
  });

  const [hoveredRating, setHoveredRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // toast.success('Thank you for your feedback! We appreciate your input.', {
    //   description: 'We\'ll review your feedback and get back to you if needed.',
    //   duration: 5000,
    // });
    
    setIsSubmitting(false);
    setFormData({
      rating: '',
      category: '',
      subject: '',
      description: '',
      email: '',
      anonymous: false,
      followUp: false,
      satisfaction: '',
      recommendation: ''
    });
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const feedbackCategories = [
    { value: 'general', label: 'General Feedback', icon: <MessageSquare className="w-4 h-4" /> },
    { value: 'feature', label: 'Feature Request', icon: <Lightbulb className="w-4 h-4" /> },
    { value: 'bug', label: 'Bug Report', icon: <Bug className="w-4 h-4" /> },
    { value: 'course', label: 'Course Content', icon: <Target className="w-4 h-4" /> },
    { value: 'performance', label: 'Performance Issue', icon: <Zap className="w-4 h-4" /> },
    { value: 'ui', label: 'User Interface', icon: <Sparkles className="w-4 h-4" /> }
  ];

  const satisfactionOptions = [
    { value: 'very-satisfied', label: 'Very Satisfied', icon: <Smile className="w-5 h-5 text-green-500" /> },
    { value: 'satisfied', label: 'Satisfied', icon: <ThumbsUp className="w-5 h-5 text-blue-500" /> },
    { value: 'neutral', label: 'Neutral', icon: <Meh className="w-5 h-5 text-yellow-500" /> },
    { value: 'dissatisfied', label: 'Dissatisfied', icon: <ThumbsDown className="w-5 h-5 text-orange-500" /> },
    { value: 'very-dissatisfied', label: 'Very Dissatisfied', icon: <Frown className="w-5 h-5 text-red-500" /> }
  ];

  const renderStarRating = () => {
    return (
      <div className="flex items-center gap-2">
        {[1, 2, 3, 4, 5].map((rating) => (
          <button
            key={rating}
            type="button"
            className="transition-transform hover:scale-110"
            onMouseEnter={() => setHoveredRating(rating)}
            onMouseLeave={() => setHoveredRating(0)}
            onClick={() => handleInputChange('rating', rating.toString())}
          >
            <Star
              className={`w-8 h-8 transition-colors ${
                rating <= (hoveredRating || parseInt(formData.rating))
                  ? 'fill-yellow-400 text-yellow-400'
                  : 'text-muted-foreground hover:text-yellow-300'
              }`}
            />
          </button>
        ))}
        {formData.rating && (
          <span className="ml-3 text-sm text-muted-foreground">
            {formData.rating === '5' ? 'Excellent!' : 
             formData.rating === '4' ? 'Very Good' :
             formData.rating === '3' ? 'Good' :
             formData.rating === '2' ? 'Fair' : 'Poor'}
          </span>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-feedback-animated relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="feedback-particle particle-1"></div>
        <div className="feedback-particle particle-2"></div>
        <div className="feedback-particle particle-3"></div>
        <div className="feedback-particle particle-4"></div>
        <div className="feedback-particle particle-5"></div>
        <div className="feedback-glow glow-1"></div>
        <div className="feedback-glow glow-2"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        {/* Hero Section */}
        <div className="text-center mb-12">
          {/* <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 text-lg px-4 py-2">
            <Heart className="w-4 h-4 mr-2" />
            Your Feedback Matters
          </Badge> */}
          
          <h1 className="mb-6 text-4xl font-semibold lg:text-5xl bg-gradient-to-r from-primary via-violet-600 to-purple-600 bg-clip-text text-transparent">
            Help Us Improve EduPlatform
          </h1>
          
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Your thoughts and suggestions drive our innovation. Share your experience 
            and help us create an even better learning platform.
          </p>
        </div>

        <div className="flex ">
          {/* Feedback Stats Sidebar */}
          {/* <div className="lg:col-span-1 space-y-6">
            <Card className="bg-card/60 backdrop-blur-sm border-primary/10">
              <CardHeader>
                <h3 className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  Feedback Impact
                </h3>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-primary/5 rounded-lg">
                  <span className="text-sm">Ideas Implemented</span>
                  <Badge className="bg-primary/20 text-primary">127</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-green-500/10 rounded-lg">
                  <span className="text-sm">Bugs Fixed</span>
                  <Badge className="bg-green-500/20 text-green-600">89</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-blue-500/10 rounded-lg">
                  <span className="text-sm">Features Added</span>
                  <Badge className="bg-blue-500/20 text-blue-600">45</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
              <CardContent className="pt-6">
                <div className="text-center">
                  <Sparkles className="w-12 h-12 mx-auto mb-4 text-primary" />
                  <h3 className="mb-2">Recognition Program</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Top contributors get featured in our monthly newsletter and receive special badges!
                  </p>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => navigateTo('profile')}
                  >
                    View My Contributions
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div> */}

          {/* Main Feedback Form */}
          <div className="lg:col-span-2">
            <Card className="bg-card/60 backdrop-blur-sm border-primary/10 shadow-2xl">
              <CardHeader className="text-center">
                <h2 className="text-4xl mb-2">Share Your Feedback</h2>
                <p className="text-muted-foreground">
                  Every piece of feedback helps us build a better learning experience
                </p>
              </CardHeader>
              <div className='border mb-4'></div>
              
              <CardContent className="space-y-8">
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Overall Rating */}
                  <div className="space-y-4 flex items-center justify-center flex-col">
                    <Label className="text-lg">How would you rate your overall experience? *</Label>
                    {renderStarRating()}
                  </div>

                  {/* Satisfaction Level */}
                  <div className="space-y-4 flex items-center justify-center flex-col ">
                    <Label className="text-lg ">How satisfied are you with EduPlatform?</Label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                      {satisfactionOptions.map((option) => (
                        <div key={option.value}>
                          <Label htmlFor={option.value} className="cursor-pointer">
                            <div className={`p-4 rounded-lg border-2 transition-all text-center hover:bg-primary/5 ${
                              formData.satisfaction === option.value
                                ? 'border-primary bg-primary/10'
                                : 'border-border'
                            }`}>
                              <div className="flex justify-center mb-2">
                                {option.icon}
                              </div>
                              <span className="text-xs">{option.label}</span>
                            </div>
                          </Label>
                          <input
                            type="radio"
                            id={option.value}
                            name="satisfaction"
                            value={option.value}
                            checked={formData.satisfaction === option.value}
                            onChange={(e) => handleInputChange('satisfaction', e.target.value)}
                            className="sr-only"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Category and Subject */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Feedback Category *</Label>
                      <Select onValueChange={(value) => handleInputChange('category', value)}>
                        <SelectTrigger className="bg-input-background border-primary/20 focus:border-primary/40">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {feedbackCategories.map((category) => (
                            <SelectItem key={category.value} value={category.value}>
                              <div className="flex items-center gap-2">
                                {category.icon}
                                {category.label}
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject *</Label>
                      <Input
                        id="subject"
                        value={formData.subject}
                        onChange={(e) => handleInputChange('subject', e.target.value)}
                        placeholder="Brief summary of your feedback"
                        className="bg-input-background border-primary/20 focus:border-primary/40"
                        required
                      />
                    </div>
                  </div>

                  {/* Detailed Feedback */}
                  <div className="space-y-2">
                    <Label htmlFor="description">Tell us more about your experience *</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      placeholder="Please provide detailed feedback. What did you like? What could be improved? Any specific suggestions?"
                      className="bg-input-background border-primary/20 focus:border-primary/40 min-h-32 resize-none"
                      required
                    />
                  </div>

                  {/* Recommendation */}
                  <div className="space-y-4 ">
                    <Label>Would you recommend EduPlatform to others?</Label>
                    <RadioGroup
                      value={formData.recommendation}
                      onValueChange={(value) => handleInputChange('recommendation', value)}
                      className="flex gap-6"
                    >
                      <div className="flex items-center space-x-2 justify-center">
                        <RadioGroupItem value="definitely" id="definitely" />
                        <Label htmlFor="definitely" className="cursor-pointer">Definitely</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="probably" id="probably" />
                        <Label htmlFor="probably" className="cursor-pointer">Probably</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="maybe" id="maybe" />
                        <Label htmlFor="maybe" className="cursor-pointer">Maybe</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="no" id="no" />
                        <Label htmlFor="no" className="cursor-pointer">No</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* Contact Information */}
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email (optional)</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder="your.email@example.com"
                        className="bg-input-background border-primary/20 focus:border-primary/40"
                      />
                      <p className="text-xs text-muted-foreground">
                        We may contact you for clarification or to thank you personally
                      </p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <input
                        id="anonymous"
                        type="checkbox"
                        checked={formData.anonymous}
                        onChange={(e) => handleInputChange("anonymous", e.target.checked)}
                        className="h-5 w-5 rounded border-gray-300 text-[var(--primary)] focus:ring-[var(--primary)] cursor-pointer"
                        />

                        <Label htmlFor="anonymous" className="cursor-pointer">
                          Submit anonymously
                        </Label>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <input
                          id="followUp"
                          type="checkbox"
                          checked={formData.followUp}
                          onChange={(e) => handleInputChange("followUp", e.target.checked)}
                          className="h-5 w-5 rounded border-gray-300 text-[var(--primary)] focus:ring-[var(--primary)] cursor-pointer"
                        />
                        <Label htmlFor="followUp" className="cursor-pointer">
                          I'd like to be contacted about this feedback
                        </Label>
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-6 flex justify-center items-center ">
                    <Button 
                      type="submit" 
                      size="lg" 
                      className=" flex items-center justify-center  w-80 bg-gradient-to-r from-primary to-violet-600 hover:from-primary/90 hover:to-violet-600/90 text-lg py-6"
                      disabled={isSubmitting || !formData.rating || !formData.category || !formData.subject || !formData.description}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 mr-2 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5 mr-2" />
                          Submit Feedback
                        </>
                      )}
                    </Button>
                  </div>
                </form>

                {/* Additional Info */}
                <div className="pt-6 border-t border-primary/10">
                  <div className="flex items-start gap-3 p-4 bg-primary/5 rounded-lg">
                    <AlertCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <div className="text-sm">
                      <p className="mb-1">
                        <span className="text-foreground">Privacy Notice:</span> Your feedback helps us improve. 
                        We treat all submissions confidentially and never share personal information.
                      </p>
                      <p className="text-muted-foreground">
                        Typical response time: 2-3 business days for questions requiring follow-up.
                      </p>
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