import { NotificationType, UserType } from "../../../database/DataTypes";
import * as React from "react";
import { useClient } from "react-supabase";
import { OptionType } from "../../../components/essentials/select/SelectType";

type removeAction = {
    action: "remove";
    content: string;
};

type addAction = {
    action: "add";
    content: UserOptionType;
};

type removeAllAction = {
  action: "remove-all";
};


export type UserOptionType = {
    username?: string;
    profileImageUrl?: string;
    role?: string;
  } & OptionType;


const sortByName = (a: UserOptionType,b: UserOptionType) => {
    if(a.label && b.label) {
      if(a.label > b.label) {
        return -1;
      } else {
        return 1;
      }
    } else {
      return 1;
    }
  };

  const useUsersLoadingFunctions = () => {
    const client = useClient();

    async function getFitfriends(userId: string | undefined, startCursor?: number, endCursor?: number, searchString?: string) {
        if(startCursor != undefined && endCursor != undefined) {
          if(searchString) {
            const result = await 
              client.from("user")
                    .select("*")
                    .eq("is_authenticated", true)
                    .neq("user_uid", userId)
                    .neq("role", "gymgroup_owner")
                    .or(`username.ilike.%${searchString}%,firstname.ilike.%${searchString}%,lastname.ilike.%${searchString}%`)
            return result;
          } else {
            const result = await client.from("user").select("*").neq("user_uid", userId).eq("is_authenticated", true).neq("role", "gymgroup_owner").range(startCursor, endCursor);
            return result;
          }
          
        } else {
          if(searchString) {
            const result = await client.from("user").select("*").neq("user_uid", userId).eq("is_authenticated", true).neq("role", "gymgroup_owner").or(`username.ilike.%${searchString}%,firstname.ilike.%${searchString}%,lastname.ilike.%${searchString}%`)
            return result;
          } else {
            const result = await client.from("user").select("*").neq("user_uid", userId).eq("is_authenticated", true).neq("role", "gymgroup_owner");
            return result;
          }
           
        }   
      }
    
      async function getGymGroups(userId: string | undefined, startCursor?: number, endCursor?: number, searchString?: string) {
        if(startCursor != undefined && endCursor != undefined) {
          if(searchString) {
            const result = await 
              client.from("user_gymgroup")
                    .select("*")
                    .eq("accepted", true)
                    .eq("is_authenticated", true)
                    .neq("user_uid", userId)
                    .or(`username.ilike.%${searchString}%,name.ilike.%${searchString}%`)
            return result;
          } else {
            const result = await 
              client.from("user_gymgroup")
                    .select("*")
                    .neq("user_uid", userId)
                    .eq("accepted", true)
                    .eq("is_authenticated", true)
                    .range(startCursor, endCursor);
            return result;
          }
          
        } else {
          if(searchString) {
            const result = await 
              client.from("user")
                    .select("*")
                    .neq("user_uid", userId)
                    .eq("is_authenticated", true)
                    .eq("accepted", true)
                    .or(`username.ilike.%${searchString}%,name.ilike.%${searchString}%`)
            return result;
          } else {
            const result = await 
              client.from("user")
                    .select("*")
                    .neq("user_uid", userId)
                    .eq("is_authenticated", true)
                    .eq("accepted", true);
            return result;
          }
           
        }   
      }

    async function fetchUsers(userId: string | undefined, isUserSearch?: boolean, startCursor?: number, endCursor?: number, searchString?: string) { 
        if(isUserSearch) {
            const users = await getFitfriends(userId, startCursor, endCursor,searchString);
            if (users.data) {
                let userOptions: Array<UserOptionType> = [];
                users.data?.forEach((currentUser: UserType) => {
                  userOptions.push({
                      label: `${currentUser.firstname} ${currentUser.lastname}`,
                      value: currentUser.user_uid,
                      username: currentUser.username,
                      profileImageUrl: currentUser.picture_url ?? undefined,
                      role: currentUser.role ?? undefined,
                  });
                });
                return userOptions;  
          } else {
              return []
          }
        } else {
          const gymgroups = await getGymGroups(userId, startCursor, endCursor, searchString);
          if (gymgroups.data) {
            let userOptions: Array<UserOptionType> = [];
            gymgroups.data?.forEach((currentUser: UserType) => {
              userOptions.push({
                  label: `${currentUser.username}`,
                  value: currentUser.user_uid,
                  username: currentUser.username,
                  profileImageUrl: currentUser.picture_url ?? undefined,
                  role: "gymgroup_owner",
              });
            });
            return userOptions;  
      } else {
          return []
      }
        }
        
    }


    return {fetchUsers}
}

  




export const useLoadUserItems = (userId: string | undefined, countItems: number, isUserSearch?: boolean) => {
    const [isLoading, setIsLoading] = React.useState(false);
    const [hasItems, setHasItems] = React.useState<boolean>(true)
    const [items, setItems] = React.useReducer<
    React.Reducer<UserOptionType[], removeAction | addAction | removeAllAction>
    >((prevState, action) => {
      if (action.action === "add") {
        const newFiltered = [...prevState].filter((item) => item.username !== action.content.username).sort(sortByName)
        return [...newFiltered, action.content];
      } else if (action.action === "remove") {
        return [...prevState].filter((item) => item.username !== action.content);
      } else if (action.action === "remove-all") {
        return []
      }
    return prevState;
  }, []);
  
    const [error, setError] = React.useState<null | unknown>();
    const {fetchUsers} = useUsersLoadingFunctions();
  
    const fetchData = async (cursor?: number, endCursor?: number, searchString?: string) => {
      setIsLoading(true);
      setError(null);
  
      try {
        const response = await fetchUsers(userId, isUserSearch, cursor ?? items.length, endCursor ?? items.length + countItems, searchString)
        if(response && response.length > 0) {
            if(!cursor && !endCursor &&  response.length < countItems) {
              setHasItems(false)
            }
          response.forEach((item: UserOptionType) => {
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