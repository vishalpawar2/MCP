import { useState } from 'react';
import { AppCard } from './components/shared/AppCard';
import { Checkbox } from './components/shared/Checkbox';
import { ProgressIndicator } from './components/shared/ProgressIndicator';
import { SeverityBanner } from './components/shared/SeverityBanner';
import { StatusIndicator } from './components/shared/StatusIndicator';
import Button, { ButtonCloseIcon } from './components/shared/Button';
import { IconButton } from './components/shared/IconButton';
import { Tag } from './components/shared/Tag';
import { ThemeToggle } from './components/shared/ThemeToggle';
import { UploadArea } from './components/shared/UploadArea';
import { UploadNewAppPage } from './pages/UploadNewAppPage';

const WIZARD_STEPS = [
  'Onboard New App',
  'App Info & Policy',
  'Protection Configuration',
  'Review & Submit',
] as const;

function App() {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [demoChecked, setDemoChecked] = useState(true);
  const [pillDismissDemoVisible, setPillDismissDemoVisible] = useState(true);
  const [uploadFileNames, setUploadFileNames] = useState<string | null>(null);

  return (
    <div className="flex min-h-screen flex-col gap-8 bg-background p-6 text-foreground">
      <header className="flex flex-wrap items-center justify-end gap-4">
        <div className="mr-auto flex flex-wrap items-center gap-3 rounded-md border border-border bg-neutral-100 p-2 dark:bg-neutral-800">
          <IconButton type="button" aria-label="Back" size="large" />
          <IconButton type="button" aria-label="Back" size="small" />
          <IconButton type="button" aria-label="Back" size="large" disabled />
        </div>
        <ThemeToggle />
      </header>

      <div className="flex flex-col gap-4">
        <ProgressIndicator steps={[...WIZARD_STEPS]} currentStepIndex={currentStepIndex} />
        {/** Figma 2808:6654 — secondary `Button` on MAPS chrome (`colors/action/secondary-*`). */}
        <div className="flex flex-wrap items-center gap-2 rounded-lg bg-neutral-900 p-3">
          <Button
            type="button"
            variant="secondary"
            className="min-h-0 min-w-0 px-3 py-1.5 text-base ring-offset-neutral-900"
            disabled={currentStepIndex <= 0}
            onClick={() => setCurrentStepIndex((i) => Math.max(0, i - 1))}
          >
            Back
          </Button>
          <Button
            type="button"
            variant="primary"
            className="min-h-0 min-w-0 px-3 py-1.5 text-base ring-offset-neutral-900"
            disabled={currentStepIndex >= WIZARD_STEPS.length}
            onClick={() =>
              setCurrentStepIndex((i) => Math.min(WIZARD_STEPS.length, i + 1))
            }
          >
            {currentStepIndex >= WIZARD_STEPS.length - 1 ? 'Finish' : 'Next'}
          </Button>
          {/** Figma 4449:52572 — on MAPS chrome (`pillSurface="chrome"`); click dismisses (functional demo). */}
          {pillDismissDemoVisible ? (
            <Button
              type="button"
              variant="secondary"
              shape="pill"
              pillSurface="chrome"
              aria-label="Dismiss Label"
              endIcon={<ButtonCloseIcon />}
              onClick={() => setPillDismissDemoVisible(false)}
            >
              Label
            </Button>
          ) : (
            <button
              type="button"
              className="rounded-md px-2 py-1 text-sm text-neutral-300 underline underline-offset-2 hover:text-foreground"
              onClick={() => setPillDismissDemoVisible(true)}
            >
              Show pill again
            </button>
          )}
          <Button
            type="button"
            variant="secondary"
            shape="pill"
            pillSurface="chrome"
            aria-label="Disabled example"
            disabled
            endIcon={<ButtonCloseIcon />}
          >
            Label
          </Button>
        </div>
        <p className="text-xs text-muted">
          4449 — light surface (MCP tokens: secondary-rest #3054b1, hover/pressed fills)
        </p>
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-border bg-background p-3">
          <Button type="button" variant="secondary" shape="pill" endIcon={<ButtonCloseIcon />}>
            Label
          </Button>
        </div>
      </div>

      <section
        aria-label="Tag component (Figma 3094:5787)"
        className="flex flex-col gap-4 rounded-lg border border-border bg-neutral-100 p-6 dark:bg-neutral-950"
      >
        <p className="text-sm text-muted">Tag — all tones (Regular + Small)</p>
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <Tag tone="neutral">Label</Tag>
            <Tag tone="neutral" size="small">
              Label
            </Tag>
            <Tag tone="disabled">Label</Tag>
            <Tag tone="disabled" size="small">
              Label
            </Tag>
            <Tag tone="critical">Label</Tag>
            <Tag tone="critical" size="small">
              Label
            </Tag>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Tag tone="high">Label</Tag>
            <Tag tone="high" size="small">
              Label
            </Tag>
            <Tag tone="medium">Label</Tag>
            <Tag tone="medium" size="small">
              Label
            </Tag>
            <Tag tone="best-practice">Label</Tag>
            <Tag tone="best-practice" size="small">
              Label
            </Tag>
            <Tag tone="low">low</Tag>
            <Tag tone="low" size="small">
              low
            </Tag>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Tag tone="error">error</Tag>
            <Tag tone="error" size="small">
              error
            </Tag>
            <Tag tone="warning">warning</Tag>
            <Tag tone="warning" size="small">
              warning
            </Tag>
            <Tag tone="success">success</Tag>
            <Tag tone="success" size="small">
              success
            </Tag>
            <Tag tone="info">info</Tag>
            <Tag tone="info" size="small">
              info
            </Tag>
          </div>
          <div className="flex flex-wrap items-center gap-3 border-t border-border pt-3">
            <Tag tone="neutral" icon>
              neutral
            </Tag>
            <Tag tone="critical" icon size="small">
              critical
            </Tag>
          </div>
        </div>
      </section>

      <section
        aria-label="Severity Banner (Figma 4133:13873)"
        className="flex flex-col gap-4 rounded-lg border border-border bg-neutral-100 p-6 dark:bg-neutral-950"
      >
        <p className="text-sm text-muted">Severity Banner — all levels</p>
        <div className="flex max-w-md flex-col gap-ds-sm">
          <SeverityBanner level="critical" />
          <SeverityBanner level="high" />
          <SeverityBanner level="medium" />
          <SeverityBanner level="low" />
        </div>
      </section>

      <section
        aria-label="Status Indicator (Figma 4133:13767)"
        className="flex flex-col gap-4 rounded-lg border border-border bg-neutral-100 p-6 dark:bg-neutral-950"
      >
        <p className="text-sm text-muted">Status Indicator — Active / inactive</p>
        <div className="flex flex-col gap-3">
          <StatusIndicator active>Label</StatusIndicator>
          <StatusIndicator active={false}>Label</StatusIndicator>
        </div>
      </section>

      <section
        aria-label="Checkbox (Figma 2808:5653)"
        className="flex flex-col gap-4 rounded-lg border border-border bg-neutral-100 p-6 dark:bg-neutral-950"
      >
        <p className="text-sm text-muted">Checkbox — states (hover / active / focus)</p>
        <div className="flex flex-col gap-3">
          <Checkbox
            checked={demoChecked}
            onChange={(e) => setDemoChecked(e.target.checked)}
            label="Label"
          />
          <Checkbox defaultChecked={false} />
          <Checkbox disabled label="Label" />
          <Checkbox defaultChecked disabled label="Label" />
        </div>
      </section>

      <section
        aria-label="Upload Area (Figma 3909:10832)"
        className="flex flex-col gap-4 rounded-lg border border-border bg-neutral-100 p-6 dark:bg-neutral-950"
      >
        <p className="text-sm text-muted">
          Upload Area — Rest (drag &amp; drop + Browse) vs File Hover (drop target)
        </p>
        <div className="rounded-lg bg-neutral-900 p-6">
          <UploadArea
            onFilesSelected={(files) =>
              setUploadFileNames(
                files.length ? Array.from(files, (f) => f.name).join(', ') : null,
              )
            }
          />
          {uploadFileNames ? (
            <p className="mt-4 text-sm text-neutral-300">Selected: {uploadFileNames}</p>
          ) : null}
        </div>
      </section>

      <section
        aria-label="App Card (Figma 4342:21284)"
        className="flex flex-col gap-4 rounded-lg border border-border bg-neutral-100 p-6 dark:bg-neutral-950"
      >
        <p className="text-sm text-muted">
          App Card — all Figma <code className="text-foreground">Type</code> variants (4766:71722 Processing ring +
          skeleton pulse on 1st variants)
        </p>
        <div className="grid w-full max-w-[1400px] grid-cols-1 gap-x-ds-lg gap-y-6 sm:grid-cols-2 xl:grid-cols-3">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-wide text-muted">default</span>
            <AppCard title="Chase Mobile US" variant="default" monitoredDetails />
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-wide text-muted">newBuildUploaded</span>
            <AppCard title="Chase Mobile US" variant="newBuildUploaded" monitoredDetails />
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-wide text-muted">
              processing — Android logo (`4141:14096`)
            </span>
            <AppCard
              title="Chase Mobile US"
              variant="processing"
              platform="android"
              severityLevel="medium"
              severityLabel="Processing"
              severityMessage="Build is being analyzed."
            />
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-wide text-muted">processingFailed</span>
            <AppCard
              title="Chase Mobile US"
              variant="processingFailed"
              severityLevel="critical"
              severityLabel="Failed"
              severityMessage="Processing did not complete."
            />
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-wide text-muted">firstProcessing</span>
            <AppCard title="My New App" variant="firstProcessing" />
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-wide text-muted">firstProcessingFailed</span>
            <AppCard title="My New App" variant="firstProcessingFailed" />
          </div>
        </div>
        <p className="text-sm text-muted">Selectable (Figma Selectable = true)</p>
        <div className="flex flex-wrap gap-ds-lg">
          <AppCard title="Chase Mobile US" variant="default" selectable defaultSelected monitoredDetails />
          <AppCard title="Chase Mobile US" variant="processing" selectable severityLevel="medium" />
        </div>
      </section>

      <section
        aria-label="Upload New App page (Figma 3909:10810)"
        className="overflow-hidden rounded-lg border border-border bg-neutral-100 dark:bg-neutral-950"
      >
        <p className="border-b border-border px-6 py-3 text-sm text-muted">
          Upload New App — full page layout (below design-system demos)
        </p>
        <UploadNewAppPage embedded />
      </section>
    </div>
  );
}

export default App;
