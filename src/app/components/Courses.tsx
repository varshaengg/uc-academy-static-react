import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { BookOpen, Code, Brain, Clock, BarChart, CheckCircle2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const courses = [
  {
    id: 1,
    title: 'AI Fundamentals',
    description: 'Build a strong foundation in Artificial Intelligence. Perfect for beginners who want to understand AI concepts, machine learning basics, and real-world applications.',
    image: 'https://images.unsplash.com/photo-1749006590639-e749e6b7d84c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBSSUyMGhvbG9ncmFtJTIwdGFibGV0JTIwbmV0d29yayUyMGNvbm5lY3Rpb258ZW58MXx8fHwxNzc3MTI3NTc4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    icon: BookOpen,
    level: 'Beginner',
    duration: '8 Weeks',
    modules: 12,
    color: 'blue',
    features: [
      'Introduction to AI & ML',
      'Python for AI',
      'Data Processing Basics',
      'Neural Networks Fundamentals',
      'Hands-on Projects',
      'Certificate of Completion'
    ]
  },
  {
    id: 2,
    title: '.NET/API Development',
    description: 'Master modern web development with .NET framework and RESTful API creation. Learn to build scalable, secure backend applications and microservices.',
    image: 'https://images.unsplash.com/photo-1556792189-55769c8dfbac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9ncmFtbWluZyUyMGNvZGUlMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3NzcwODc3MjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    icon: Code,
    level: 'Intermediate',
    duration: '10 Weeks',
    modules: 15,
    color: 'purple',
    features: [
      'C# Programming',
      'ASP.NET Core Fundamentals',
      'RESTful API Design',
      'Semantic Kernel for AI Integration',
      'Database Integration',
      'Authentication & Security'
    ]
  },
  {
    id: 3,
    title: 'AI Advanced',
    description: 'Take your AI skills to the next level with advanced topics including deep learning, computer vision, NLP, and deployment of AI models in production environments.',
    image: 'https://images.unsplash.com/photo-1773558057689-847e19466840?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZHZhbmNlZCUyMEFJJTIwcm9iaXRpY3MlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3NzEyNzMxMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    icon: Brain,
    level: 'Advanced',
    duration: '12 Weeks',
    modules: 18,
    color: 'emerald',
    features: [
      'Deep Learning Architectures',
      'Computer Vision & CNNs',
      'Natural Language Processing',
      'Generative AI & LLMs',
      'Model Deployment',
      'Capstone Project'
    ]
  }
];

const colorMap = {
  blue: {
    bg: 'bg-blue-50',
    text: 'text-blue-600',
    badge: 'bg-blue-100 text-blue-700',
    hover: 'hover:border-blue-300'
  },
  purple: {
    bg: 'bg-purple-50',
    text: 'text-purple-600',
    badge: 'bg-purple-100 text-purple-700',
    hover: 'hover:border-purple-300'
  },
  emerald: {
    bg: 'bg-blue-50',
    text: 'text-blue-600',
    badge: 'bg-blue-100 text-blue-700',
    hover: 'hover:border-blue-300'
  }
};

export function Courses() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="courses" className="py-12 px-4 bg-gray-50">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block mb-4 bg-orange-100 text-orange-700 px-4 py-1.5 rounded-full text-sm font-medium">
            Our Courses
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Choose Your Learning Path
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive courses designed for students, freshers, and beginners to kickstart their career in AI and development
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => {
            const Icon = course.icon;
            const colors = colorMap[course.color as keyof typeof colorMap];
            
            return (
              <Card 
                key={course.id} 
                className={`overflow-hidden border-2 transition-all duration-300 hover:shadow-xl ${colors.hover}`}
              >
                {/* Course Image */}
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className={colors.badge}>
                      {course.level}
                    </Badge>
                  </div>
                  <div className={`absolute inset-0 bg-gradient-to-t from-black/60 to-transparent`} />
                  <div className={`absolute bottom-4 left-4 p-3 rounded-lg ${colors.bg}`}>
                    <Icon className={`w-6 h-6 ${colors.text}`} />
                  </div>
                </div>

                <CardHeader>
                  <CardTitle className="text-2xl">{course.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    {course.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Course Info */}
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <BarChart className="w-4 h-4" />
                      <span>{course.modules} Modules</span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="space-y-2">
                    <div className="font-semibold text-sm text-gray-700">What you'll learn:</div>
                    <ul className="space-y-1.5">
                      {course.features.slice(0, 4).map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                          <CheckCircle2 className={`w-4 h-4 mt-0.5 flex-shrink-0 ${colors.text}`} />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>

                <CardFooter>
                  <Button 
                    className="w-full"
                    onClick={scrollToContact}
                  >
                    Contact Us
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-4">
            Not sure which course is right for you?
          </p>
          <Button variant="outline" size="lg" onClick={scrollToContact}>
            Contact Us for Guidance
          </Button>
        </div>
      </div>
    </section>
  );
}