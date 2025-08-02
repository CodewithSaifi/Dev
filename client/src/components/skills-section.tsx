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

const SkillBadge = ({ name, icon: Icon, color }: { name: string; icon: any; color: string }) => (
  <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-4 py-3 hover:bg-white/20 transition-all duration-300 border border-white/20">
    <Icon className={`text-2xl ${color}`} />
    <span className="text-white font-medium">{name}</span>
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
  <div className="mb-16">
    <h3 className={`text-2xl font-bold mb-8 text-center ${iconColor}`}>{title}</h3>
    <div className="flex flex-wrap justify-center gap-4">
      {skills.map((skill) => (
        <SkillBadge key={skill.name} name={skill.name} icon={skill.icon} color={skill.color} />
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

        <div className="max-w-5xl mx-auto">
          <SkillCategory
            title="Frontend Development"
            skills={frontendSkills}
            iconColor="text-purple-400"
          />
          <SkillCategory
            title="Backend Development"
            skills={backendSkills}
            iconColor="text-indigo-400"
          />
          <SkillCategory
            title="Tools & Technologies"
            skills={toolsSkills}
            iconColor="text-pink-400"
          />
        </div>
      </div>
    </section>
  );
}