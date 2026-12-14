import { FileCard } from "@multiclubes/ui/components/file-card";

const files = [
  { name: "Ata da assembleia.pdf", size: "1,2 MB", format: "pdf" },
  { name: "Mensalidades 2026.xlsx", size: "348 KB", format: "xlsx" },
] as const;

export default function FileCardAttachment() {
  return (
    <ul className="flex w-full max-w-sm flex-col gap-3">
      {files.map((file) => (
        <li key={file.name} className="flex items-center gap-4 rounded-field bg-muted/50 p-3 pr-4">
          <FileCard format={file.format} />
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{file.name}</p>
            <p className="text-xs text-muted-foreground">{file.size}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
