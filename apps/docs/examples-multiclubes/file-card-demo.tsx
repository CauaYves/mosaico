import { FileCard } from "@multiclubes/ui/components/file-card";

const formats = ["pdf", "doc", "xlsx", "csv", "pptx", "zip", "json", "png", "video"] as const;

export default function FileCardDemo() {
  return (
    <div className="flex max-w-md flex-wrap justify-center gap-6">
      {formats.map((format) => (
        <FileCard key={format} format={format} />
      ))}
    </div>
  );
}
