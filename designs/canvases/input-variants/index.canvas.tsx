import type { TempoPage, TempoStoryboard } from 'tempo-sdk';
import InputShowcase from './InputShowcase';

const page: TempoPage = {
  name: "Input Variants",
};

export default page;

export const AllInputs: TempoStoryboard = {
  render: () => <InputShowcase />,
  name: "All Input Variants",
  layout: { x: 0, y: 0, width: 430, height: 1200 },
};
