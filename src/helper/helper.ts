interface Nav {
    id: number
    path: string
    name: string
}

export const navLink: Nav[] = [
    { id: 1, path: "/", name: "Counter" },
    { id: 2, path: "/user", name: "User" }
]