"use client";
import * as React from "react";
import { Controller, useFormContext } from "react-hook-form";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { ComboboxWidget } from "@/components/widgets/combobox";
import { TOption } from "@/types/generic";

type TProps = React.ComponentProps<"select"> & {
  label?: string;
  icon?: React.ReactNode;
  name: string;
  helpText?: string;
  options: TOption[];
  placeholder?: string;
};

export default function RHFComboboxField({
  icon,
  label,
  helpText,
  name,
  required,
  options,
  placeholder,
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
          <ComboboxWidget
            {...rest}
            options={options}
            icon={icon}
            value={field.value}
            onChange={field.onChange}
            placeholder={placeholder}
          />
          {helpText && <FieldDescription>{helpText}</FieldDescription>}
          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  );
}
