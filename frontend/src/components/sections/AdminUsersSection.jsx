import { useEffect, useState } from "react";

export default function AdminUsersSection() {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");

    const token = localStorage.getItem("token");


    const toggleBanUser = async (user) => {
        const url = user.banned
            ? `http://localhost:3000/admin/user/${user.id}/unban`
            : `http://localhost:3000/admin/user/${user.id}/ban`;

        await fetch(url, {
            method: "PUT",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        fetchUsers();
    };
    const fetchUsers = async () => {
        const res = await fetch(
            `http://localhost:3000/admin/users?search=${search}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        const data = await res.json();
        setUsers(data);
    };

    useEffect(() => {
        fetchUsers();
    }, [search]);

    const banUser = async (id) => {
        await fetch(`http://localhost:3000/admin/user/${id}/ban`, {
            method: "PUT",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        fetchUsers();
    };

    return (
        <section className="bg-gray-800 p-6 rounded-xl border border-gray-700">
            <h2 className="text-xl font-bold mb-4">
                Gestion des utilisateurs
            </h2>

            <input
                type="text"
                placeholder="Rechercher..."
                className="mb-4 p-2 rounded bg-gray-700"
                onChange={(e) => setSearch(e.target.value)}
            />

            <table className="w-full text-left">
                <thead>
                    <tr>
                        <th>Email</th>
                        <th>Nom</th>
                        <th>Rôle</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td>{user.email}</td>
                            <td>{user.name} {user.surname}</td>
                            <td>{user.roles}</td>
                            <td>
                                <button
                                    onClick={() => toggleBanUser(user)}
                                    className={user.banned ? "text-green-400" : "text-red-400"}
                                >
                                    {user.banned ? "Débannir" : "Bannir"}
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    );
}