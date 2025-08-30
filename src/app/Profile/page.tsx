"use client"

import { Button } from "../../components/ui/Button";
import { Card, CardContent} from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Progress } from "../../components/ui/progress";

import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Award,
  Calendar,
  ExternalLink,
  Github,
  Globe,
  MapPin,
  Mail,
  Phone,
  BookOpen,
  Trophy,
  Target,
  Star,
  Download,
  Eye,
  Clock,
  User,
  GraduationCap,
  Code,
  TrendingUp,
  Settings
} from "lucide-react";

export default function ProfilePage() {
  const router = useRouter();

  // Mock user data
  const user = {
    fullName: "Alex Johnson",
    username: "alexj_dev",
    email: "alex.johnson@example.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    bio: "Full-stack developer passionate about creating innovative web applications. Currently learning advanced React patterns and exploring AI integration in modern web development.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
    joinDate: "January 2023",
    stats: {
      coursesCompleted: 12,
      certificates: 8,
      projects: 15,
      totalHours: 245,
      currentStreak: 42,
      averageScore: 92
    }
  };

  // Mock projects data
  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce application built with React, Node.js, and MongoDB. Features include user authentication, shopping cart, payment processing, and admin dashboard.",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      githubUrl: "https://github.com/alexj/ecommerce-platform",
      liveUrl: "https://ecommerce-demo.vercel.app",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop",
      featured: true
    },
    {
      id: 2,
      title: "Task Management App",
      description: "Collaborative task management application with real-time updates, team collaboration features, and project tracking capabilities.",
      technologies: ["Vue.js", "Express", "Socket.io", "PostgreSQL"],
      githubUrl: "https://github.com/alexj/task-manager",
      liveUrl: "https://taskapp-demo.netlify.app",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop",
      featured: false
    },
    {
      id: 3,
      title: "Weather Dashboard",
      description: "Interactive weather dashboard with location-based forecasts, historical data visualization, and customizable weather alerts.",
      technologies: ["React", "Chart.js", "Weather API", "Tailwind"],
      githubUrl: "https://github.com/alexj/weather-dashboard",
      liveUrl: "https://weather-app-demo.com",
      image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=400&h=300&fit=crop",
      featured: false
    }
  ];

  // Mock certificates data
  const certificates = [
    {
      id: 1,
      title: "Advanced React Development",
      issuer: "Tech Academy",
      issuedDate: "March 2024",
      credentialId: "REACT-ADV-2024-001",
      skills: ["React", "Redux", "TypeScript", "Testing"],
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=200&fit=crop"
    },
    {
      id: 2,
      title: "Full-Stack JavaScript",
      issuer: "CodeMaster University",
      issuedDate: "January 2024",
      credentialId: "JS-FULL-2024-089",
      skills: ["JavaScript", "Node.js", "Express", "MongoDB"],
      image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=200&fit=crop"
    },
    {
      id: 3,
      title: "Cloud Architecture",
      issuer: "Cloud Experts",
      issuedDate: "December 2023",
      credentialId: "CLOUD-ARCH-2023-156",
      skills: ["AWS", "Docker", "Kubernetes", "DevOps"],
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=200&fit=crop"
    }
  ];

  // Mock completed courses data
  const completedCourses = [
    {
      id: 1,
      title: "Complete React Developer Course",
      instructor: "Sarah Wilson",
      completedDate: "March 15, 2024",
      duration: "40 hours",
      rating: 5,
      progress: 100,
      certificate: true,
      thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=300&h=200&fit=crop"
    },
    {
      id: 2,
      title: "Node.js and Express Masterclass",
      instructor: "Mike Chen",
      completedDate: "February 28, 2024",
      duration: "35 hours",
      rating: 5,
      progress: 100,
      certificate: true,
      thumbnail: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=300&h=200&fit=crop"
    },
    {
      id: 3,
      title: "Advanced JavaScript Concepts",
      instructor: "Emily Rodriguez",
      completedDate: "January 20, 2024",
      duration: "25 hours",
      rating: 4,
      progress: 100,
      certificate: false,
      thumbnail: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=300&h=200&fit=crop"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <div className="border-b bg-card/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              onClick={() => router.push("/")}
              className="hover:bg-primary/10 text-muted-foreground hover:text-primary"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
            <Button
              variant="outline"
              onClick={() => router.push("/settings/general")}
              className="border-primary/20 hover:bg-primary/5 text-primary"
            >
              <Settings className="w-4 h-4 mr-2" />
              Edit Profile
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Hero Section */}
        <div className="relative mb-12">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent rounded-3xl blur-3xl"></div>
          <Card className="relative border-primary/20 bg-card/90 backdrop-blur-sm overflow-hidden">
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent"></div>
            <CardContent className="p-8 md:p-12">
              <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8">
                {/* Avatar and Basic Info */}
                <div className="flex flex-col items-center lg:items-start">
                  <div className="relative mb-6">
                    <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl scale-110"></div>
                    <Avatar className="relative h-32 w-32 border-4 border-primary/30 shadow-2xl">
                      <AvatarImage src={user.avatar} className="object-cover" />
                      <AvatarFallback className="text-2xl bg-primary/10 text-primary">
                        {user.fullName.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-green-500 border-4 border-card rounded-full flex items-center justify-center">
                      <div className="w-3 h-3 bg-white rounded-full"></div>
                    </div>
                  </div>
                  
                  <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 hover:bg-primary/20">
                    <Calendar className="w-3 h-3 mr-1" />
                    Member since {user.joinDate}
                  </Badge>
                </div>

                {/* Profile Details */}
                <div className="flex-1 text-center lg:text-left">
                  <h1 className="text-4xl mb-3 bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
                    {user.fullName}
                  </h1>
                  <p className="text-xl text-primary mb-4">@{user.username}</p>
                  
                  <p className="text-muted-foreground mb-8 max-w-2xl leading-relaxed">
                    {user.bio}
                  </p>

                  {/* Contact Info */}
                  <div className="flex flex-wrap justify-center lg:justify-start gap-6 mb-8">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group">
                      <Mail className="w-4 h-4 group-hover:scale-110 transition-transform" />
                      {user.email}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group">
                      <Phone className="w-4 h-4 group-hover:scale-110 transition-transform" />
                      {user.phone}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group">
                      <MapPin className="w-4 h-4 group-hover:scale-110 transition-transform" />
                      {user.location}
                    </div>
                  </div>

                  {/* Quick Stats */}
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 rounded-xl bg-primary/5 border border-primary/10">
                      <div className="text-2xl mb-1 text-primary">{user.stats.currentStreak}</div>
                      <div className="text-sm text-muted-foreground">Day Streak</div>
                    </div>
                    <div className="text-center p-4 rounded-xl bg-green-500/5 border border-green-500/10">
                      <div className="text-2xl mb-1 text-green-600">{user.stats.averageScore}%</div>
                      <div className="text-sm text-muted-foreground">Avg Score</div>
                    </div>
                    <div className="text-center p-4 rounded-xl bg-blue-500/5 border border-blue-500/10 md:col-span-1 col-span-2">
                      <div className="text-2xl mb-1 text-blue-600">{user.stats.totalHours}h</div>
                      <div className="text-sm text-muted-foreground">Learning Time</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="group hover:shadow-xl transition-all duration-300 border-primary/20 hover:border-primary/40 hover:-translate-y-1">
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-blue-500/20 to-blue-600/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <BookOpen className="w-8 h-8 text-blue-600" />
              </div>
              <div className="text-3xl mb-2 text-blue-600">{user.stats.coursesCompleted}</div>
              <div className="text-sm text-muted-foreground">Courses Completed</div>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-xl transition-all duration-300 border-primary/20 hover:border-primary/40 hover:-translate-y-1">
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-green-500/20 to-green-600/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Award className="w-8 h-8 text-green-600" />
              </div>
              <div className="text-3xl mb-2 text-green-600">{user.stats.certificates}</div>
              <div className="text-sm text-muted-foreground">Certificates Earned</div>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-xl transition-all duration-300 border-primary/20 hover:border-primary/40 hover:-translate-y-1">
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-purple-500/20 to-purple-600/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Code className="w-8 h-8 text-purple-600" />
              </div>
              <div className="text-3xl mb-2 text-purple-600">{user.stats.projects}</div>
              <div className="text-sm text-muted-foreground">Projects Built</div>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-xl transition-all duration-300 border-primary/20 hover:border-primary/40 hover:-translate-y-1">
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <TrendingUp className="w-8 h-8 text-primary" />
              </div>
              <div className="text-3xl mb-2 text-primary">{user.stats.totalHours}</div>
              <div className="text-sm text-muted-foreground">Learning Hours</div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="projects" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8 bg-muted/50 p-1 h-auto">
            <TabsTrigger 
              value="projects" 
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground py-3 px-6 rounded-lg transition-all duration-300"
            >
              <Code className="w-4 h-4 mr-2" />
              Projects
            </TabsTrigger>
            <TabsTrigger 
              value="certificates" 
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground py-3 px-6 rounded-lg transition-all duration-300"
            >
              <Award className="w-4 h-4 mr-2" />
              Certificates
            </TabsTrigger>
            <TabsTrigger 
              value="courses" 
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground py-3 px-6 rounded-lg transition-all duration-300"
            >
              <GraduationCap className="w-4 h-4 mr-2" />
              Courses
            </TabsTrigger>
          </TabsList>

          {/* Projects Tab */}
          <TabsContent value="projects" className="space-y-8">
            {/* Section Header */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl mb-2">My Projects</h2>
                <p className="text-muted-foreground">A showcase of my technical expertise and creativity</p>
              </div>
              <Badge variant="outline" className="bg-primary/5 border-primary/30 text-primary">
                {projects.length} Projects
              </Badge>
            </div>

            {/* Featured Project */}
            {projects.filter(p => p.featured).map((project) => (
              <Card key={project.id} className="group relative overflow-hidden border-primary/20 bg-gradient-to-br from-card via-card to-primary/3 hover:shadow-2xl transition-all duration-500">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative flex flex-col lg:flex-row">
                  <div className="lg:w-1/2 h-72 lg:h-auto relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent z-10"></div>
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />

                    <div className="absolute top-4 left-4 z-20">
                      <Badge className="bg-gradient-to-r from-primary to-purple-600 text-white shadow-lg">
                        <Star className="w-3 h-3 mr-1" />
                        Featured Project
                      </Badge>
                    </div>
                  </div>
                  <div className="lg:w-1/2 p-8 lg:p-10 flex flex-col justify-center">
                    <h3 className="text-3xl mb-4 group-hover:text-primary transition-colors duration-300">{project.title}</h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed text-lg">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.technologies.map((tech, index) => (
                        <Badge 
                          key={index} 
                          variant="secondary" 
                          className="bg-gradient-to-r from-primary/10 to-purple-500/10 border border-primary/20 text-primary hover:bg-primary/15 hover:scale-105 transition-all duration-200"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex gap-4">
                      {project.githubUrl && (
                        <Button variant="outline" className=" justify-center align-middle flex-1 border-primary/30 hover:bg-primary/10 hover:border-primary/50 group/btn" asChild>
                          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="flex gap-1">
                            <Github className="w-5 h-5 mr-2 group-hover/btn:scale-110 transition-transform" />
                            View Code
                          </a>
                        </Button>
                      )}
                      {project.liveUrl && (
                        <Button size="lg" className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 shadow-lg hover:shadow-xl justify-center align-middle flex-1 transition-all duration-300 group/btn" asChild>
                          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex gap-1">
                            <ExternalLink className="w-5 h-5 mr-2 group-hover/btn:scale-110 transition-transform" />
                            Live Demo
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            ))}

            {/* Other Projects Grid */}
            <div className="space-y-4">
              <h3 className="text-xl text-muted-foreground">Other Projects</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {projects.filter(p => !p.featured).map((project) => (
                  <Card key={project.id} className="group hover:shadow-xl transition-all duration-300 border-primary/20 hover:border-primary/40 overflow-hidden bg-gradient-to-br from-card to-primary/2 hover:-translate-y-2">
                    <div className="relative">
                      <div className="aspect-video overflow-hidden">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="flex gap-2">
                          {project.githubUrl && (
                            <Button size="sm" variant="secondary" className="bg-white/90 hover:bg-white text-black shadow-lg" asChild>
                              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                                <Github className="w-4 h-4 hover:text-white" />
                              </a>
                            </Button>
                          )}
                          {project.liveUrl && (
                            <Button size="sm" className="bg-primary hover:bg-primary/90 shadow-lg" asChild>
                              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                                <ExternalLink className="w-4 h-4" />
                              </a>
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-xl mb-3 group-hover:text-primary transition-colors duration-300">{project.title}</h3>
                      <p className="text-muted-foreground mb-4 text-sm leading-relaxed line-clamp-2">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {project.technologies.slice(0, 3).map((tech, index) => (
                          <Badge key={index} variant="secondary" className="text-xs bg-primary/10 text-primary border-primary/20">
                            {tech}
                          </Badge>
                        ))}
                        {project.technologies.length > 3 && (
                          <Badge variant="secondary" className="text-xs bg-muted/50 text-muted-foreground">
                            +{project.technologies.length - 3}
                          </Badge>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Certificates Tab */}
          <TabsContent value="certificates" className="space-y-8">
            {/* Section Header */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl mb-2">Professional Certificates</h2>
                <p className="text-muted-foreground">Industry-recognized certifications and achievements</p>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="outline" className="bg-green-50 border-green-200 text-green-700 dark:bg-green-950 dark:border-green-800 dark:text-green-300">
                  <Award className="w-3 h-3 mr-1" />
                  {certificates.length} Verified
                </Badge>
              </div>
            </div>

            {/* Certificates Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {certificates.map((certificate, index) => (
                <Card key={certificate.id} className="group hover:shadow-2xl transition-all duration-500 border-primary/20 hover:border-primary/40 overflow-hidden bg-gradient-to-br from-card to-primary/3 hover:-translate-y-1">
                  <div className="relative">
                    <div className="aspect-[4/3] overflow-hidden bg-gradient-to-br from-primary/5 to-purple-500/5">
                      <img
                        src={certificate.image}
                        alt={certificate.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent group-hover:from-black/80 transition-all duration-300"></div>
                    </div>
                    
                    {/* Verification Badge */}
                    <Badge className="absolute top-4 right-4 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 shadow-lg border-0 text-white">
                      <Award className="w-3 h-3 mr-1" />
                      Verified
                    </Badge>

                    {/* Certificate Number */}
                    <div className="absolute top-4 left-4">
                      <div className="w-8 h-8 bg-primary/20 backdrop-blur-sm rounded-full flex items-center justify-center text-sm text-white border border-white/20">
                        {index + 1}
                      </div>
                    </div>

                    {/* Quick Actions Overlay */}
                    <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="flex gap-2">
                        <Button variant="secondary" className="flex-1 justify-center align-middle bg-white/80 text-black hover:text-white">
                          <Eye className="w-4 h-4 mr-1" />
                          View
                        </Button>
                        <Button size="sm" className="flex-1 justify-center align-middle bg-primary/90 hover:bg-primary backdrop-blur-sm">
                          <Download className="w-4 h-4 mr-1" />
                          Download
                        </Button>
                      </div>
                    </div>
                  </div>

                  <CardContent className="p-6 space-y-4">
                    <div>
                      <h3 className="text-lg mb-2 group-hover:text-primary transition-colors duration-300 line-clamp-1">{certificate.title}</h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        <span>Issued by {certificate.issuer}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {certificate.issuedDate}
                        </span>
                        <span>ID: {certificate.credentialId}</span>
                      </div>
                    </div>

                    {/* Skills Tags */}
                    <div className="flex flex-wrap gap-1">
                      {certificate.skills.slice(0, 3).map((skill, skillIndex) => (
                        <Badge 
                          key={skillIndex} 
                          variant="secondary" 
                          className="text-xs bg-gradient-to-r from-primary/10 to-purple-500/10 border border-primary/20 text-primary hover:bg-primary/15 transition-colors"
                        >
                          {skill}
                        </Badge>
                      ))}
                      {certificate.skills.length > 3 && (
                        <Badge variant="secondary" className="text-xs bg-muted/50 text-muted-foreground">
                          +{certificate.skills.length - 3}
                        </Badge>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="pt-2 border-t border-border/50">
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="flex-1 justify-center align-middle border-primary/20 hover:bg-primary/5 text-xs">
                          <Globe className="w-3 h-3 mr-1" />
                          Verify
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1 justify-center align-middle border-primary/20 hover:bg-primary/5 text-xs">
                          <ExternalLink className="w-3 h-3 mr-1" />
                          Share
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Achievement Summary */}
            <Card className="bg-gradient-to-r from-primary/5 via-purple-500/5 to-primary/5 border-primary/20">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-purple-600 rounded-xl flex items-center justify-center">
                    <Trophy className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg mb-1">Professional Achievement</h3>
                    <p className="text-muted-foreground text-sm">
                      Completed {certificates.length} industry certifications with verified credentials
                    </p>
                  </div>
                  <Button variant="outline" className="border-primary/30 hover:bg-primary/10">
                    <Download className="w-4 h-4 mr-2" />
                    Download All
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Courses Tab */}
          <TabsContent value="courses" className="space-y-8">
            {/* Section Header */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl mb-2">Completed Courses</h2>
                <p className="text-muted-foreground">My learning journey and skill development</p>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="outline" className="bg-blue-50 border-blue-200 text-blue-700 dark:bg-blue-950 dark:border-blue-800 dark:text-blue-300">
                  <GraduationCap className="w-3 h-3 mr-1" />
                  {completedCourses.length} Completed
                </Badge>
              </div>
            </div>

            {/* Course Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-purple-500/5">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl text-primary mb-1">
                    {Math.round(completedCourses.reduce((acc, course) => acc + course.rating, 0) / completedCourses.length * 10) / 10}
                  </div>
                  <div className="text-sm text-muted-foreground">Average Rating</div>
                </CardContent>
              </Card>
              <Card className="border-primary/20 bg-gradient-to-br from-blue-500/5 to-primary/5">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl text-blue-600 mb-1">
                    {completedCourses.reduce((acc, course) => {
                      const hours = parseInt(course.duration.match(/\d+/)?.[0] || '0');
                      return acc + hours;
                    }, 0)}h
                  </div>
                  <div className="text-sm text-muted-foreground">Total Learning Time</div>
                </CardContent>
              </Card>
              <Card className="border-primary/20 bg-gradient-to-br from-green-500/5 to-blue-500/5">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl text-green-600 mb-1">
                    {completedCourses.filter(course => course.certificate).length}
                  </div>
                  <div className="text-sm text-muted-foreground">With Certificates</div>
                </CardContent>
              </Card>
            </div>

            {/* Courses List */}
            <div className="space-y-6">
              {completedCourses.map((course, index) => (
                <Card key={course.id} className="group hover:shadow-xl transition-all duration-500 border-primary/20 hover:border-primary/40 overflow-hidden bg-gradient-to-r from-card via-card to-primary/3">
                  <div className="flex flex-col lg:flex-row">
                    {/* Course Thumbnail */}
                    <div className="lg:w-64 h-40 lg:h-auto relative overflow-hidden">
                      <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                      
                      {/* Course Number */}
                      <div className="absolute top-3 left-3">
                        <div className="w-8 h-8 bg-primary/80 backdrop-blur-sm rounded-full flex items-center justify-center text-sm text-white border border-white/20">
                          {index + 1}
                        </div>
                      </div>

                      {/* Certificate Badge */}
                      {course.certificate && (
                        <Badge className="absolute top-3 right-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white border-0 shadow-lg">
                          <Award className="w-3 h-3 mr-1" />
                          Certified
                        </Badge>
                      )}
                    </div>

                    {/* Course Details */}
                    <div className="flex-1 p-6 lg:p-8">
                      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between h-full">
                        <div className="flex-1 space-y-4">
                          {/* Title and Instructor */}
                          <div>
                            <h3 className="text-xl mb-2 group-hover:text-primary transition-colors duration-300">{course.title}</h3>
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <User className="w-4 h-4" />
                              <span>Instructor: {course.instructor}</span>
                            </div>
                          </div>

                          {/* Course Meta */}
                          <div className="flex flex-wrap items-center gap-6 text-sm">
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <Calendar className="w-4 h-4 text-primary" />
                              <span>Completed: {course.completedDate}</span>
                            </div>
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <Clock className="w-4 h-4 text-primary" />
                              <span>Duration: {course.duration}</span>
                            </div>
                          </div>

                          {/* Rating */}
                          <div className="flex items-center gap-3">
                            <span className="text-sm text-muted-foreground">My Rating:</span>
                            <div className="flex items-center gap-1">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-4 h-4 transition-colors ${
                                    i < course.rating
                                      ? 'fill-yellow-400 text-yellow-400'
                                      : 'text-muted-foreground/30'
                                  }`}
                                />
                              ))}
                              <span className="ml-2 text-sm text-muted-foreground">({course.rating}/5)</span>
                            </div>
                          </div>

                          {/* Progress Visualization */}
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-muted-foreground">Course Progress</span>
                              <span className="text-primary">100%</span>
                            </div>
                            <Progress value={100} className="h-2" />
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-col gap-3 mt-6 lg:mt-0 lg:ml-8 min-w-[140px]">
                          <Button size="sm" variant="outline" className="border-primary/20 hover:bg-primary/5 group/btn">
                            <Eye className="w-4 h-4 mr-2 group-hover/btn:scale-110 transition-transform" />
                            Review Course
                          </Button>
                          {course.certificate && (
                            <Button size="sm" className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 group/btn">
                              <Download className="w-4 h-4 mr-2 group-hover/btn:scale-110 transition-transform" />
                              Get Certificate
                            </Button>
                          )}
                          <Button size="sm" variant="ghost" className="text-muted-foreground hover:text-primary">
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Share
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Learning Summary */}
            <Card className="bg-gradient-to-r from-primary/5 via-blue-500/5 to-purple-500/5 border-primary/20">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-primary rounded-xl flex items-center justify-center">
                    <GraduationCap className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg mb-1">Learning Journey Complete</h3>
                    <p className="text-muted-foreground text-sm">
                      Successfully completed {completedCourses.length} courses with an average rating of {Math.round(completedCourses.reduce((acc, course) => acc + course.rating, 0) / completedCourses.length * 10) / 10} stars
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" className="border-primary/30 hover:bg-primary/10">
                      <Download className="w-4 h-4 mr-2" />
                      Export Transcript
                    </Button>
                    <Button className="bg-primary hover:bg-primary/90" onClick={()=>router.push("/")}>
                      <Target className="w-4 h-4 mr-2" />
                      Continue Learning
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}