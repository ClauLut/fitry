import * as React from "react"

//used to handle click on all refs outside of one ref component and call function in params

export const useOutsideClick = (ref: React.RefObject<any>, callFunction: Array<() => void>, exceptionRefs?: Array<React.RefObject<any>>) => {
    React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if(ref.current && !ref.current.contains(event.target)) {
                if(exceptionRefs && !exceptionRefs.find((currentRef) => currentRef.current.contains(event?.target) || event?.target == currentRef.current)) {
                    callFunction.forEach((currFunction) => currFunction());
                } else if(!exceptionRefs){
                    callFunction.forEach((currFunction) => currFunction());
                }
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        }
    }, [ref,exceptionRefs,callFunction])
}

