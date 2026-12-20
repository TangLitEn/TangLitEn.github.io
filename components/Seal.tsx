import Image from "next/image";
import seal from "../app/LIEN_seal.png";
import styles from "./Seal.module.css";

export default function Seal({ className = "", priority = false }: { className?: string; priority?: boolean }) {
  return <span className={`${styles.seal} ${className}`} aria-hidden="true">
    <Image src={seal} alt="" sizes="(max-width: 680px) 120px, 180px" priority={priority} />
  </span>;
}
