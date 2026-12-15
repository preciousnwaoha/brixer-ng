import { publicPageSchema } from "@/lib/public-pages";

export function PageSchema({ title, description, path }: { title: string; description: string; path: string }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(publicPageSchema(title, description, path)).replace(/</g, "\\u003c") }} />;
}
