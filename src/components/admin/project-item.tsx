"use client";

import { useState, useTransition } from "react";
import Image from "next/image";

import { Button } from "@/components/ui/button";

import { ProjectForm } from "@/components/admin/project-form";

import { deleteProject } from "@/app/admin/work/actions";
import type { SavedProject } from "@/schemas/project";

type ProjectItemProps = { project: SavedProject };

export const ProjectItem: React.FC<ProjectItemProps> = ({ project }) => {
  const [mode, setMode] = useState<"view" | "edit" | "delete">("view");
  const [deleteFailed, setDeleteFailed] = useState(false);
  const [isDeleting, startDeleting] = useTransition();

  const showDetails = () => setMode("view");

  const handleDelete = () =>
    startDeleting(async () => {
      const { deleted } = await deleteProject(project.id);
      setDeleteFailed(!deleted);
    });

  if (mode === "edit") {
    return (
      <li className="py-8">
        <ProjectForm
          project={project}
          onSaved={showDetails}
          onCancel={showDetails}
        />
      </li>
    );
  }

  return (
    <li className="grid gap-5 py-8 sm:grid-cols-[12rem_1fr] sm:gap-6">
      <div className="relative aspect-16/10 overflow-hidden rounded-lg border border-line bg-canvas-deep">
        <Image
          src={project.image}
          alt={`Screenshot of ${project.name}`}
          fill
          unoptimized
          className="object-cover object-top"
        />
      </div>
      <div className="min-w-0">
        <h3 className="font-display text-xl font-semibold tracking-tight wrap-break-word">
          {project.name}
        </h3>
        <p className="mt-1.5 leading-relaxed wrap-break-word text-ink-soft">
          {project.summary}
        </p>
        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1.5 inline-block max-w-full truncate underline decoration-edge decoration-2 underline-offset-4 transition-colors hover:decoration-ink"
          >
            {project.url}
          </a>
        )}

        {mode === "delete" ? (
          <div className="mt-4">
            <p className="font-medium">Delete this project for good?</p>
            <div className="mt-3 flex flex-wrap gap-3">
              <Button size="small" onClick={handleDelete} disabled={isDeleting}>
                {isDeleting ? "Deleting..." : "Delete it"}
              </Button>
              <Button
                size="small"
                variant="secondary"
                onClick={showDetails}
                disabled={isDeleting}
                autoFocus
              >
                Keep it
              </Button>
            </div>
            <p role="alert" className="mt-3 text-alert empty:hidden">
              {deleteFailed &&
                !isDeleting &&
                "That didn't delete. Check the database is running, then try again."}
            </p>
          </div>
        ) : (
          <div className="mt-4 flex flex-wrap gap-3">
            <Button
              size="small"
              variant="secondary"
              onClick={() => setMode("edit")}
            >
              Edit
            </Button>
            <Button
              size="small"
              variant="secondary"
              onClick={() => setMode("delete")}
            >
              Delete
            </Button>
          </div>
        )}
      </div>
    </li>
  );
};
