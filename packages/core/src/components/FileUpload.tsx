import { Box, Button, FormHelperText, Typography } from "../adapters/mui/index.js";
import { useId, useState } from "react";
import { useBaab } from "../core/provider/index.js";
import { formatFileSize } from "./FileList.js";

export interface BaabFileUploadProps {
  onFiles: (files: File[]) => void;
  /** Same format as the native attribute, e.g. ".pdf,image/*". */
  accept?: string;
  multiple?: boolean;
  /** Largest allowed size of one file, in bytes. */
  maxSize?: number;
  disabled?: boolean;
  label?: string;
}

function matches(file: File, accept?: string) {
  if (!accept) return true;
  return accept.split(",").map((rule) => rule.trim().toLowerCase()).some((rule) => {
    if (rule.startsWith(".")) return file.name.toLowerCase().endsWith(rule);
    if (rule.endsWith("/*")) return file.type.startsWith(rule.slice(0, -1));
    return file.type === rule;
  });
}

/** Checks files in the browser for convenience; the server must validate them again. */
export function BaabFileUpload({ onFiles, accept, multiple, maxSize, disabled, label }: BaabFileUploadProps) {
  const { settings } = useBaab();
  const fa = settings.locale === "fa";
  const id = useId();
  const [errors, setErrors] = useState<string[]>([]);
  const [over, setOver] = useState(false);

  const take = (list: FileList | null) => {
    if (disabled || !list?.length) return;
    const files = Array.from(list).slice(0, multiple ? undefined : 1);
    const problems: string[] = [];
    const accepted = files.filter((file) => {
      if (!matches(file, accept)) problems.push(fa ? `نوع فایل «${file.name}» مجاز نیست` : `"${file.name}" has a type that is not allowed`);
      else if (maxSize !== undefined && file.size > maxSize) {
        const limit = formatFileSize(maxSize, settings.locale);
        problems.push(fa ? `حجم «${file.name}» بیشتر از ${limit} است` : `"${file.name}" is larger than ${limit}`);
      } else return true;
      return false;
    });
    setErrors(problems);
    if (accepted.length) onFiles(accepted);
  };

  return (
    <Box>
      <Box
        onDragOver={(e) => { e.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files); }}
        sx={{ border: 2, borderStyle: "dashed", borderColor: over ? "primary.main" : "divider", borderRadius: 1, p: 3, textAlign: "center" }}
      >
        <Typography variant="body2" sx={{ mb: 1 }}>{fa ? "فایل را اینجا بکشید" : "Drop files here"}</Typography>
        <Button component="label" variant="outlined" disabled={disabled} htmlFor={id}>
          {label ?? (fa ? "انتخاب فایل" : "Choose file")}
          <input id={id} type="file" accept={accept} multiple={multiple} disabled={disabled}
            style={{ position: "absolute", width: 1, height: 1, opacity: 0 }}
            onChange={(e) => { take(e.target.files); e.target.value = ""; }} />
        </Button>
      </Box>
      {errors.map((error) => <FormHelperText key={error} error role="alert">{error}</FormHelperText>)}
    </Box>
  );
}
