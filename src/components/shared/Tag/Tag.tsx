import { cva, cx } from 'class-variance-authority';
import type { TagProps, TagSize, TagTone } from './Tag.types';

/**
 * Raster icons from Figma MCP for Tag + icon (node 3094:5787 / nested instances).
 * Re-export from Figma if URLs expire (~7 days).
 */
const TAG_ICON: Record<TagTone, { regular: string; small: string }> = {
  neutral: {
    regular: 'https://www.figma.com/api/mcp/asset/f6d5a90e-43cb-4a48-9222-2f5efaade7cc',
    small: 'https://www.figma.com/api/mcp/asset/dd2c1ae1-e444-40a2-8a7a-44a7f198a60f',
  },
  critical: {
    regular: 'https://www.figma.com/api/mcp/asset/7f00de6a-4846-4ad2-a869-47ab01e028a7',
    small: 'https://www.figma.com/api/mcp/asset/5916d1bc-8666-4a45-af63-8720a0574d8a',
  },
  high: {
    regular: 'https://www.figma.com/api/mcp/asset/bec80a98-57ba-4ba0-85eb-195d275eb752',
    small: 'https://www.figma.com/api/mcp/asset/7e1115e6-cb2b-4b0b-943c-251cd359cd65',
  },
  medium: {
    regular: 'https://www.figma.com/api/mcp/asset/99716e39-6ce2-4adc-8a9d-bd9793e3f33b',
    small: 'https://www.figma.com/api/mcp/asset/009557af-7274-4e84-a01b-343b437432b2',
  },
  'best-practice': {
    regular: 'https://www.figma.com/api/mcp/asset/e524af14-4fc1-42a7-aa87-e235e4ecc8b8',
    small: 'https://www.figma.com/api/mcp/asset/baf079ca-62a6-48cf-adca-ede514348dea',
  },
  low: {
    regular: 'https://www.figma.com/api/mcp/asset/25df4498-a550-42f6-a70a-f334d224cd67',
    small: 'https://www.figma.com/api/mcp/asset/264db10d-aa1c-4e3a-bc3c-b81baf082d50',
  },
  info: {
    regular: 'https://www.figma.com/api/mcp/asset/8649e1c4-3bbd-4091-a160-a6f1020bdfc4',
    small: 'https://www.figma.com/api/mcp/asset/a1d683eb-8823-4c85-a085-3d9446609062',
  },
  error: {
    regular: 'https://www.figma.com/api/mcp/asset/54ca0006-4769-4066-96bf-ed992e18f272',
    small: 'https://www.figma.com/api/mcp/asset/afa019c1-3317-4ea7-ae47-67a8f8b94bf2',
  },
  warning: {
    regular: 'https://www.figma.com/api/mcp/asset/ca531b65-043e-43c8-af93-6ce6d67bcf5b',
    small: 'https://www.figma.com/api/mcp/asset/1206fa81-a77a-4ed7-b2d0-7938d352a7fa',
  },
  success: {
    regular: 'https://www.figma.com/api/mcp/asset/048d3ac0-2312-481c-96f1-664e47f97741',
    small: 'https://www.figma.com/api/mcp/asset/61a07360-633d-4d53-82cf-7d59a4f7b18b',
  },
  disabled: {
    regular: 'https://www.figma.com/api/mcp/asset/37e9284b-10cd-49c7-b2a0-a96fbdebd523',
    small: 'https://www.figma.com/api/mcp/asset/e0c85b4d-6f65-41dd-98aa-bc9f005524d0',
  },
};

function iconSrc(tone: TagTone, size: TagSize): string {
  return size === 'regular' ? TAG_ICON[tone].regular : TAG_ICON[tone].small;
}

const tagVariants = cva(
  'inline-flex max-w-max items-center gap-ds-xs rounded-sm font-button font-normal tracking-body',
  {
    variants: {
      tone: {
        neutral: 'bg-[var(--ds-tag-neutral-bg)] text-[var(--ds-tag-neutral-fg)]',
        disabled: 'bg-[var(--ds-tag-disabled-bg)] text-[var(--ds-tag-disabled-fg)]',
        critical: 'bg-[var(--ds-tag-critical-bg)] text-[var(--ds-tag-critical-fg)]',
        high: 'bg-[var(--ds-tag-high-bg)] text-[var(--ds-tag-high-fg)]',
        medium: 'bg-[var(--ds-tag-medium-bg)] text-[var(--ds-tag-medium-fg)]',
        'best-practice': 'bg-[var(--ds-tag-best-practice-bg)] text-[var(--ds-tag-best-practice-fg)]',
        low: 'bg-[var(--ds-tag-low-bg)] text-[var(--ds-tag-low-fg)]',
        info: 'bg-[var(--ds-tag-info-bg)] text-[var(--ds-tag-info-fg)]',
        error: 'bg-[var(--ds-tag-error-bg)] text-[var(--ds-tag-error-fg)]',
        warning: 'bg-[var(--ds-tag-warning-bg)] text-[var(--ds-tag-warning-fg)]',
        success: 'bg-[var(--ds-tag-success-bg)] text-[var(--ds-tag-success-fg)]',
      },
      size: {
        regular: 'px-ds-md py-ds-xs text-base leading-6',
        small: 'px-ds-sm py-ds-xxs text-sm leading-5',
      },
    },
    defaultVariants: {
      tone: 'neutral',
      size: 'regular',
    },
  },
);

const iconShellVariants = cva('relative shrink-0 overflow-hidden', {
  variants: {
    size: {
      regular: 'size-5',
      small: 'size-4',
    },
  },
  defaultVariants: { size: 'regular' },
});

/**
 * MAPS **Tag** — Figma component set `3094:5787` (`Function` × `Size`, optional icon).
 */
export function Tag({
  tone = 'neutral',
  size = 'regular',
  icon = false,
  children = 'Label',
  className,
  ...rest
}: TagProps) {
  const disabled = tone === 'disabled';

  return (
    <span
      className={cx(tagVariants({ tone, size }), className)}
      data-name="Tag"
      aria-disabled={disabled ? true : undefined}
      {...rest}
    >
      {icon ? (
        <span className={iconShellVariants({ size })} data-name="Icon Component">
          <img alt="" className="block size-full max-w-none object-contain" src={iconSrc(tone, size)} />
        </span>
      ) : null}
      <span className="min-w-0 whitespace-nowrap">{children}</span>
    </span>
  );
}
