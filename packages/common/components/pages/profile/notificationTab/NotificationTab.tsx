import { CardNotifications } from "@monorepo/common/components/base/cardNotifications/CardNotifications";
import { Loading } from "@monorepo/common/components/base/loading/Loading";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import { View } from "@monorepo/common/components/essentials/view/View";
import { RouterContext } from "@monorepo/common/router/RouteContainer";
import { isInViewport } from "@monorepo/common/util/Helpers";
import { useIntersectionObserver } from "@monorepo/common/util/hooks/intialScrolling/useIntersectionObserver";
import { useLoadNotificationItems } from "@monorepo/common/util/hooks/intialScrolling/useLoadNotificationItems";
import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useClient } from "react-supabase";
import * as sc from "./NotificationTab.sc";

export const NotificationTab: React.FunctionComponent = () => {
  const client = useClient();
  const { user } = React.useContext(RouterContext);
  const { t } = useTranslation();
  const observerTarget = React.useRef(null);
  const {
    isLoading,
    fetchData,
    items: notifications,
    error,
    hasItems,
    setItems,
  } = useLoadNotificationItems(user?.user_uid ?? "", 10);
  useIntersectionObserver(observerTarget, fetchData);
  const [notificationBadge, setNotificationBadge] = React.useState<number>();

  const handleBadgeClick = () => {
    setNotificationBadge(undefined);
    fetchData(0, notifications.length);
    let elements = document.getElementById("top-view");
    if (elements) {
      elements.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    const notificationSubscription = client
      .channel("notification")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "notification" },
        (payload) => {
          if (payload.eventType === "INSERT") {
            if (
              payload.new.receiver_user_id == user?.user_uid ||
              payload.new.sender_user_id == user?.user_uid
            ) {
              let elements = document.getElementById(
                "notification-card-container"
              )?.children;
              if (elements && elements?.length > 0) {
                if (isInViewport(elements[0] as HTMLElement)) {
                  fetchData(0);
                } else {
                  setNotificationBadge(
                    notificationBadge ? notificationBadge + 1 : 1
                  );
                }
              } else {
                fetchData(0);
              }
            }
          } else if (payload.eventType === "DELETE") {
            if (
              notifications?.find(
                (id) => id.notification_id == payload.old.notification_id
              )
            ) {
              setItems({
                action: "remove",
                content: payload.old.notification_id,
              });
            }
          }
        }
      )
      .subscribe();

    return () => {
      notificationSubscription.unsubscribe();
    };
  }, [notifications]);

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <sc.StyledTabContainer>
      {notificationBadge && (
        <sc.BadgeContainer onClick={handleBadgeClick}>
          <sc.StyledBadge
            text={
              notificationBadge == 1
                ? `${1} ${t("profile.notifications.newNotification")}`
                : `${notificationBadge} ${t("community.newPostings")}`
            }
            type={"green"}
          />
        </sc.BadgeContainer>
      )}
      <sc.StyledNotificationsContainer id="notification-card-container">
        {notifications &&
          notifications?.length > 0 &&
          notifications.map((data) => (
            <CardNotifications
              key={data.notification_id}
              notificationId={data.notification_id}
              notification={data}
            />
          ))}
      </sc.StyledNotificationsContainer>
      {isLoading && <Loading />}
      {hasItems ? (
        <View ref={observerTarget}>
          <TextFormat>{t("main.loadingMessages.loadMore")}</TextFormat>
        </View>
      ) : (
        <TextFormat>{t("profile.noMoreNotifications")}</TextFormat>
      )}
    </sc.StyledTabContainer>
  );
};
