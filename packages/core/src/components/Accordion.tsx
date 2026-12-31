import { Accordion, AccordionDetails, AccordionSummary, Typography } from "../adapters/mui/index.js";
import { useId, useState, type ReactNode } from "react";

export interface BaabAccordionItem {
  key: string;
  title: ReactNode;
  content: ReactNode;
  disabled?: boolean;
}

export interface BaabAccordionProps {
  items: BaabAccordionItem[];
  /** Allow several panels to be open together. */
  multiple?: boolean;
  defaultExpanded?: string[];
}

export function BaabAccordion({ items, multiple, defaultExpanded = [] }: BaabAccordionProps) {
  const id = useId();
  const [open, setOpen] = useState(defaultExpanded);
  return (
    <div>
      {items.map((item) => (
        <Accordion
          key={item.key}
          disabled={item.disabled}
          expanded={open.includes(item.key)}
          onChange={(_, expanded) =>
            setOpen((prev) => (!expanded ? prev.filter((k) => k !== item.key) : multiple ? [...prev, item.key] : [item.key]))
          }
        >
          <AccordionSummary expandIcon={<span aria-hidden>▾</span>} id={`${id}-${item.key}-header`} aria-controls={`${id}-${item.key}-panel`}>
            <Typography component="span">{item.title}</Typography>
          </AccordionSummary>
          <AccordionDetails>{item.content}</AccordionDetails>
        </Accordion>
      ))}
    </div>
  );
}
