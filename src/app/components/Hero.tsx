import { GraduationCap, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  const scrollToCourses = () => {
    document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-blue-500 via-purple-500 to-orange-500">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="container mx-auto px-4 py-8 md:py-20 pb-12 md:pb-32 relative">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left Content */}
          <div className="text-white space-y-4 md:space-y-6">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 md:px-4 md:py-2 rounded-full border border-white/20">
              <Sparkles className="w-4 h-4 text-orange-300" />
              <span className="text-xs md:text-sm">Empower Your Future with AI</span>
            </div>
            
            <h1 className="text-3xl md:text-6xl font-bold leading-tight">
              Master AI & Development Skills
            </h1>
            
            <p className="text-base md:text-xl text-blue-50 leading-relaxed">
              Transform your career with our comprehensive online courses designed for students, freshers, and beginners. Learn at your own pace from industry experts.
            </p>

            <div className="flex flex-wrap gap-2 md:gap-4 pt-2 md:pt-4">
              <Button 
                size="lg" 
                onClick={scrollToCourses}
                className="bg-orange-500 text-white hover:bg-orange-600 shadow-lg hover:shadow-xl transition-all text-base md:text-lg px-4 py-2 md:px-6 md:py-3"
              >
                <GraduationCap className="w-4 h-4 md:w-5 md:h-5 mr-2" />
                Explore Courses
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={scrollToContact}
                className="border-2 border-white text-white bg-white/10 hover:bg-white hover:text-blue-600 backdrop-blur-sm transition-all text-base md:text-lg px-4 py-2 md:px-6 md:py-3"
              >
                Get in Touch
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 md:gap-6 pt-4 md:pt-8 border-t border-white/20">
              <div>
                <div className="text-xl md:text-3xl font-bold">3</div>
                <div className="text-base text-white font-medium">Courses</div>
              </div>
              <div>
                <div className="text-xl md:text-3xl font-bold">100%</div>
                <div className="text-base text-white font-medium">Online</div>
              </div>
              <div>
                <div className="text-xl md:text-3xl font-bold">24/7</div>
                <div className="text-base text-white font-medium">Access</div>
              </div>
            </div>
          </div>

          {/* Right Content - Image */}
          <div className="relative hidden md:block">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1618758992779-47151c11b39c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMGxlYXJuaW5nJTIwQUklMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3NzEyNjM4MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Students learning AI technology"
                className="w-full h-auto object-cover"
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-purple-900/50 to-transparent" />
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-4 max-w-xs hidden md:block">
              <div className="flex items-center gap-3">
                <div className="bg-orange-100 p-3 rounded-lg">
                  <GraduationCap className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Start Learning Today</div>
                  <div className="text-sm text-gray-600">Beginner-friendly courses</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 0L60 10C120 20 240 40 360 46.7C480 53 600 47 720 43.3C840 40 960 40 1080 46.7C1200 53 1320 67 1380 73.3L1440 80V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V0Z" fill="rgb(249, 250, 251)" />
        </svg>
      </div>
    </div>
  );
}