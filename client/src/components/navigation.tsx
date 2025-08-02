import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  const downloadCV = () => {
    // Create a sample CV download - in a real app, this would link to an actual PDF
    const link = document.createElement('a');
    link.href = '#';
    link.download = 'John_Developer_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? "bg-white/90 backdrop-blur-md border-b border-slate-200" : "bg-white/90 backdrop-blur-md border-b border-slate-200"
    }`}>
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-slate-800">
            <span className="text-purple-600">&lt;</span>Dev<span className="text-purple-600">/&gt;</span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection("home")}
              className="text-slate-600 hover:text-purple-600 transition-colors duration-200"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection("about")}
              className="text-slate-600 hover:text-purple-600 transition-colors duration-200"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection("skills")}
              className="text-slate-600 hover:text-purple-600 transition-colors duration-200"
            >
              Skills
            </button>
            <button 
              onClick={() => scrollToSection("projects")}
              className="text-slate-600 hover:text-purple-600 transition-colors duration-200"
            >
              Projects
            </button>
            <button 
              onClick={() => scrollToSection("contact")}
              className="text-slate-600 hover:text-purple-600 transition-colors duration-200"
            >
              Contact
            </button>
            <Button 
              onClick={downloadCV}
              className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-700 hover:to-indigo-700"
            >
              Download CV
            </Button>
          </div>

          {/* Mobile Menu Button with Animation */}
          <button
            className="md:hidden relative w-10 h-10 flex flex-col items-center justify-center space-y-1 text-slate-600 hover:text-purple-600 transition-colors duration-200"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span 
              className={`block w-6 h-0.5 bg-current transition-all duration-300 ${
                isMenuOpen ? 'rotate-45 translate-y-1.5' : ''
              }`}
            />
            <span 
              className={`block w-6 h-0.5 bg-current transition-all duration-300 ${
                isMenuOpen ? 'opacity-0' : ''
              }`}
            />
            <span 
              className={`block w-6 h-0.5 bg-current transition-all duration-300 ${
                isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''
              }`}
            />
          </button>
        </div>

        {/* Mobile Menu with Smooth Animation */}
        <div className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
          isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="border-t border-slate-200/50 bg-white/95 backdrop-blur-sm">
            <div className="flex flex-col items-center space-y-6 py-8 px-6">
              <button 
                onClick={() => scrollToSection("home")}
                className="text-lg font-medium text-slate-600 hover:text-purple-600 transition-all duration-200 hover:scale-105"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection("about")}
                className="text-lg font-medium text-slate-600 hover:text-purple-600 transition-all duration-200 hover:scale-105"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection("skills")}
                className="text-lg font-medium text-slate-600 hover:text-purple-600 transition-all duration-200 hover:scale-105"
              >
                Skills
              </button>
              <button 
                onClick={() => scrollToSection("projects")}
                className="text-lg font-medium text-slate-600 hover:text-purple-600 transition-all duration-200 hover:scale-105"
              >
                Projects
              </button>
              <button 
                onClick={() => scrollToSection("contact")}
                className="text-lg font-medium text-slate-600 hover:text-purple-600 transition-all duration-200 hover:scale-105"
              >
                Contact
              </button>
              <Button 
                onClick={downloadCV}
                className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-700 hover:to-indigo-700 hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl px-8 py-3"
              >
                Download CV
              </Button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}