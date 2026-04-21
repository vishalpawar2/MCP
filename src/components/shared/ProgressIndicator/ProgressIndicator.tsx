import { cva, cx } from 'class-variance-authority';
import type {
  ProgressIndicatorProps,
  ProgressIndicatorStagePosition,
  ProgressIndicatorStageProps,
  ProgressIndicatorStageState,
} from './ProgressIndicator.types';

/**
 * Raster assets exported from Figma MCP for "Progress Indicator Stage" (node 3107:5710).
 * URLs expire per Figma MCP (≈7 days) — re-export from Figma if stale.
 */
const imgAdjuster =
  'https://www.figma.com/api/mcp/asset/e988a1c8-1272-4362-8c9f-0c186f3466e2';
const imgPrimary =
  'https://www.figma.com/api/mcp/asset/e37e8518-f48b-4ec7-aa08-619f40cb55e0';
const imgContainer =
  'https://www.figma.com/api/mcp/asset/75c30bf5-5353-421c-aa26-20e90fe90a57';
const imgVector =
  'https://www.figma.com/api/mcp/asset/d39941b8-5079-4a6d-a641-23ccf8b7df1b';
const imgPrimary1 =
  'https://www.figma.com/api/mcp/asset/77ebedfb-992f-40f6-a799-042e3ee09696';
const imgAdjuster1 =
  'https://www.figma.com/api/mcp/asset/7e56ef4c-5569-461c-ae3c-b740a4184c1c';
const imgAdjuster2 =
  'https://www.figma.com/api/mcp/asset/1ac2d878-d367-46e5-b143-91b15e1b28c0';
const imgPrimary2 =
  'https://www.figma.com/api/mcp/asset/8aff7cde-7ea7-4ee3-88a4-e1f3729ef265';
const imgContainer1 =
  'https://www.figma.com/api/mcp/asset/89d9a926-ba05-4168-9236-6922ce56dfa9';
const imgVector1 =
  'https://www.figma.com/api/mcp/asset/f766a9ad-7ffb-4056-bca9-ffee331abb0e';
const imgPrimary3 =
  'https://www.figma.com/api/mcp/asset/9a00f0c8-1aaa-4ffa-9db5-414c178ffcc8';
const imgPrimary4 =
  'https://www.figma.com/api/mcp/asset/22d3ce81-a486-4bfe-98b6-726c0f47b28b';
const imgPrimary5 =
  'https://www.figma.com/api/mcp/asset/a6e863cf-44ee-484d-8b68-466aa7e6652e';
const imgContainer2 =
  'https://www.figma.com/api/mcp/asset/e1ee92cf-bb5d-4b03-ab58-0f6cf82c8eb8';
const imgVector2 =
  'https://www.figma.com/api/mcp/asset/cfb23e01-c869-4ee5-9e71-6b0eaa5cb239';

const progressLineRowVariants = cva(
  'relative flex w-full shrink-0 items-center justify-center p-0',
  {
    variants: {
      State: {
        Current: 'gap-0.5',
        Pending: 'gap-0',
        Complete: 'gap-0',
      },
    },
    defaultVariants: { State: 'Pending' },
  },
);

const leftLineOuterVariants = cva(
  'relative flex min-w-0 flex-1 items-center gap-0 py-0 pl-0 pr-px',
  {
    variants: {
      Position: {
        First: 'opacity-0',
        Middle: '',
        Last: '',
      },
    },
    defaultVariants: { Position: 'First' },
  },
);

const rightLineOuterVariants = cva(
  'relative flex min-w-0 flex-1 items-center gap-0 py-0 pl-0 pr-px',
  {
    variants: {
      State: {
        Current: '',
        Pending: '',
        Complete: '',
      },
      Position: {
        First: '',
        Middle: '',
        Last: '',
      },
    },
    compoundVariants: [
      { State: 'Complete', Position: 'Last', className: 'opacity-0' },
    ],
    defaultVariants: { State: 'Pending', Position: 'First' },
  },
);

const stageIconVariants = cva(
  'relative flex shrink-0 items-center justify-center',
  {
    variants: {
      State: {
        Current: 'gap-2.5 p-2',
        Pending: 'gap-0 p-2',
        Complete: 'gap-0 p-2',
      },
    },
    defaultVariants: { State: 'Pending' },
  },
);

const stageIconBackdropVariants = cva(
  'absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2',
  {
    variants: {
      State: {
        Current: 'size-10',
        Pending: 'size-9',
        Complete: 'size-9',
      },
    },
    defaultVariants: { State: 'Pending' },
  },
);

/** Figma: stage is `flex-[1_0_0] min-w-[224px]` with full-width progress line — not a fixed 240px column. */
const stageRootClass =
  'relative flex w-full min-w-56 flex-col items-center gap-4 p-0';

const stageLabelVariants = cva(
  'relative max-w-xs shrink-0 whitespace-nowrap text-center font-sans text-base font-normal leading-6',
  {
    variants: {
      State: {
        Current: 'text-foreground',
        Pending: 'text-muted',
        Complete: 'text-muted',
      },
    },
    defaultVariants: { State: 'Pending' },
  },
);

/**
 * Figma: "Progress Indicator Stage" (component set 3107:5710).
 * Variants: `State` × `Position`; label from Figma `Text`.
 */
export function ProgressIndicatorStage({
  Text,
  State,
  Position,
  className,
}: ProgressIndicatorStageProps) {
  const isComplete = State === 'Complete';
  const isCurrent = State === 'Current';
  const isFirstOrMiddle = Position === 'First' || Position === 'Middle';
  const isLastAndIsPendingOrCurrent =
    Position === 'Last' && (State === 'Pending' || State === 'Current');
  const isCurrentAndLast = isCurrent && Position === 'Last';
  const leftAdjusterSrc =
    State === 'Current' || State === 'Complete' ? imgAdjuster2 : imgAdjuster;
  const leftPrimarySrc = isComplete
    ? imgPrimary5
    : isCurrent
      ? imgPrimary2
      : imgPrimary;
  const containerSrc = isComplete ? imgContainer2 : isCurrent ? imgContainer1 : imgContainer;
  const uploadVectorSrc = isCurrent ? imgVector1 : imgVector;
  const rightPrimaryMainSrc = isComplete
    ? imgPrimary5
    : isCurrent && (Position === 'First' || Position === 'Middle')
      ? imgPrimary3
      : imgPrimary;
  const rightPrimaryLastPendingCurrentSrc = isCurrentAndLast ? imgPrimary4 : imgPrimary1;
  const rightAdjusterMainSrc = isComplete ? imgAdjuster2 : imgAdjuster;
  const rightAdjusterLastSrc = imgAdjuster1;

  return (
    <div
      aria-current={State === 'Current' ? 'step' : undefined}
      className={cx(stageRootClass, className)}
      data-name="Progress Indicator Stage"
      role="listitem"
    >
      <div
        className={progressLineRowVariants({ State })}
        data-name="Progress Line"
      >
        <div className={leftLineOuterVariants({ Position })} data-name="Left Line">
          <div className="relative mr-[-1px] flex shrink-0 items-center justify-center">
            <div className="flex-none rotate-180">
              <div className="relative h-0 w-px" data-name="Adjuster">
                <div className="absolute inset-[-1px_0_0_0]">
                  <img alt="" className="block size-full max-w-none" src={leftAdjusterSrc} />
                </div>
              </div>
            </div>
          </div>
          <div className="relative mr-[-1px] flex min-w-0 flex-1 items-center justify-center">
            <div className="w-full flex-none rotate-180">
              <div className="relative h-0 w-full" data-name="Primary">
                <div className="absolute inset-[-1px_0_0_0]">
                  <img alt="" className="block size-full max-w-none" src={leftPrimarySrc} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={stageIconVariants({ State })} data-name="Stage Icon">
          <div className={stageIconBackdropVariants({ State })} data-name="Container">
            <img alt="" className="absolute inset-0 block size-full max-w-none" src={containerSrc} />
          </div>
          <div
            className="relative flex size-5 shrink-0 items-center overflow-hidden p-0"
            data-name="Icon Component"
          >
            {(State === 'Pending' || State === 'Current') && (
              <div className="relative aspect-[20/20] min-w-0 flex-1 overflow-hidden" data-name="Upload">
                <div className="absolute inset-[12.5%]" data-name="Vector">
                  <img alt="" className="absolute inset-0 block size-full max-w-none" src={uploadVectorSrc} />
                </div>
              </div>
            )}
            {isComplete && (
              <div className="relative aspect-[20/20] min-w-0 flex-1 overflow-hidden" data-name="Check Mark">
                <div className="absolute inset-[8.33%]" data-name="Vector">
                  <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgVector2} />
                </div>
              </div>
            )}
          </div>
        </div>

        <div
          className={rightLineOuterVariants({ State, Position })}
          data-name="Right Line"
        >
          <div className="relative mr-[-1px] flex min-w-0 flex-1 items-center justify-center">
            <div className="w-full flex-none rotate-180">
              <div className="relative h-0 w-full" data-name="Primary">
                {(isFirstOrMiddle || (isComplete && Position === 'Last')) && (
                  <div className="absolute inset-[-1px_0_0_0]">
                    <img
                      alt=""
                      className="block size-full max-w-none"
                      src={rightPrimaryMainSrc}
                    />
                  </div>
                )}
                {isLastAndIsPendingOrCurrent && (
                  <img
                    alt=""
                    className="absolute inset-0 block size-full max-w-none"
                    src={rightPrimaryLastPendingCurrentSrc}
                  />
                )}
              </div>
            </div>
          </div>
          <div className="relative mr-[-1px] flex shrink-0 items-center justify-center">
            <div className="flex-none rotate-180">
              <div className="relative h-0 w-px" data-name="Adjuster">
                {(isFirstOrMiddle || (isComplete && Position === 'Last')) && (
                  <div className="absolute inset-[-1px_0_0_0]">
                    <img alt="" className="block size-full max-w-none" src={rightAdjusterMainSrc} />
                  </div>
                )}
                {isLastAndIsPendingOrCurrent && (
                  <img
                    alt=""
                    className="absolute inset-0 block size-full max-w-none"
                    src={rightAdjusterLastSrc}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={stageLabelVariants({ State })} data-name="Stage Label">
        <p>{Text}</p>
      </div>
    </div>
  );
}

/** Matches Figma 3107:7135: row of flex-1 stages, no gap between columns (`mr-[-2px]` overlaps). */
const progressIndicatorRowClass =
  'relative flex w-full items-start justify-center gap-0 py-0 pl-0 pr-0.5';

/** Default copy matches Figma node 3107:7135. */
const DEFAULT_PROGRESS_STEPS = [
  'Onboard New App',
  'App Info & Policy',
  'Protection Configuration',
  'Review & Submit',
] as const;

function stagePosition(index: number, total: number): ProgressIndicatorStagePosition {
  if (total <= 1) return 'First';
  if (index === 0) return 'First';
  if (index === total - 1) return 'Last';
  return 'Middle';
}

function stageState(
  index: number,
  currentStepIndex: number,
  total: number,
): ProgressIndicatorStageState {
  if (total === 0) return 'Pending';
  if (currentStepIndex >= total) return 'Complete';
  const current = Math.max(0, Math.min(currentStepIndex, total - 1));
  if (index < current) return 'Complete';
  if (index === current) return 'Current';
  return 'Pending';
}

/**
 * Horizontal stepper built from Figma "Progress Indicator Stage" instances.
 * Pass `steps` + `currentStepIndex` so the active step updates when state changes.
 */
export function ProgressIndicator({
  className,
  steps: stepsProp,
  currentStepIndex: currentStepIndexProp = 0,
}: ProgressIndicatorProps) {
  const steps =
    stepsProp !== undefined && stepsProp.length > 0
      ? stepsProp
      : [...DEFAULT_PROGRESS_STEPS];

  return (
    <div
      className={cx(progressIndicatorRowClass, className)}
      data-name="Progress Indicator"
      data-node-id="3107:7135"
      role="list"
    >
      {steps.map((label, index) => (
        <ProgressIndicatorStage
          key={`${index}-${label}`}
          Text={label}
          State={stageState(index, currentStepIndexProp, steps.length)}
          Position={stagePosition(index, steps.length)}
          className="relative -mr-0.5 min-w-56 flex-1 basis-0"
        />
      ))}
    </div>
  );
}
