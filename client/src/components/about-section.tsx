export default function AboutSection() {
  return (
    <section id="about" className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">About Me</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Passionate developer with a love for clean code and innovative solutions
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <div className="prose prose-lg text-slate-600">
              <p className="mb-6">
                I'm a dedicated Full Stack Developer with <span className="text-purple-600 font-semibold">3+ years of experience</span> 
                building scalable web applications. I specialize in modern JavaScript frameworks and have a passion 
                for creating intuitive user experiences.
              </p>
              <p className="mb-6">
                My journey in web development started with curiosity about how websites work, and has evolved 
                into a comprehensive skill set covering both frontend and backend technologies. I believe in 
                writing clean, maintainable code and staying updated with the latest industry trends.
              </p>
              <p>
                When I'm not coding, you can find me contributing to open-source projects, learning new 
                technologies, or sharing knowledge with the developer community through blog posts and tutorials.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="text-center p-4 bg-slate-50 rounded-lg">
                <div className="text-3xl font-bold text-purple-600 mb-2">50+</div>
                <div className="text-slate-600">Projects Completed</div>
              </div>
              <div className="text-center p-4 bg-slate-50 rounded-lg">
                <div className="text-3xl font-bold text-purple-600 mb-2">3+</div>
                <div className="text-slate-600">Years Experience</div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <img 
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400" 
              alt="Modern developer workspace with multiple monitors and code" 
              className="rounded-xl shadow-lg w-full"
            />
            
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=300&h=200" 
                alt="Clean code on computer screen" 
                className="rounded-lg shadow-md w-full h-32 object-cover"
              />
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=300&h=200" 
                alt="Team collaboration and planning session" 
                className="rounded-lg shadow-md w-full h-32 object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}