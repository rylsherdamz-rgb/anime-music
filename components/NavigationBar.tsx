

export default function NavigationBar() {
  const category = ["Music", "Gallery", "Discover", "Rooms"]
  return <div className="rounded-2xl shadow-md shadow-blue-200 flex justify-between px-5 h-15 w-full bg-black border-b border-b-white">

    <div className="flex pt-5 ">
      {/* logo */}
      <p className="tracking-widest font-extrabold">
        Anime Music
      </p>
    </div>


    <div className="flex justify-between items-center gap-x-5">
      {/* list */}
      {/* add animation */}
      {category.map((item, index) => {
        return <div className=" text-white tracking-widest bg-black font-extrabold 
          decoration-2 cursor-pointer hover:underline
          decoration-transparent transition-all duration-500 ease-in-out
          " key={index}>{item}</div>
      })}
    </div>

  </div>
}
