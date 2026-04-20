import { NotificationType } from "../../../database/DataTypes";
import * as React from "react";
import { useClient } from "react-supabase";

type removeAction = {
    action: "remove";
    content: number;
};

type addAction = {
    action: "add";
    content: NotificationType;
};


const sortByCreatedAt = (a: NotificationType,b: NotificationType) => {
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
  


const useNotificationLoaderFunctions = () => {
    const client = useClient();

    async function fetchNotifications(userId: string | undefined, startCursor?: number, endCursor?: number) {  
        if(startCursor != undefined && endCursor != undefined) {
        return await client
            .from("notification")
            .select("*")
            .eq("receiver_user_id", userId)
            .order("created_at", { ascending: false })
            .range(startCursor,endCursor)
        } else {
        return await client
            .from("notification")
            .select("*")
            .eq("receiver_user_id", userId)
            .order("created_at", { ascending: false })
        }
    }


    return {fetchNotifications}
}


export const useLoadNotificationItems = (userId: string | undefined, countItems: number) => {
    const [isLoading, setIsLoading] = React.useState(false);
    const [hasItems, setHasItems] = React.useState<boolean>(true)
    const [items, setItems] = React.useReducer<
    React.Reducer<NotificationType[], removeAction | addAction>
    >((prevState, action) => {
      if (action.action === "add") {
        const newFiltered = [...prevState].filter((item) => item.notification_id !== action.content.notification_id).sort(sortByCreatedAt)
        return [...newFiltered, action.content];
      } else if (action.action === "remove") {
        return [...prevState].filter((item) => item.notification_id !== action.content);
      }
    return prevState;
  }, []);
  
    const [error, setError] = React.useState<null | unknown>();
    const {fetchNotifications} = useNotificationLoaderFunctions();
  
    const fetchData = async (cursor?: number, endCursor?: number) => {
      setIsLoading(true);
      setError(null);
  
      try {
        const response = await fetchNotifications(userId, cursor ?? items.length, endCursor ?? items.length + countItems)
        if(response.data && response.data.length > 0) {
          response.data.forEach((item: NotificationType) => {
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