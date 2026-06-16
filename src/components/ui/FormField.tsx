import type { ReactNode } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";
import { cn } from "@/lib/cn";
import type { SelectOption } from "@/types/content";

const fieldClass =
  "w-full appearance-none rounded-lg border border-line-strong bg-bg-2 px-[15px] py-[13px] text-[0.91rem] text-t1 outline-none transition-all duration-200 placeholder:text-t3 focus:border-gold focus:shadow-[0_0_0_3px_rgba(201,151,59,0.1)]";
const labelClass = "mb-2 block text-[0.78rem] font-semibold tracking-[0.02em] text-t2";
const errorClass = "mt-1.5 text-[0.75rem] text-danger";

interface FieldShellProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
}

/** Обгортка поля: лейбл + контрол + повідомлення про помилку (зі зв'язком для скрінрідерів). */
function FieldShell({ id, label, required, error, children }: FieldShellProps) {
  return (
    <div className="mb-5">
      <label htmlFor={id} className={labelClass}>
        {label}
        {required && " *"}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className={errorClass}>
          {error}
        </p>
      )}
    </div>
  );
}

interface CommonProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  registration: UseFormRegisterReturn;
}

/** Спільні a11y-атрибути для будь-якого контролу. */
function a11y(id: string, error?: string) {
  return {
    id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-error` : undefined,
  };
}

export function TextField({
  id,
  label,
  required,
  error,
  registration,
  type = "text",
  placeholder,
}: CommonProps & { type?: string; placeholder?: string }) {
  return (
    <FieldShell id={id} label={label} required={required} error={error}>
      <input
        {...a11y(id, error)}
        type={type}
        placeholder={placeholder}
        className={cn(fieldClass, error && "border-danger")}
        {...registration}
      />
    </FieldShell>
  );
}

export function TextAreaField({
  id,
  label,
  required,
  error,
  registration,
  placeholder,
}: CommonProps & { placeholder?: string }) {
  return (
    <FieldShell id={id} label={label} required={required} error={error}>
      <textarea
        {...a11y(id, error)}
        placeholder={placeholder}
        className={cn(fieldClass, "min-h-[130px] resize-y", error && "border-danger")}
        {...registration}
      />
    </FieldShell>
  );
}

export function SelectField({
  id,
  label,
  required,
  error,
  registration,
  placeholder,
  options,
}: CommonProps & { placeholder: string; options: SelectOption[] }) {
  return (
    <FieldShell id={id} label={label} required={required} error={error}>
      <select
        {...a11y(id, error)}
        defaultValue=""
        className={cn(fieldClass, error && "border-danger")}
        {...registration}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} className="bg-bg-2 text-t1">
            {opt.label}
          </option>
        ))}
      </select>
    </FieldShell>
  );
}
