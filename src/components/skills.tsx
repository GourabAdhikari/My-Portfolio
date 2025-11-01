"use client";

import dynamic from "next/dynamic";

const IconCloud = dynamic(
  () => import("@/components/ui/interactive-icon-cloud"),
  {
    ssr: false,
  }
);

const slugs = [
  "typescript",
  "javascript",
  "dart",
  "java",
  "react",
  "flutter",
  "android",
  "html5",
  "css3",
  "nodedotjs",
  "express",
  "nextdotjs",
  "prisma",
  "amazonaws",
  "postgresql",
  "firebase",
  "nginx",
  "vercel",
  "testinglibrary",
  "jest",
  "cypress",
  "docker",
  "git",
  "jira",
  "github",
  "gitlab",
  "visualstudiocode",
  "androidstudio",
  "sonarqube",
  "figma",
];

export function IconCloudDemo() {
  return (
    <div className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-transparent">
      <IconCloud iconSlugs={slugs} />
    </div>
  );
}
