"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CopyAddressButton({ address }: { address: string }) {
  const [status, setStatus] = useState("");
  return <div>
    <Button type="button" variant="outline" className="min-h-12" onClick={async () => {
      try { await navigator.clipboard.writeText(address); setStatus("Address copied."); }
      catch { setStatus("Select the address above to copy it."); }
    }}>{status === "Address copied." ? <Check aria-hidden="true" className="size-4" /> : <Copy aria-hidden="true" className="size-4" />}Copy address</Button>
    <p role="status" className="mt-2 min-h-5 text-xs text-muted">{status}</p>
  </div>;
}
