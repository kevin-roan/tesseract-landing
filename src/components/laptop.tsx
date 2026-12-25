import Image from "next/image";

import styles from "./laptop.module.css";

type LaptopProps = { shot: { src: string; alt: string; width: number; height: number }; sizes: string; priority?: boolean };

export default function Laptop({ shot, sizes, priority }: LaptopProps) {
  return (
    <div className={styles.wrap}>
      <div className={styles.lid}>
        <span className={styles.webcam} aria-hidden />
        <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes={sizes} priority={priority} className={styles.screen} />
      </div>
      <div className={styles.base} aria-hidden />
    </div>
  );
}
