import { Badge } from "@monorepo/common/components/base/badge/Badge";
import { IconButton } from "@monorepo/common/components/base/iconButton/IconButton";
import { Icon } from "@monorepo/common/components/essentials/icon/Icon";
import { TrainingUserView } from "@monorepo/common/database/DataTypes";
import { RouterContext } from "@monorepo/common/router/RouteContainer";
import { Colors } from "@monorepo/common/util/Colors";
import { blobToBase64, sortByIndex } from "@monorepo/common/util/Helpers";
import { IconType, ImageDefinitions } from "@monorepo/common/util/Icons";
import { WorkoutData } from "@monorepo/common/util/Types";
import * as React from "react";
import { useClient } from "react-supabase";
import * as sc from "./CardTraining.sc";
import { SvgGenerator } from "./SvgGenerator";
import { useProfileDatabase } from "@monorepo/common/util/hooks/useProfileDatabase";

export type CardTrainingProps = {
  editMode: boolean;
  trainingPlan: TrainingUserView;
  refreshFunction: () => void;
  handleDuplicate: (duplicateTraining: TrainingUserView) => void;
  handleDelete: (deleteTraining: TrainingUserView) => void;
};

export const CardTraining: React.FunctionComponent<CardTrainingProps> = ({
  trainingPlan,
  editMode,
  refreshFunction,
  ...props
}: CardTrainingProps) => {
  const { user } = React.useContext(RouterContext);
  const client = useClient();
  const { fetchProfileImage, fetchUserData } = useProfileDatabase();
  const isCopiedPlan = user?.user_uid != trainingPlan.creator_id ? true : false;
  const [workoutData, setWorkoutData] = React.useState<Array<WorkoutData>>();
  const [sharedPlanImage, setSharedPlanImage] = React.useState<string>();
  const [sequentialDayColors, setSequentialDayColors] = React.useState<
    Array<string>
  >([]);

  async function getWorkoutData() {
    const { data: workouts, error } = await client
      .from("workout")
      .select("workout_index, workout_color")
      .eq("training_id", trainingPlan.training_id);
    return { data: workouts, error };
  }

  React.useEffect(() => {
    getWorkoutData().then((res) => {
      if (res.data) {
        const colors = res.data
          .sort(sortByIndex)
          .map((workout) => workout.workout_color);
        setSequentialDayColors(colors);
        setWorkoutData(res.data);
      }
    });
  }, [trainingPlan]);

  React.useEffect(() => {
    if (isCopiedPlan && trainingPlan.creator_id != null) {
      fetchUserData(trainingPlan.creator_id).then((res) => {
        if (res.data) {
          if (res.data[0].picture_url != null) {
            fetchProfileImage(res.data[0].picture_url).then((imageRes) => {
              if (imageRes.data) {
                blobToBase64(imageRes.data).then(
                  (blobRes: string | ArrayBuffer | null) => {
                    if (typeof blobRes == "string") {
                      setSharedPlanImage(blobRes);
                    }
                  }
                );
              }
            });
          } else {
            setSharedPlanImage(ImageDefinitions.placeholderFitFriend);
          }
        }
      });
    }
  }, [isCopiedPlan]);

  return (
    <sc.ContainerLink
      to={editMode ? "" : "Plan"}
      params={{ plan: trainingPlan, plan_id: trainingPlan.training_id }}
      withATag
    >
      <sc.StyledContainer>
        <sc.StyledLeftContainer>
          <sc.StyledImageContainer>
            {trainingPlan.training_type_name === "weekdays" &&
              workoutData?.length != 0 && (
                <Icon
                  type={
                    workoutData &&
                    workoutData.length < 7 &&
                    workoutData.length > 0
                      ? (("day" + workoutData?.length) as IconType)
                      : "day1"
                  }
                />
              )}
            {trainingPlan.training_type_name === "sequential" && (
              <SvgGenerator
                sequentialDayColors={
                  sequentialDayColors.length > 0
                    ? sequentialDayColors
                    : [Colors.Lila100]
                }
              />
            )}
          </sc.StyledImageContainer>
          <sc.StyledTextContainer>
            <sc.StyledTextFormat type={"subheading1Regular"}>
              {trainingPlan.training_name}
            </sc.StyledTextFormat>
            <sc.StyledInfoContainer>
              <Badge type="lila" text={trainingPlan.training_type_name ?? ""} />
              {isCopiedPlan && sharedPlanImage && (
                <sc.StyledImageCropper>
                  <sc.StyledImage
                    src={sharedPlanImage}
                    alt="shared plan image"
                  />
                </sc.StyledImageCropper>
              )}
            </sc.StyledInfoContainer>
          </sc.StyledTextContainer>
          {/*TODO: add image generator for sequential plan */}
        </sc.StyledLeftContainer>
        {editMode ? (
          <sc.StyledEditButtonContainer>
            <IconButton
              icon={"copyWhite"}
              type={"primary"}
              size={"sm"}
              bgColor={"Lila300"}
              onClick={() => props.handleDuplicate(trainingPlan)}
            />
            <IconButton
              icon={"trashWhite"}
              type={"primary"}
              size={"sm"}
              bgColor={"WarningRed"}
              onClick={() => props.handleDelete(trainingPlan)}
            />
          </sc.StyledEditButtonContainer>
        ) : (
          <sc.StyledChevronLink
            to={"Plan"}
            params={{ plan: trainingPlan, plan_id: trainingPlan.training_id }}
          >
            <Icon type={"chevronRightGrey200"} />
          </sc.StyledChevronLink>
        )}
      </sc.StyledContainer>
    </sc.ContainerLink>
  );
};
