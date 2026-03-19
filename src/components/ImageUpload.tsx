import React, { useRef, useState } from 'react';
import styles from './ImageUpload.module.css';

interface ImageUploadProps {
  onImageCapture: (base64: string) => void;
}

function resizeImage(file: File, maxWidth: number): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let { width, height } = img;
        if (width > maxWidth) {
          height = (height * maxWidth) / width;
          width = maxWidth;
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) return reject(new Error('No canvas context'));
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.onerror = reject;
      img.src = e.target?.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function ImageUpload({ onImageCapture }: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);

  async function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const base64 = await resizeImage(file, 800);
    setPreview(base64);
    onImageCapture(base64);
  }

  return (
    <div className={styles.wrapper}>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleChange}
        className={styles.input}
      />
      {preview ? (
        <div className={styles.previewContainer}>
          <img src={preview} alt="Proof" className={styles.preview} />
          <button
            className={styles.changeBtn}
            onClick={() => inputRef.current?.click()}
          >
            Change photo
          </button>
        </div>
      ) : (
        <button
          className={styles.uploadBtn}
          onClick={() => inputRef.current?.click()}
        >
          <span className={styles.uploadIcon}>📷</span>
          <span>Take or upload a photo</span>
        </button>
      )}
    </div>
  );
}
