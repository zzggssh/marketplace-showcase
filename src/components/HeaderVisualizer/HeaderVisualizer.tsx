import { useMemo } from 'react';
import styles from './HeaderVisualizer.module.css';

export const HeaderVisualizer = () => {
  const N = 4;

  const positions = useMemo(() => {
    const result: { top: number; left: number }[] = [];
    const forbidden = { topMin: 35, topMax: 65, leftMin: 40, leftMax: 60 };
    const minDist = 18; // проценты, чтобы не слипались

    const isOk = (t: number, l: number) => {
      const inForbidden = t >= forbidden.topMin && t <= forbidden.topMax && l >= forbidden.leftMin && l <= forbidden.leftMax;
      if (inForbidden) return false;
      return !result.some((p) => Math.abs(p.top - t) < minDist && Math.abs(p.left - l) < minDist);
    };

    for (let i = 0; i < N; i++) {
      let attempts = 0;
      let t = 50;
      let l = 50;
      while (attempts < 20) {
        t = Math.floor(10 + Math.random() * 80); // 10..90
        l = Math.floor(6 + Math.random() * 88);  // 6..94
        if (isOk(t, l)) break;
        attempts++;
      }
      result.push({ top: t, left: l });
    }
    return result;
  }, []);

  return (
    <div className={styles.root} aria-hidden>
      <div className={`${styles.layer} ${styles.waveA}`} />
      <div className={`${styles.layer} ${styles.waveB}`} />
      <div className={`${styles.layer} ${styles.grain}`} />

      {positions.map((pos, i) => (
        <span
          key={i}
          className={`${styles.zip} ${styles.zipAnimated}`}
          style={{
            ['--top' as any]: `${pos.top}%`,
            ['--left' as any]: `${pos.left}%`,
            ['--dur' as any]: `${(6 + (i % 3)) * 2}s`,
            ['--delay' as any]: `${(i * 0.5) % 2.0}s`,
          }}
        >
          zip
        </span>
      ))}

      <div className={styles.brand}>addZip</div>
    </div>
  );
};

