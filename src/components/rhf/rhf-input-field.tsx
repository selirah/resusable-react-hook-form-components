"use client";
import * as React from "react";
import { Controller, useFormContext } from "react-hook-form";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { InputWidget } from "@/components/widgets/input";

type TProps = React.ComponentProps<"input"> & {
  label?: string;
  icon?: React.ReactNode;
  name: string;
  helpText?: string;
};

export default function RHFInputField({
  icon,
  label,
  name,
  required,
  type,
  helpText,
  ...rest
}: TProps) {
  const { control } = useFormContext();
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          {label && <FieldLabel htmlFor={name}>{label}</FieldLabel>}
          <InputWidget
            {...rest}
            onChange={(e) => {
              if (type === "number") {
                field.onChange(parseInt(e.target.value));
              } else {
                field.onChange(e.target.value);
              }
            }}
            value={type === "number" && field.value === 0 ? "" : field.value}
            icon={icon}
          />
          {helpText && <FieldDescription>{helpText}</FieldDescription>}
          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  );
}
