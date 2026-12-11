import Nav from "~/components/nav";
import type { Route } from "./+types/home";
import Search from "~/components/search";
import { ScheduleCard } from "~/components/schedule-card";
import { Specialties } from "~/components/specialties";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return (
    <main className="flex flex-col m-4 gap-6">
      <Nav />
      <div>
        <h1 className="text-3xl font-bold">Health solutions</h1>
        <h1 className="text-3xl font-bold">made simple</h1>
      </div>
      <Search />
      <ScheduleCard />
      <Specialties />
      <div className="flex justify-center gap-2 mt-3">
        <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
        <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
      </div>
    </main>
  )
}
