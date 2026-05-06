import { type ReactNode, useMemo, useState } from "react";
import {
  FormProvider,
  useForm,
  type DefaultValues,
  type FieldValues,
  type Path,
  type RegisterOptions
} from "react-hook-form";
import { cn } from "../../utils";

type FieldType = "text" | "email" | "number" | "textarea" | "select" | "checkbox";

export interface DynamicFieldOption {
  label: string;
  value: string;
}

export interface DynamicField {
  name: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  options?: DynamicFieldOption[];
  rules?: RegisterOptions;
  description?: string;
  step?: number;
}

export interface DynamicFormProps<TValues extends FieldValues> {
  fields: DynamicField[];
  defaultValues?: DefaultValues<TValues>;
  onSubmit: (values: TValues) => void | Promise<void>;
  submitLabel?: string;
  className?: string;
}

export const DynamicForm = <TValues extends FieldValues>({
  fields,
  defaultValues,
  onSubmit,
  submitLabel = "Submit",
  className
}: DynamicFormProps<TValues>) => {
  const methods = useForm<TValues>({ defaultValues });
  const [submitting, setSubmitting] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const steps = useMemo(
    () => Array.from(new Set(fields.map((field) => field.step ?? 0))).sort((a, b) => a - b),
    [fields]
  );

  const stepFields = fields.filter((field) => (field.step ?? 0) === steps[currentStep]);
  const isLastStep = currentStep === steps.length - 1;

  const handleSubmit = methods.handleSubmit(async (values) => {
    setSubmitting(true);
    try {
      await onSubmit(values);
    } finally {
      setSubmitting(false);
    }
  });

  const registerField = (name: string, rules?: RegisterOptions) =>
    methods.register(
      name as Path<TValues>,
      rules as RegisterOptions<TValues, Path<TValues>> | undefined
    );

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit} className={cn("space-y-4", className)}>
        {stepFields.map((field) => (
          <label key={field.name} className="block space-y-1">
            <span className="text-sm font-medium">{field.label}</span>
            {field.type === "textarea" ? (
              <textarea
                className="w-full rounded-md border border-border bg-card px-3 py-2"
                placeholder={field.placeholder}
                {...registerField(field.name, field.rules)}
              />
            ) : field.type === "select" ? (
              <select
                className="w-full rounded-md border border-border bg-card px-3 py-2"
                {...registerField(field.name, field.rules)}
              >
                <option value="">Select...</option>
                {field.options?.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            ) : field.type === "checkbox" ? (
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-border"
                {...registerField(field.name, field.rules)}
              />
            ) : (
              <input
                type={field.type}
                className="w-full rounded-md border border-border bg-card px-3 py-2"
                placeholder={field.placeholder}
                {...registerField(field.name, field.rules)}
              />
            )}
            {field.description ? (
              <p className="text-xs text-foreground/70">{field.description}</p>
            ) : null}
            {Boolean((methods.formState.errors as Record<string, unknown>)[field.name]) ? (
              <p className="text-xs text-danger">Invalid value</p>
            ) : null}
          </label>
        ))}

        <div className="flex flex-wrap items-center gap-2">
          {steps.length > 1 ? (
            <>
              <button
                type="button"
                className="rounded-md border border-border px-3 py-2 text-sm disabled:opacity-40"
                onClick={() => setCurrentStep((prev) => Math.max(prev - 1, 0))}
                disabled={currentStep === 0}
              >
                Previous
              </button>
              {!isLastStep ? (
                <button
                  type="button"
                  className="rounded-md border border-border px-3 py-2 text-sm"
                  onClick={() =>
                    setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1))
                  }
                >
                  Next
                </button>
              ) : null}
            </>
          ) : null}

          {isLastStep ? (
            <button
              type="submit"
              className="rounded-md bg-primary px-3 py-2 text-sm font-medium text-white disabled:opacity-60"
              disabled={submitting}
            >
              {submitting ? "Submitting..." : submitLabel}
            </button>
          ) : null}
        </div>
      </form>
    </FormProvider>
  );
};

export interface FormSectionProps {
  title: string;
  description?: string;
  children: ReactNode;
}

export const FormSection = ({ title, description, children }: FormSectionProps) => (
  <section className="space-y-3 rounded-lg border border-border bg-card p-4">
    <div>
      <h3 className="text-sm font-semibold">{title}</h3>
      {description ? <p className="text-xs text-foreground/70">{description}</p> : null}
    </div>
    {children}
  </section>
);
