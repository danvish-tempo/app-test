import type { TempoPage, TempoStoryboard } from 'tempo-sdk';
import SelectionShowcase from './SelectionShowcase';

const page: TempoPage = {
  name: "Selection Variants",
};

export default page;

export const AllSelections: TempoStoryboard = {
  render: () => <SelectionShowcase />,
  name: "All Selection Variants",
  layout: { x: 0, y: 0, width: 430, height: 1600 },
};
