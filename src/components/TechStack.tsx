import {
  siAngular, siCss, siDocker, siDotnet, siGit, siGithub, siHtml5, siJavascript,
  siNextdotjs, siPostgresql, siReact, siTailwindcss, siTypescript, siVercel, siWordpress,
  type SimpleIcon,
} from "simple-icons";
import { Cloud, Database } from "lucide-react";

type Item = { name: string; note: string; icon?: SimpleIcon; color: string; label?: string; custom?: "db" | "cloud" };

const stack: Item[] = [
  { name: "C#", note: "Backend language", color: "#512BD4", label: "C#" },
  { name: "ASP.NET Core", note: "APIs & web apps", icon: siDotnet, color: "#512BD4" },
  { name: "Angular", note: "Enterprise frontend", icon: siAngular, color: "#DD0031" },
  { name: "React", note: "Interactive UI", icon: siReact, color: "#149ECA" },
  { name: "Next.js", note: "Stores & websites", icon: siNextdotjs, color: "#111111" },
  { name: "TypeScript", note: "Type-safe code", icon: siTypescript, color: "#3178C6" },
  { name: "JavaScript", note: "Web fundamentals", icon: siJavascript, color: "#D9A400" },
  { name: "SQL Server", note: "Database design", color: "#CC2927", custom: "db" },
  { name: "PostgreSQL", note: "Production data", icon: siPostgresql, color: "#4169E1" },
  { name: "Tailwind CSS", note: "Modern styling", icon: siTailwindcss, color: "#06B6D4" },
  { name: "HTML5", note: "Semantic markup", icon: siHtml5, color: "#E34F26" },
  { name: "CSS3", note: "Responsive design", icon: siCss, color: "#663399" },
  { name: "Docker", note: "Deployment", icon: siDocker, color: "#2496ED" },
  { name: "Azure", note: "Cloud hosting", color: "#0078D4", custom: "cloud" },
  { name: "WordPress", note: "Rescue & migration", icon: siWordpress, color: "#21759B" },
  { name: "Git", note: "Version control", icon: siGit, color: "#F05032" },
  { name: "GitHub", note: "Code & collaboration", icon: siGithub, color: "#181717" },
  { name: "Vercel", note: "Fast deployment", icon: siVercel, color: "#111111" },
];

export default function TechStack() {
  return (
    <div className="stack-grid">
      {stack.map((item) => (
        <div className="stack-card" key={item.name} style={{ "--brand": item.color } as React.CSSProperties}>
          <span className="stack-icon">
            {item.icon ? (
              <svg viewBox="0 0 24 24" role="img" aria-label={item.name}><path d={item.icon.path} fill={item.color} /></svg>
            ) : item.custom === "db" ? <Database size={34} color={item.color} /> :
              item.custom === "cloud" ? <Cloud size={38} color={item.color} /> :
              <b style={{ color: item.color }}>{item.label}</b>}
          </span>
          <strong>{item.name}</strong>
          <small>{item.note}</small>
        </div>
      ))}
    </div>
  );
}
