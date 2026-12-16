'use client';

import styles from './FreizeitPreview.module.scss';

export default function FreizeitPreview() {
  return (
    <div className={styles.previewContainer}>
      <div className={styles.iframeWrapper}>
        <iframe 
          src="https://freizeit-app-sigma.vercel.app/en" 
          title="Freizeit-Portal Preview"
          className={styles.iframe}
          loading="lazy"
        />
      </div>
    </div>
  );
}
