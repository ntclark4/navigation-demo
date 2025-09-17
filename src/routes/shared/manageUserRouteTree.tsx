import { createRoute, type AnyRoute } from "@tanstack/react-router";
import { NewUserPage } from "../../pages/shared/users/NewUserPage";
import { UsersPage } from "../../pages/shared/users/UsersPage";
import { UserSettingsPage } from "../../pages/shared/users/UsersSettingsPage";

export function createManageUserRouteTree<
    T extends AnyRoute,
    S extends string,
>(baseRoute: T, basePath: S) {
    const usersRoute = createRoute({
        getParentRoute: () => baseRoute,
        path: `${basePath}users`,
        component: () => <UsersPage />,
    });

    const newUserRoute = createRoute({
        getParentRoute: () => baseRoute,
        path: `${basePath}users/new`,
        component: NewUserPage,
    });

    const userSettingsRoute = createRoute({
        getParentRoute: () => baseRoute,
        path: `${basePath}users/$userId/settings`,
        component: UserSettingsPage,
    });

    return [usersRoute, newUserRoute, userSettingsRoute] as const;
}
