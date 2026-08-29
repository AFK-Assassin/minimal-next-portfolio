"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import ProjectCard from "@/components/projects/project-card";
import { Input } from "@/components/ui/input";
import { Projects } from "@/config/projects";

const CATEGORIES = [
  { id: "all", label: "All Projects" },
  { id: "fullstack", label: "Full Stack" },
  { id: "backend", label: "Backend & APIs" },
  { id: "ai", label: "AI & Voice" },
  { id: "frontend", label: "Frontend" },
];

export default function ProjectsClient() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProjects = useMemo(() => {
    return Projects.filter((project) => {
      // Category filter
      let matchesCategory = true;
      if (selectedCategory === "fullstack") {
        matchesCategory = project.category.includes("Full Stack");
      } else if (selectedCategory === "ai") {
        matchesCategory =
          project.techStack.some((t) =>
            ["Gemini API", "LLM Applications"].includes(t)
          ) || project.companyName.toLowerCase().includes("ai");
      } else if (selectedCategory === "backend") {
        matchesCategory = project.category.includes("Backend");
      } else if (selectedCategory === "frontend") {
        matchesCategory = project.category.includes("Frontend");
      }

      // Search query filter
      const q = searchQuery.toLowerCase().trim();
      let matchesSearch = true;
      if (q) {
        matchesSearch =
          project.companyName.toLowerCase().includes(q) ||
          project.shortDescription.toLowerCase().includes(q) ||
          project.techStack.some((t) => t.toLowerCase().includes(q)) ||
          project.category.some((c) => c.toLowerCase().includes(q));
      }

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Search and Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-muted/40 p-4 rounded-xl border border-border/60">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search projects or tech..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-background/80 text-sm"
          />
        </div>

        <div className="flex items-center gap-1.5 flex-wrap w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                selectedCategory === cat.id
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-background/60 hover:bg-accent text-muted-foreground hover:text-foreground border border-border/50"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Counter */}
      <div className="flex items-center justify-between text-xs text-muted-foreground px-1">
        <span>
          Showing <strong className="text-foreground">{filteredProjects.length}</strong> of{" "}
          {Projects.length} projects
        </span>
        {searchQuery && (
          <button
            onClick={() => setSearchQuery("")}
            className="text-primary hover:underline"
          >
            Clear search
          </button>
        )}
      </div>

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid justify-center gap-6 sm:grid-cols-2 lg:grid-cols-3 items-stretch">
          {filteredProjects.map((project) => (
            <ProjectCard project={project} key={project.id} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-muted/20 border border-dashed rounded-xl">
          <p className="text-muted-foreground text-sm">
            No projects found matching your criteria.
          </p>
          <button
            onClick={() => {
              setSelectedCategory("all");
              setSearchQuery("");
            }}
            className="mt-3 text-xs text-primary underline"
          >
            Reset all filters
          </button>
        </div>
      )}
    </div>
  );
}
