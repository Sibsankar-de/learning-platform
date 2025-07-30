"use client";

import { useState } from "react";
import { Button } from "../../components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../../components/ui/dialog";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import { ImageWithFallback } from "../../components/ui/ImageWithFallback";
import { useRouter } from "../../components/Router";
import {
  ArrowLeft,
  Edit,
  Plus,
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
  Share,
  Trash2,
  Eye
} from "lucide-react";



// Mock user data
const mockUser = {
  id: 1,
  username: "sarah_dev",
  fullName: "Sarah Johnson",
  email: "sarah.johnson@example.com",
  phone: "+1 (555) 123-4567",
  location: "San Francisco, CA",
  bio: "Full-stack developer passionate about React, Node.js, and creating beautiful user experiences. Always learning and building cool projects!",
  avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b2e5?w=150&h=150&fit=crop&crop=face",
  joinDate: "March 2023",
  stats: {
    coursesCompleted: 12,
    certificates: 8,
    projects: 5,
    totalHours: 156
  }
};

// Mock projects data
const mockProjects = [
  {
    id: 1,
    title: "E-commerce React App",
    description: "A full-featured e-commerce application built with React, Redux, and Node.js. Includes payment integration, user authentication, and admin panel.",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=250&fit=crop",
    technologies: ["React", "Redux", "Node.js", "MongoDB", "Stripe"],
    githubUrl: "https://github.com/sarah/ecommerce-app",
    liveUrl: "https://ecommerce-demo.netlify.app",
    createdAt: "2024-01-15"
  },
  {
    id: 2,
    title: "Task Management Dashboard",
    description: "A modern task management dashboard with drag-and-drop functionality, real-time updates, and team collaboration features.",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=250&fit=crop",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Firebase"],
    githubUrl: "https://github.com/sarah/task-dashboard",
    liveUrl: "https://task-manager-demo.vercel.app",
    createdAt: "2024-02-20"
  },
  {
    id: 3,
    title: "Weather App PWA",
    description: "A progressive web app for weather forecasting with offline capabilities, geolocation, and beautiful animations.",
    image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=400&h=250&fit=crop",
    technologies: ["React", "PWA", "OpenWeather API", "Chart.js"],
    githubUrl: "https://github.com/sarah/weather-pwa",
    liveUrl: "https://weather-pwa-demo.netlify.app",
    createdAt: "2024-03-10"
  }
];

// Mock certificates data
const mockCertificates = [
  {
    id: 1,
    title: "React Developer Certification",
    issuer: "EduPlatform",
    issuedDate: "2024-02-15",
    credentialId: "RC-2024-0215-001",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=300&h=200&fit=crop",
    skills: ["React", "JSX", "Hooks", "State Management"]
  },
  {
    id: 2,
    title: "JavaScript Advanced Concepts",
    issuer: "EduPlatform",
    issuedDate: "2024-01-20",
    credentialId: "JS-2024-0120-001",
    image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=300&h=200&fit=crop",
    skills: ["ES6+", "Async/Await", "Closures", "Prototypes"]
  },
  {
    id: 3,
    title: "Node.js Backend Development",
    issuer: "EduPlatform",
    issuedDate: "2024-03-05",
    credentialId: "NJ-2024-0305-001",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=300&h=200&fit=crop",
    skills: ["Express.js", "MongoDB", "APIs", "Authentication"]
  }
];

// Mock completed courses
const mockCompletedCourses = [
  {
    id: 1,
    title: "Complete React Developer Course",
    instructor: "John Smith",
    completedDate: "2024-02-15",
    duration: "40 hours",
    rating: 5,
    certificate: true,
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=300&h=200&fit=crop"
  },
  {
    id: 2,
    title: "JavaScript ES6+ Modern Development",
    instructor: "Emily Chen",
    completedDate: "2024-01-20",
    duration: "25 hours",
    rating: 5,
    certificate: true,
    thumbnail: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=300&h=200&fit=crop"
  },
  {
    id: 3,
    title: "Node.js and Express Masterclass",
    instructor: "David Wilson",
    completedDate: "2024-03-05",
    duration: "35 hours",
    rating: 4,
    certificate: true,
    thumbnail: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=300&h=200&fit=crop"
  }
];

export default function ProfilePage() {
  const { navigateTo } = useRouter();
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isAddingProject, setIsAddingProject] = useState(false);
  const [user, setUser] = useState(mockUser);
  const [projects, setProjects] = useState(mockProjects);
  const [newProject, setNewProject] = useState({
    title: "",
    description: "",
    technologies: "",
    githubUrl: "",
    liveUrl: ""
  });

  const handleSaveProfile = () => {
    // Save profile logic would go here
    setIsEditingProfile(false);
  };

  const handleAddProject = () => {
    if (newProject.title && newProject.description) {
      const project = {
        id: projects.length + 1,
        ...newProject,
        technologies: newProject.technologies.split(",").map(tech => tech.trim()),
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop",
        createdAt: new Date().toISOString().split('T')[0]
      };
      setProjects([...projects, project]);
      setNewProject({
        title: "",
        description: "",
        technologies: "",
        githubUrl: "",
        liveUrl: ""
      });
      setIsAddingProject(false);
    }
  };

  const handleDeleteProject = (projectId: number) => {
    setProjects(projects.filter(p => p.id !== projectId));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border">
        <div className="max-w-6xl mx-auto p-6">
          <Button
            variant="secondary"
            onClick={() => navigateTo("home")}
            className="p-2"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6 space-y-6">
        {/* Profile Header */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex flex-col items-center md:items-start">
                <Avatar className="h-32 w-32 mb-4">
                  <AvatarImage src={user.avatar} />
                  <AvatarFallback className="text-2xl">
                    {user.fullName.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <Badge variant="secondary" className="mb-2">
                  Member since {user.joinDate}
                </Badge>
              </div>

              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h1 className="text-3xl text-foreground mb-1">{user.fullName}</h1>
                    <p className="text-lg text-muted-foreground mb-2">@{user.username}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-1">
                        <Mail className="w-4 h-4" />
                        {user.email}
                      </div>
                      <div className="flex items-center gap-1">
                        <Phone className="w-4 h-4" />
                        {user.phone}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {user.location}
                      </div>
                    </div>
                  </div>
                  
                  <Dialog open={isEditingProfile} onOpenChange={setIsEditingProfile}>
                    <DialogTrigger asChild>
                      <Button variant="outline">
                        <Edit className="w-4 h-4 mr-2" />
                        Edit Profile
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-md">
                      <DialogHeader>
                        <DialogTitle>Edit Profile</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="fullName">Full Name</Label>
                          <Input
                            id="fullName"
                            value={user.fullName}
                            onChange={(e) => setUser({...user, fullName: e.target.value})}
                          />
                        </div>
                        <div>
                          <Label htmlFor="username">Username</Label>
                          <Input
                            id="username"
                            value={user.username}
                            onChange={(e) => setUser({...user, username: e.target.value})}
                          />
                        </div>
                        <div>
                          <Label htmlFor="email">Email</Label>
                          <Input
                            id="email"
                            type="email"
                            value={user.email}
                            onChange={(e) => setUser({...user, email: e.target.value})}
                          />
                        </div>
                        <div>
                          <Label htmlFor="location">Location</Label>
                          <Input
                            id="location"
                            value={user.location}
                            onChange={(e) => setUser({...user, location: e.target.value})}
                          />
                        </div>
                        <div>
                          <Label htmlFor="bio">Bio</Label>
                          <Textarea
                            id="bio"
                            value={user.bio}
                            onChange={(e) => setUser({...user, bio: e.target.value})}
                            rows={3}
                          />
                        </div>
                        <div className="flex gap-2 pt-4">
                          <Button onClick={handleSaveProfile} className="flex-1">
                            Save Changes
                          </Button>
                          <Button variant="outline" onClick={() => setIsEditingProfile(false)}>
                            Cancel
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>

                <p className="text-foreground mb-6">{user.bio}</p>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-2">
                      <BookOpen className="w-6 h-6 text-primary" />
                    </div>
                    <p className="text-2xl text-foreground">{user.stats.coursesCompleted}</p>
                    <p className="text-sm text-muted-foreground">Courses Completed</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mx-auto mb-2">
                      <Award className="w-6 h-6 text-green-600" />
                    </div>
                    <p className="text-2xl text-foreground">{user.stats.certificates}</p>
                    <p className="text-sm text-muted-foreground">Certificates</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mx-auto mb-2">
                      <Target className="w-6 h-6 text-blue-600" />
                    </div>
                    <p className="text-2xl text-foreground">{user.stats.projects}</p>
                    <p className="text-sm text-muted-foreground">Projects</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mx-auto mb-2">
                      <Trophy className="w-6 h-6 text-purple-600" />
                    </div>
                    <p className="text-2xl text-foreground">{user.stats.totalHours}</p>
                    <p className="text-sm text-muted-foreground">Hours Learned</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Projects Section */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>My Projects</CardTitle>
              <Dialog open={isAddingProject} onOpenChange={setIsAddingProject}>
                <DialogTrigger asChild>
                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Project
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Add New Project</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="projectTitle">Project Title</Label>
                      <Input
                        id="projectTitle"
                        value={newProject.title}
                        onChange={(e) => setNewProject({...newProject, title: e.target.value})}
                        placeholder="Enter project title"
                      />
                    </div>
                    <div>
                      <Label htmlFor="projectDescription">Description</Label>
                      <Textarea
                        id="projectDescription"
                        value={newProject.description}
                        onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                        placeholder="Describe your project"
                        rows={3}
                      />
                    </div>
                    <div>
                      <Label htmlFor="technologies">Technologies (comma-separated)</Label>
                      <Input
                        id="technologies"
                        value={newProject.technologies}
                        onChange={(e) => setNewProject({...newProject, technologies: e.target.value})}
                        placeholder="React, Node.js, MongoDB"
                      />
                    </div>
                    <div>
                      <Label htmlFor="githubUrl">GitHub URL</Label>
                      <Input
                        id="githubUrl"
                        value={newProject.githubUrl}
                        onChange={(e) => setNewProject({...newProject, githubUrl: e.target.value})}
                        placeholder="https://github.com/username/project"
                      />
                    </div>
                    <div>
                      <Label htmlFor="liveUrl">Live URL</Label>
                      <Input
                        id="liveUrl"
                        value={newProject.liveUrl}
                        onChange={(e) => setNewProject({...newProject, liveUrl: e.target.value})}
                        placeholder="https://project-demo.com"
                      />
                    </div>
                    <div className="flex gap-2 pt-4">
                      <Button onClick={handleAddProject} className="flex-1">
                        Add Project
                      </Button>
                      <Button variant="outline" onClick={() => setIsAddingProject(false)}>
                        Cancel
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <Card key={project.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative">
                    <ImageWithFallback
                      src={project.image}
                      alt={project.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-2 right-2">
                      <Button
                        size="icon"
                        variant="destructive"
                        className="h-8 w-8"
                        onClick={() => handleDeleteProject(project.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="text-lg text-foreground mb-2">{project.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1 mb-4">
                      {project.technologies.map((tech, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      {project.githubUrl && (
                        <Button size="sm" variant="outline" asChild>
                          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                            <Github className="w-4 h-4 mr-1" />
                            Code
                          </a>
                        </Button>
                      )}
                      {project.liveUrl && (
                        <Button size="sm" variant="outline" asChild>
                          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="w-4 h-4 mr-1" />
                            Live
                          </a>
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Achievements Section */}
        <Tabs defaultValue="certificates" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="certificates">Certificates</TabsTrigger>
            <TabsTrigger value="completed-courses">Completed Courses</TabsTrigger>
          </TabsList>

          <TabsContent value="certificates" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>My Certificates</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {mockCertificates.map((certificate) => (
                    <Card key={certificate.id} className="overflow-hidden">
                      <div className="relative">
                        <ImageWithFallback
                          src={certificate.image}
                          alt={certificate.title}
                          className="w-full h-32 object-cover"
                        />
                        <div className="absolute top-2 right-2">
                          <Badge className="bg-primary">
                            <Award className="w-3 h-3 mr-1" />
                            Verified
                          </Badge>
                        </div>
                      </div>
                      <CardContent className="p-4">
                        <h3 className="text-lg text-foreground mb-1">{certificate.title}</h3>
                        <p className="text-sm text-muted-foreground mb-2">
                          Issued by {certificate.issuer}
                        </p>
                        <p className="text-xs text-muted-foreground mb-3">
                          {certificate.issuedDate} • ID: {certificate.credentialId}
                        </p>
                        <div className="flex flex-wrap gap-1 mb-4">
                          {certificate.skills.map((skill, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="flex-1">
                            <Eye className="w-4 h-4 mr-1" />
                            View
                          </Button>
                          <Button size="sm" variant="outline" className="flex-1">
                            <Download className="w-4 h-4 mr-1" />
                            Download
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="completed-courses" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Completed Courses</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockCompletedCourses.map((course) => (
                    <Card key={course.id} className="overflow-hidden">
                      <CardContent className="p-0">
                        <div className="flex flex-col md:flex-row">
                          <div className="md:w-48 h-32 md:h-auto">
                            <ImageWithFallback
                              src={course.thumbnail}
                              alt={course.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 p-4">
                            <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-2">
                              <div className="flex-1">
                                <h3 className="text-lg text-foreground mb-1">{course.title}</h3>
                                <p className="text-sm text-muted-foreground mb-2">
                                  Instructor: {course.instructor}
                                </p>
                                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                                  <span>Completed: {course.completedDate}</span>
                                  <span>Duration: {course.duration}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <div className="flex items-center">
                                    {[...Array(5)].map((_, i) => (
                                      <Star
                                        key={i}
                                        className={`w-4 h-4 ${
                                          i < course.rating
                                            ? 'fill-yellow-400 text-yellow-400'
                                            : 'text-gray-300'
                                        }`}
                                      />
                                    ))}
                                  </div>
                                  {course.certificate && (
                                    <Badge variant="secondary">
                                      <Award className="w-3 h-3 mr-1" />
                                      Certificate
                                    </Badge>
                                  )}
                                </div>
                              </div>
                              <div className="flex gap-2 mt-4 md:mt-0">
                                <Button size="sm" variant="outline">
                                  <Eye className="w-4 h-4 mr-1" />
                                  Review
                                </Button>
                                {course.certificate && (
                                  <Button size="sm" variant="outline">
                                    <Download className="w-4 h-4 mr-1" />
                                    Certificate
                                  </Button>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}