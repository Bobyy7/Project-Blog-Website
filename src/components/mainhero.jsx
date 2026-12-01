export const MainHero = () => {
  return (
    <div className="mt-16 px-12 max-w-7xl m-auto flex gap-16">
      <div className="flex-col ">
        <div className="flex items-center gap-2">
          <p className="text-[#a04028] font-semibold text-[11px]">
            ARCHITECTURE & THOUGHT
          </p>
          <p className="text-[#444748] font-normal text-[16px]">-</p>
          <p className="text-[#444748] font-semibold text-[11px]">LEAD ESSAY</p>
        </div>
        <div className="mt-6">
          <h1 className="text-[#1c1c17] font-normal text-[56px]">
            The Quiet Architecture of Solitude: Designing Spaces for
            Contemplation
          </h1>
          <p className="text-[#444748] mt-6 pb-10">
            An exploration of how intentional silence, daylight, and unadorned
            surfaces shape our capacity for deep reflection in an increasingly
            noisy world.
          </p>
        </div>
        <div className="font-semibold text-[11px] border-t-2 ">
          <div className="flex justify-between mt-4">
            <p className="text-[#444748]">
              JULIAN VANCE · OCT 14, 2024 · 7 MIN READ
            </p>
            <p className="text-[#1c1c17] flex items-center">
              READ ESSAY
              <svg
                className="text-[#1C1C17]"
                xmlns="http://www.w3.org/2000/svg"
                width="10.6"
                height="10.6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-arrow-right preview-icon"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </p>
          </div>
        </div>
      </div>
      <div className="flex-col ">
        <div className="">
          <img
            className="w-full h-142.5 object-cover"
            src="./hero.jpg"
            alt=""
          />
          <p className="text-[#444748] font-semibold text-[11px] mt-3">
            Plate I. — Sanctuary of Saint-Pierre, Firminy.
          </p>
        </div>
      </div>
    </div>
  );
};
