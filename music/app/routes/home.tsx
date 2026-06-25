import type { Route } from "./+types/home";

export function meta(_: Route.MetaArgs) {
  return [
    { title: "Music" },
    { name: "description", content: "The music micro frontend" },
  ];
}

export default function Home() {
  return (
    <main>
      <h1>Hello World — Music</h1>
    </main>
  );
}
