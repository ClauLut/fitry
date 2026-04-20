import { useClient } from "react-supabase";


export const useProfileDatabase = () => {
    const client = useClient();

    async function fetchProfileImage(filepath: string) {
        const { data, error } = await client.storage
            .from("profileimages")
            .download(filepath);
        return { data, error };
    }

    async function fetchUserData(userId: string) {
        const { data, error } = await client
            .from("user")
            .select("*")
            .eq("user_uid", userId);
        return { data, error };
    }

    async function fetchUserSettingData(userId: string) {
        const { data, error } = await client
            .from("user_setting")
            .select("*")
            .eq("user_uid", userId);
        return { data, error };
    }

    async function fetchTagOptions() {
        const { data, error } = await client
            .from("tag_options").select("*");
        return { data, error };
    }

    async function fetchUserTags(userId: string) {
        const { data, error } = await client
            .from("tag_name_user")
            .select("*")
            .eq("user_id", userId);
        return { data, error };
    }

    async function fetchUserNames() {
        const { data, error } = await client
            .from("user")
            .select("username");
        return { data, error };
    }

    async function fetchConnections(userId: string) {
        const { data, error } = await client 
            .from("friend_request")
            .select("*")
            .or(
                `requested_user_id.eq.${userId}, received_user_id.eq.${userId}`
            )
            .eq("status_id", 2);
        return { data, error };
    }

    return {fetchProfileImage, fetchUserData, fetchUserSettingData, fetchTagOptions, fetchUserTags, fetchUserNames, fetchConnections};
}