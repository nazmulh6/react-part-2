import { use } from "react"

export default function Users({fetchUsers}){
const users = use(fetchUsers);

console.log(users)

    return (
        <div className="universal">
            <h2>Users: {users.length} </h2>
        </div>
    )
}