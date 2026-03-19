import { useState } from 'react';
import Layout from '../components/Layout';
import Button from '../components/Button';
import NavHeader from '../components/NavHeader';
import ImageUpload from '../components/ImageUpload';
import Timer from '../components/Timer';
import { useAppDispatch } from '../context/AppContext';
import type { ProofType } from '../types';
import styles from './ProofSubmission.module.css';

export default function ProofSubmission() {
  const dispatch = useAppDispatch();
  const [mode, setMode] = useState<ProofType>('image');
  const [imageData, setImageData] = useState<string | null>(null);
  const [timerDuration, setTimerDuration] = useState<number | null>(null);
  const [note, setNote] = useState('');

  const hasProof =
    (mode === 'image' && imageData) || (mode === 'timer' && timerDuration && timerDuration > 0);

  function handleSubmit() {
    if (!hasProof) return;
    dispatch({
      type: 'SUBMIT_CHECKIN',
      payload: {
        proofType: mode,
        proofData: mode === 'image' ? imageData! : '',
        duration: mode === 'timer' ? timerDuration! : undefined,
        note: note.trim() || undefined,
      },
    });
  }

  return (
    <Layout>
      <div className={styles.wrapper}>
        <NavHeader
          title="Submit Proof"
          onBack={() => dispatch({ type: 'SET_SCREEN', payload: 'home' })}
        />

        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${mode === 'image' ? styles.activeTab : ''}`}
            onClick={() => setMode('image')}
          >
            Upload Photo
          </button>
          <button
            className={`${styles.tab} ${mode === 'timer' ? styles.activeTab : ''}`}
            onClick={() => setMode('timer')}
          >
            Log Time
          </button>
        </div>

        <div className={styles.proofArea}>
          {mode === 'image' ? (
            <ImageUpload onImageCapture={setImageData} />
          ) : (
            <Timer onStop={setTimerDuration} />
          )}
        </div>

        <div className={styles.noteSection}>
          <textarea
            className={styles.noteInput}
            placeholder="Add a note (optional)"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={3}
            maxLength={200}
          />
        </div>

        <Button onClick={handleSubmit} disabled={!hasProof}>
          Submit
        </Button>
      </div>
    </Layout>
  );
}
