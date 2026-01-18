import { Suspense } from "react";
import ReceiptClient from "./ReceiptClient";

export default function ReceiptPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading receipt...</div>}>
      <ReceiptClient />
    </Suspense>
  );
}
