"use client";

import { ProjectForm } from "@/components/admin/project-form";
import { SavedItem } from "@/components/admin/saved-item";

import { deleteProject } from "@/app/admin/work/actions";
import type { SavedProject } from "@/schemas/project";

type ProjectItemProps = { project: SavedProject };

export const ProjectItem: React.FC<ProjectItemProps> = ({ project }) => {
  return (
    <SavedItem
      item={project}
      noun="project"
      onDelete={() => deleteProject(project.id)}
      renderForm={(onClose) => (
        <ProjectForm project={project} onSaved={onClose} onCancel={onClose} />
      )}
    />
  );
};
