import {
  ActionButton,
  ActionMenuItem,
} from "@monorepo/common/components/base/actionButton/ActionButton";
import {
  BreadcrumbItemProps,
  Breadcrumbs,
} from "@monorepo/common/components/base/breadcrumbs/Breadcrumbs";
import { IconButton } from "@monorepo/common/components/base/iconButton/IconButton";
import { ModalStyle } from "@monorepo/common/components/base/modal/Modal";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import { Colors } from "@monorepo/common/util/Colors";
import * as React from "react";
import { useTranslation } from "react-i18next";
import { BadgeCheckBox } from "../../base/badge/BadgeCheckBox";
import { CancelButton } from "../../base/cancelButton/CancelButton";
import { TextArea } from "../../base/form/textArea/TextArea";
import { TextField } from "../../base/form/textField/TextField";
import * as sc from "./TrainingUnitOverview.sc";

type TrainingUnitOverviewProps = {
  breadCrumbs: BreadcrumbItemProps[];
  editMode?: boolean;
  setEditMode: React.Dispatch<React.SetStateAction<boolean>>;
  unitName: string;
  actionMenu: ActionMenuItem[];
  onEditModeSave?: (newValues: InputFieldChange) => void;
  unitNotes?: string;
  individualComponent?: JSX.Element;
  bodyTitle: string;
  nextToBodyTitleComponent?: JSX.Element;
  bodyContent: JSX.Element;
  type: OverviewType;
  planEditValues?: PlanEditItems;
  setIsWeekdays?: React.Dispatch<React.SetStateAction<boolean>>;
  isWeekdays?: boolean;
  workoutLength?: number;
};

const OverviewTypes = ["Exercise", "Plan", "Workout"];
export type OverviewType = typeof OverviewTypes[number];

export type InputFieldChange = {
  name?: string;
  notes?: string;
  individualFields?: PlanEditItems;
};

type PlanEditItems = {
  training_type_id?: number | null;
};

export const TrainingUnitOverview: React.FunctionComponent<
  TrainingUnitOverviewProps
> = ({
  editMode,
  breadCrumbs,
  unitName,
  actionMenu,
  onEditModeSave,
  individualComponent,
  unitNotes,
  bodyTitle,
  nextToBodyTitleComponent,
  bodyContent,
  type,
  planEditValues,
  setEditMode,
  setIsWeekdays,
  isWeekdays,
  workoutLength,
}: TrainingUnitOverviewProps) => {
  const { t } = useTranslation();
  const textEdit = t("training.trainingUnitOverview.editModus") ?? "Edit";
  const textType = t("training.unitTypes." + type.toLowerCase()) ?? type;
  const [title, setTitle] = React.useState(unitName);
  const [notes, setNotes] = React.useState(unitNotes);
  const [openModal, setOpenModal] = React.useState(false);

  React.useEffect(() => {
    setTitle(unitName);
  }, [unitName, editMode]);

  React.useEffect(() => {
    setNotes(unitNotes);
  }, [unitNotes, editMode]);

  React.useEffect(() => {
    if (setIsWeekdays) {
      setIsWeekdays(planEditValues?.training_type_id === 1 ? true : false);
    }
  }, [editMode]);

  const handleChangeToWeekdays = () => {
    if (setIsWeekdays) {
      if (workoutLength && workoutLength > 7) {
        setOpenModal(true);
      } else {
        setIsWeekdays(true);
      }
    }
  };

  return (
    <sc.StyledRoot>
      {openModal && (
        <ModalStyle
          body={t("training.trainingUnitOverview.cantChangeWorkoutType")}
          infoModal={true}
          onClickButton={() => setOpenModal(false)}
          buttonTextInfo={t("main.elements.close") ?? "Close"}
          theme={"lila"}
        />
      )}
      {editMode ? (
        <CancelButton onClickAction={() => setEditMode && setEditMode(false)} />
      ) : (
        <Breadcrumbs items={breadCrumbs} />
      )}
      <sc.StyledHeadingContainer editMode={editMode}>
        <sc.StyledHeadingTextContainer>
          {editMode && (
            <TextFormat type="title" marginBlock={40}>
              {textEdit}
              {textType}
            </TextFormat>
          )}
          {!editMode ? (
            <TextFormat type="title">{unitName}</TextFormat>
          ) : (
            <TextField
              onChange={setTitle}
              label={"Title"}
              labelId={"title-input-field"}
              name={"title"}
              value={title}
            />
          )}
          {type === "Plan" && editMode && (
            <sc.StyledSelectContainer>
              <sc.StyledSelectItem>
                <BadgeCheckBox
                  text={t("training.plan.Weekdays") ?? "weekdays"}
                  type={"lila"}
                  checked={isWeekdays ?? true}
                  setChecked={handleChangeToWeekdays}
                />
              </sc.StyledSelectItem>
              <sc.StyledSelectItem>
                <BadgeCheckBox
                  text={t("training.plan.Sequential") ?? "sequential"}
                  type={"lila"}
                  checked={!isWeekdays}
                  setChecked={() => setIsWeekdays && setIsWeekdays(false)}
                />
              </sc.StyledSelectItem>
            </sc.StyledSelectContainer>
          )}
          {type != "Plan" &&
            (!editMode ? (
              <TextFormat marginBlock={20}>{unitNotes}</TextFormat>
            ) : (
              <TextArea
                onChange={setNotes}
                label={"Notes"}
                labelId={"notes-input-field"}
                name={"notes"}
                value={notes}
              />
            ))}
        </sc.StyledHeadingTextContainer>
        {editMode != undefined && (
          <>
            {!editMode &&
              actionMenu.length > 0 &&
              (actionMenu.length == 1 ? (
                <IconButton
                  type={"primary"}
                  icon={"editPenWhite"}
                  bgColor={"Lila300"}
                  size="base"
                  onClick={actionMenu[0].onClick}
                />
              ) : (
                <ActionButton
                  type={"primary"}
                  numOptions={0}
                  options={actionMenu}
                  icon={"action"}
                  bgColorIcon={"Lila300"}
                />
              ))}
            {editMode && (
              <IconButton
                icon={"checkWhite"}
                size={"base"}
                type={"primary"}
                bgColor={"Lila300"}
                onClick={() =>
                  onEditModeSave &&
                  onEditModeSave({
                    name: title,
                    notes,
                    individualFields: {
                      training_type_id: isWeekdays ? 1 : 2,
                    },
                  })
                }
              />
            )}
          </>
        )}
      </sc.StyledHeadingContainer>
      {!editMode && individualComponent}
      <sc.StyledHeadingContainer>
        <TextFormat type="subheading1Regular" customColor={Colors.Lila500}>
          {bodyTitle}
        </TextFormat>
        {nextToBodyTitleComponent}
      </sc.StyledHeadingContainer>
      {bodyContent}
    </sc.StyledRoot>
  );
};
