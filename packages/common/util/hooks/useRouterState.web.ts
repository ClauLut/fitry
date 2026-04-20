import { useLocation } from "react-router-dom";


export const useRouterState = () => {
    const { state } = useLocation();
    return state;
}