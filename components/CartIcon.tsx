type Props = {
  className?: string;
};

export default function CartIcon({
  className = "block h-6 w-6 mt-[10px]",
}: Props) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M6 6h15l-1.5 9h-11L6 6zm3 0V4a3 3 0 116 0v2"
      />
    </svg>
  );
}
