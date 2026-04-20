import {
  PostingReceiverTypeInsert,
  UserType,
} from "@monorepo/common/database/DataTypes";
import { useClient } from "react-supabase";

export const useCommunityDatabase = (optional?: string) => {
  const client = useClient();

  async function addAllPostingReceivers(user1_id: string, user2_id: string) {
    const { data: postingReceiverRes, error: postingReceiverError } =
      await client
        .from("aggregated_posting_receiver_postings")
        .select("posting_id,creator_id")
        .or(`creator_id.cs.{${[user2_id]}},creator_id.cs.{${[user1_id]}}`);
    if (postingReceiverRes && postingReceiverRes.length > 0) {
      const newPostingReceivers: Array<PostingReceiverTypeInsert> = [];
      postingReceiverRes.forEach((item) => {
        let receiver = "";
        if (item.creator_id == user2_id) {
          receiver = user1_id;
        } else if (item.creator_id == user1_id) {
          receiver = user2_id;
        }
        if (receiver != "") {
          const newPostingReceiver: PostingReceiverTypeInsert = {
            posting_id: item.posting_id,
            receiver_fitfriend_id: receiver,
          };
          newPostingReceivers.push(newPostingReceiver);
        }
      });
      const insertRes = await client
        .from("posting_receiver")
        .insert(newPostingReceivers)
        .select("*");
      console.warn(insertRes, "inserted");
      return insertRes;
    } else {
      return postingReceiverError;
    }
  }

  async function getPostingTypeId(postingTypeName: string) {
    return await client
      .from("posting_type")
      .select("posting_type_id")
      .eq("posting_type_name", postingTypeName);
  }

  async function getPostingTypeName(postingTypeId: number) {
    return await client
      .from("posting_type")
      .select("posting_type_name")
      .eq("posting_type_id", postingTypeId);
  }

  async function getFriendConnections(currentUserId: string) {
    const result = await client
      .from("friend_request")
      .select("*")
      .or(
        `requested_user_id.eq.${currentUserId},received_user_id.eq.${currentUserId}`
      )
      .eq("status_id", 2);
    return result;
  }

  async function getGymGroupMembers(gymGroupId: number) {
    return await client
      .from("gymgroup_request")
      .select("*")
      .eq("status_id", 2)
      .eq("gymgroup_id", gymGroupId);
  }

  async function uploadPostingImage(filename: string, imageAsFile: File) {
    return await client.storage
      .from("postingImages")
      .upload(filename, imageAsFile, {
        cacheControl: "3600",
        upsert: false,
      });
  }

  const getGymGroups = async (userId: string) => {
    const { data, error } = await client
      .from("gymgroup_request")
      .select("*")
      .eq("user_id", userId)
      .eq("status_id", 2);
    if (data) {
      const gymGroupIds = data.map((request) => request.gymgroup_id).join(",");
      const { data: gymgroups, error: gymGroupsError } = await client
        .from("gymgroup")
        .select("name, id")
        .filter("id", "in", `(${gymGroupIds})`);
      return gymgroups ?? [];
    } else {
      return [];
    }
  };

  const fetchPostsWithReceivver = async () => {
    return await client.from("postings");
  };

  const fetchPostingsById = async (
    postingsIds: Array<number>,
    orderByColumnName?: string,
    ascending?: boolean
  ) => {
    if (orderByColumnName) {
      return await client
        .from("posting_receiver_posting")
        .select("*")
        .filter("posting_id", "in", `(${postingsIds})`)
        .order(orderByColumnName, { ascending: ascending ?? true });
    } else {
      return await client
        .from("posting_receiver_posting")
        .select("*")
        .filter("posting_id", "in", `(${postingsIds})`);
    }
  };

  const fetchPostingTableById = async (
    postingsIds: Array<number>,
    orderByColumnName?: string,
    ascending?: boolean
  ) => {
    if (orderByColumnName) {
      return await client
        .from("posting")
        .select("*")
        .filter("posting_id", "in", `(${postingsIds})`)
        .order(orderByColumnName, { ascending: ascending ?? true });
    } else {
      return await client
        .from("posting_receiver_posting")
        .select("*")
        .filter("posting_id", "in", `(${postingsIds})`);
    }
  };

  async function getGymGroupPostingIds(gymGroupId: number, hidePosts: boolean) {
    return await client
      .from("posting_receiver")
      .select("*")
      .eq("receiver_gymgroup_id", gymGroupId)
      .eq("hide_in_gymgroup", false);
  }

  async function getAllGymGroupPostingIds(
    gymGroupId: number,
    user_id: string | undefined
  ) {
    return await client
      .from("posting_receiver_posting")
      .select("*")
      .eq("receiver_gymgroup_id", gymGroupId);
    //.or(`receiver_gymgroup_id.eq.${gymGroupId},creator_id.eq.${user_id}`);
  }

  return {
    getPostingTypeId,
    getFriendConnections,
    uploadPostingImage,
    getGymGroups,
    fetchPostingsById,
    getPostingTypeName,
    getGymGroupMembers,
    getGymGroupPostingIds,
    getAllGymGroupPostingIds,
    fetchPostingTableById,
    addAllPostingReceivers,
  };
};
