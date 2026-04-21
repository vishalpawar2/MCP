import { cx } from 'class-variance-authority';
import { useCallback, useRef, useState, type ChangeEvent, type DragEvent } from 'react';
import Button from '../Button';
import type { UploadAreaProps } from './UploadArea.types';

/** Figma Icon Library — `Upload` (2709:3318), stroke `currentColor`. */
function IconUpload({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * MAPS **Upload Area** / **UploadFile** — Figma `3909:10832`.
 * States: **Rest** (default), **Hover** (pointer anywhere in the drop zone), **File hover** (drag file over zone).
 */
export function UploadArea({
  className,
  accept,
  multiple = false,
  disabled = false,
  onFilesSelected,
}: UploadAreaProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileOver, setFileOver] = useState(false);

  const endDrag = useCallback(() => {
    setFileOver(false);
  }, []);

  const handleDragEnter = useCallback(
    (e: DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (disabled) return;
      if (!e.dataTransfer.types.includes('Files')) return;
      const from = e.relatedTarget as Node | null;
      if (from && e.currentTarget.contains(from)) return;
      setFileOver(true);
    },
    [disabled],
  );

  const handleDragLeave = useCallback(
    (e: DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (disabled) return;
      const to = e.relatedTarget as Node | null;
      if (to && e.currentTarget.contains(to)) return;
      setFileOver(false);
    },
    [disabled],
  );

  const handleDragOver = useCallback((e: DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  }, []);

  const handleDrop = useCallback(
    (e: DragEvent) => {
      e.preventDefault();
      endDrag();
      if (disabled) return;
      const { files } = e.dataTransfer;
      if (files?.length) onFilesSelected?.(files);
    },
    [disabled, endDrag, onFilesSelected],
  );

  const openFilePicker = useCallback(() => {
    if (disabled) return;
    inputRef.current?.click();
  }, [disabled]);

  const handleInputChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const { files } = e.target;
      if (files?.length) onFilesSelected?.(files);
      e.target.value = '';
    },
    [onFilesSelected],
  );

  return (
    <div
      role="region"
      aria-label="Upload file"
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      className={cx(
        'flex min-h-ds-upload-area w-full max-w-ds-upload-area flex-col items-center justify-center gap-ds-md rounded-lg border-ds-stroke-md border-dashed px-ds-lg py-ds-xl transition-colors',
        'border-primary/45 bg-ds-area-bg-subtle text-ink dark:border-ds-action-secondary-fg/50 dark:bg-neutral-800',
        !disabled &&
          !fileOver &&
          'hover:border-primary hover:bg-primary/5 dark:hover:border-ds-action-secondary-fg dark:hover:bg-neutral-700/80',
        fileOver &&
          'border-primary bg-primary/10 dark:border-ds-action-secondary-fg dark:bg-neutral-700',
        disabled && 'pointer-events-none opacity-50',
        className,
      )}
    >
z      <input
        ref={inputRef}
        type="file"
        className="sr-only"
        tabIndex={-1}
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={handleInputChange}
        aria-hidden
      />

      <IconUpload className="size-8 shrink-0 text-ink opacity-80 dark:text-ds-action-secondary-fg dark:opacity-100" />

      {fileOver ? (
        <p className="text-center font-button text-base font-normal tracking-body text-ink">
          Drop the file here
        </p>
      ) : (
        <>
          <p className="text-center font-button text-base font-normal tracking-body text-ink">
            Drag &amp; drop the file
          </p>
          <p className="font-button text-sm font-normal uppercase tracking-body text-muted">
            OR
          </p>
          {/**
           * Figma Rest: outline + primary label on light (`4449:52572` Dev Mode) — not `secondary`+`default`,
           * which uses `--ds-action-secondary-fg` for dark chrome only.
           */}
          <Button
            type="button"
            variant="secondary"
            shape="pill"
            disabled={disabled}
            onClick={openFilePicker}
          >
            Browse Files
          </Button>
        </>
      )}
    </div>
  );
}
