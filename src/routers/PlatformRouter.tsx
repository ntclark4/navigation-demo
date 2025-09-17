import { RouterProvider, createRouter } from "@tanstack/react-router";
import { TestLoading } from "../components/TestLoading";
import { platformRouteTree } from "../routes/platformRouteTree";

interface Props {}

export const router = createRouter({
    routeTree: platformRouteTree,
    disableGlobalCatchBoundary: true,
    defaultPendingComponent: () => <TestLoading />,
});

export function PlatformRouter({}: Props) {
    return <RouterProvider router={router} />;
}
