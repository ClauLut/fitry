import * as React from "react";
import { FileContent, FileError, useFilePicker } from "use-file-picker";

export interface DocumentPickerProps {
  pickFiles: (callback?: () => void) => void;
  files: FileContent[];
  loading: boolean;
  errors: FileError[];
  removeFile: (fileToDelete: FileContent) => void;
  resetFiles: () => void;
}

export const useDocumentPicker = (
  maxFileSize: number,
  multiple: boolean = true,
  types = [".jpg", ".jpeg", ".png", ".pdf"]
): DocumentPickerProps => {
  const [files, setFiles] = React.useState<FileContent[]>([]);

  const [openFileSelector, { filesContent, loading, errors }] = useFilePicker({
    multiple: multiple,
    limitFilesConfig: { max: 1 },
    readAs: "DataURL",
    accept: types,
    maxFileSize: maxFileSize,
  });

  React.useEffect(() => {
    setFiles([...files, ...filesContent]);
  }, [filesContent]);

  const removeFile = (fileToDelete: FileContent) => {
    setFiles(files.filter((file) => file.name != fileToDelete.name));
  };

  const resetFiles = () => {
    setFiles([]);
  };

  return {
    pickFiles: openFileSelector,
    files: files,
    loading: loading,
    errors: errors,
    removeFile,
    resetFiles,
  };
};
