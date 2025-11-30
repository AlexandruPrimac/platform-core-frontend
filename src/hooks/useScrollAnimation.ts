import {useEffect, useRef, useState} from "react";

export function useScrollAnimation(options = {}) {
    const ref = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (!ref.current) return; // Wait until element is actually in DOM

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            {
                threshold: 0,      // detect even 1px of visibility
                rootMargin: "0px", // no shrinking viewport
                ...options,
            }
        );

        observer.observe(ref.current);

        return () => observer.disconnect();
    }, [options]);

    return {ref, isVisible};
}
