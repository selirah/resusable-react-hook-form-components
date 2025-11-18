"use client";
import * as React from "react";
import { Controller, useFormContext } from "react-hook-form";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { CheckboxGroupWidget } from "@/components/widgets/checkbox-group";
import { TOption } from "@/types/generic";

type TProps = {
  label?: string;
  name: string;
  options: TOption[];
  variant?: "default" | "card";
  position?: "left" | "right";
  orientation?: "vertical" | "horizontal";
  gridCols?: string;
  helpText?: string;
};

export default function RHFCheckboxGroupField({
  options,
  gridCols,
  label,
  orientation,
  position,
  variant,
  name,
  helpText,
}: TProps) {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          {label && <FieldLabel htmlFor={name}>{label}</FieldLabel>}
          <CheckboxGroupWidget
            onChange={field.onChange}
            options={options}
            value={field.value}
            gridCols={gridCols}
            orientation={orientation}
            position={position}
            variant={variant}
          />
          {helpText && <FieldDescription>{helpText}</FieldDescription>}
          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  );
}
