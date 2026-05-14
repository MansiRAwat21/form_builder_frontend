import { Button } from "@/components/ui/button";

import type { FormField, FieldType } from "@/types/form";

interface Props {
    fields: FormField[];

    setFields: React.Dispatch<
        React.SetStateAction<FormField[]>
    >;
}

const FieldToolbox = ({
    fields,
    setFields,
}: Props) => {
    const addField = (type: FieldType) => {
        const newField: FormField = {
            id: crypto.randomUUID(),

            type,

            label: `${type} field`,

            name: `${type}_${Date.now()}`,

            placeholder: `Enter ${type}`,

            required: false,
            options:
                type === "select"
                    ? [
                        {
                            label: "Option 1",
                            value: "option_1",
                        },
                    ]
                    : undefined,
        };

        setFields([...fields, newField]);
    };

    return (
        <div className="space-y-3">
            <Button
                className="w-full"
                onClick={() => addField("text")}
            >
                + Text
            </Button>

            <Button
                className="w-full"
                onClick={() => addField("email")}
            >
                + Email
            </Button>

            <Button
                className="w-full"
                onClick={() => addField("textarea")}
            >
                + Textarea
            </Button>

            <Button
                className="w-full"
                onClick={() => addField("number")}
            >
                + Number
            </Button>

            <Button
                className="w-full"
                onClick={() => addField("select")}
            >
                + Select
            </Button>
        </div>
    );
};

export default FieldToolbox;