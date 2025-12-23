import { TableDBML } from './table-dbml/table-dbml';

export type DBMLSectionProps = Record<string, never>;

export const DBMLSection: React.FC<DBMLSectionProps> = () => {
  return (
    <section
      className="flex flex-1 flex-col overflow-hidden px-2"
      data-vaul-no-drag
    >
      <div className="flex flex-1 flex-col overflow-hidden">
        <TableDBML />
      </div>
    </section>
  );
};
