
import type { ReactNode } from 'react';

import './Widget.scss';

interface WidgetProps {
  title: string;
  icon?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function Widget({
  title,
  icon,
  action,
  children,
  className = '',
}: WidgetProps) {
  return (
    <section className={`widget ${className}`}>
      <header className="widget__header">
        <div className="widget__heading">
          {icon && (
            <span className="widget__icon">
              {icon}
            </span>
          )}

          <h2 className="widget__title">
            {title}
          </h2>
        </div>

        {action && (
          <div className="widget__action">
            {action}
          </div>
        )}
      </header>

      <div className="widget__content">
        {children}
      </div>
    </section>
  );
}
