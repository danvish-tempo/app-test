import Layout from '../components/Layout';
import Button from '../components/Button';
import { useAppDispatch } from '../context/AppContext';
import styles from './OnboardingIntro.module.css';

export default function OnboardingIntro() {
  const dispatch = useAppDispatch();

  return (
    <Layout centered>
      <div className={styles.content}>
        <h1 className={styles.headline}>
          Get <span className={styles.accent}>1%</span> better
          <br />
          at one thing
        </h1>
        <p className={styles.subtext}>
          Pick one goal. Prove it daily. Miss two days and you start over.
        </p>
        <div className={styles.cta}>
          <Button onClick={() => dispatch({ type: 'SET_SCREEN', payload: 'onboarding-goal' })}>
            Start
          </Button>
        </div>
      </div>
    </Layout>
  );
}
