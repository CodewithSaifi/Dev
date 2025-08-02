import { 
  SiHtml5, 
  SiCss3, 
  SiJavascript, 
  SiReact, 
  SiTailwindcss, 
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiNextdotjs,
  SiGit,
  SiGithub,
  SiTypescript,
  SiFigma,
  SiPostman,
  SiNpm
} from "react-icons/si";

const frontendSkills = [
  { name: "HTML5", icon: SiHtml5, color: "text-orange-500" },
  { name: "CSS3", icon: SiCss3, color: "text-blue-500" },
  { name: "JavaScript", icon: SiJavascript, color: "text-yellow-400" },
  { name: "React", icon: SiReact, color: "text-cyan-400" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-teal-400" },
  { name: "Bootstrap", icon: SiBootstrap, color: "text-purple-500" },
];

const backendSkills = [
  { name: "Node.js", icon: SiNodedotjs, color: "text-green-500" },
  { name: "Express.js", icon: SiExpress, color: "text-slate-300" },
  { name: "MongoDB", icon: SiMongodb, color: "text-green-400" },
  { name: "Next.js", icon: SiNextdotjs, color: "text-white" },
];

const toolsSkills = [
  { name: "Git", icon: SiGit, color: "text-orange-600" },
  { name: "GitHub", icon: SiGithub, color: "text-white" },
  { name: "TypeScript", icon: SiTypescript, color: "text-blue-600" },
  { name: "Figma", icon: SiFigma, color: "text-pink-400" },
  { name: "Postman", icon: SiPostman, color: "text-orange-400" },
  { name: "NPM", icon: SiNpm, color: "text-red-500" },
];

const TechIcon = ({ name, icon: Icon, color }: { name: string; icon: any; color: string }) => (
  <div className="flex flex-col items-center p-4 bg-slate-800 rounded-lg hover:bg-slate-700 transition-all duration-300 hover:scale-105 group">
    <Icon className={`text-4xl ${color} mb-3 group-hover:scale-110 transition-transform duration-300`} />
    <span className="text-sm text-slate-300 text-center font-medium">{name}</span>
  </div>
);

const SkillCategory = ({ 
  title, 
  skills, 
  iconColor 
}: { 
  title: string; 
  skills: typeof frontendSkills;
  iconColor: string;
}) => (
  <div className="mb-12">
    <h3 className={`text-2xl font-bold mb-6 text-center ${iconColor}`}>{title}</h3>
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {skills.map((skill) => (
        <TechIcon key={skill.name} name={skill.name} icon={skill.icon} color={skill.color} />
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

        <div className="max-w-6xl mx-auto">
          <SkillCategory
            title="Frontend Technologies"
            skills={frontendSkills}
            iconColor="text-purple-400"
          />
          <SkillCategory
            title="Backend Technologies"
            skills={backendSkills}
            iconColor="text-indigo-400"
          />
          <SkillCategory
            title="Tools & Development"
            skills={toolsSkills}
            iconColor="text-pink-400"
          />
        </div>
      </div>
    </section>
  );
}