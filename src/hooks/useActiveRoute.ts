import { useMatchRoute } from "@tanstack/react-router";

export function useActiveRoute(links: string[], fuzzy = true) {
    const matchRoute = useMatchRoute();

    return links.find((to) => matchRoute({ to, fuzzy }));
}
