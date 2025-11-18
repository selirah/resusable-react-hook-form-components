import { PropsWithChildren } from "react";
import {
  UseFormReturn,
  FormProvider as RHFProvider,
  FieldValues,
} from "react-hook-form";

type TFormProviderProps<T extends FieldValues> = PropsWithChildren<{
  methods: UseFormReturn<T>;
  onSubmit: (data: T) => void;
}>;

export default function FormProvider<T extends FieldValues>({
  methods,
  onSubmit,
  children,
}: TFormProviderProps<T>) {
  return (
    <RHFProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)}>{children}</form>
    </RHFProvider>
  );
}
