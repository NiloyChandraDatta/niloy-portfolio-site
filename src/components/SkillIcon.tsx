import React from "react";
import type { IconType } from "react-icons";
import {
  SiHtml5,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiGit,
  SiLinux,
  SiGithub,
  SiVercel,
  SiNetlify,
  SiRender,
  SiCloudflare,
  SiPostman,
  SiFigma,
  SiTypescript,
  SiDocker,
  SiFirebase,
  SiSupabase,
  SiJsonwebtokens,
  SiPython,
  SiFlutter,
  SiCplusplus,
  SiC,
  SiGnubash,
  SiFastapi,
  SiIntellijidea,
  SiWebstorm,
  SiAndroidstudio
} from "react-icons/si";
import { FaCss3Alt, FaJava, FaCode } from "react-icons/fa6";
import { VscVscode } from "react-icons/vsc";
import { TbApi, TbDatabase, TbLock } from "react-icons/tb";

interface SkillIconProps {
  name: string;
  className?: string;
  size?: number;
}

interface IconRule {
  icon: IconType;
  color: string;
  matches: (name: string) => boolean;
}

const iconRules: IconRule[] = [
  { icon: SiHtml5, color: "#E34F26", matches: (n) => n.includes("html") },
  { icon: FaCss3Alt, color: "#1572B6", matches: (n) => n.includes("css") },
  { icon: SiJavascript, color: "#F7DF1E", matches: (n) => n.includes("javascript") || n === "js" },
  { icon: SiReact, color: "#61DAFB", matches: (n) => n.includes("react") },
  { icon: SiTailwindcss, color: "#06B6D4", matches: (n) => n.includes("tailwind") },
  { icon: SiTypescript, color: "#3178C6", matches: (n) => n.includes("typescript") || n === "ts" },
  { icon: SiFlutter, color: "#54C5F8", matches: (n) => n.includes("flutter") },

  { icon: SiNodedotjs, color: "#5FA04E", matches: (n) => n.includes("node") },
  { icon: SiExpress, color: "#CBD5E1", matches: (n) => n.includes("express") },
  { icon: SiMongodb, color: "#47A248", matches: (n) => n.includes("mongo") },
  { icon: SiPostgresql, color: "#4169E1", matches: (n) => n.includes("postgres") },
  { icon: SiMysql, color: "#4479A1", matches: (n) => n.includes("sql") },
  { icon: FaJava, color: "#ED8B00", matches: (n) => n.includes("java") && !n.includes("javascript") },
  { icon: SiPython, color: "#3776AB", matches: (n) => n.includes("python") },
  { icon: SiFastapi, color: "#009688", matches: (n) => n.includes("fastapi") },
  { icon: TbApi, color: "#38BDF8", matches: (n) => n.includes("api") || n.includes("rest") },
  { icon: TbDatabase, color: "#A78BFA", matches: (n) => n.includes("dao") },
  { icon: SiCplusplus, color: "#00599C", matches: (n) => n === "c++" || n.includes("cpp") },
  { icon: SiC, color: "#A8B9CC", matches: (n) => n === "c" },
  { icon: SiGnubash, color: "#4EAA25", matches: (n) => n === "bash" },
  { icon: SiFirebase, color: "#FFCA28", matches: (n) => n.includes("firebase") },
  { icon: SiSupabase, color: "#3FCF8E", matches: (n) => n.includes("supabase") },
  { icon: SiJsonwebtokens, color: "#F1F5F9", matches: (n) => n.includes("jwt") || n.includes("json web token") },
  { icon: TbLock, color: "#F59E0B", matches: (n) => n.includes("auth") },
  { icon: SiDocker, color: "#2496ED", matches: (n) => n.includes("docker") },

  { icon: SiGit, color: "#F05032", matches: (n) => n === "git" },
  { icon: SiGithub, color: "#F1F5F9", matches: (n) => n.includes("github") },
  { icon: SiLinux, color: "#FCC624", matches: (n) => n.includes("linux") },
  { icon: SiVercel, color: "#F1F5F9", matches: (n) => n.includes("vercel") },
  { icon: SiNetlify, color: "#00C7B7", matches: (n) => n.includes("netlify") },
  { icon: SiRender, color: "#F1F5F9", matches: (n) => n.includes("render") },
  { icon: SiCloudflare, color: "#F38020", matches: (n) => n.includes("cloudflare") },
  { icon: VscVscode, color: "#007ACC", matches: (n) => n.includes("vscode") || n.includes("vs code") },
  { icon: SiPostman, color: "#FF6C37", matches: (n) => n.includes("postman") },
  { icon: SiFigma, color: "#F24E1E", matches: (n) => n.includes("figma") },
  { icon: SiAndroidstudio, color: "#3DDC84", matches: (n) => n.includes("android") },
  { icon: SiIntellijidea, color: "#FE315D", matches: (n) => n.includes("intellij") },
  { icon: SiWebstorm, color: "#00CDD7", matches: (n) => n.includes("webstorm") }
];

const SkillIcon: React.FC<SkillIconProps> = ({ name, className = "w-4 h-4", size = 18 }) => {
  const normalized = name.toLowerCase().trim();

  if (normalized.includes("canva")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
        <title>{name}</title>
        <circle cx="12" cy="12" r="11" fill="var(--color-slate-300)"/>
        <path d="M14.5 15C13.5 16 12 16.3 10.7 15.8C9.5 15.3 8.7 14 8.8 12.7C8.9 11.1 10 9.8 11.5 9.2C12.8 8.7 14.3 9.1 15.1 10.2L14 11.1C13.5 10.3 12.4 10 11.6 10.3C10.6 10.7 10 11.7 9.9 12.7C9.8 13.6 10.3 14.4 11.1 14.7C11.9 15 12.9 14.8 13.6 14.1L14.5 15Z" fill="var(--color-slate-900)"/>
      </svg>
    );
  }

  const rule = iconRules.find((item) => item.matches(normalized));

  if (!rule) {
    return <FaCode size={size} className={className} style={{ color: "#8CBBD2" }} title={name} />;
  }

  const Icon = rule.icon;
  return <Icon size={size} className={className} style={{ color: `color-mix(in srgb, ${rule.color} 78%, var(--color-slate-300))` }} title={name} />;
};

export default SkillIcon;
