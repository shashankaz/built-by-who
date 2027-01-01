"use client";

import { PersonForm } from "@/components/admin/person-form";
import { SavedItem } from "@/components/admin/saved-item";

import { deletePerson } from "@/app/admin/contact/actions";
import type { SavedPerson } from "@/schemas/person";

type PersonItemProps = { person: SavedPerson };

export const PersonItem: React.FC<PersonItemProps> = ({ person }) => {
  return (
    <SavedItem
      item={{ name: person.name, summary: `${person.role}. ${person.line}` }}
      noun="person"
      onDelete={() => deletePerson(person.id)}
      renderForm={(onClose) => (
        <PersonForm person={person} onSaved={onClose} onCancel={onClose} />
      )}
    />
  );
};
