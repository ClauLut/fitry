import { NavigationContext } from "@react-navigation/native";
import React from "react";


export const useRouterState = () => {
    const navigation = React.useContext(NavigationContext);
    const state = navigation?.getState();
    //TODO: implement getting the params
    return {state};
}