
import {client} from "@repo/db/client"



export default async function Home() {

  const user =await client.user.findFirst();
  return (
    <div>
      <h1>name:</h1>
      <span>{user?.name}</span>
      <h1>password:</h1>
      <span>{user?.password}</span>
    </div>
  )
}
