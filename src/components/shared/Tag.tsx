interface TagProps {
  children: React.ReactNode;
  className?: string;
}

export default function Tag({ children, className = '' }: TagProps) {
  return (
    <span className={`inline-flex items-center rounded bg-[#E8E3DA] px-2 py-1 text-xs text-[#1A1A1A] ${className}`}>
      {children}
    </span>
  );
}
