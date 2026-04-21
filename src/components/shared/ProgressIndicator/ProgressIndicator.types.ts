/**
 * Props mirror Figma component "Progress Indicator Stage" (node 3107:5710).
 * Property names match Figma exactly (case-sensitive).
 */

export type ProgressIndicatorStageState = 'Current' | 'Pending' | 'Complete';

export type ProgressIndicatorStagePosition = 'First' | 'Middle' | 'Last';

export type ProgressIndicatorStageProps = {
  /** Figma text property `Text` (Stage Label). */
  Text: string;
  /** Figma variant `State`. */
  State: ProgressIndicatorStageState;
  /** Figma variant `Position`. */
  Position: ProgressIndicatorStagePosition;
  className?: string;
};

/**
 * Runtime API for the composed bar (not on the Figma frame). Drives each
 * `ProgressIndicatorStage`’s `Text` / `State` / `Position` from app state.
 */
export type ProgressIndicatorProps = {
  className?: string;
  /** Step labels left → right. Defaults match Figma node 3107:7135. */
  steps?: string[];
  /**
   * 0-based index of the active step (`State="Current"`). If `>= steps.length`,
   * every step renders as `Complete` (wizard finished).
   */
  currentStepIndex?: number;
};
