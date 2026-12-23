interface IconProps {
  name: string;
  size?: number;
  className?: string;
  filled?: boolean;
  ariaHidden?: boolean;
}

export function Icon({ name, size, className = '', filled = false, ariaHidden = true }: IconProps) {
  return (
    <span
      className={`material-symbols-outlined select-none ${filled ? 'material-symbols-filled' : ''} ${className}`}
      style={size ? { fontSize: `${size}px` } : undefined}
      aria-hidden={ariaHidden}
    >
      {name}
    </span>
  );
}
