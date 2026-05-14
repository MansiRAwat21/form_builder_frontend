import FormPreview from "@/components/preview/FormPreview";

import { Card } from "@/components/ui/card";

import { dummySchema } from "@/schema/dummy-schema";

const App = () => {
  return (
    <div className="grid grid-cols-2 gap-6 p-6">
      <Card className="p-6">
        <h2 className="mb-4 text-xl font-bold">
          Builder
        </h2>
      </Card>

      <Card className="p-6">
        <h2 className="mb-4 text-xl font-bold">
          Preview
        </h2>

        <FormPreview fields={dummySchema} />
      </Card>
    </div>
  );
};

export default App;