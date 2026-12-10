import type { ComponentType, SVGProps } from "react";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  BrainCircuit,
  Building2,
  Check,
  Circle,
  FileCheck2,
  Globe2,
  Menu,
  Search,
  ShieldCheck,
  X,
  Coins,
  CalendarDays,
  Cpu,
  Eye,
  FileKey2,
  FilePenLine,
  Fingerprint,
  Layers3,
  RefreshCw,
  Target,
  UserRoundCheck,
  UsersRound,
} from "lucide-react";

export type IconName =
  | "book"
  | "tokens"
  | "partners"
  | "rights"
  | "shield"
  | "brain"
  | "search"
  | "chart"
  | "calendar"
  | "cpu"
  | "eye"
  | "file-key"
  | "file-pen"
  | "fingerprint"
  | "layers"
  | "refresh"
  | "target"
  | "user-check"
  | "users";

type IconProps = SVGProps<SVGSVGElement> & {
  title?: string;
};

const iconMap: Record<
  IconName,
  ComponentType<SVGProps<SVGSVGElement>>
> = {
  book: BookOpen,
  tokens: Coins,
  partners: Building2,
  rights: FileCheck2,
  shield: ShieldCheck,
  brain: BrainCircuit,
  search: Search,
  chart: BarChart3,
  calendar: CalendarDays,
  cpu: Cpu,
  eye: Eye,
  "file-key": FileKey2,
  "file-pen": FilePenLine,
  fingerprint: Fingerprint,
  layers: Layers3,
  refresh: RefreshCw,
  target: Target,
  "user-check": UserRoundCheck,
  users: UsersRound,
};

function getAccessibilityProps(title?: string) {
  return title
    ? {
        role: "img" as const,
        "aria-label": title,
      }
    : {
        "aria-hidden": true as const,
      };
}

export function ArrowIcon({
  title,
  ...props
}: IconProps) {
  return (
    <ArrowRight
      strokeWidth={1.8}
      {...getAccessibilityProps(title)}
      {...props}
    />
  );
}

export function GlobeIcon({
  title,
  ...props
}: IconProps) {
  return (
    <Globe2
      strokeWidth={1.8}
      {...getAccessibilityProps(title)}
      {...props}
    />
  );
}

export function MenuIcon({
  title,
  ...props
}: IconProps) {
  return (
    <Menu
      strokeWidth={1.8}
      {...getAccessibilityProps(title)}
      {...props}
    />
  );
}

export function CloseIcon({
  title,
  ...props
}: IconProps) {
  return (
    <X
      strokeWidth={1.8}
      {...getAccessibilityProps(title)}
      {...props}
    />
  );
}

export function CheckIcon({
  title,
  ...props
}: IconProps) {
  return (
    <Check
      strokeWidth={2}
      {...getAccessibilityProps(title)}
      {...props}
    />
  );
}

export function Icon({
  name,
  title,
  ...props
}: IconProps & {
  name: IconName | string;
}) {
  const SelectedIcon =
    iconMap[name as IconName] ?? Circle;

  return (
    <SelectedIcon
      strokeWidth={1.8}
      {...getAccessibilityProps(title)}
      {...props}
    />
  );
}
