import type { TempoPage, TempoStoryboard } from 'tempo-sdk';
import ProgressChartWrapper from './ProgressChartWrapper';
import ProgressBarsWrapper from './ProgressBarsWrapper';

const page: TempoPage = {
  name: "Progress Charts & Bars",
};

export default page;

export const LineChart: TempoStoryboard = {
  render: () => <ProgressChartWrapper />,
  name: "Line Chart + Stats",
  layout: { x: 0, y: 0, width: 430, height: 600 },
};

export const BarsAndMetrics: TempoStoryboard = {
  render: () => <ProgressBarsWrapper />,
  name: "Progress Bars + Weekly View",
  layout: { x: 480, y: 0, width: 430, height: 800 },
};
