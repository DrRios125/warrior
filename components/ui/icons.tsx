import type { SVGProps } from "react";
import type { IconName } from "@/lib/types";
import { cn } from "@/lib/utils";

type IconProps = SVGProps<SVGSVGElement> & {
  name: IconName;
};

export function Icon({ name, className, ...props }: IconProps) {
  const shared = {
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.8,
    viewBox: "0 0 24 24",
    className: cn("size-5", className),
    ...props,
  };

  switch (name) {
    case "mower":
      return (
        <svg {...shared}>
          <path d="M5 15.5h8.5l2.7-5.2H11.8L10 6H7.2" />
          <path d="M8 10.8h4.2" />
          <circle cx="7" cy="17" r="2" />
          <circle cx="17" cy="17" r="2" />
          <path d="M16 10.3 19 7" />
        </svg>
      );
    case "seasonal":
      return (
        <svg {...shared}>
          <path d="M12 21c4.3-2.8 6.5-6.2 6.5-10.5A6.5 6.5 0 0 0 12 4a6.5 6.5 0 0 0-6.5 6.5C5.5 14.8 7.7 18.2 12 21Z" />
          <path d="M12 7.5v9" />
          <path d="M9 11.5c1 .3 2 .3 3 0" />
          <path d="M12 12.2c1 .3 2 .3 3 0" />
        </svg>
      );
    case "mulch":
      return (
        <svg {...shared}>
          <path d="M12 20V10" />
          <path d="M7.5 13.5c0-2.5 1.8-4 4.5-4 0 2.7-1.6 4.5-4.5 4.5Z" />
          <path d="M16.5 15c-2.9 0-4.5-1.8-4.5-4.5 2.7 0 4.5 1.5 4.5 4.5Z" />
          <path d="M6 20h12" />
        </svg>
      );
    case "shield":
      return (
        <svg {...shared}>
          <path d="M12 3.5 5.5 6v5.6c0 4.2 2.6 7.4 6.5 8.9 3.9-1.5 6.5-4.7 6.5-8.9V6L12 3.5Z" />
          <path d="m9.4 12.2 1.8 1.8 3.6-4.1" />
        </svg>
      );
    case "check":
      return (
        <svg {...shared}>
          <path d="m5 12.5 4.2 4.2L19 7" />
        </svg>
      );
    case "map":
      return (
        <svg {...shared}>
          <path d="M12 21s6-5.4 6-10.7A6 6 0 0 0 6 10.3C6 15.6 12 21 12 21Z" />
          <circle cx="12" cy="10.2" r="2.2" />
        </svg>
      );
    case "phone":
      return (
        <svg {...shared}>
          <path d="M6.7 4.8h2.7l1.1 4-1.6 1.7a16.8 16.8 0 0 0 4.6 4.6l1.7-1.6 4 1.1v2.7c0 .8-.7 1.5-1.5 1.5C10.6 18.8 5.2 13.4 5.2 6.3c0-.8.7-1.5 1.5-1.5Z" />
        </svg>
      );
    case "mail":
      return (
        <svg {...shared}>
          <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
          <path d="m4.5 7 7.5 5.5L19.5 7" />
        </svg>
      );
    case "quote":
      return (
        <svg {...shared}>
          <rect x="4.5" y="4.5" width="15" height="15" rx="2.5" />
          <path d="M8.5 9.5h7" />
          <path d="M8.5 13h7" />
          <path d="M8.5 16.5h4.5" />
        </svg>
      );
    case "star":
      return (
        <svg {...shared}>
          <path d="m12 3.8 2.5 5 5.6.8-4.1 4 1 5.6-5-2.6-5 2.6 1-5.6-4.1-4 5.6-.8 2.5-5Z" />
        </svg>
      );
    case "clock":
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="8" />
          <path d="M12 7.8v4.7l3.4 2" />
        </svg>
      );
    case "menu":
      return (
        <svg {...shared}>
          <path d="M4 7h16" />
          <path d="M4 12h16" />
          <path d="M4 17h16" />
        </svg>
      );
    case "close":
      return (
        <svg {...shared}>
          <path d="m6 6 12 12" />
          <path d="M18 6 6 18" />
        </svg>
      );
    case "sprout":
      return (
        <svg {...shared}>
          <path d="M12 20v-7" />
          <path d="M7 12.5c0-2.5 1.7-4 5-4 0 3.3-1.5 5-5 5Z" />
          <path d="M17 14c-3.5 0-5-1.5-5-5 3.3 0 5 1.5 5 5Z" />
        </svg>
      );
    case "arrow":
      return (
        <svg {...shared}>
          <path d="M5 12h14" />
          <path d="m13 6 6 6-6 6" />
        </svg>
      );
    case "trim":
      return (
        <svg {...shared}>
          <path d="m5 7 14 10" />
          <path d="M19 7 5 17" />
          <circle cx="7.5" cy="8" r="1.5" />
          <circle cx="7.5" cy="16" r="1.5" />
        </svg>
      );
  }
}
