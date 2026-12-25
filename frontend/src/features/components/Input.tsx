import type { ComponentProps } from 'react';

export default function Input({
  className = '',
  ...props
}: ComponentProps<'input'>) {
  return (
    <input
      {...props}
      className={`bg-surface border border-border focus:border-accent rounded-xl w-full h-10 lg:h-11 px-3.5 text-sm outline-none focus:ring-1 focus:ring-accent ${className}`}
    />
  );
}
