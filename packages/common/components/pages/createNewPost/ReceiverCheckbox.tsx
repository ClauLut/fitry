import * as React from "react";
import { useTranslation } from "react-i18next";
import { Themes } from "../../../util/Colors";
import { BadgeCheckBox } from "../../base/badge/BadgeCheckBox";
import * as sc from "./CreateNewPost.sc";

export type GymGroupBadgeType = {
  name: string;
  id: number;
};

export type ReceiversType = {
  gymGroups: Array<GymGroupBadgeType>;
  fitFriends: boolean;
};
type ReceiverCheckboxProps = {
  theme: Themes;
  value: ReceiversType;
  onChange: React.Dispatch<React.SetStateAction<ReceiversType>>;
  availableGymGroups: Array<GymGroupBadgeType>;
  fitFriends: boolean;
};

type ReceiverActionContent = {
  gymgroup_id?: number;
  gymgroup_name?: string;
};

type receiverReducerAction = {
  action:
    | "fitfriends_add"
    | "fitfriends_remove"
    | "gymgroup_add"
    | "gymgroup_remove";
  content: ReceiverActionContent;
};

export const ReceiverCheckbox: React.FunctionComponent<
  ReceiverCheckboxProps
> = ({
  theme,
  value,
  availableGymGroups,
  onChange,
  fitFriends,
}: ReceiverCheckboxProps) => {
  const { t } = useTranslation();
  const [receiver, setReceivers] = React.useReducer<
    React.Reducer<ReceiversType, receiverReducerAction>
  >((prevState, action) => {
    if (action.action === "fitfriends_add") {
      return { ...prevState, fitFriends: true };
    } else if (action.action === "fitfriends_remove") {
      return { ...prevState, fitFriends: false };
    } else if (action.action === "gymgroup_add") {
      if (action.content.gymgroup_id && action.content.gymgroup_name) {
        return {
          ...prevState,
          gymGroups: [
            ...prevState.gymGroups,
            {
              id: action.content.gymgroup_id,
              name: action.content.gymgroup_name,
            },
          ],
        };
      } else {
        return prevState;
      }
    } else if (action.action === "gymgroup_remove") {
      if (action.content.gymgroup_id && action.content.gymgroup_name) {
        return {
          ...prevState,
          gymGroups: [...prevState.gymGroups].filter(
            (item) => item.id !== action.content.gymgroup_id
          ),
        };
      } else {
        return prevState;
      }
    }
    return prevState;
  }, value);

  React.useEffect(() => {
    onChange(receiver);
  }, [receiver]);

  return (
    <sc.StyledSelectContainer>
      {availableGymGroups.map((gymgroup) => {
        const isChecked = receiver.gymGroups.find(
          (item) => item.id == gymgroup.id
        )
          ? true
          : false;
        return (
          <BadgeCheckBox
            text={gymgroup.name}
            type={theme}
            checked={isChecked}
            setChecked={
              isChecked
                ? () =>
                    setReceivers({
                      action: "gymgroup_remove",
                      content: {
                        gymgroup_id: gymgroup.id,
                        gymgroup_name: gymgroup.name,
                      },
                    })
                : () =>
                    setReceivers({
                      action: "gymgroup_add",
                      content: {
                        gymgroup_id: gymgroup.id,
                        gymgroup_name: gymgroup.name,
                      },
                    })
            }
          />
        );
      })}
      {fitFriends && (
        <BadgeCheckBox
          text={"FitFriends"}
          type={theme}
          checked={receiver.fitFriends}
          setChecked={
            receiver.fitFriends
              ? () =>
                  setReceivers({
                    action: "fitfriends_remove",
                    content: {},
                  })
              : () =>
                  setReceivers({
                    action: "fitfriends_add",
                    content: {},
                  })
          }
        />
      )}
    </sc.StyledSelectContainer>
  );
};
