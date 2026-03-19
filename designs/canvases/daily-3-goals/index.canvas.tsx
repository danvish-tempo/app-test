import type { TempoPage, TempoStoryboard } from 'tempo-sdk';
import HomeWithNavWrapper from './HomeWithNavWrapper';
import DailyGoalsEmptyWrapper from './DailyGoalsEmptyWrapper';
import DailyGoalsFilledWrapper from './DailyGoalsFilledWrapper';
import DailyGoalsCompleteWrapper from './DailyGoalsCompleteWrapper';

const page: TempoPage = {
  name: "Daily 3 Goals",
};

export default page;

export const HomeWithNav: TempoStoryboard = {
  render: () => <HomeWithNavWrapper />,
  name: "Home (with Mode Nav)",
  layout: { x: 0, y: 0, width: 430, height: 800 },
};

export const GoalsEmpty: TempoStoryboard = {
  render: () => <DailyGoalsEmptyWrapper />,
  name: "Goals - Empty State",
  layout: { x: 480, y: 0, width: 430, height: 800 },
};

export const GoalsInProgress: TempoStoryboard = {
  render: () => <DailyGoalsFilledWrapper />,
  name: "Goals - In Progress",
  layout: { x: 960, y: 0, width: 430, height: 800 },
};

export const GoalsComplete: TempoStoryboard = {
  render: () => <DailyGoalsCompleteWrapper />,
  name: "Goals - Complete + Perfect Day",
  layout: { x: 1440, y: 0, width: 430, height: 800 },
};
