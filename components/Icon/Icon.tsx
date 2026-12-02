import { filledIconPaths, iconPaths, type IconName } from './paths';

type IconProps = {
  name: IconName;
  /** Rendered size in px. Figma uses 14, 16, 18 and 20. */
  size?: number;
  className?: string;
};

/** Decorative by default: pair it with visible text or an aria-label on the parent. */
export function Icon({ name, size = 24, className }: IconProps) {
  if (name in filledIconPaths) {
    const { d, transform } = filledIconPaths[name as keyof typeof filledIconPaths];
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        focusable="false"
        className={className}
      >
        <path d={d} transform={transform} fillRule="evenodd" />
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {iconPaths[name as keyof typeof iconPaths].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
