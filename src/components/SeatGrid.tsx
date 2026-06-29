interface SeatGridProps {
  rows: number;
  cols: number;
  bookedSeats: string[];
  selectedSeats: string[];
  onSeatClick: (seatId: string) => void;
}

export const SeatGrid = ({ rows, cols, bookedSeats, selectedSeats, onSeatClick }: SeatGridProps) => {
  return (
    <div className="flex flex-col items-center p-4 overflow-x-auto w-full">
      <div className="w-full max-w-2xl bg-slate-800 rounded-t-3xl h-12 mb-10 flex items-center justify-center border-b-4 border-primary/50 shadow-[0_10px_20px_-10px_rgba(16,185,129,0.5)]">
        <span className="text-slate-400 font-medium uppercase tracking-widest text-sm">Экран / Экран</span>
      </div>

      <div className="flex flex-col gap-3">
        {Array.from({ length: rows }).map((_, rowIndex) => (
          <div key={`row-${rowIndex}`} className="flex gap-2 justify-center items-center">
            <span className="text-slate-500 w-6 text-right text-xs font-mono">{rowIndex + 1}</span>
            {Array.from({ length: cols }).map((_, colIndex) => {
              const seatId = `${rowIndex}-${colIndex}`;
              const isBooked = bookedSeats.includes(seatId);
              const isSelected = selectedSeats.includes(seatId);

              let seatClass = "w-8 h-8 rounded-t-lg rounded-b-sm cursor-pointer transition-all duration-200 flex items-center justify-center text-xs ";

              if (isBooked) {
                seatClass += "bg-slate-700 text-slate-500 cursor-not-allowed opacity-50";
              } else if (isSelected) {
                seatClass += "bg-primary text-white scale-110 shadow-lg shadow-primary/40";
              } else {
                seatClass += "bg-slate-600 hover:bg-slate-500 text-slate-300";
              }

              return (
                <button
                  key={seatId}
                  className={seatClass}
                  disabled={isBooked}
                  onClick={() => onSeatClick(seatId)}
                  title={`Қатар ${rowIndex + 1}, Орын ${colIndex + 1}`}
                >
                  {colIndex + 1}
                </button>
              );
            })}
            <span className="text-slate-500 w-6 text-left text-xs font-mono">{rowIndex + 1}</span>
          </div>
        ))}
      </div>

      <div className="flex gap-6 mt-10 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-t bg-slate-600"></div>
          <span className="text-slate-400">Бос / Свободно</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-t bg-primary"></div>
          <span className="text-slate-400">Таңдалған / Выбрано</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-t bg-slate-700 opacity-50"></div>
          <span className="text-slate-400">Бос емес / Занято</span>
        </div>
      </div>
    </div>
  );
};