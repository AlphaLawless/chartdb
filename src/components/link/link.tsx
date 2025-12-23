import { cn } from '@/lib/utils';
import { forwardRef } from 'react';

export const Link = forwardRef<
  HTMLAnchorElement,
  React.AnchorHTMLAttributes<HTMLAnchorElement>
>(({ className, children, ...props }, ref) => (
  <a
    ref={ref}
    className={cn('text-pink-600 hover:underline', className)}
    {...props}
  >
    {children}
  </a>
));

Link.displayName = 'Link';
