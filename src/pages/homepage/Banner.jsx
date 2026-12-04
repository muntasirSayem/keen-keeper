function Banner() {
  return (
    <div className="max-w-278 flex flex-col items-center text-center mx-auto px-4">
      <h1 className="text-[#1F2937] text-3xl sm:text-5xl font-bold mb-4">
        Friends to keep close in your life
      </h1>

      <p className="text-[#64748B] text-xs sm:text-[1rem] mb-8">
        Your personal shelf of meaningful connections. Browse, tend, and nurture
        the relationships that matter most.
      </p>

      <button className="bg-[#244D3F] hover:bg-[#1e4135] text-white text-xs sm:text-[1rem] font-semibold px-2 sm:px-4 py-1 sm:py-3 rounded transition duration-200 active:scale-95 cursor-pointer">
        <span className="text-sm">+</span> Add a Friend
      </button>
    </div>
  );
}

export default Banner;
