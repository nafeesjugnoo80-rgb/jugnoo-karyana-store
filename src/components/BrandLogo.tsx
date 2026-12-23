interface BrandLogoProps {
  customLogo?: string;
  variant?: 'cart' | 'basket';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function BrandLogo({
  customLogo,
  variant = 'basket',
  size = 'md',
  className = '',
}: BrandLogoProps) {
  const sizeClass =
    size === 'lg' ? 'w-20 h-20 rounded-xl' : size === 'sm' ? 'w-9 h-9 rounded-md' : 'w-10 h-10 rounded-md';
  const svgSize = size === 'lg' ? 46 : size === 'sm' ? 22 : 24;

  if (customLogo) {
    return (
      <div className={`${sizeClass} overflow-hidden shrink-0 bg-light-surface dark:bg-dark-surface ${className}`}>
        <img src={customLogo} alt="Store Logo" className="w-full h-full object-cover" />
      </div>
    );
  }

  if (variant === 'cart') {
    return (
      <div
        className={`${sizeClass} bg-light-surface dark:bg-dark-surface flex items-center justify-center shrink-0 shadow-sm ${className}`}
      >
        <svg
          width={svgSize}
          height={svgSize}
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Jugnoo Karyana Logo"
        >
          <circle cx="20" cy="9" r="5" fill="#C9971D" />
          <ellipse cx="14.5" cy="8.5" rx="3.5" ry="2" transform="rotate(-25 14.5 8.5)" fill="#FBF3DA" />
          <ellipse cx="25.5" cy="8.5" rx="3.5" ry="2" transform="rotate(25 25.5 8.5)" fill="#FBF3DA" />
          <path
            d="M9 17H13L15.8 27H28.5L31 19H14.5"
            className="stroke-light-primary dark:stroke-dark-primary"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="17" cy="31.5" r="2.2" className="fill-light-primary dark:fill-dark-primary" />
          <circle cx="27" cy="31.5" r="2.2" className="fill-light-primary dark:fill-dark-primary" />
          <path d="M21 15C21 13 23.5 11.5 25.5 13C24 15 22.5 16 21 15Z" fill="#16613A" />
          <path d="M17.5 15.5C16.5 13.5 18 11.5 19.5 12.5C19.5 14 18.8 15.2 17.5 15.5Z" fill="#C9971D" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`${sizeClass} bg-light-primary dark:bg-dark-primary flex items-center justify-center shrink-0 ${className}`}
    >
      <svg width={svgSize} height={svgSize} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M5 10H19L17.5 18.5C17.3 19.4 16.5 20 15.6 20H8.4C7.5 20 6.7 19.4 6.5 18.5L5 10Z"
          className="stroke-white dark:stroke-dark-on-primary"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M8.5 10C8.5 7.5 10 5.5 12 4.5C14 5.5 15.5 7.5 15.5 10"
          stroke="#C9971D"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="12" cy="14" r="2.2" fill="#C9971D" />
        <path
          d="M12 10.5V9M14.8 11.8L16 10.8M9.2 11.8L8 10.8"
          stroke="#C9971D"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
