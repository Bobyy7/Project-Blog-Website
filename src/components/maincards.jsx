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
    <div className="px-4">
      <div className="w-full">
        <img className="w-full h-full object-cover" src={props.image} alt="" />
      </div>

      <div className="flex flex-col mt-10 pb-16">
        <div className="flex items-center gap-2 text-[11px] font-semibold text-[#444748]">
          {props.topic}
          <p>·</p>
          {props.time}
        </div>

        <div>
          <h3 className="font-medium text-[22px] text-[#1c1c17]">
            {props.title}
          </h3>
        </div>

        <div>
          <p className="font-normal text-[14px] text-[#444748]">{props.desc}</p>
        </div>

        <div className="text-[11px] font-semibold text-[#444748]">
          <p>{props.by}</p>
        </div>
      </div>
    </div>
  );
};
