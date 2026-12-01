export const MainFooter = () => {
  return (
    <div className="flex flex-col items-center px-76">
      <p className="font-semibold text-[11px] text-[#444748]">CORRESPONDENCE</p>
      <h3 className="font-medium text-[28px] text-[#1c1c17] ">
        The Reading Dispatch
      </h3>
      <p className="font-normal text-[14px] text-[#444748]">
        Receive selected unreleased essays, curatorial bibliographies, and
        typography notes directly into your mailbox.
      </p>
      <div className="flex gap-3">
        <input
          className="px-4 border-b-2 py-3 w-70.75 text-[14px] font-normal text-[#747878]"
          type="text"
          placeholder="Enter your email address"
        />
        <button className="px-6 border-2">
          <p className="text-[11px] font-semibold text-[#1c1c17]">SUBSCRIBE</p>
        </button>
      </div>
      <p className="text-[#444748] font-semibold text-[11px]">
        DISPATCHED FORTNIGHTLY. NO SPAM, EVER.
      </p>
    </div>
  );
};
