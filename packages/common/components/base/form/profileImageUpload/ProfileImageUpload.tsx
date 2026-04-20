import * as React from "react";
import { FileContent } from "use-file-picker";
import { useDocumentPicker } from "@monorepo/common/util/documentPicker/DocumentPicker";
import { ImageDefinitions } from "@monorepo/common/util/Icons";
import { IconButton } from "@monorepo/common/components/base/iconButton/IconButton";
import { PrimaryButton } from "@monorepo/common/components/base/primaryButton/PrimaryButton";
import { ProfileImage } from "@monorepo/common/components/base/profileImage/ProfileImage";
import * as sc from "./ProfileImageUpload.sc";
import { Themes } from "@monorepo/common/util/Colors";
import { RouterContext } from "../../../../router/RouteContainer";

export type FileUploadProps = {
  image: FileContent | undefined;
  onImageChange: (file: FileContent | undefined) => void;
  theme?: Themes;
  defaultImage: string;
};

export const ProfileImageUpload: React.FunctionComponent<FileUploadProps> = ({
  image,
  onImageChange,
  theme = "lila",
  defaultImage,
}) => {
  const documentPicker = useDocumentPicker(2000000, false, [
    ".jpg",
    ".jpeg",
    ".png",
  ]); // 2MB, only 1 image
  const filesCount = documentPicker.files.length;
  const [currentImage, setCurrentImage] = React.useState(image);

  const uploadFiles = () => {
    documentPicker.pickFiles();
  };

  const replaceFile = () => {
    documentPicker.resetFiles();
    documentPicker.pickFiles();
  };

  const removeFile = (filename: FileContent) => {
    documentPicker.removeFile(filename);
  };

  React.useEffect(() => {
    onImageChange(documentPicker.files[0]);
  }, [documentPicker.files[0]]);

  return (
    <sc.UploadContainer>
      <ProfileImage
        size={"md"}
        src={image?.content ?? defaultImage}
        alt={image?.name ?? "profile-image-placeholder"}
      />
      <sc.ButtonContainer>
        {!!image ? (
          <>
            <PrimaryButton
              text={"Replace"}
              type={"primary"}
              size={"sm"}
              theme={theme}
              onClick={replaceFile}
            />
            <IconButton
              icon={"trash"}
              size={"sm"}
              type={"secondary"}
              onClick={() => removeFile(image)}
            />
          </>
        ) : (
          <PrimaryButton
            text={"Upload"}
            type={"primary"}
            size={"sm"}
            theme={theme}
            onClick={uploadFiles}
            disabled={image != undefined}
          />
        )}
      </sc.ButtonContainer>
    </sc.UploadContainer>
  );
};
