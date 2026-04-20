import { Colors, Themes } from "@monorepo/common/util/Colors";
import { useDocumentPicker } from "@monorepo/common/util/documentPicker/DocumentPicker";
import { ImageDefinitions } from "@monorepo/common/util/Icons";
import * as React from "react";
import { useTranslation } from "react-i18next";
import { FileContent } from "use-file-picker";
import { Icon } from "../../../essentials/icon/Icon";
import { TextFormat } from "../../textFormat/TextFormat";
import * as sc from "./PostingImageUpload.sc";

export type FileUploadProps = {
  image: FileContent | undefined;
  onImageChange: (file: FileContent) => void;
  theme?: Themes;
  defaultImage?: string;
};

export const PostingImageUpload: React.FunctionComponent<FileUploadProps> = ({
  image,
  onImageChange,
  theme = "lila",
  defaultImage = ImageDefinitions.placeholderPostImage,
}) => {
  const documentPicker = useDocumentPicker(2000000, false, [
    ".jpg",
    ".jpeg",
    ".png",
  ]); // 2MB, only 1 image
  const { t } = useTranslation();
  const filesCount = documentPicker.files.length;
  const [currentImage, setCurrentImage] = React.useState(image);

  React.useEffect(() => {
    setCurrentImage(image);
  }, [image]);

  const pickFiles = () => {
    documentPicker.pickFiles();
  };

  const removeFile = (filename: FileContent) => {
    documentPicker.removeFile(filename);
    setCurrentImage(undefined);
  };

  React.useEffect(() => {
    onImageChange(documentPicker.files[0]);
  }, [documentPicker.files[0]]);

  return (
    <>
      {!!image ? (
        <sc.ImageContainer>
          <sc.StyledIconButton
            icon={"trash"}
            size={"sm"}
            type={"primary"}
            onClick={() => removeFile(image)}
            bgColor={"Yellow500"}
          />
          <sc.StyledImage
            src={currentImage?.content ?? defaultImage}
            alt="New Post Image"
          />
        </sc.ImageContainer>
      ) : (
        <sc.UploadContainer onClick={pickFiles}>
          <Icon type={"imageUploadYellow"} />

          <sc.ButtonContainer>
            <TextFormat type="linkText" customColor={Colors.YellowText}>
              {t("community.createNewPost.clickToUpload")}
            </TextFormat>
          </sc.ButtonContainer>
        </sc.UploadContainer>
      )}
    </>
  );
};
