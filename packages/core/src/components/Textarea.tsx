import { BaabTextField, type BaabTextFieldProps } from "./TextField.js";
export type BaabTextareaProps = Omit<BaabTextFieldProps, "multiline" | "rows">;
export function BaabTextarea(props: BaabTextareaProps) { return <BaabTextField multiline rows={3} {...props} />; }
