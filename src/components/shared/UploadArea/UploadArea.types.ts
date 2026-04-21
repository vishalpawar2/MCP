export type UploadAreaProps = {
  className?: string;
  /** Passed to the hidden `<input type="file" />`. */
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  /** Fires when files are chosen via drop or Browse. */
  onFilesSelected?: (files: FileList) => void;
};
