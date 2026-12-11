export default function Search() {
    return (
    <div className="flex items-center gap-2 rounded-2xl bg-white py-2 pr-2 pl-4">
      <img src="/icons/search.png" alt="Search" className="size-5 ml-2"/>
      <input type="search" placeholder="Health packages" className="flex-1 outline-none" />
      <div className="rounded bg-gray-100 px-4 py-2">
        <img src="/icons/filter.png" alt="Filter" className="size-6"/>
      </div>
    </div>
  );};4