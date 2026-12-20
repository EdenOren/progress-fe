import { IconSize } from '../enums/shared.enum';

const DEFAULT_STROKE_WIDTH = 2;
const LARGE_STROKE_WIDTH = 1.75;

export const STROKE_WIDTH_BY_SIZE: Map<IconSize, number> = new Map<IconSize, number>([
  [IconSize.Small, DEFAULT_STROKE_WIDTH],
  [IconSize.Medium, DEFAULT_STROKE_WIDTH],
  [IconSize.Large, LARGE_STROKE_WIDTH]
]);
