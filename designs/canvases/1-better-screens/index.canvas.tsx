import type { TempoPage, TempoStoryboard, TempoRouteStoryboard } from 'tempo-sdk';
import Homewrapper from './HomeWrapper';
import Onboardingcommitwrapper from './OnboardingCommitWrapper';
import Onboardinggoalwrapper from './OnboardingGoalWrapper';
import Onboardingintrowrapper from './OnboardingIntroWrapper';
import Progresswrapper from './ProgressWrapper';
import Proofwrapper from './ProofWrapper';
import Streakresetwrapper from './StreakResetWrapper';

const page: TempoPage = {
  name: "1% Better Screens",
};

export default page;

export const OnboardingIntroScreen: TempoStoryboard = {
  render: () => <Onboardingintrowrapper />,
  name: "Onboarding Intro",
  layout: { x: 3, y: 21, width: 430, height: 800 },
};

export const OnboardingGoalScreen: TempoStoryboard = {
  render: () => <Onboardinggoalwrapper />,
  name: "Goal Selection",
  layout: { x: 521, y: 17, width: 430, height: 800 },
};

export const OnboardingCommitScreen: TempoStoryboard = {
  render: () => <Onboardingcommitwrapper />,
  name: "Commitment",
  layout: { x: 960, y: 0, width: 430, height: 800 },
};

export const HomeScreen: TempoStoryboard = {
  render: () => <Homewrapper />,
  name: "Home",
  layout: { x: 1440, y: 0, width: 430, height: 800 },
};

export const ProofScreen: TempoStoryboard = {
  render: () => <Proofwrapper />,
  name: "Proof Submission",
  layout: { x: 1920, y: 0, width: 430, height: 800 },
};

export const StreakResetScreen: TempoStoryboard = {
  render: () => <Streakresetwrapper />,
  name: "Streak Reset",
  layout: { x: 2400, y: 0, width: 430, height: 800 },
};

export const ProgressScreen: TempoStoryboard = {
  render: () => <Progresswrapper />,
  name: "Progress",
  layout: { x: 0, y: 850, width: 430, height: 800 },
};
