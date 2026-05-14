import { Input } from "@/components/ui/input";

import { Textarea } from "@/components/ui/textarea";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import type{ FormField } from "@/types/form";

interface Props {
  fields: FormField[];
}

const FormPreview = ({ fields }: Props) => {
  const renderField = (field: FormField) => {
    switch (field.type) {
      case "text":
      case "email":
      case "number":
      case "date":
        return (
          <Input
            type={field.type}
            placeholder={field.placeholder}
          />
        );

      case "textarea":
        return (
          <Textarea
            placeholder={field.placeholder}
          />
        );

      case "select":
        return (
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select option" />
            </SelectTrigger>

            <SelectContent>
              {field.options?.map((option) => (
                <SelectItem
                  key={option.value}
                  value={option.value}
                >
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-4">
      {fields.map((field) => (
        <div key={field.id}>
          <label className="mb-2 block text-sm font-medium">
            {field.label}
          </label>

          {renderField(field)}
        </div>
      ))}
    </div>
  );
};

export default FormPreview;