export default function BookingForm() {
  return (
    <div className="w-full sm:w-[360px] bg-white rounded-2xl shadow-md p-4 sm:p-6">
      
      <div className="flex items-center gap-3 mb-4">
        <span className="w-1 h-6 bg-[#1bbc9b] rounded"></span>
        <h2 className="text-lg sm:text-xl font-semibold">Booking Form</h2>
      </div>

      <div className="border-b pb-4 mb-4">
        <p className="text-gray-500 text-sm">Price</p>
        <div className="flex justify-between items-center">
          <p className="font-semibold text-sm sm:text-base">From</p>
          <p className="text-lg sm:text-xl font-bold">$570.00</p>
        </div>
      </div>

      <div className="border-b pb-4">
        <p className="font-semibold text-sm sm:text-base">Date</p>
        <p className="text-gray-500 text-xs sm:text-sm">16 - Jun - 2024</p>
      </div>

      <div className="border-b pb-4 mb-4 flex justify-between items-center">
        <div>
          <p className="font-semibold text-sm sm:text-base">Adults</p>
          <p className="text-gray-500 text-xs sm:text-sm">Over 18 ( $490 )</p>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <button className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gray-700 text-white text-base sm:text-lg">−</button>
          <span className="font-semibold text-sm sm:text-base">1</span>
          <button className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gray-700 text-white text-base sm:text-lg">+</button>
        </div>
      </div>

      <div className="border-b pb-4 mb-4 flex justify-between items-center">
        <div>
          <p className="font-semibold text-sm sm:text-base">Children</p>
          <p className="text-gray-500 text-xs sm:text-sm">Under 18 ($200)</p>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <button className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gray-700 text-white text-base sm:text-lg">−</button>
          <span className="font-semibold text-sm sm:text-base">1</span>
          <button className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gray-700 text-white text-base sm:text-lg">+</button>
        </div>
      </div>

      <div className="mb-6">
        <p className="font-semibold mb-2 text-sm sm:text-base">Extra Services</p>
        <p className="text-gray-500 text-xs sm:text-sm mb-3">
          Add extra services on your reservation
        </p>

        <div className="flex items-center gap-3 mb-2 text-sm sm:text-base">
          <input type="checkbox" className="w-4 h-4 accent-[#1bbc9b]" />
          <span>Health Insurance ( $220 )</span>
        </div>

        <div className="flex items-center gap-3 text-sm sm:text-base">
          <input type="checkbox" className="w-4 h-4 accent-[#1bbc9b]" />
          <span>Medical Insurance ( $45 )</span>
        </div>
      </div>

      <button className="w-full py-2 sm:py-3 rounded-full bg-[#1bbc9b] text-white font-semibold text-base sm:text-lg hover:bg-black transition">
        Booking Now For $189
      </button>
    </div>
  );
}