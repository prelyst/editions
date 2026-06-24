// Inline SVG icons used across the storefront, ported from the prototype.
// All stroke icons inherit `currentColor`.

interface IconProps {
  size?: number;
  width?: number;
  strokeWidth?: number;
}

function Stroke({
  size = 20,
  width,
  strokeWidth = 1.8,
  children,
}: IconProps & { children: React.ReactNode }) {
  const s = width ?? size;
  return (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

export const SearchIcon = (p: IconProps) => (
  <Stroke size={20} strokeWidth={1.8} {...p}>
    <circle cx="11" cy="11" r="7" />
    <path d="m21 21-4.3-4.3" />
  </Stroke>
);

export const AccountIcon = (p: IconProps) => (
  <Stroke size={20} strokeWidth={1.8} {...p}>
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </Stroke>
);

export const BagIcon = (p: IconProps) => (
  <Stroke size={20} strokeWidth={1.8} {...p}>
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
    <path d="M3 6h18" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </Stroke>
);

export const ArrowRight = (p: IconProps) => (
  <Stroke size={17} strokeWidth={2} {...p}>
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </Stroke>
);

export const ChevronRight = (p: IconProps) => (
  <Stroke size={15} strokeWidth={2} {...p}>
    <path d="m9 18 6-6-6-6" />
  </Stroke>
);

export const ChevronLeft = (p: IconProps) => (
  <Stroke size={16} strokeWidth={2} {...p}>
    <path d="m15 18-6-6 6-6" />
  </Stroke>
);

export const PlusIcon = (p: IconProps) => (
  <Stroke size={16} strokeWidth={2} {...p}>
    <path d="M12 5v14" />
    <path d="M5 12h14" />
  </Stroke>
);

export const MinusIcon = (p: IconProps) => (
  <Stroke size={16} strokeWidth={2} {...p}>
    <path d="M5 12h14" />
  </Stroke>
);

export const CloseIcon = (p: IconProps) => (
  <Stroke size={18} strokeWidth={1.8} {...p}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </Stroke>
);

export const CheckIcon = (p: IconProps) => (
  <Stroke size={28} strokeWidth={2.4} {...p}>
    <path d="M20 6 9 17l-5-5" />
  </Stroke>
);

export const ShieldIcon = (p: IconProps) => (
  <Stroke size={15} strokeWidth={2} {...p}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </Stroke>
);

export const LockIcon = (p: IconProps) => (
  <Stroke size={26} strokeWidth={2} {...p}>
    <rect x="3" y="11" width="18" height="11" rx="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </Stroke>
);

export const StarIcon = ({ size = 15 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#FB7185" stroke="none">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" />
  </svg>
);
