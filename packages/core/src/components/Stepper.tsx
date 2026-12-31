import { Step, StepLabel, Stepper } from "../adapters/mui/index.js";
import { useBaab } from "../core/provider/index.js";
import { formatDigits } from "../core/localization/index.js";

export interface BaabStep {
  label: string;
  error?: boolean;
}

export interface BaabStepperProps {
  steps: BaabStep[];
  /** Zero-based. Use steps.length when everything is done. */
  activeStep: number;
  orientation?: "horizontal" | "vertical";
}

export function BaabStepper({ steps, activeStep, orientation }: BaabStepperProps) {
  const { settings } = useBaab();
  return (
    <Stepper activeStep={activeStep} orientation={orientation} alternativeLabel={orientation !== "vertical"}>
      {steps.map((step, index) => (
        <Step key={step.label} aria-current={index === activeStep ? "step" : undefined}>
          <StepLabel
            error={step.error}
            // A finished or failed step keeps MUI's own icon.
            StepIconProps={index >= activeStep && !step.error ? { icon: formatDigits(index + 1, settings.digits) } : undefined}
          >
            {step.label}
          </StepLabel>
        </Step>
      ))}
    </Stepper>
  );
}
