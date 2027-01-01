"use client";

import { ProjectForm } from "@/components/admin/project-form";
import { SavedItem } from "@/components/admin/saved-item";

import { deleteProject } from "@/app/admin/work/actions";
import type { SavedProject } from "@/schemas/project";

type ProjectItemProps = { project: SavedProject };

export const ProjectItem: React.FC<ProjectItemProps> = ({ project }) => {
  const label = [
    project.kind === "SAMPLE" ? "Sample" : "Client work",
    project.published ? "Live" : "Draft",
  ].join(" · ");

  return (
    <SavedItem
      item={project}
      noun="project"
      label={label}
      onDelete={() => deleteProject(project.id)}
      renderForm={(onClose) => (
        <ProjectForm project={project} onSaved={onClose} onCancel={onClose} />
      )}
    />
  );
};
