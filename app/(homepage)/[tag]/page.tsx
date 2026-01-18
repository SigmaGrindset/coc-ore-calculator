import Image from "next/image";
import { notFound } from "next/navigation";
import Dashboard from "@/app/ui/dashboard";

export default async function Home(props: { params: Promise<{ tag: string }> }) {
  const params = await props.params
  const tag = params.tag
  const res = await fetch(`https://api.clashofclans.com/v1/players/%23${tag}`, {
    headers: {
      "Authorization": `Bearer ${process.env.SUPERCELL_API_KEY}`
    }
  })
  const data = await res.json()
  if (!res.ok) {
    notFound()
  }

  return (
    <Dashboard data={data}></Dashboard>
  );
}
