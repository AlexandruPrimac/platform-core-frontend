import {useEffect, useRef, useState} from "react";

/**
 * Triggers animation when element scrolls into viewport
 */
export function useScrollAnimation(options = {}) {
    const ref = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (!ref.current) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            {
                threshold: 0,
                rootMargin: "0px",
                ...options,
            }
        );

        observer.observe(ref.current);

        return () => observer.disconnect();
    }, [options]);

    return {ref, isVisible};
}