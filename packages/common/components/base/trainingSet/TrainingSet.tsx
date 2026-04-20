import * as React from "react";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import { NumberField } from "@monorepo/common/components/base/form/numberField/NumberField";
import * as sc from "./TrainingSet.sc";
import { IconButton } from "@monorepo/common/components/base/iconButton/IconButton";
import { useTranslation } from "react-i18next";

type TrainingSetProps = {
  weight: string;
  onChange: (sets: TrainingSetState) => void;
  value: TrainingSetState | undefined;
  disableRemoveFirstItem?: boolean;
};

export type TrainingSetItem = {
  id: number;
  order_number: number;
  weight: string | undefined;
  min: string | undefined;
  max: string | undefined;
};

export type TrainingSetState = {
  items: TrainingSetItem[];
};

type TrainingSetAction =
  | {
      type: "ADD_ITEM";
      item: TrainingSetItem;
    }
  | { type: "REMOVE_ITEM"; id: number }
  | { type: "ALTER_ITEM"; prop: Object; id: number }
  | { type: "SET_INITIAL_VALUES"; items: TrainingSetItem[] };

const initialState: TrainingSetState = {
  items: [
    {
      id: 0,
      weight: undefined,
      min: undefined,
      max: undefined,
      order_number: 0,
    }, // initial item
  ],
};

const reducer = (
  state: TrainingSetState,
  action: TrainingSetAction
): TrainingSetState => {
  switch (action.type) {
    case "SET_INITIAL_VALUES":
      return { items: action.items };
    case "ADD_ITEM":
      return { ...state, items: [...state.items, action.item] };
    case "REMOVE_ITEM":
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.id),
      };
    case "ALTER_ITEM":
      const oldItemVal = state.items.find((item) => item.id == action.id);
      const resultArr = state.items.filter((item) => item.id !== action.id);
      if (oldItemVal) {
        resultArr.push({ ...oldItemVal, ...action.prop });
      }
      return {
        ...state,
        items: resultArr.sort((a, b) => a.order_number - b.order_number),
      };
    default:
      return state;
  }
};

export const TrainingSet: React.FunctionComponent<TrainingSetProps> = ({
  weight,
  onChange,
  value,
  disableRemoveFirstItem,
}: TrainingSetProps) => {
  const [state, dispatch] = React.useReducer(reducer, value ?? initialState);
  const { t } = useTranslation();
  const textReps = t("training.exercise.reps") ?? "Reps";

  React.useEffect(() => {
    if (value && value != state) {
      dispatch({ type: "SET_INITIAL_VALUES", items: value?.items });
    }
  }, [value]);

  const handleAddItem = (id: number) => {
    const copiedItem = state.items.find((item) => item.id === id);
    const newItem = {
      id: Date.now() + state.items.length,
      weight: copiedItem ? copiedItem.weight : "0",
      min: copiedItem ? copiedItem.min : "0",
      max: copiedItem ? copiedItem.max : "0",
      order_number: state.items.length,
    };
    dispatch({ type: "ADD_ITEM", item: newItem });
  };

  const handleRemoveItem = (id: number) => {
    dispatch({ type: "REMOVE_ITEM", id });
  };

  const handleChangeItem = (id: number, prop: Object) => {
    dispatch({ type: "ALTER_ITEM", id, prop: prop });
  };

  React.useEffect(() => {
    onChange(state);
  }, [state]);

  const renderRemoveBin = (itemId: number) => {
    return (
      <IconButton
        icon={"trashWhite"}
        type={"primary"}
        size={"sm"}
        bgColor={"WarningRed"}
        onClick={() => handleRemoveItem(itemId)}
      />
    );
  };

  return (
    <sc.Container>
      {state.items.map((item, index) => (
        <sc.StyledContainer key={item.id}>
          <sc.StyledInputContainer>
            <NumberField
              name={"min-" + index}
              theme={"lila"}
              label={"min"}
              labelId={"min-" + index}
              value={item.min}
              min={1}
              onChange={(newVal) => handleChangeItem(item.id, { min: newVal })}
              hideErrorMessage={true}
            />
            <TextFormat type={"body2Regular"}>
              {"-"}
            </TextFormat>
            <NumberField
              name={"max-" + index}
              theme={"lila"}
              label={"max"}
              labelId={"max-" + index}
              value={item.max}
              min={1}
              onChange={(newVal) => handleChangeItem(item.id, { max: newVal })}
              hideErrorMessage={true}
            />
            <TextFormat type={"body2Light"}>
              {textReps}
            </TextFormat>
          </sc.StyledInputContainer>
          <NumberField
            name={weight + "-" + index}
            theme={"lila"}
            label={weight}
            labelId={weight + "-" + index}
            value={item.weight}
            min={0}
            onChange={(newVal) => handleChangeItem(item.id, { weight: newVal })}
            hideErrorMessage={true}
          />
          <sc.StyledEditButtonContainer>
            <IconButton
              icon={"copyWhite"}
              type={"primary"}
              size={"sm"}
              bgColor={"Lila300"}
              onClick={() => handleAddItem(item.id)}
            />
            {index == 0 ? (
              disableRemoveFirstItem ? (
                <></>
              ) : (
                renderRemoveBin(item.id)
              )
            ) : (
              renderRemoveBin(item.id)
            )}
          </sc.StyledEditButtonContainer>
        </sc.StyledContainer>
      ))}
    </sc.Container>
  );
};
