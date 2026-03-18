export default function BookingForm() {
  return (
    <div className="w-[360px] bg-white rounded-2xl shadow-md p-6">
      
      
      <div className="flex items-center gap-3 mb-4">
        <span className="w-1 h-6 bg-[#1bbc9b] rounded"></span>
        <h2 className="text-xl font-semibold">Booking Form</h2>
      </div>

    
      <div className="border-b pb-4 mb-4">
        <p className="text-gray-500 text-sm">Price</p>
        <div className="flex justify-between items-center">
          <p className="font-semibold">From</p>
          <p className="text-xl font-bold">$570.00</p>
        </div>
      </div>

      
      <div className="border-b pb-4 ">
        <p className="font-semibold">Date</p>
        <p className="text-gray-500 text-sm">16 - Jun - 2024</p>
      </div>

      
      <div className="border-b pb-4 mb-4 flex justify-between items-center">
        <div>
          <p className="font-semibold">Adults</p>
          <p className="text-gray-500 text-sm">Over 18 ( $490 )</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="w-8 h-8 rounded-full bg-gray-700 text-white text-lg">−</button>
          <span className="font-semibold">1</span>
          <button className="w-8 h-8 rounded-full bg-gray-700 text-white text-lg">+</button>
        </div>
      </div>

      
      <div className="border-b pb-4 mb-4 flex justify-between items-center">
        <div>
          <p className="font-semibold">Children</p>
          <p className="text-gray-500 text-sm">Under 18 ($200)</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="w-8 h-8 rounded-full bg-gray-700 text-white text-lg">−</button>
          <span className="font-semibold">1</span>
          <button className="w-8 h-8 rounded-full bg-gray-700 text-white text-lg">+</button>
        </div>
      </div>

    
      <div className="mb-6">
        <p className="font-semibold mb-2">Extra Services</p>
        <p className="text-gray-500 text-sm mb-3">
          Add extra services on your reservation
        </p>

        <div className="flex items-center gap-3 mb-2">
          <input type="checkbox" className="w-4 h-4 accent-[#1bbc9b]" />
          <span>Health Insurance ( $220 )</span>
        </div>

        <div className="flex items-center gap-3">
          <input type="checkbox" className="w-4 h-4 accent-[#1bbc9b]" />
          <span>Medical Insurance ( $45 )</span>
        </div>
      </div>

      
      <button className="w-full py-3 rounded-full bg-[#1bbc9b] text-white font-semibold text-lg hover:bg-black transition">
        Booking Now For $189
      </button>
    </div>
  );
}
