export type FieldType =
    | "text"
    | "textarea"
    | "email"
    | "number"
    | "select"
    | "checkbox"
    | "radio"
    | "date";

export interface FieldOption {
    label: string;
    value: string;
}

export interface FormField {
  id: string;

  type: FieldType;

  label: string;

  name: string;

  placeholder?: string;

  required?: boolean;

  options?: FieldOption[];
}