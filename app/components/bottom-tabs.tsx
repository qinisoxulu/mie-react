export function BottomTabs() {
  return (
    <nav className="fixed inset-x-4 bottom-4 flex justify-between bg-white rounded-full p-2">
      <button className="flex flex-col items-center px-4 text-blue-500">
        <span className="size-5 bg-blue-500 mask-[url(/icons/home.png)] mask-contain" />
        <span className="text-xs">Home</span>
      </button>
    </nav>
  );
}