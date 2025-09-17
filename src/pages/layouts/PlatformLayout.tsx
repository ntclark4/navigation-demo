import { Outlet } from "@tanstack/react-router";
import { AppNavigation } from "../../components/navigation/AppNavigation";
import style from "./AppLayout.module.css";

interface Props {}

export function PlatformLayout({}: Props) {
    return (
        <>
            <div className={style["app-layout"]}>
                <AppNavigation
                    tabs={[
                        {
                            name: "Accounts",
                            to: "/accounts",
                        },
                        {
                            name: "Users",
                            to: "/users",
                        },
                    ]}
                />
                <h4>Platform</h4>
                <Outlet />
            </div>
        </>
    );
}
