import * as React from "react";
import { useTranslation } from "react-i18next";
import { LogWorkoutTrackingViewType } from "../../../database/DataTypes";
import { Colors } from "../../../util/Colors";
import { getDateLabel } from "../../../util/Helpers";
import { TextFormat } from "../../base/textFormat/TextFormat";
import { Icon } from "../../essentials/icon/Icon";
import { View } from "../../essentials/view/View";
import { Badge } from "../badge/Badge";
import * as sc from "./CardProgress.sc";

export type CardProgressItem = {
  date: string;
  entries: Array<LogWorkoutTrackingViewType>;
  setIds?: (number | null)[];
};

type CardProgressProps = {
  logEntries: Array<CardProgressItem | undefined>;
};

const SECOND = 1000;
const MINUTE = SECOND * 60;
const HOUR = MINUTE * 60;

export const sortFunction = (
  a?: LogWorkoutTrackingViewType,
  b?: LogWorkoutTrackingViewType
) => {
  if (a && b && a.order_number && b.order_number) {
    if (a.order_number > b.order_number) {
      return 1;
    }
    if (a.order_number < b.order_number) {
      return -1;
    }
    if (a.order_number == b.order_number) {
      return 0;
    }
    return 0;
  } else {
    return 0;
  }
};

export const CardProgress: React.FunctionComponent<CardProgressProps> = ({
  logEntries,
}: CardProgressProps) => {
  const { t } = useTranslation();
  return (
    <>
      {logEntries.map((value, outerIndex) => {
        if (value != undefined) {
          const { entries, date, setIds } = value;
          const duration =
            entries[0].end_time != null && entries[0].start_time != null
              ? Date.parse(entries[0].end_time) -
                Date.parse(entries[0].start_time)
              : 0;

          const sorted = setIds?.map((setId, index) => {
            const currentSetItem = entries.find((item) => item.set_id == setId);
            return currentSetItem;
          });

          return (
            <sc.ProgressCardContainer>
              <TextFormat type={"body1Light"} marginBlock={0}>
                {getDateLabel(new Date(date))}
              </TextFormat>
              {setIds && setIds?.length > 0 && (
                <sc.StyledLogCard>
                  {sorted &&
                    sorted.sort(sortFunction).map((set, index) => {
                      let difference;
                      if (outerIndex == 0) {
                        const logEntriesDifference =
                          logEntries[1]?.entries.find(
                            (item) => item.set_id === set?.set_id
                          );
                        if (
                          logEntriesDifference &&
                          !set?.is_skipped &&
                          !logEntriesDifference.is_skipped
                        ) {
                          difference =
                            set?.amount != null &&
                            logEntriesDifference.amount != null
                              ? set?.amount - logEntriesDifference.amount
                              : undefined;
                        }
                      }
                      const reps = set?.total_reps;
                      const amount = set?.amount;
                      return (
                        <sc.StyledSetRow>
                          <Badge
                            text={(index + 1).toString() ?? ""}
                            type={set?.is_alternative ? "yellow" : "lila"}
                            isSmall
                          />
                          {set?.is_skipped ? (
                            <TextFormat marginBlock={0} type="body1Light">
                              {t("training.exercise.skipped") ?? "skipped"}
                            </TextFormat>
                          ) : (
                            <sc.StyledTextArrowContainer>
                              <TextFormat marginBlock={0} type="body1Light">
                                {reps} x {amount} kg
                              </TextFormat>
                              {difference != undefined && difference != 0 && (
                                <sc.StyledArrowContainer>
                                  <Icon
                                    type={
                                      difference < 0
                                        ? "arrowDown"
                                        : "arrowUpLila"
                                    }
                                    size={"xs"}
                                  />
                                  <TextFormat
                                    marginBlock={0}
                                    customColor={
                                      difference > 0
                                        ? Colors.Lila300
                                        : undefined
                                    }
                                  >
                                    {difference < 0
                                      ? difference * -1
                                      : difference}{" "}
                                    kg
                                  </TextFormat>
                                </sc.StyledArrowContainer>
                              )}
                            </sc.StyledTextArrowContainer>
                          )}
                        </sc.StyledSetRow>
                      );
                    })}
                </sc.StyledLogCard>
              )}
              {!setIds ||
                (setIds.length == 0 && (
                  <sc.StyledLogCard>
                    <TextFormat marginBlock={0} type="body1Light">
                      You skipped this exercise on
                    </TextFormat>
                  </sc.StyledLogCard>
                ))}
              <sc.StyledTimeContainer>
                <sc.StyledClockIcon type="clockLila300" size="xs" />
                {Object.entries({
                  Hours: (duration / HOUR) % 24,
                  Minutes: (duration / MINUTE) % 60,
                  Seconds: (duration / SECOND) % 60,
                }).map(([label, value]) => (
                  <View key={label}>
                    <TextFormat
                      type="inputLabel"
                      customColor={Colors["Lila500"]}
                    >
                      {`${Math.floor(value)}`.padStart(2, "0")}
                      {label == "Hours" && ":"}
                      {label == "Minutes" && ":"}
                    </TextFormat>
                  </View>
                ))}
              </sc.StyledTimeContainer>
            </sc.ProgressCardContainer>
          );
        }
      })}
    </>
  );
};
