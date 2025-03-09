import { redirect } from "next/navigation";

export default function Home() {
  redirect("/map");

  return (
    <div>
      <h1>Hello World</h1>
    </div>
  );
}
