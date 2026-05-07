import NavigationBar from "@/components/NavigationBar"
import HeroCard from "@/components/HeroCard"

export default function Home() {
  return <div className="w-full py-2 flex flex-col gap-y-10 px-5 h-screen bg-black">
    <NavigationBar />

    {/* add animation parlax */}
    <HeroCard />

  </div>
}
