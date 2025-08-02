import { Laptop, Server, Settings } from "lucide-react";

const frontendSkills = [
  { name: "HTML/CSS", level: 5 },
  { name: "JavaScript", level: 5 },
  { name: "React", level: 4 },
  { name: "Tailwind CSS", level: 5 },
];

const backendSkills = [
  { name: "Node.js", level: 4 },
  { name: "Express.js", level: 4 },
  { name: "MongoDB", level: 4 },
  { name: "Next.js", level: 4 },
];

const toolsSkills = [
  { name: "Git & GitHub", level: 5 },
  { name: "Bootstrap", level: 4 },
  { name: "VS Code", level: 5 },
  { name: "Responsive Design", level: 5 },
];

const StarRating = ({ level }: { level: number }) => {
  return (
    <div className="flex space-x-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={`text-lg ${
            star <= level ? "text-yellow-400" : "text-slate-400"
          }`}
        >
          ★
        </span>
      ))}
    </div>
  );
};

const SkillCard = ({ 
  icon: Icon, 
  title, 
  skills, 
  iconColor 
}: { 
  icon: any; 
  title: string; 
  skills: typeof frontendSkills;
  iconColor: string;
}) => (
  <div className="bg-slate-800 p-8 rounded-xl hover:bg-slate-700 transition-colors duration-300">
    <div className={`${iconColor} text-3xl mb-4`}>
      <Icon size={32} />
    </div>
    <h3 className="text-xl font-bold mb-4">{title}</h3>
    <div className="space-y-4">
      {skills.map((skill) => (
        <div key={skill.name} className="flex items-center justify-between">
          <span>{skill.name}</span>
          <StarRating level={skill.level} />
        </div>
      ))}
    </div>
  </div>
);

export default function SkillsSection() {
  return (
    <section id="skills" className="py-16 lg:py-24 bg-slate-900 text-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Technical Skills</h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <SkillCard
            icon={Laptop}
            title="Frontend Development"
            skills={frontendSkills}
            iconColor="text-purple-400"
          />
          <SkillCard
            icon={Server}
            title="Backend Development"
            skills={backendSkills}
            iconColor="text-indigo-400"
          />
          <SkillCard
            icon={Settings}
            title="Tools & Others"
            skills={toolsSkills}
            iconColor="text-pink-400"
          />
        </div>

        {/* Technology Logos */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold mb-8">Technologies I Work With</h3>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="text-4xl hover:opacity-100 transition-opacity duration-300 text-orange-500">
              HTML5
            </div>
            <div className="text-4xl hover:opacity-100 transition-opacity duration-300 text-blue-500">
              CSS3
            </div>
            <div className="text-4xl hover:opacity-100 transition-opacity duration-300 text-yellow-400">
              JS
            </div>
            <div className="text-4xl hover:opacity-100 transition-opacity duration-300 text-cyan-400">
              React
            </div>
            <div className="text-4xl hover:opacity-100 transition-opacity duration-300 text-green-500">
              Node.js
            </div>
            <div className="text-4xl hover:opacity-100 transition-opacity duration-300 text-purple-500">
              Bootstrap
            </div>
            <div className="text-4xl hover:opacity-100 transition-opacity duration-300 text-orange-600">
              Git
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}