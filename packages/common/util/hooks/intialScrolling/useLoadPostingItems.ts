import * as React from "react";
import { useClient } from "react-supabase";
import { AggregatedPostingReceiverPostingType } from "../../../database/DataTypes";

export type PostingIdType = {
  id: number;
  isGymGroup: boolean;
  gymgroupId?: number;

};

const sortByCreatedAt = (a: AggregatedPostingReceiverPostingType,b: AggregatedPostingReceiverPostingType) => {
  if(a.created_at && b.created_at) {
    if(new Date(a.created_at[0]) > new Date(b.created_at[0])) {
      return -1;
    } else {
      return 1;
    }
  } else {
    return 1;
  }
};

const usePostingLoader = () => {
  const client = useClient();

  async function fetchPostingReceiversAggregated(userId: string | undefined, gymGroupIds: Array<number> | undefined,startCursor?: number, endCursor?: number, privateProfileFitFriendPosts?: boolean, privateProfileGymGroupPosts?: boolean) { 
    const orFilter =  gymGroupIds && gymGroupIds.length > 0 ? `receiver_gymgroup_ids.cs.{${gymGroupIds}}` : undefined
    const userIdFilter = userId ? `receiver_fitfriend_ids.cs.{${[userId]}},creator_id.cs.{${[userId]}}` : undefined;
    if(privateProfileFitFriendPosts && userId) {
      if(startCursor != undefined && endCursor != undefined) {
        return await client
          .from("aggregated_posting_receiver_postings")
          .select("*")
          .or(
            `creator_id.cs.{${[userId]}}`
          )
          .order("created_at", {ascending: false})
          .range(startCursor,endCursor)
      } else {
        return await client
        .from("aggregated_posting_receiver_postings")
        .select("*")
        .or(`creator_id.cs.{${[userId]}}`)
      }
    } else if(privateProfileGymGroupPosts && gymGroupIds){
      if(startCursor != undefined && endCursor != undefined) {
        return await client
          .from("aggregated_posting_receiver_postings")
          .select("*")
          .or(
            `receiver_gymgroup_ids.cs.{${[gymGroupIds]}}`
          )
          .order("created_at", {ascending: false})
          .range(startCursor,endCursor)
      } else {
        return await client
        .from("aggregated_posting_receiver_postings")
        .select("*")
        .or(`receiver_gymgroup_ids.cs.{${[gymGroupIds]}}`)
      }
    } else if(startCursor != undefined && endCursor != undefined) {
      return await client
        .from("aggregated_posting_receiver_postings")
        .select("*")
        .or(
          `${userIdFilter != undefined ? userIdFilter : ""}${userIdFilter ? `${orFilter ? `,${orFilter}` : ""}` : `${orFilter ? orFilter : ""}`}`
        )
        .contains("hide_in_gymgroup", [false])
        .order("created_at", {ascending: false})
        .range(startCursor,endCursor)
    } else {
      return await client
      .from("aggregated_posting_receiver_postings")
      .select("*")
      .or(
        `${userIdFilter != undefined ? userIdFilter : ""}${userIdFilter ? `${orFilter ? `,${orFilter}` : ""}` : `${orFilter ? orFilter : ""}`}`
      )
      .contains("hide_in_gymgroup", [false])
    }
  }

  return {fetchPostingReceiversAggregated}
}


type removeAction = {
  action: "remove";
  content: number;
};

type addAction = {
  action: "add";
  content: AggregatedPostingReceiverPostingType;
};

type updateAction = {
  action: "update";
  content: {
    id: number,
    updatedItem: AggregatedPostingReceiverPostingType
  }
};

export const useLoadPostingItems = (userId: string | undefined, gymGroupIds: Array<number> | undefined, countItems: number, privateProfileFitFriendPosts?: boolean, privateProfileGymGroupPosts?: boolean) => {
  const [isLoading, setIsLoading] = React.useState(false);
  const [hasItems, setHasItems] = React.useState<boolean>(true)
  const [items, setItems] = React.useReducer<
  React.Reducer<AggregatedPostingReceiverPostingType[], removeAction | addAction | updateAction>
  >((prevState, action) => {
    if (action.action === "add") {
      const newFiltered = [...prevState].filter((item) => item.posting_id !== action.content.posting_id).sort(sortByCreatedAt)
      return [...newFiltered, action.content];
    } else if (action.action === "remove") {
      return [...prevState].filter((item) => item.posting_id !== action.content);
    } else if (action.action === "update") {
      const newFiltered = [...prevState].filter((item) => item.posting_id !== action.content.id);
      return [...newFiltered, action.content.updatedItem].sort(sortByCreatedAt);
    }
  return prevState;
}, []);

  const [error, setError] = React.useState<null | unknown>();
  const {fetchPostingReceiversAggregated} = usePostingLoader();

  const fetchData = async (cursor?: number, endCursor?: number) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetchPostingReceiversAggregated(userId, gymGroupIds, cursor ?? items.length, endCursor ?? items.length + countItems, privateProfileFitFriendPosts, privateProfileGymGroupPosts)
      if(response.data && response.data.length > 0) {
        response.data.forEach((item: AggregatedPostingReceiverPostingType) => {
          setItems({action: "add", content: item});
        })
      } else {
        setHasItems(false);
      }
    } catch (error) {
      setError(error);
    } finally {
      setIsLoading(false);
    }
  };


  return { isLoading, items, error, fetchData, hasItems,setItems };
}

