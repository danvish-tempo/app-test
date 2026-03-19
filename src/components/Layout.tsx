import { type ReactNode } from 'react';
import styles from './Layout.module.css';

interface LayoutProps {
  children: ReactNode;
  centered?: boolean;
}

export default function Layout({ children, centered }: LayoutProps) {
  return (
    <div className={`${styles.container} ${centered ? styles.centered : ''}`}>
      {children}
    </div>
  );
}
