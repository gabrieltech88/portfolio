import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { LuArrowUpRight } from "react-icons/lu";
import styles from "./ActionLink.module.css";

interface ActionLinkProps extends ComponentPropsWithoutRef<"a"> {
    href: string;
    variant?: "primary" | "secondary" | "ghost";
    icon?: ReactNode;
    iconStyle?: "plain" | "circle";
}

export default function ActionLink({
    children,
    className,
    variant = "secondary",
    icon = <LuArrowUpRight />,
    iconStyle = "plain",
    ...props
}: ActionLinkProps) {
    return (
        <a {...props} className={[styles.link, styles[variant], className].filter(Boolean).join(" ")} data-icon-style={iconStyle}>
            <span>{children}</span>
            {icon && <span className={styles.icon} aria-hidden="true">{icon}</span>}
        </a>
    );
}
