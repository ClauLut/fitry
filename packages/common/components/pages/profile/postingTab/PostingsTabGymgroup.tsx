import { Loading } from "@monorepo/common/components/base/loading/Loading";
import { Post } from "@monorepo/common/components/base/post/Post";
import { View } from "@monorepo/common/components/essentials/view/View";
import { RouterContext } from "@monorepo/common/router/RouteContainer";
import { useIntersectionObserver } from "@monorepo/common/util/hooks/intialScrolling/useIntersectionObserver";
import { useLoadPostingItems } from "@monorepo/common/util/hooks/intialScrolling/useLoadPostingItems";
import * as React from "react";
import { useTranslation } from "react-i18next";
import { useClient } from "react-supabase";
import { TextFormat } from "../../../base/textFormat/TextFormat";
import * as sc from "./PostingsTab.sc";

type PostingTabGymgroupProps = {
  gymGroupId: number;
};

export const PostingTabGymgroup: React.FunctionComponent<
  PostingTabGymgroupProps
> = ({ gymGroupId }: PostingTabGymgroupProps) => {
  const client = useClient();
  const { user } = React.useContext(RouterContext);
  const { t } = useTranslation();
  const {
    isLoading,
    fetchData,
    items: postings,
    hasItems,
    setItems,
  } = useLoadPostingItems(undefined, [gymGroupId], 10, false, true);
  const observerTarget = React.useRef(null);
  useIntersectionObserver(observerTarget, fetchData);
  const actionButtonHide = t("profile.hidePost") ?? "Hide Post";
  const releaseHiddenPost =
    t("profile.releaseHiddenPost") ?? "Release post again";
  const deleteButton = t("main.elements.delete") ?? "Delete";

  React.useEffect(() => {
    fetchData();
  }, []);

  async function updateHidePost(posting_id: number | null) {
    const foundPost = postings.find((post) => post.posting_id === posting_id);
    const hide =
      foundPost?.hide_in_gymgroup && foundPost?.hide_in_gymgroup[0] == false
        ? true
        : false;
    if (posting_id && foundPost) {
      return await client
        .from("posting_receiver")
        .update({
          hide_in_gymgroup: hide,
        })
        .eq("posting_id", posting_id)
        .eq("receiver_gymgroup_id", gymGroupId)
        .select("*")
        .then((result) => {
          if (!result.error) {
            setItems({
              action: "update",
              content: {
                id: posting_id,
                updatedItem: { ...foundPost, hide_in_gymgroup: [hide] },
              },
            });
          }
        });
    }
  }

  function deletePosting(postingId: number) {
    client
      .from("posting")
      .delete()
      .eq("posting_id", postingId)
      .then(() => {
        setItems({ action: "remove", content: postingId });
      });
  }

  return (
    <>
      <sc.PostingsContainer>
        {postings && postings?.length > 0 ? (
          postings?.map((posting, index) => {
            return (
              <Post
                isOwnPost={
                  posting.creator_id && posting.creator_id[0] == user?.user_uid
                    ? true
                    : false
                }
                key={posting.posting_id}
                disabled={true}
                hide={
                  (posting.hide_in_gymgroup && posting.hide_in_gymgroup[0]) ||
                  false
                }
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
                actionMenu={
                  posting.creator_id && posting.creator_id[0] != user?.user_uid
                    ? [
                        {
                          label:
                            posting.hide_in_gymgroup &&
                            posting.hide_in_gymgroup[0] == false
                              ? actionButtonHide
                              : releaseHiddenPost,
                          onClick: () => updateHidePost(posting.posting_id),
                        },
                      ]
                    : [
                        {
                          label: deleteButton,
                          onClick: () => {
                            posting.posting_id &&
                              deletePosting(posting.posting_id);
                          },
                        },
                      ]
                }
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
    </>
  );
};
