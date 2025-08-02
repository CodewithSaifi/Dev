import { Button } from "@/components/ui/button";

export default function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="pt-20 pb-16 lg:pt-28 lg:pb-24 bg-gradient-to-br from-purple-50 via-indigo-50 to-blue-50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <div className="flex-1 text-center lg:text-left">
            <div className="animate-fade-in-up">
              <p className="text-purple-600 font-semibold mb-4">👋 Hello, I'm</p>
              <h1 className="text-4xl lg:text-6xl font-extrabold text-slate-800 mb-6">
                Your <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">Developer</span>
              </h1>
              <h2 className="text-2xl lg:text-3xl font-bold text-slate-700 mb-6">
                Full Stack Developer
              </h2>
              <p className="text-lg lg:text-xl text-slate-600 mb-8 leading-relaxed italic">
                "Code is like humor. When you have to explain it, it's bad."
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button 
                  onClick={() => scrollToSection("projects")}
                  size="lg"
                  className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-700 hover:to-indigo-700 hover:scale-105 transition-all duration-300 shadow-lg"
                >
                  View My Work
                </Button>
                <Button 
                  onClick={() => scrollToSection("contact")}
                  variant="outline"
                  size="lg"
                  className="border-2 border-purple-300 text-purple-700 hover:border-purple-600 hover:text-purple-600 hover:bg-purple-50 transition-all duration-300"
                >
                  Get In Touch
                </Button>
              </div>
            </div>
          </div>
          
          <div className="flex-1 flex justify-center lg:justify-end">
            <div className="relative animate-fade-in">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&h=500" 
                alt="Professional developer portrait" 
                className="rounded-full w-80 h-80 object-cover shadow-2xl border-8 border-white animate-float"
              />
              <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-2 rounded-full font-semibold shadow-lg">
                <span className="text-sm">✨ Available for work</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}