import type { FormField } from "@/types/form";

export const dummySchema: FormField[] = [
  {
    id: "1",
    type: "text",
    label: "Full Name",
    name: "fullName",
    placeholder: "Enter your name",
    required: true,
  },

  {
    id: "2",
    type: "email",
    label: "Email",
    name: "email",
    placeholder: "Enter your email",
    required: true,
  },

  {
    id: "3",
    type: "select",
    label: "Country",
    name: "country",

    options: [
      {
        label: "India",
        value: "india",
      },

      {
        label: "USA",
        value: "usa",
      },
    ],
  },
];