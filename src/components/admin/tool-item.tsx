"use client";

import { SavedItem } from "@/components/admin/saved-item";
import { ToolForm } from "@/components/admin/tool-form";

import { deleteTool } from "@/app/admin/tools/actions";
import { toolKinds, type SavedTool } from "@/schemas/tool";

type ToolItemProps = { tool: SavedTool };

export const ToolItem: React.FC<ToolItemProps> = ({ tool }) => {
  return (
    <SavedItem
      item={tool}
      noun="tool"
      label={toolKinds.find(({ value }) => value === tool.kind)?.label}
      previewHref="/tools"
      onDelete={() => deleteTool(tool.id)}
      renderForm={(onClose) => (
        <ToolForm tool={tool} onSaved={onClose} onCancel={onClose} />
      )}
    />
  );
};
