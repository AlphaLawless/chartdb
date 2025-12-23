import { Tooltip, TooltipContent, TooltipTrigger } from '../tooltip/tooltip';
import type { DatabaseEdition } from '@/lib/domain/database-edition';
import {
  databaseEditionToImageMap,
  databaseEditionToLabelMap,
} from '@/lib/domain/database-edition';
import {
  databaseSecondaryLogoMap,
  databaseTypeToLabelMap,
} from '@/lib/databases';
import type { DatabaseType } from '@/lib/domain/database-type';
import { cn } from '@/lib/utils';
import { forwardRef } from 'react';

export interface DiagramIconProps
  extends React.ComponentPropsWithoutRef<'div'> {
  databaseType: DatabaseType;
  databaseEdition?: DatabaseEdition;
  imgClassName?: string;
}

export const DiagramIcon = forwardRef<
  React.ComponentRef<typeof TooltipTrigger>,
  DiagramIconProps
>(({ databaseType, databaseEdition, className, imgClassName, onClick }, ref) =>
  databaseEdition ? (
    <Tooltip>
      <TooltipTrigger className={cn('mr-1', className)} ref={ref} asChild>
        <img
          src={databaseEditionToImageMap[databaseEdition]}
          className={cn('max-h-5 max-w-5 rounded-full', imgClassName)}
          alt="database"
          onClick={onClick}
        />
      </TooltipTrigger>
      <TooltipContent>
        {databaseEditionToLabelMap[databaseEdition]}
      </TooltipContent>
    </Tooltip>
  ) : (
    <Tooltip>
      <TooltipTrigger className={cn('mr-2', className)} ref={ref} asChild>
        <img
          src={databaseSecondaryLogoMap[databaseType]}
          className={cn('max-h-5 max-w-5', imgClassName)}
          alt="database"
          onClick={onClick}
        />
      </TooltipTrigger>
      <TooltipContent>{databaseTypeToLabelMap[databaseType]}</TooltipContent>
    </Tooltip>
  )
);

DiagramIcon.displayName = 'DiagramIcon';
