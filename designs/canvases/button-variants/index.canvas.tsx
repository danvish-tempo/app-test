import type { TempoPage, TempoStoryboard } from 'tempo-sdk';
import ButtonShowcase from './ButtonShowcase';

const page: TempoPage = {
  name: "Button Variants",
};

export default page;

export const AllVariants: TempoStoryboard = {
  render: () => <ButtonShowcase />,
  name: "All Button Variants",
  layout: { x: 0, y: 0, width: 430, height: 700 },
};
