import Image from "next/image";
import { brand } from "@/content/site";
import styles from "./Header.module.css";

type BrandIdentity = {
  name: string;
  wordmark: string;
  suffix: string;
  logo: { src: string; width: number; height: number } | null;
};

export function Brand({ className }: { className?: string }) {
  const identity: BrandIdentity = brand;
  const { logo, name, wordmark, suffix } = identity;

  return (
    <span className={className ? `${styles.brand} ${className}` : styles.brand}>
      {logo ? (
        <Image
          alt={name}
          className={styles.brandLogo}
          src={logo.src}
          width={logo.width}
          height={logo.height}
        />
      ) : (
        <span className={styles.brandText} role="img" aria-label={name}>
          <span className={styles.wordmark} aria-hidden="true">
            {wordmark}
          </span>
          <span className={styles.brandSuffix} aria-hidden="true">
            {suffix}
          </span>
        </span>
      )}
    </span>
  );
}
