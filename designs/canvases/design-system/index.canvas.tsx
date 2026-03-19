import type { TempoPage, TempoStoryboard } from 'tempo-sdk';
import ButtonShowcase from './ButtonShowcase';
import StreakShowcase from './StreakShowcase';
import StatusBadgeShowcase from './StatusBadgeShowcase';
import GoalCardShowcase from './GoalCardShowcase';
import TypographyShowcase from './TypographyShowcase';
import TimerShowcase from './TimerShowcase';

const page: TempoPage = {
  name: "Design System",
};

export default page;

export const Buttons: TempoStoryboard = {
  render: () => <ButtonShowcase />,
  name: "Buttons",
  layout: { x: -29, y: 26, width: 430, height: 600 },
};

export const StreakDisplayVariants: TempoStoryboard = {
  render: () => <StreakShowcase />,
  name: "Streak Display",
  layout: { x: 480, y: 0, width: 430, height: 700 },
};

export const StatusBadges: TempoStoryboard = {
  render: () => <StatusBadgeShowcase />,
  name: "Status Badges",
  layout: { x: 960, y: 0, width: 300, height: 350 },
};

export const GoalCards: TempoStoryboard = {
  render: () => <GoalCardShowcase />,
  name: "Goal Cards",
  layout: { x: 1310, y: 0, width: 430, height: 500 },
};

export const TypographyColors: TempoStoryboard = {
  render: () => <TypographyShowcase />,
  name: "Typography & Colors",
  layout: { x: 0, y: 750, width: 430, height: 700 },
};

export const TimerComponent: TempoStoryboard = {
  render: () => <TimerShowcase />,
  name: "Timer",
  layout: { x: 480, y: 750, width: 430, height: 400 },
};
