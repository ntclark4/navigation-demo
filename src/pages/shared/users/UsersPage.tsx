import { Link } from "@tanstack/react-router";

interface Props {}

export function UsersPage({}: Props) {
    return (
        <>
            <h1>Users</h1>
            <Link to={"new" as string}>Create User</Link>
        </>
    );
}
