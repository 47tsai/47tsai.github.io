/**
 * 技能頁資料來源（純內容）。
 * 頁面展示與篩選規則由 src/config/skillsConfig.ts 控制。
 */
import type { SkillItem } from "@/types/skillsConfig";

export const skillsData: SkillItem[] = [
	{
		name: "Astro",
		icon: "simple-icons:astro",
		category: "frontend",
		level: "advanced",
	},
	{
		name: "Svelte",
		icon: "simple-icons:svelte",
		category: "frontend",
		level: "advanced",
	},
	{
		name: "TypeScript",
		icon: "simple-icons:typescript",
		category: "frontend",
		level: "advanced",
	},
	{
		name: "Tailwind CSS",
		icon: "simple-icons:tailwindcss",
		category: "frontend",
		level: "intermediate",
	},
	{
		name: "GitHub",
		icon: "simple-icons:github",
		category: "tooling",
		level: "advanced",
	},
	{
		name: "Docker",
		icon: "simple-icons:docker",
		category: "backend",
		level: "intermediate",
	},
	{
		name: "Docker Compose",
		icon: "simple-icons:docker",
		category: "backend",
		level: "intermediate",
	},
	{
		name: "Ubuntu",
		icon: "simple-icons:ubuntu",
		category: "backend",
		level: "intermediate",
	},
	{
		name: "Cloudflare",
		icon: "simple-icons:cloudflare",
		category: "tooling",
		level: "intermediate",
	},
	{
		name: "Python",
		icon: "simple-icons:python",
		category: "backend",
		level: "intermediate",
	},
];

export function getSkillsList(): SkillItem[] {
	return skillsData;
}
