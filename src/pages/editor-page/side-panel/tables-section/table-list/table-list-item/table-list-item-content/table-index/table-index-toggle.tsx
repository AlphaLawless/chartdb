import { Toggle } from '@/components/toggle/toggle';
import { forwardRef } from 'react';

export const TableIndexToggle = forwardRef<
  React.ComponentRef<typeof Toggle>,
  React.ComponentPropsWithoutRef<typeof Toggle>
>((props, ref) => {
  return (
    <Toggle
      {...props}
      ref={ref}
      variant="default"
      className="h-8 w-[32px] p-2 text-slate-500 text-xs hover:bg-primary-foreground hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
    />
  );
});

TableIndexToggle.displayName = Toggle.displayName;
