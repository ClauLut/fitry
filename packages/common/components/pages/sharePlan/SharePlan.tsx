import { useRouterState } from "@monorepo/common/util/hooks/useRouterState";
import { SharePlanRouteParams } from "@monorepo/common/router/RootStackParamList";
import * as React from "react";
import { useClient } from "react-supabase";
import { CancelButton } from "@monorepo/common/components/base/cancelButton/CancelButton";
import * as sc from "./SharePlan.sc";
import { FormSectionContainer } from "@monorepo/common/components/layout/formSectionContainer/FormSectionContainer";
import { MultipleValueCheckBox } from "@monorepo/common/components/base/form/multipleValueCheckBox/MultipleValueCheckBox";
import { RouterContext } from "@monorepo/common/router/RouteContainer";
import { OptionType } from "@monorepo/common/components/essentials/select/SelectType";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import { TextArea } from "@monorepo/common/components/base/form/textArea/TextArea";
import { PrimaryButton } from "@monorepo/common/components/base/primaryButton/PrimaryButton";
import {
  NotificationType,
  NotificationTypeInsert,
  SharedPlanTypeInsert,
} from "@monorepo/common/database/DataTypes";
import { ModalStyle } from "@monorepo/common/components/base/modal/Modal";
import { useTranslation } from "react-i18next";
import { useCommunityDatabase } from "@monorepo/common/util/hooks/useCommunityDatabase";
import { useNavigator } from "@monorepo/common/router/useNavigator";

export const SharePlan: React.FunctionComponent = () => {
  const client = useClient();
  const { user } = React.useContext(RouterContext);
  const { getFriendConnections } = useCommunityDatabase();
  //@ts-ignore
  const { plan_id, plan_name }: SharePlanRouteParams = useRouterState();
  const [users, setUsers] = React.useState<string | Array<string>>("");
  const [message, setMessage] = React.useState<string>("");
  const [options, setOptions] = React.useState<Array<OptionType>>();
  const [errorMessage, setErrorMessage] = React.useState<boolean>(false);
  const [openModalSuccess, setOpenModalSuccess] =
    React.useState<boolean>(false);
  const [openModalError, setOpenModalError] = React.useState<boolean>(false);
  const { t } = useTranslation();
  const { navigate } = useNavigator();

  const handleSubmit = () => {
    if (users.length > 0) {
      const selectedUsers = Array.isArray(users) ? users : [users];
      const newNotifications: Array<NotificationTypeInsert> = [];
      selectedUsers.forEach((currentUser) => {
        const newNotification: NotificationTypeInsert = {
          notification_type_id: 3,
          receiver_user_id: currentUser,
          sender_user_id: user?.user_uid,
        };
        newNotifications.push(newNotification);
      });
      client
        .from("notification")
        .insert(newNotifications)
        .select("*")
        .then((usersRes) => {
          if (usersRes.data) {
            const insertedNotifications = usersRes.data;
            const insertSharedPlanData: Array<SharedPlanTypeInsert> = [];
            insertedNotifications.forEach((current: NotificationType) => {
              const newSharedPlanData: SharedPlanTypeInsert = {
                notification_id: current.notification_id,
                training_id: plan_id,
                message: message.length > 0 ? message : null,
                status_id: 1,
              };
              insertSharedPlanData.push(newSharedPlanData);
            });
            client
              .from("shared_plan")
              .insert(insertSharedPlanData)
              .select("*")
              .then((sharedPlanRes) => {
                if (sharedPlanRes.data) {
                  setOpenModalSuccess(true);
                } else {
                  setOpenModalError(true);
                }
              });
          }
        });
    }
  };

  React.useEffect(() => {
    if (user?.user_uid) {
      getFriendConnections(user?.user_uid).then((connectionsRes) => {
        if (connectionsRes.data) {
          const user_uids = connectionsRes.data
            .map((item) =>
              user?.user_uid == item.requested_user_id
                ? item.received_user_id
                : item.requested_user_id
            )
            .join(",");
          if (user_uids.length > 0) {
            client
              .from("user")
              .select("username, user_uid")
              .filter("user_uid", "in", `(${user_uids})`)
              .then((usersRes) => {
                if (usersRes.data) {
                  const userOptions = usersRes.data.map((userData) => {
                    return {
                      label: `@${userData.username}`,
                      value: userData.user_uid,
                    };
                  });
                  setOptions(userOptions);
                }
              });
          } else {
            setErrorMessage(true);
          }
        }
      });
    }
  }, []);

  const handleCloseModal = () => {
    setOpenModalSuccess(false);
    setUsers("");
    setMessage("");
    navigate("Plan", { plan_id: plan_id });
  };

  return (
    <sc.Root>
      <CancelButton to={"Plan"} params={{ plan_id: plan_id }} />
      {openModalSuccess && (
        <ModalStyle
          buttonTextInfo={t("main.elements.close") ?? "Close"}
          title={t("training.sharePlan.congrats") ?? "Congrats!"}
          body={
            t("training.sharePlan.infoModalSuccess") ??
            "You successfully shared your plan! "
          }
          theme="lila"
          infoModal
          onClickButton={handleCloseModal}
          onOutsideclick={handleCloseModal}
        />
      )}
      {openModalError && (
        <ModalStyle
          buttonTextInfo={"Close"}
          title={t("training.sharePlan.sorry") ?? "Sorry!"}
          body={
            t("training.sharePlan.errorModal") ??
            "We couldn't successfully share your plan. Please try again later!"
          }
          onClickButton={handleCloseModal}
          theme="lila"
          infoModal
          onOutsideclick={handleCloseModal}
        />
      )}
      <TextFormat type={"title"}>
        {t("training.sharePlan.titleSharePlan") ?? "Share Plan"}
      </TextFormat>
      <TextFormat type={"body1Light"} marginBlock={0}>
        {plan_name}
      </TextFormat>
      {errorMessage && (
        <TextFormat>
          {t("training.sharePlan.noFitFriends") ??
            "Sorry. You don't have Fitfriends to share your plan with..."}
        </TextFormat>
      )}
      {!errorMessage && (
        <>
          <FormSectionContainer badgeColor={"lila"} numberSection={1}>
            {options && (
              <MultipleValueCheckBox
                value={users}
                onChange={setUsers}
                label={t("training.sharePlan.withWhom") ?? "With whom?"}
                options={options ?? []}
                labelId={"with-whom"}
                name={"with-whom"}
                withCustomInput
              />
            )}
          </FormSectionContainer>
          <FormSectionContainer badgeColor={"lila"} numberSection={2}>
            <TextArea
              label={t("training.sharePlan.yourMessage") ?? "Your message"}
              onChange={setMessage}
              labelId={"message-share-plan"}
              name={"message-share-plan"}
              value={message}
            />
          </FormSectionContainer>
          <sc.ButtonContainer>
            <PrimaryButton
              onClick={handleSubmit}
              theme="lila"
              text={t("training.sharePlan.sharePlanButton") ?? "Share Plan"}
              size={"md"}
              type={"primary"}
              disabled={!users || users.length == 0 ? true : false}
            />
          </sc.ButtonContainer>
        </>
      )}
    </sc.Root>
  );
};
