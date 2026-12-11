export function Specialties() {
  return (
    <div>
      <div className="flex justify-between bg-white p-4 rounded-2xl">
        <div className="flex flex-col items-center gap-2">
          <img src="/images/heart.png" alt="Heart" className="w-12 h-12" />
          <p className="text-sm text-center">Heart<br />Doctor</p>
        </div>
        <div className="flex flex-col items-center gap-2">
          <img src="/images/brain.png" alt="Brain" className="w-12 h-12" />
          <p className="text-sm text-center">Brain<br />Doctor</p>
        </div>
        <div className="flex flex-col items-center gap-2">
          <img src="/images/kidney.png" alt="Kidney" className="w-12 h-12" />
          <p className="text-sm text-center">Kidney<br />Doctor</p>
        </div>
        <div className="flex flex-col items-center gap-2">
          <img src="/images/stomach.png" alt="Stomach" className="w-12 h-12" />
          <p className="text-sm text-center">Stomach<br />Doctor</p>
        </div>
      </div>
    </div>
  );
}
