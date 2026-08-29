"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { Icons } from "@/components/common/icons";
import { Button } from "@/components/ui/button";
import ChipContainer from "@/components/ui/chip-container";
import { ProjectInterface } from "@/config/projects";

interface ProjectCardProps {
  project: ProjectInterface;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="group relative p-6 w-full bg-card/60 backdrop-blur-sm border border-border/80 hover:border-primary/40 rounded-xl h-full flex flex-col transition-all duration-300 hover:shadow-md">
      <div className="relative w-full h-[200px] flex-shrink-0 rounded-lg overflow-hidden border border-border/60 bg-muted/30">
        {!imgError && project.companyLogoImg ? (
          <Image
            className="rounded-lg object-cover transition-transform duration-500 group-hover:scale-105"
            src={project.companyLogoImg}
            alt={project.companyName}
            fill
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary/10 via-muted to-background p-6 flex flex-col justify-between items-start border border-border/40">
            <div className="flex items-center justify-between w-full">
              <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                {project.category[0] || "Project"}
              </span>
              <Icons.gitHub className="w-5 h-5 text-muted-foreground" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-foreground line-clamp-1">
                {project.companyName}
              </h4>
              <p className="text-xs text-muted-foreground mt-1">
                {project.techStack.slice(0, 3).join(" • ")}
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="pt-5 space-y-3 flex flex-col flex-grow">
        <div className="flex items-start justify-between gap-2">
          <h5 className="text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
            {project.companyName}
          </h5>
        </div>

        <p className="line-clamp-3 text-sm font-normal text-muted-foreground flex-grow">
          {project.shortDescription}
        </p>

        <div className="flex gap-1.5 flex-wrap">
          <ChipContainer textArr={project.techStack.slice(0, 4)} />
        </div>

        <div className="pt-2 mt-auto flex items-center justify-between gap-2 border-t border-border/40">
          <Link href={`/projects/${project.id}`} className="flex-grow">
            <Button variant={"default"} size="sm" className="w-full">
              Read details
              <Icons.chevronRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>

          {project.githubLink && (
            <Link
              href={project.githubLink}
              target="_blank"
              rel="noreferrer"
              title="View Source on GitHub"
            >
              <Button
                variant={"outline"}
                size="icon"
                className="h-9 w-9 shrink-0 hover:bg-primary/10 hover:text-primary"
              >
                <Icons.gitHub className="w-4 h-4" />
                <span className="sr-only">GitHub</span>
              </Button>
            </Link>
          )}

          {project.websiteLink && (
            <Link
              href={project.websiteLink}
              target="_blank"
              rel="noreferrer"
              title="Live Demo"
            >
              <Button
                variant={"outline"}
                size="icon"
                className="h-9 w-9 shrink-0 hover:bg-primary/10 hover:text-primary"
              >
                <Icons.externalLink className="w-4 h-4" />
                <span className="sr-only">Live Demo</span>
              </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

