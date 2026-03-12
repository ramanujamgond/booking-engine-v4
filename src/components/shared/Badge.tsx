interface BadgeProps {
  children: React.ReactNode;
  variant?: 'confirmed' | 'completed' | 'cancelled' | 'pending' | 'default';
  className?: string;
}

export default function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  const variantStyles = {
    confirmed: 'bg-[#2D6A4F] text-white',
    completed: 'bg-[#5C5C5C] text-white',
    cancelled: 'bg-red-100 text-red-700 border border-red-200',
    pending: 'bg-green-100 text-green-700 border border-green-200',
    default: 'bg-[#E8E3DA] text-[#1A1A1A]',
  };

  return (
    <span className={`inline-flex items-center rounded px-2 py-1 text-xs font-medium ${variantStyles[variant]} ${className}`}>
      {children}
    </span>
  );
}
