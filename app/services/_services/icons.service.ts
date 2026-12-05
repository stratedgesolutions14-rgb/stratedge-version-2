import {
  BarChart3,
  Boxes,
  Briefcase,
  Building,
  Building2,
  Calendar,
  ClipboardList,
  Code2,
  Eye,
  Factory,
  FileSearch,
  Gauge,
  GraduationCap,
  Handshake,
  HardHat,
  HeartPulse,
  Landmark,
  Layers,
  LayoutGrid,
  LineChart,
  Link2,
  Magnet,
  MapPin,
  Megaphone,
  MessageCircle,
  Mic,
  Network,
  Package,
  Palette,
  PenLine,
  Percent,
  PieChart,
  PlaySquare,
  Receipt,
  Repeat,
  Rocket,
  RotateCcw,
  Search,
  Settings2,
  Share2,
  Shirt,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Target,
  Tablet,
  TrendingUp,
  Truck,
  UserCog,
  Users,
  Video,
  Wallet,
  Wand2,
  Warehouse,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { SceneKind } from "@/types/servicePage.types";

/** Decorative icons for each service card, in document order. */
const serviceIcons: Record<SceneKind, LucideIcon[]> = {
  seo: [Settings2, PenLine, Link2, MapPin, FileSearch, BarChart3],
  social: [Calendar, Users, Palette, Megaphone, Sparkles, MessageCircle, Magnet, BarChart3],
  ads: [Search, PlaySquare, Share2, Target, PenLine, Magnet, Repeat, Gauge],
  mobile: [Smartphone, Tablet, Layers, Code2, ShoppingCart, Briefcase, LayoutGrid],
  video: [Smartphone, Megaphone, Building2, Package, Video, Target, Wand2, Mic],
  billing: [Receipt, Percent, Package, Users, Wallet, ShoppingBag, RotateCcw, PieChart],
  erp: [Landmark, Warehouse, Handshake, ShoppingCart, Factory, UserCog, ClipboardList, LineChart],
};

const benefitIcons: LucideIcon[] = [Gauge, Target, PenLine, TrendingUp, MapPin, LineChart];
const whyIcons: LucideIcon[] = [Layers, Target, PenLine, Workflow, BarChart3];
const stepIcons: LucideIcon[] = [Eye, Search, ClipboardList, Settings2, TrendingUp, BarChart3];

export const serviceIcon = (kind: SceneKind, i: number) => serviceIcons[kind][i % serviceIcons[kind].length];
export const benefitIcon = (i: number) => benefitIcons[i % benefitIcons.length];
export const whyIcon = (i: number) => whyIcons[i % whyIcons.length];
export const stepIcon = (i: number) => stepIcons[i % stepIcons.length];

/** Picks an icon from an industry name. */
export function industryIcon(title: string): LucideIcon {
  const t = title.toLowerCase();
  if (t.includes("health")) return HeartPulse;
  if (t.includes("retail")) return ShoppingBag;
  if (t.includes("wholesale")) return Boxes;
  if (t.includes("manufactur")) return Factory;
  if (t.includes("education")) return GraduationCap;
  if (t.includes("logistic")) return Truck;
  if (t.includes("distribution")) return Network;
  if (t.includes("real estate")) return Building;
  if (t.includes("construction")) return HardHat;
  if (t.includes("textile")) return Shirt;
  if (t.includes("service-based")) return Briefcase;
  if (t.includes("startup")) return Rocket;
  if (t.includes("small") || t.includes("sme")) return Building2;
  return Sparkles;
}

/** Icons for pricing tiers (mobile app). */
const tierIcons: LucideIcon[] = [Smartphone, Smartphone, Tablet, Layers, ShoppingCart, Briefcase];
export const tierIcon = (i: number) => tierIcons[i % tierIcons.length];

