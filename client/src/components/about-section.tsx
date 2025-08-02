import { Code2, Coffee, Users, Zap } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-16 lg:py-24 bg-gradient-to-br from-white via-purple-50/30 to-indigo-50/30">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-block">
            <h2 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 bg-clip-text text-transparent mb-6">
              About Me
            </h2>
          </div>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Passionate full-stack developer crafting digital experiences with modern technologies
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-12 gap-12 items-start max-w-7xl mx-auto">
          {/* Left Column - Text Content */}
          <div className="lg:col-span-7 space-y-8">
            <div className="prose prose-lg text-slate-700 max-w-none">
              <p className="text-lg leading-relaxed mb-6">
                I'm a dedicated Full Stack Developer with <span className="text-purple-600 font-bold">3+ years of experience</span> 
                building scalable web applications. I specialize in modern JavaScript frameworks and have a passion 
                for creating intuitive, performant user experiences.
              </p>
              <p className="text-lg leading-relaxed mb-6">
                My journey started with curiosity about how websites work and evolved into mastering both frontend 
                and backend technologies. I believe in writing clean, maintainable code and staying current with 
                industry best practices.
              </p>
            </div>

            {/* Skills Highlights */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-4 bg-white/80 backdrop-blur-sm rounded-xl border border-purple-100 hover:border-purple-200 transition-colors">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Code2 className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <div className="font-semibold text-slate-800">Clean Code</div>
                  <div className="text-sm text-slate-600">Maintainable solutions</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-4 bg-white/80 backdrop-blur-sm rounded-xl border border-indigo-100 hover:border-indigo-200 transition-colors">
                <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <div className="font-semibold text-slate-800">Fast Learning</div>
                  <div className="text-sm text-slate-600">Always adapting</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-white/80 backdrop-blur-sm rounded-xl border border-blue-100 hover:border-blue-200 transition-colors">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <div className="font-semibold text-slate-800">Team Player</div>
                  <div className="text-sm text-slate-600">Collaborative spirit</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-white/80 backdrop-blur-sm rounded-xl border border-pink-100 hover:border-pink-200 transition-colors">
                <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center">
                  <Coffee className="w-5 h-5 text-pink-600" />
                </div>
                <div>
                  <div className="font-semibold text-slate-800">Problem Solver</div>
                  <div className="text-sm text-slate-600">Creative solutions</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Stats & Visual */}
          <div className="lg:col-span-5 space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-6 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl text-white shadow-xl">
                <div className="text-3xl font-bold mb-2">50+</div>
                <div className="text-purple-100 font-medium">Projects</div>
              </div>
              <div className="text-center p-6 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl text-white shadow-xl">
                <div className="text-3xl font-bold mb-2">3+</div>
                <div className="text-indigo-100 font-medium">Years</div>
              </div>
            </div>

            {/* Main Image */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
              <img 
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400" 
                alt="Modern developer workspace" 
                className="rounded-2xl shadow-2xl w-full transform group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Small Images Grid */}
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=300&h=200" 
                alt="Clean code"
                className="rounded-xl shadow-lg w-full h-24 object-cover hover:scale-105 transition-transform duration-300"
              />
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=300&h=200" 
                alt="Team collaboration"
                className="rounded-xl shadow-lg w-full h-24 object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}