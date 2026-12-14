import type { Metadata } from "next";
import SmoothScroll from "@/components/SmoothScroll";
import ProjectsBoard from "@/components/ProjectsBoard";
import SiteBg from "@/components/SiteBg";

export const metadata: Metadata = {
  title: "Heist Board — Shijin P",
  description: "Every project by Shijin P, full stack web developer: live client apps, products and learning projects.",
};

export default function ProjectsPage() {
  return (
    <>
      <SmoothScroll />
      <ProjectsBoard />
      <SiteBg />
    </>
  );
}
