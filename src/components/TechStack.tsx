import {
  siAngular, siCss, siDocker, siDotnet, siGit, siGithub, siHtml5, siJavascript,
  siNextdotjs, siPostgresql, siReact, siTailwindcss, siTypescript, siVercel, siWordpress,
  type SimpleIcon,
} from "simple-icons";
import { Cloud, Database } from "lucide-react";
import type { SiteSettings } from "@/lib/content";

const icons: Record<string, SimpleIcon> = {
  dotnet: siDotnet, angular: siAngular, react: siReact, nextjs: siNextdotjs,
  typescript: siTypescript, javascript: siJavascript, postgresql: siPostgresql,
  tailwind: siTailwindcss, html5: siHtml5, css: siCss, docker: siDocker,
  wordpress: siWordpress, git: siGit, github: siGithub, vercel: siVercel,
};

export default function TechStack({ items }: { items: SiteSettings["stack"]["items"] }) {
  return (
    <div className="stack-grid">
      {items.map((item) => {
        const icon = icons[item.icon];
        return (
          <div className="stack-card" key={item.name} style={{ "--brand": item.color } as React.CSSProperties}>
            <span className="stack-icon">
              {icon ? (
                <svg viewBox="0 0 24 24" role="img" aria-label={item.name}><path d={icon.path} fill={item.color} /></svg>
              ) : item.icon === "database" ? <Database size={34} color={item.color} /> :
                item.icon === "cloud" ? <Cloud size={38} color={item.color} /> :
                <b style={{ color: item.color }}>{item.label || item.name.slice(0, 2)}</b>}
            </span>
            <strong>{item.name}</strong>
            <small>{item.note}</small>
          </div>
        );
      })}
    </div>
  );
}
