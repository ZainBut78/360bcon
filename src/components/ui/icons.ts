import type { LucideIcon } from "lucide-react";
import {
  Bot,
  Building2,
  Code2,
  Factory,
  Globe,
  GraduationCap,
  Home,
  Palette,
  Plane,
  Palette as PaletteIcon,
  Rocket,
  Search,
  Share2,
  ShoppingBag,
  Sofa,
  Stethoscope,
  Target,
  TrendingUp,
  UtensilsCrossed,
} from "lucide-react";
import type { Service } from "@/data/services";
import type { Industry } from "@/data/industries";

export const serviceIcons: Record<Service["icon"], LucideIcon> = {
  globe: Globe,
  bot: Bot,
  code: Code2,
  search: Search,
  target: Target,
  share: Share2,
  palette: Palette,
  chart: TrendingUp,
};

export const industryIcons: Record<Industry["icon"], LucideIcon> = {
  building: Building2,
  cart: ShoppingBag,
  utensils: UtensilsCrossed,
  home: Home,
  health: Stethoscope,
  education: GraduationCap,
  plane: Plane,
  sofa: Sofa,
  factory: Factory,
  rocket: Rocket,
};

export { PaletteIcon };
