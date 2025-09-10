"use client";

import React from "react";
import { Card, CardContent } from "../../components/ui/card";
import { Button } from "../../components/ui/Button";
import { useRouter } from "next/navigation";
import { BookOpen, Users, Award, ArrowRight } from "lucide-react";

export default function AboutPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-24">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <h1 className="mb-6 text-4xl font-semibold">About EduTrack</h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            We're transforming education through innovative AI technology,
            making quality learning accessible to everyone, everywhere.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {/* <Button 
              onClick={() => router.push('/course')}
              className='flex items-center justify-center'
            >
              <BookOpen className="w-5 h-5 mr-2" />
              Explore Courses
            </Button>
            <Button 
              onClick={() => router.push('/signup')}
              variant="outline"
              className='flex items-center justify-center'
            >
              Get Started
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button> */}
          </div>
        </section>

        {/* Stats */}
        <section className="mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-2xl mb-2 text-primary">500K+</div>
                <p className="text-muted-foreground">Students</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-2xl mb-2 text-primary">1,500+</div>
                <p className="text-muted-foreground">Courses</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-2xl mb-2 text-primary">98%</div>
                <p className="text-muted-foreground">Success Rate</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-2xl mb-2 text-primary">50+</div>
                <p className="text-muted-foreground">Countries</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Mission */}
        <section className="mb-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="mb-6">Our Mission</h2>
              <p className="text-muted-foreground mb-6">
                EduTrack exists to democratize education through technology. We
                believe that everyone deserves access to high-quality learning
                experiences, regardless of their location, background, or
                circumstances.
              </p>
              <p className="text-muted-foreground">
                Our AI-powered platform creates personalized learning paths,
                provides real-time feedback, and connects students with a global
                community of learners and educators.
              </p>
            </div>
            <Card>
              <CardContent className="p-8">
                <h3 className="mb-6 font-semibold text-center">
                  Why Choose EduTrack?
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <BookOpen className="w-8 h-8 mx-auto mb-2 text-primary" />
                    <p className="text-sm text-muted-foreground">
                      Interactive Content
                    </p>
                  </div>
                  <div className="text-center">
                    <Award className="w-8 h-8 mx-auto mb-2 text-primary" />
                    <p className="text-sm text-muted-foreground">
                      Certified Learning
                    </p>
                  </div>
                  <div className="text-center">
                    <Users className="w-8 h-8 mx-auto mb-2 text-primary" />
                    <p className="text-sm text-muted-foreground">AI Support</p>
                  </div>
                  <div className="text-center">
                    <Award className="w-8 h-8 mx-auto mb-2 text-primary" />
                    <p className="text-sm text-muted-foreground">
                      Goal Tracking
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* CTA */}
        <section>
          <Card
            className="bg-gradient-to-tr from-purple-300 via-violet-400 to-pink-300 
            dark:bg-gradient-to-br dark:from-purple-900 dark:via-violet-800 dark:to-indigo-900 text-gray-900 dark:text-gray-100"
          >
            <CardContent className="py-12 text-center">
              <h2 className="mb-4 text-gray-900 dark:text-gray-100 text-3xl font-semibold">
                Start Your Learning Journey Today
              </h2>
              <p className="mb-8 opacity-90 max-w-2xl mx-auto ">
                Join thousands of learners who have transformed their careers
                and lives through our innovative AI-powered education platform.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={() => router.push("/signup")}
                  className="bg-white font-semibold hover:bg-gray-100 text-gray-900 dark:text-primary flex items-center justify-center"
                >
                  Get Started
                </Button>
                {/* <Button 
                  onClick={() => router.push('/course')}
                  variant="outline"
                  className="border-white text-white hover:bg-white/10"
                >
                  Browse Courses
                </Button> */}
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
