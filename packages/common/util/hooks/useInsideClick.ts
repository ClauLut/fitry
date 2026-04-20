import * as React from "react"

//used to handle click on all refs that are inside of one ref component and call function in params

export const useInsideClick = (ref: React.RefObject<any>, callFunction: () => void, exceptionRefs?: Array<React.RefObject<any>>, customCheck?: (target: EventTarget | null) => boolean) => {
    React.useEffect(() => {
        const handleClickInside = (event: MouseEvent) => {
            if(ref.current && ref.current.contains(event.target)) {
                if(customCheck){
                    if(customCheck(event.target)){
                        callFunction();
                    }                    
                }
                else if(exceptionRefs && !exceptionRefs.find((currentRef) => currentRef.current.contains(event?.target) || event?.target == currentRef.current)) {
                    callFunction();
                } else if(!exceptionRefs){
                    callFunction();
                }
            } 
        }

        document.addEventListener("mousedown", handleClickInside);
        return () => {
            document.removeEventListener("mousedown", handleClickInside);
        }
    }, [ref, callFunction, exceptionRefs])

}

