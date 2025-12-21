import {motion} from "framer-motion";
import type {ReactNode} from "react";

type PageWrapperProps = {
    children: ReactNode;
};

export function PageWrapper({children}: PageWrapperProps) {
    return (
        <motion.div
            initial={{opacity: 0, x: 50}}
            animate={{opacity: 1, x: 0}}
            exit={{opacity: 0, x: -50}}
            transition={{duration: 0.3}}
        >
            {children}
        </motion.div>
    );
}
