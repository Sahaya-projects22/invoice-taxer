import { useState } from "react";
import { ClientForm } from "../client-form";
import { Button } from "@/components/ui/button";

export default function ClientFormExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-6">
      <Button onClick={() => setOpen(true)}>Open Client Form</Button>
      <ClientForm
        open={open}
        onOpenChange={setOpen}
        onSubmit={(data) => console.log('Client submitted:', data)}
      />
    </div>
  );
}
