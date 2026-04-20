import { Loading } from "@monorepo/common/components/base/loading/Loading";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import { Icon } from "@monorepo/common/components/essentials/icon/Icon";
import { View } from "@monorepo/common/components/essentials/view/View";
import { RouterContext } from "@monorepo/common/router/RouteContainer";
import { useNavigator } from "@monorepo/common/router/useNavigator";
import { Colors } from "@monorepo/common/util/Colors";
import { useIntersectionObserver } from "@monorepo/common/util/hooks/intialScrolling/useIntersectionObserver";
import { useLoadUserItems } from "@monorepo/common/util/hooks/intialScrolling/useLoadUsers";
import * as React from "react";
import { useTranslation } from "react-i18next";
import { Badge } from "../../base/badge/Badge";
import { UserOptionType } from "../../base/form/userSearchField/UserSearchField";
import * as sc from "./ConnectionSearch.sc";
import { ProfileImageOption } from "./ProfileImageOption";

export const UserSearch: React.FunctionComponent = () => {
  const { user } = React.useContext(RouterContext);
  const [searchInput, setSearchInput] = React.useState<string>("");
  const { t } = useTranslation();
  const navigator = useNavigator();
  const inputField = React.useRef(null);
  const observerTarget = React.useRef(null);
  const {
    isLoading,
    fetchData,
    items: users,
    error,
    hasItems,
    setItems,
  } = useLoadUserItems(user?.user_uid ?? "", 10, true);
  useIntersectionObserver(observerTarget, fetchData);

  React.useEffect(() => {
    fetchData(0, 10, "");
  }, []);

  React.useEffect(() => {
    fetchData(0, 10, "");
  }, []);

  const handleOptionClick = (option: UserOptionType) => {
    if (option.role != "gymgroup_owner") {
      if (option.username) {
        navigator.navigateWithUrlParams("PublicProfile", option.username, {
          id: option.username,
        });
      }
    } else {
      if (option.username) {
        navigator.navigateWithUrlParams(
          "PublicGymGroupProfile",
          option.username,
          { id: option.username }
        );
      }
    }
  };

  const handleSearch = () => {
    setItems({ action: "remove-all" });
    fetchData(0, 10, searchInput);
  };

  const handleClear = () => {
    setItems({ action: "remove-all" });
    fetchData(0, 10, "");
    setSearchInput("");
  };

  return (
    <sc.TabContainer>
      <sc.StyledTextFieldContainer>
        <sc.StyledTextField
          onChange={setSearchInput}
          value={searchInput}
          label={"search-for-other-user"}
          labelId={"search-for-other-user"}
          name={"search-for-other-user"}
          labelHidden
          theme="yellow"
          placeholder={
            t("community.searchForFitFriends") ?? "Search for FitFriends"
          }
        />
        {searchInput != "" && (
          <sc.StyledCloseButton
            icon="close"
            type="primary"
            size="sm"
            bgColor="Grey100"
            onClick={handleClear}
          />
        )}
        <sc.StyledSearchButton
          icon="searchWhite"
          type="primary"
          size="sm"
          bgColor="Yellow500"
          onClick={handleSearch}
        />
      </sc.StyledTextFieldContainer>
      {users && (
        <sc.StyledUsersContainer>
          {users.map((option, index) => {
            return (
              <sc.StyledOptionItem
                key={"option-" + index + option.username}
                onClick={() => handleOptionClick(option)}
              >
                <sc.StyledTextContainer>
                  <ProfileImageOption
                    profileImageUrl={option.profileImageUrl}
                    label={option.label}
                    role={option.role ?? "fitfriend"}
                  />

                  <TextFormat type={"smallRegular"}>{option.label}</TextFormat>

                  {option.username && option.role === "gymgroup_owner" ? (
                    <Badge text={`@${option.username}`} type={"yellow"}></Badge>
                  ) : (
                    option.username && (
                      <TextFormat
                        type={"fullName"}
                        customColor={Colors.GreenText}
                      >
                        @{option.username}
                      </TextFormat>
                    )
                  )}
                </sc.StyledTextContainer>
                <Icon type="chevronRightGrey200" size="xs" />
              </sc.StyledOptionItem>
            );
          })}
        </sc.StyledUsersContainer>
      )}
      {isLoading && <Loading />}
      {hasItems ? (
        <View ref={observerTarget}>
          <TextFormat>{t("main.loadingMessages.loadMore")}</TextFormat>
        </View>
      ) : (
        <sc.StyledNoMoreUsers>
          {t("community.noMoreUsers")}
        </sc.StyledNoMoreUsers>
      )}
    </sc.TabContainer>
  );
};
