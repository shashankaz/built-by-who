"use client";

import { SavedItem } from "@/components/admin/saved-item";
import { ServiceForm } from "@/components/admin/service-form";

import { deleteService } from "@/app/admin/services/actions";
import type { SavedService } from "@/schemas/service";

type ServiceItemProps = { service: SavedService };

export const ServiceItem: React.FC<ServiceItemProps> = ({ service }) => {
  return (
    <SavedItem
      item={service}
      noun="service"
      onDelete={() => deleteService(service.id)}
      renderForm={(onClose) => (
        <ServiceForm service={service} onSaved={onClose} onCancel={onClose} />
      )}
    />
  );
};
