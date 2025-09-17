import { Link } from "@tanstack/react-router";

interface Props {}

export function AccountsPage({}: Props) {
    return (
        <>
            <h1>Accounts</h1>
            <Link to="/accounts/new">Create account</Link>
            <br />
            <Link to="/users/new">Create user</Link>
        </>
    );
}
