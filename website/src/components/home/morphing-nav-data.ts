import type { IconAnimationPreset } from "@library/lib/animations";

export interface DemoNavItem {
  id: string;
  label: string;
  shortLabel: string;
  icon: string;
  animation: IconAnimationPreset;
  subtitle: string;
  metricA: { label: string; value: string };
  metricB: { label: string; value: string };
}

export const DEMO_NAV_ITEMS: DemoNavItem[] = [
  {
    id: "home",
    label: "Overview",
    shortLabel: "Home",
    icon: "Essential11",
    animation: "home-door",
    subtitle: "Water fill + base sway + hinged door swing",
    metricA: { label: "Active Sessions", value: "2,480" },
    metricB: { label: "Frame Rate", value: "60 fps" },
  },
  {
    id: "cities",
    label: "Cities",
    shortLabel: "Cities",
    icon: "Location1",
    animation: "pin-sparkle",
    subtitle: "Pin drop with 3 expanding 4-point sparkles",
    metricA: { label: "Active Hubs", value: "14" },
    metricB: { label: "Live Pins", value: "98.4%" },
  },
  {
    id: "alerts",
    label: "Notifications",
    shortLabel: "Alerts",
    icon: "Essential12",
    animation: "bell",
    subtitle: "Dome crown swing with lagging clapper physics",
    metricA: { label: "Delivered", value: "18.2k" },
    metricB: { label: "Open Rate", value: "74%" },
  },
  {
    id: "wallet",
    label: "Payments",
    shortLabel: "Wallet",
    icon: "Money7",
    animation: "wallet",
    subtitle: "Top flap lift with magnetic side clasp click",
    metricA: { label: "Settled", value: "$42.8k" },
    metricB: { label: "Payouts", value: "128" },
  },
  {
    id: "waitlist",
    label: "Waitlist",
    shortLabel: "Mail",
    icon: "Messages33",
    animation: "envelope",
    subtitle: "Wide flap open with counter-breath and snappy close",
    metricA: { label: "Subscribers", value: "6,912" },
    metricB: { label: "Conversion", value: "31.5%" },
  },
];
