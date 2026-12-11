export function ScheduleCard() {
  return (
    <div className="bg-blue-500 text-white p-4 rounded-2xl">
      <div className="flex justify-between">
        <div className="flex items-center gap-3">
          <img src="/icons/elizabeth.webp" alt="Elizabeth Henry" className="w-12 h-12 bg-white rounded-full fill" />
          <div>
            <h3 className="font-bold">Elizabeth Henry</h3>
            <p className="text-sm">Nixon care hospital</p>
          </div>
        </div>
        <button className="w-10 h-10 bg-white rounded-full p-2">
          <span role="img" aria-label="Call" className="block size-full bg-blue-500 mask-[url(/icons/call.png)] mask-contain mask-no-repeat mask-center" />
        </button>
      </div>

      <div className="flex gap-6 mt-8 text-sm">
        <div className="flex items-center gap-2">
          <img src="/icons/calendar.svg" alt="Date" className="w-4 h-4 brightness-0 invert" />
          <p>Sunday, 12 June</p>
        </div>
        <div className="flex items-center gap-2">
          <img src="/icons/history.png" alt="Time" className="w-4 h-4 brightness-0 invert" />
          <p>10:00 to 13:00</p>
        </div>
      </div>
    </div>
  );
}
