import { Toggle } from '@/components/toggle/toggle';
import { cn } from '@/lib/utils';
import { forwardRef } from 'react';

export const TableFieldToggle = forwardRef<
  React.ComponentRef<typeof Toggle>,
  React.ComponentPropsWithoutRef<typeof Toggle>
>(({ className, ...props }, ref) => {
  return (
    <Toggle
      {...props}
      ref={ref}
      variant="default"
      className={cn(
        'h-8 w-[32px] p-2 text-slate-500 text-xs hover:bg-primary-foreground hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200',
        'data-[state=on]:text-orange-600 dark:data-[state=on]:text-orange-400',
        className
      )}
    />
  );
});

TableFieldToggle.displayName = Toggle.displayName;
