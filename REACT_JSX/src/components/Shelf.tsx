import type { ReactNode } from 'react';

type ShelfProps = {
  title: string;
  isEmpty: boolean;
  children: ReactNode;
};

function Shelf({ title, isEmpty, children }: ShelfProps) {
  return (
    <section>
      <h2>{title}</h2>
      {isEmpty ? <p>Здесь пока пусто</p> : <div className="shelf">{children}</div>}
    </section>
  );
}

export default Shelf;