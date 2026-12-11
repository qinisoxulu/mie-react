import Nav from "~/components/nav";
import type { Route } from "./+types/home";
import Search from "~/components/search";
import { ScheduleCard } from "~/components/schedule-card";
import { Specialties } from "~/components/specialties";
import { BottomTabs } from "~/components/bottom-tabs";
import Title from "~/components/title";
import Hero from "~/components/hero";
import Toggle from "~/components/toggle";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return (
    <main className="flex flex-col m-4 gap-6 pb-20">
      <Nav />
      <Hero />
      <Search />
      <ScheduleCard />
      <Title />
      <Specialties />
      <Toggle />

    </main>
  )
}
