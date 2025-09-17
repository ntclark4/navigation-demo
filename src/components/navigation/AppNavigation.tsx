import { Tabs } from "@ark-ui/react";
import { Link } from "@tanstack/react-router";
import type { PropsWithChildren } from "react";
import type { AppNavigationLink } from "../../entities/app/AppNavigationLink";
import { useActiveRoute } from "../../hooks/useActiveRoute";
import styles from "./AppNavigation.module.css";

interface Props {
    tabs: AppNavigationLink[];
}

export function AppNavigation({ tabs }: PropsWithChildren<Props>) {
    const active = useActiveRoute(tabs.map((tab) => tab.to));

    return (
        <Tabs.Root
            orientation="vertical"
            value={active}
            className={styles["app-navigation"]}
        >
            <Tabs.List className={styles["tab-list"]}>
                {tabs.map((tab) => (
                    <Tabs.Trigger
                        asChild
                        value={tab.to}
                        key={tab.to}
                        className={styles["tab"]}
                    >
                        <Link to={tab.to} className={styles["tab"]}>
                            <label>{tab.name}</label>
                        </Link>
                    </Tabs.Trigger>
                ))}
                <Tabs.Indicator className={styles["tab-indicator"]} />
            </Tabs.List>
        </Tabs.Root>
    );
}
