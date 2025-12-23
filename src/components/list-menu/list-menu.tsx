import { Link } from '@/components/link/link';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { forwardRef } from 'react';

export interface ListMenuItem {
  title: string;
  href: string;
  icon?: LucideIcon;
  selected?: boolean;
}
export interface ListMenuProps extends React.HTMLAttributes<HTMLDivElement> {
  items: ListMenuItem[];
}

export const ListMenu = forwardRef<HTMLDivElement, ListMenuProps>(
  ({ className, items }, ref) => {
    return (
      <div className={cn('flex flex-col gap-0.5', className)} ref={ref}>
        {items.map((item) => (
          <Link
            key={item.href}
            className={cn(
              'flex h-7 w-full items-center gap-1 rounded-sm p-1 text-pink-600 text-sm transition-colors hover:bg-pink-100 hover:no-underline dark:text-white dark:hover:bg-pink-900',
              item.selected
                ? 'bg-pink-100 font-semibold dark:bg-pink-900'
                : 'text-muted-foreground hover:bg-pink-50 hover:text-pink-600 dark:hover:bg-pink-950 dark:hover:text-white'
            )}
            href={item.href}
          >
            {item.icon ? (
              <item.icon size="13" strokeWidth={item.selected ? 2.4 : 2} />
            ) : null}
            <span className="min-w-0 truncate">{item.title}</span>
          </Link>
        ))}
      </div>
    );
  }
);

ListMenu.displayName = 'ListMenu';
