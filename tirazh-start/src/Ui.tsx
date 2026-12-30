import { Link, NavLink } from 'react-router';

const paths = {
  search: 'M20 20l-4.5-4.5M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0',
  plus: 'M5 12h14M12 5v14',
  heart: 'M12 20.5S2 14.2 2 8.4C2 3.1 8.5 1.2 12 6c3.5-4.8 10-2.9 10 2.4 0 5.8-10 12.1-10 12.1Z',
  back: 'M20 12H4M11 5l-7 7 7 7',
  clear: 'M6 6l12 12M18 6 6 18',
};

export function Icon({ name }: { name: keyof typeof paths }) {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.85" strokeLinecap="round"
    strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}

export function Header({ count }: { count: number }) {
  return (
    <header>
      <div className="wrap bar">
        <Link to="/" className="brand"><img width="38" src="/mark.svg" alt="" />Тираж</Link>
        <nav>
          <NavLink to="/">Каталог</NavLink>
          <NavLink to="/favorites">Избранное <span className="badge">{count}</span></NavLink>
        </nav>
        <Link className="button" to="/new"><Icon name="plus" />Добавить<span>постер</span></Link>
      </div>
    </header>
  );
}

export function Back() {
  return <Link className="back" to="/"><Icon name="back" />В каталог</Link>;
}

export function Missing() {
  return <section className="message"><h2>Постер не найден</h2><Back /></section>;
}
