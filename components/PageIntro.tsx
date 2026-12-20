import type { ReactNode } from "react";
import ProfileSignature from "./ProfileSignature";
import styles from "./PageIntro.module.css";

export default function PageIntro({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <header className={`${styles.intro} ${className}`}>
    <div className={styles.copy}>{children}</div>
    <ProfileSignature />
  </header>;
}
