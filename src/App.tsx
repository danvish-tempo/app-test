import { AppProvider, useAppState } from './context/AppContext';
import OnboardingIntro from './screens/OnboardingIntro';
import OnboardingGoal from './screens/OnboardingGoal';
import OnboardingCommit from './screens/OnboardingCommit';
import Home from './screens/Home';
import ProofSubmission from './screens/ProofSubmission';
import Progress from './screens/Progress';
import StreakReset from './screens/StreakReset';
import DailyGoals from './screens/DailyGoals';

function Router() {
  const { currentScreen } = useAppState();

  switch (currentScreen) {
    case 'onboarding-intro':
      return <OnboardingIntro />;
    case 'onboarding-goal':
      return <OnboardingGoal />;
    case 'onboarding-commit':
      return <OnboardingCommit />;
    case 'home':
      return <Home />;
    case 'proof':
      return <ProofSubmission />;
    case 'progress':
      return <Progress />;
    case 'streak-reset':
      return <StreakReset />;
    case 'daily-goals':
      return <DailyGoals />;
    default:
      return <OnboardingIntro />;
  }
}

export default function App() {
  return (
    <AppProvider>
      <Router />
    </AppProvider>
  );
}
