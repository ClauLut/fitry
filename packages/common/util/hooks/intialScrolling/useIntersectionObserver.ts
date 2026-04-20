import * as React from "react";

export const useIntersectionObserver = (observerTarget: React.RefObject<any>, callFunction: () => {}) => {

    React.useEffect(() => {
        const observer = new IntersectionObserver(
            entries => {
                if (entries[0].isIntersecting) {
                    callFunction();
                }
            },
            { threshold: 0.5, root: null, rootMargin: "0px" }
        );

        if (observerTarget.current) {
            observer.observe(observerTarget.current);
        }

        return () => {
            if (observerTarget.current) {
                observer.unobserve(observerTarget.current);
            }
        };
    }, [observerTarget.current, callFunction]);
}