import { PropsWithChildren } from "react";

export type TAddress = {
  placeId: string | null;
  formattedAddress: string | null;
  name: string | null;
  street: string | null;
  city: string | null;
  region: string | null;
  country: string | null;
  postalCode: string | null;
};

export type TOption = {
  label: string | React.ReactNode;
  value: string;
  description?: string;
  icon?: React.ReactNode;
  imgSrc?: string;
  imgFallbackText?: string;
  imgAlt?: string;
};

export type TUserMenu = {
  label: string;
  url: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  isAdmin: boolean;
  module?: string;
};

export type TUserMenuGroups = {
  group: string;
  items: TUserMenu[];
};
