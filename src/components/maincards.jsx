export const MainCardsHeader = () => {
  return (
    <div className="px-12 border-b-2 mt-16">
      <div className="flex justify-between pb-3.75 items-center">
        <p className="text-[#1c1c17] text-[22px] font-medium">
          Curated Monographs
        </p>
        <p className="text-[#444748] font-semibold text-[11px]">4 READINGS</p>
      </div>
    </div>
  );
};

export const MainCard = (props) => {
  return (
    <div className="flex flex-col mt-10 border-b-2 pb-16">
      <div>
        <img className="w-68 h-42.5" src="./card-1.jpg" alt="" />
      </div>

      <div className="flex flex-start gap-2 text-[11px] font-semibold text-[#444748]">
        <p>·</p>
        <p>5 MIN</p>
      </div>

      <div>
        <h3 className="font-medium text-[22px] text-[#1c1c17]">
          On Deliberate Slowness in Modern Craftsmanship
        </h3>
      </div>

      <div>
        <p className="font-normal text-[14px] text-[#444748]">
          Why the refusal to accelerate manual precision yields objects that age
          with…
        </p>
      </div>

      <div className="text-[11px] font-semibold text-[#444748]">
        <p>ELENA ROSTOVA</p>
      </div>
    </div>
  );
};
