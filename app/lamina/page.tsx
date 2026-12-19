import { notFound } from 'next/navigation';

// Keep the implementation available while the public Lamina page is offline.
export default function LaminaPage() {
  notFound();
}
