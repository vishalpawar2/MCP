import { cx } from 'class-variance-authority';
import { useState } from 'react';
import Button from '../components/shared/Button';
import { IconButton } from '../components/shared/IconButton';
import { ProgressIndicator } from '../components/shared/ProgressIndicator';
import { Radio } from '../components/shared/Radio';
import { TextField } from '../components/shared/TextField';
import { UploadArea } from '../components/shared/UploadArea';

const WIZARD_STEPS = [
  'Onboard New App',
  'App Info & Policy',
  'Protection Configuration',
  'Review & Submit',
] as const;

/** Figma MCP raster — `3909:10823` Android OS (re-fetch from file if URL expires). */
const IMG_ANDROID_OS =
  'https://www.figma.com/api/mcp/asset/2ffceccf-f9e5-4ed3-87b2-6378c404acb9';
/** Figma MCP raster — `3909:10827` Apple Inc */
const IMG_APPLE_INC =
  'https://www.figma.com/api/mcp/asset/690665c1-1916-4b3d-9b91-db4a74331cfb';

const EXAMPLE_STORE_URL =
  'https://apps.example.com/us/app/dummy-app/id000000000?mt=8';

export type UploadNewAppPageProps = {
  /**
   * When `true`, drop the standalone top offset (`142px`) and full-viewport min-height
   * so the layout can sit below other content (e.g. design-system gallery).
   */
  embedded?: boolean;
  className?: string;
};

/**
 * **Upload a New App** — Figma page `3909:10810` (wizard step 1: upload source).
 */
export function UploadNewAppPage({
  embedded = false,
  className,
}: UploadNewAppPageProps) {
  const [method, setMethod] = useState<'file' | 'url'>('url');
  const [storeUrl, setStoreUrl] = useState(EXAMPLE_STORE_URL);
  const [uploadFileNames, setUploadFileNames] = useState<string | null>(null);

  return (
    <div
      className={cx(
        'w-full bg-background text-foreground',
        embedded ? 'min-h-0' : 'min-h-screen',
        className,
      )}
    >
      <div
        className={cx(
          'flex w-full flex-col gap-ds-lg px-ds-2xl pb-ds-3xl md:flex-row md:gap-ds-page-gap',
          embedded ? 'pt-ds-2xl' : 'pt-[var(--ds-page-padding-top)]',
        )}
      >
        <div className="shrink-0 md:pt-1">
          <IconButton type="button" aria-label="Back" size="large" />
        </div>

        <div className="flex min-w-0 flex-1 flex-col items-center gap-ds-3xl">
          <ProgressIndicator
            className="w-full max-w-ds-upload-page"
            steps={[...WIZARD_STEPS]}
            currentStepIndex={0}
          />

          <div className="flex w-full max-w-ds-upload-page flex-col gap-ds-2xl">
            <div className="flex flex-col gap-ds-sm">
              <h1 className="max-w-[29.5rem] font-button text-2xl font-normal tracking-page-title text-ink">
                Upload a New App
              </h1>
              <div className="flex flex-col gap-ds-lg sm:flex-row sm:flex-wrap sm:items-center">
                <p className="font-button text-sm font-normal leading-5 tracking-body text-ds-status-inactive">
                  Files Supported:
                </p>
                <div className="flex flex-col gap-ds-lg sm:flex-row sm:items-center">
                  <div className="flex items-center gap-ds-xs">
                    <img
                      src={IMG_ANDROID_OS}
                      alt=""
                      className="size-4 shrink-0"
                      width={16}
                      height={16}
                    />
                    <span className="whitespace-nowrap font-button text-sm font-normal leading-5 tracking-body text-ds-status-inactive">
                      APK/BUNDLE (AAB)
                    </span>
                  </div>
                  <div className="flex items-center gap-ds-xs">
                    <img
                      src={IMG_APPLE_INC}
                      alt=""
                      className="size-4 shrink-0"
                      width={16}
                      height={16}
                    />
                    <span className="whitespace-nowrap font-button text-sm font-normal leading-5 tracking-body text-ds-status-inactive">
                      XCARCHIVE.ZIP/IPA
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-ds-md" role="radiogroup" aria-label="Upload method">
              <div className="flex flex-col gap-ds-md">
                <Radio
                  name="upload-method"
                  value="file"
                  checked={method === 'file'}
                  onChange={() => setMethod('file')}
                  label="File Upload"
                />
                <div
                  className={cx(
                    'w-full transition-opacity',
                    method !== 'file' && 'pointer-events-none opacity-50',
                  )}
                >
                  <UploadArea
                    disabled={method !== 'file'}
                    onFilesSelected={(files) =>
                      setUploadFileNames(
                        files.length
                          ? Array.from(files, (f) => f.name).join(', ')
                          : null,
                      )
                    }
                  />
                </div>
                {uploadFileNames && method === 'file' ? (
                  <p className="text-sm text-muted">Selected: {uploadFileNames}</p>
                ) : null}
              </div>

              <div className="flex flex-col gap-ds-md">
                <Radio
                  name="upload-method"
                  value="url"
                  checked={method === 'url'}
                  onChange={() => setMethod('url')}
                  label="App Store/Google Play Store URL"
                />
                <TextField
                  aria-label="App Store or Google Play Store URL"
                  value={storeUrl}
                  onChange={(e) => setStoreUrl(e.target.value)}
                  disabled={method !== 'url'}
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-ds-footer-actions">
              <Button type="button" variant="secondary">
                Cancel
              </Button>
              <Button type="button" variant="primary">
                Upload
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
