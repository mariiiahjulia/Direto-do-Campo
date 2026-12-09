import { Fragment } from 'react';
import { Link } from 'react-router';

interface Crumb {
  label: string;
  to?: string;
}

export function Breadcrumb({ items, light = false }: { items: Crumb[]; light?: boolean }) {
  const linkColor = light ? 'rgba(255,255,255,0.95)' : '#2F6F4F';
  return (
    <nav aria-label="Você está em" className="mb-8 text-xs" style={{ color: light ? 'rgba(255,255,255,0.75)' : '#8a6a55' }}>
      <ol className="flex flex-wrap items-center gap-y-1">
        <li>
          <Link to="/" className="hover:underline" style={{ color: linkColor }}>Início</Link>
        </li>
        {items.map((item) => (
          <Fragment key={item.label}>
            <li aria-hidden="true" className="mx-2">/</li>
            <li aria-current={item.to ? undefined : 'page'} className="line-clamp-1">
              {item.to ? (
                <Link to={item.to} className="hover:underline" style={{ color: linkColor }}>{item.label}</Link>
              ) : (
                item.label
              )}
            </li>
          </Fragment>
        ))}
      </ol>
    </nav>
  );
}
