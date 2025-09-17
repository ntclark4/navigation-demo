import {
    createRootRoute,
    createRoute,
    Outlet
} from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import { PlatformLayout } from "../pages/layouts/PlatformLayout";
import { AccountSettingsPage } from "../pages/platform/accounts/AccountSettingsPage";
import { AccountsPage } from "../pages/platform/accounts/AccountsPage";
import { NewAccountPage } from "../pages/platform/accounts/NewAccountPage";
import { createManageUserRouteTree } from "./shared/manageUserRouteTree";

const rootRoute = createRootRoute({
    component: () => (
        <>
            <TanStackRouterDevtools />
            <Outlet></Outlet>
        </>
    ),
});

const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/",
    component: function Index() {
        console.log("Redirect to first available page");
        return <div>Platform Index</div>;
    },
});

const navigationLayoutRoute = createRoute({
    getParentRoute: () => rootRoute,
    id: "platformNavigationLayout",
    component: PlatformLayout,
});

const accountsRoute = createRoute({
    getParentRoute: () => navigationLayoutRoute,
    path: "accounts",
    component: AccountsPage,
});

const newAccountRoute = createRoute({
    getParentRoute: () => navigationLayoutRoute,
    path: "accounts/new",
    component: NewAccountPage,
});

const accountSettingsRoute = createRoute({
    getParentRoute: () => navigationLayoutRoute,
    path: "accounts/$accountId/settings",
    component: AccountSettingsPage,
});

export const platformRouteTree = rootRoute.addChildren([
    indexRoute,
    navigationLayoutRoute.addChildren([
        ...createManageUserRouteTree(navigationLayoutRoute, ""),
        accountsRoute,
        newAccountRoute,
        accountSettingsRoute,
    ]),
]);
