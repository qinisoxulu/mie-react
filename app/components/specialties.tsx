export function Specialties() {
  return (
    <div>
      <div className="flex justify-between bg-white p-4 rounded-2xl">
        <div className="flex flex-col items-center gap-2">
          <div className="bg-blue-50 p-3 rounded-full">
            <span role="img" aria-label="Heart" className="block size-6 bg-blue-500 mask-[url(/icons/heart.png)] mask-contain" />
          </div>
          <p className="text-sm text-center">Heart<br />Doctor</p>
        </div>
        <div className="flex flex-col items-center gap-2">
          <div className="bg-orange-50 p-3 rounded-full">
            <span role="img" aria-label="Brain" className="block size-6 bg-orange-500 mask-[url(/icons/human-brain.png)] mask-contain" />
          </div>
          <p className="text-sm text-center">Brain<br />Doctor</p>
        </div>
        <div className="flex flex-col items-center gap-2">
          <div className="bg-purple-50 p-3 rounded-full">
            <span role="img" aria-label="Kidney" className="block size-6 bg-purple-500 mask-[url(/icons/kidney.png)] mask-contain" />
          </div>
          <p className="text-sm text-center">Kidney<br />Doctor</p>
        </div>
        <div className="flex flex-col items-center gap-2">
          <div className="bg-green-50 p-3 rounded-full">
            <span role="img" aria-label="Stomach" className="block size-6 bg-green-600 mask-[url(/icons/stomach.png)] mask-contain" />
          </div>
          <p className="text-sm text-center">Stomach<br />Doctor</p>
        </div>
      </div>
    </div>
  );
}
