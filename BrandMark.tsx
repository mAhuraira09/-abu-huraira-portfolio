interface BrandMarkProps {
  size?: number;
  className?: string;
}

export function BrandMark({ size = 32, className = '' }: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M10 18L18 10H54V46L46 54H10V18Z"
        fill="#050707"
        stroke="#252D29"
        strokeWidth="1.75"
      />
      <path d="M16 44L27 18H31L22 44H16Z" fill="#E6F2E9" />
      <path d="M29 18H33L39 32H34.5L29 18Z" fill="#39FF88" />
      <path d="M35 18H40V44H35V33H29L27.5 29.5H35V18Z" fill="#E6F2E9" />
      <path d="M40 29.5H48V33H40V29.5Z" fill="#0D8B49" />
      <path d="M44 18H49V44H44V18Z" fill="#E6F2E9" />
    </svg>
  );
}
