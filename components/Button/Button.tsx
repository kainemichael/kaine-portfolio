import Link from 'next/link';
import type { ReactNode } from 'react';
import { Icon, type IconName } from '../Icon';
import styles from './Button.module.css';

type ButtonProps = {
  children: ReactNode;
  /** Figma "Style". Named `variant` because `style` is reserved in React. */
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'md' | 'sm';
  icon?: IconName;
  /** Renders a link when set, otherwise a <button>. */
  href?: string;
  /** Opens the link in a new tab (e.g. a PDF to view). */
  newTab?: boolean;
  /** Downloads the linked file instead of opening it. */
  download?: boolean;
  onClick?: () => void;
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  href,
  newTab = false,
  download = false,
  onClick,
}: ButtonProps) {
  const className = `${styles.button} ${styles[variant]} ${styles[size]}`;
  const content = (
    <>
      {children}
      {icon && <Icon name={icon} size={size === 'md' ? 16 : 14} />}
    </>
  );

  if (href) {
    const external = /^(https?:|mailto:)/.test(href);
    return external || newTab || download ? (
      <a
        className={className}
        href={href}
        download={download || undefined}
        target={newTab ? '_blank' : undefined}
        rel={newTab ? 'noopener' : undefined}
      >
        {content}
      </a>
    ) : (
      <Link className={className} href={href}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" className={className} onClick={onClick}>
      {content}
    </button>
  );
}
