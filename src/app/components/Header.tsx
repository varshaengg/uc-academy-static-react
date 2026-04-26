import logoImg from "../../imports/short_logo.PNG";

export function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <img
              src={logoImg}
              alt="Universal Catalyst Educations"
              className="h-14 w-auto"
            />
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                Universal Catalyst
              </h1>
              <p className="text-xs font-semibold tracking-wider">
                <span className="text-blue-900">LEARN</span>
                <span className="text-gray-400 mx-1">•</span>
                <span className="text-orange-500">BUILD</span>
                <span className="text-gray-400 mx-1">•</span>
                <span className="text-blue-900">INNOVATE</span>
              </p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#"
              className="text-gray-700 hover:text-purple-600 transition-colors font-medium"
            >
              Home
            </a>
            <a
              href="#courses"
              className="text-gray-700 hover:text-purple-600 transition-colors font-medium"
            >
              Courses
            </a>
            <a
              href="#contact"
              className="text-gray-700 hover:text-purple-600 transition-colors font-medium"
            >
              Contact
            </a>
          </nav>

          {/* CTA Button */}
          <a
            href="#contact"
            className="hidden md:inline-block bg-blue-500 text-white px-6 py-2.5 rounded-lg hover:bg-blue-600 hover:shadow-lg transition-all font-medium"
          >
            Get Started
          </a>
        </div>
      </div>
    </header>
  );
}