import { Loading } from "@monorepo/common/components/base/loading/Loading";
import { Post } from "@monorepo/common/components/base/post/Post";
import { RouterContext } from "@monorepo/common/router/RouteContainer";
import { useIntersectionObserver } from "@monorepo/common/util/hooks/intialScrolling/useIntersectionObserver";
import { useLoadPostingItems } from "@monorepo/common/util/hooks/intialScrolling/useLoadPostingItems";
import { View } from "@monorepo/common/components/essentials/view/View";
import * as React from "react";
import { useTranslation } from "react-i18next";
import { useClient } from "react-supabase";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import * as sc from "./PostingsTab.sc";

export const PostingTab: React.FunctionComponent = () => {
  const client = useClient();
  const { user } = React.useContext(RouterContext);
  const { t } = useTranslation();

  const deleteButton = t("main.elements.delete") ?? "Delete";
  const {
    isLoading,
    fetchData,
    items: postings,
    hasItems,
    setItems,
  } = useLoadPostingItems(user?.user_uid, [], 10, true, false);
  const observerTarget = React.useRef(null);
  useIntersectionObserver(observerTarget, fetchData);

  function deletePosting(postingId: number) {
    client
      .from("posting")
      .delete()
      .eq("posting_id", postingId)
      .then(() => {
        setItems({ action: "remove", content: postingId });
      });
  }

  React.useEffect(() => {
    fetchData();
  }, []);

  return (
    <sc.Root>
      <sc.PostingsContainer>
        {postings && postings?.length > 0 ? (
          postings?.map((posting, index) => {
            return (
              <Post
                isOwnPost
                key={posting.posting_id}
                disabled={true}
                posting={{
                  posting_id: posting.posting_id ?? 0,
                  type_id:
                    posting.posting_type_id != null
                      ? posting.posting_type_id[0]
                      : 1,
                  timestamp: new Date(
                    posting.created_at ? posting.created_at[0] : ""
                  ),
                  creatorId: posting.creator_id ? posting.creator_id[0] : "",
                  title: posting.title ? posting.title[0] : "",
                  text: posting.text_content ? posting.text_content[0] : "",
                  image1: posting.image1_url
                    ? posting.image1_url[0]
                    : undefined,
                  image2: posting.image2_url
                    ? posting.image2_url[0]
                    : undefined,
                  applause: 0,
                }}
                editMode={true}
                gymGroupIds={
                  posting.receiver_gymgroup_ids &&
                  posting.receiver_gymgroup_ids?.length > 0
                    ? posting.receiver_gymgroup_ids
                    : undefined
                }
                actionMenu={[
                  {
                    label: deleteButton,
                    onClick: () => {
                      posting.posting_id && deletePosting(posting.posting_id);
                    },
                  },
                ]}
              />
            );
          })
        ) : (
          <TextFormat type="body1Light">{t("community.noPostsYet")}</TextFormat>
        )}
        {isLoading && <Loading />}
        {hasItems ? (
          <View ref={observerTarget}>
            <TextFormat>{t("main.loadingMessages.loadMore")}</TextFormat>
          </View>
        ) : (
          <TextFormat>{t("community.noMorePosts")}</TextFormat>
        )}
      </sc.PostingsContainer>
    </sc.Root>
  );
};
