import { BaabTextField, type BaabTextFieldProps } from "./TextField.js";

export type BaabTextareaProps = BaabTextFieldProps;

export function BaabTextarea(props: BaabTextareaProps) {
  return <BaabTextField multiline minRows={3} {...props} />;
}
