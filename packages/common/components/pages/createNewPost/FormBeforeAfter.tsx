import { PostingImageUpload } from "@monorepo/common/components/base/form/postingImageUpload/PostingImageUpload";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import { FormSectionContainer } from "@monorepo/common/components/layout/formSectionContainer/FormSectionContainer";
import { RouterContext } from "@monorepo/common/router/RouteContainer";
import { useCommunityDatabase } from "@monorepo/common/util/hooks/useCommunityDatabase";
import * as React from "react";
import { useTranslation } from "react-i18next";
import { useClient } from "react-supabase";
import { FileContent } from "use-file-picker";
import {
  PostingReceiverTypeInsert,
  PostingTypeInsert,
} from "../../../database/DataTypes";
import { useNavigator } from "../../../router/useNavigator";
import { Themes } from "../../../util/Colors";
import { base64toFile } from "../../../util/Helpers";
import { ImageDefinitions } from "../../../util/Icons";
import { CancelButton } from "../../base/cancelButton/CancelButton";
import { TextArea } from "../../base/form/textArea/TextArea";
import { TextField } from "../../base/form/textField/TextField";
import { Loading } from "../../base/loading/Loading";
import { ModalStyle } from "../../base/modal/Modal";
import { PrimaryButton } from "../../base/primaryButton/PrimaryButton";
import * as sc from "./CreateNewPost.sc";
import {
  GymGroupBadgeType,
  ReceiverCheckbox,
  ReceiversType,
} from "./ReceiverCheckbox";

type PostFormProps = {
  theme: Themes;
  availableGymGroups: Array<GymGroupBadgeType>;
  availableFitFriends: Array<string>;
};

export const FormBeforeAfter: React.FunctionComponent<PostFormProps> = ({
  theme,
  availableGymGroups,
  availableFitFriends,
}: PostFormProps) => {
  const { t } = useTranslation();
  const { getPostingTypeId, uploadPostingImage } = useCommunityDatabase();
  const { user } = React.useContext(RouterContext);
  const client = useClient();
  const [loading, setLoading] = React.useState<boolean>(false);
  const navigator = useNavigator();
  const [successPost, setSuccessPost] = React.useState<boolean>(false);
  const [errorModal, setErrorModal] = React.useState<boolean>(false);
  const [photo, setPhoto] = React.useState<FileContent>();
  const [photoAfter, setPhotoAfter] = React.useState<FileContent>();
  const [title, setTitle] = React.useState<string>("");
  const [caption, setCaption] = React.useState<string>("");
  const [receiver, setReceivers] = React.useState<ReceiversType>({
    gymGroups: [],
    fitFriends: false,
  });

  async function uploadBothImages(
    filename1: string,
    file1: File,
    filename2: string,
    file2: File
  ) {
    const { data: file1Upload } = await uploadPostingImage(filename1, file1);
    const { data: file2Upload } = await uploadPostingImage(filename2, file2);
    if (file1Upload && file2Upload) {
      return {
        filePathBefore: file1Upload.path,
        filePathAfter: file2Upload.path,
      };
    } else {
      return undefined;
    }
  }

  const handlePhotoPost = () => {
    if (
      photo != undefined &&
      photoAfter != undefined &&
      title != "" &&
      caption != undefined &&
      (receiver.gymGroups.length > 0 || receiver.fitFriends)
    ) {
      setLoading(true);
      getPostingTypeId("before_after").then((res) => {
        if (res.data) {
          const postingTypeId = res.data[0].posting_type_id;
          const newPosting: PostingTypeInsert = {
            posting_type_id: postingTypeId,
            creator_id: user?.user_uid,
            title: title,
            text_content: caption,
          };

          const filenameBefore = `${Date.now()}-${
            user?.username
          }-photo-post-image1`;
          const filenameAfter = `${Date.now()}-${
            user?.username
          }-photo-post-image2`;
          const imageAsFileBefore = base64toFile(photo.content, filenameBefore);
          const imageAsFileAfter = base64toFile(
            photoAfter.content,
            filenameAfter
          );
          if (imageAsFileBefore && imageAsFileAfter) {
            uploadBothImages(
              filenameBefore,
              imageAsFileBefore,
              filenameAfter,
              imageAsFileAfter
            ).then((imageUploadRes) => {
              if (imageUploadRes) {
                newPosting.image1_url = imageUploadRes.filePathBefore;
                newPosting.image2_url = imageUploadRes.filePathAfter;
                client
                  .from("posting")
                  .insert([newPosting])
                  .select("*")
                  .then((postingRes) => {
                    if (postingRes.data) {
                      const currentPosting = postingRes.data[0];
                      const receiverInsertData: Array<PostingReceiverTypeInsert> =
                        [];
                      if (receiver.gymGroups.length > 0) {
                        receiver.gymGroups.forEach((item) =>
                          receiverInsertData.push({
                            posting_id: currentPosting.posting_id,
                            receiver_gymgroup_id: item.id,
                          })
                        );
                      }
                      if (
                        receiver.fitFriends &&
                        availableFitFriends.length > 0
                      ) {
                        availableFitFriends.forEach((item) =>
                          receiverInsertData.push({
                            posting_id: currentPosting.posting_id,
                            receiver_fitfriend_id: item,
                          })
                        );
                      }
                      client
                        .from("posting_receiver")
                        .insert(receiverInsertData)
                        .select("*")
                        .then((receiverRes) => {
                          if (receiverRes.data) {
                            setLoading(false);
                            setSuccessPost(true);
                          } else {
                            setLoading(false);
                            setErrorModal(true);
                            console.error(receiverRes, "posting_receiver");
                          }
                        });
                    } else {
                      setErrorModal(true);
                      setLoading(false);
                      console.error(postingRes.error);
                    }
                  });
              } else {
                setErrorModal(true);
                setLoading(false);
              }
            });
          } else {
            setErrorModal(true);
            setLoading(false);
          }
        } else {
          setErrorModal(true);
          setLoading(false);
        }
      });
    }
  };

  if (errorModal) {
    return (
      <ModalStyle
        body={t("common.infoMessages.somethingWentWrong")}
        infoModal={true}
        onClickButton={() => setErrorModal(false)}
        buttonTextInfo={t("main.elements.close") ?? "Close"}
        theme={theme}
      />
    );
  } else if (successPost) {
    return (
      <ModalStyle
        body={
          t("community.createNewPost.successPost") ??
          "Your Posting has been successfully created."
        }
        infoModal={true}
        onClickButton={() => navigator.navigate("Community")}
        buttonTextInfo="Okay"
        theme={theme}
      />
    );
  } else if (loading) {
    return <Loading />;
  } else {
    return (
      <sc.StyledDiv bgColor={true}>
        <CancelButton to="Community" />
        <TextFormat type={"title"}>
          {t("community.createNewPost.newBeforeAfter")}
        </TextFormat>
        <FormSectionContainer
          numberSection={1}
          badgeColor={theme}
          title={
            t("community.createNewPost.uploadBeforePicture") ??
            "Upload before picture"
          }
        >
          <PostingImageUpload
            image={photo}
            onImageChange={setPhoto}
            theme={theme}
            defaultImage={ImageDefinitions.placeholderPostImage}
          />
        </FormSectionContainer>
        <FormSectionContainer
          numberSection={2}
          badgeColor={theme}
          title={
            t("community.createNewPost.uploadAfterPicture") ??
            "Upload after picture"
          }
        >
          <PostingImageUpload
            image={photoAfter}
            onImageChange={setPhotoAfter}
            theme={theme}
            defaultImage={ImageDefinitions.placeholderPostImage}
          />
        </FormSectionContainer>
        <FormSectionContainer
          numberSection={3}
          badgeColor={theme}
          title={t("community.createNewPost.addTitle") ?? "Choose a title"}
        >
          <TextField
            onChange={setTitle}
            label={t("community.createNewPost.titleLabel")}
            labelId={"title-photo-post"}
            name={"title-photo-post"}
            value={title}
            theme={theme}
            required
          />
        </FormSectionContainer>
        <FormSectionContainer
          numberSection={4}
          badgeColor={theme}
          title={t("community.createNewPost.caption") ?? "Caption"}
        >
          <TextArea
            onChange={setCaption}
            label={t("community.createNewPost.captionLabel")}
            labelId={"caption-photo-post"}
            name={"caption-photo-post"}
            value={caption}
            theme={theme}
            required
          />
        </FormSectionContainer>
        <FormSectionContainer
          numberSection={5}
          badgeColor={theme}
          title={t("community.createNewPost.whocanSee") ?? "Receiver"}
        >
          <ReceiverCheckbox
            theme={theme}
            value={receiver}
            onChange={setReceivers}
            availableGymGroups={availableGymGroups}
            fitFriends={availableFitFriends.length > 0 ? true : false}
          />
        </FormSectionContainer>
        <sc.ButtonContainer>
          <PrimaryButton
            text={t("community.createNewPost.postButton")}
            type={"primary"}
            size={"md"}
            theme={theme}
            disabled={
              photo != undefined &&
              photoAfter != undefined &&
              title != "" &&
              caption != undefined &&
              (receiver.gymGroups.length > 0 || receiver.fitFriends)
                ? false
                : true
            }
            onClick={handlePhotoPost}
          />
        </sc.ButtonContainer>
      </sc.StyledDiv>
    );
  }
};
