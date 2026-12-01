export type StackKey = "languages" | "frontend" | "backend" | "databases" | "tools";

export const stack: { key: StackKey; label: string; items: string[] }[] = [
  { key: "languages", label: "Languages", items: ["C", "Java", "Python", "JavaScript", "TypeScript"] },
  { key: "frontend", label: "Frontend & Mobile", items: ["React", "Next.js", "React Native", "Expo"] },
  { key: "backend", label: "Backend", items: ["Spring Boot"] },
  { key: "databases", label: "Databases", items: ["SQL", "NoSQL", "PostgreSQL", "MongoDB", "Supabase"] },
  { key: "tools", label: "Tools", items: ["Git", "Docker", "MS Office"] },
];