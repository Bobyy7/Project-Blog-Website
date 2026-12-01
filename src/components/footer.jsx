export const FooterHeader = () => {
  return (
    <div className="bg-[#e6e7e8] mt-12 px-12 flex pt-12 pb-12 border-2">
      <div className="flex flex-col gap-2 max-w-94.5 m-auto">
        <h3 className="text-[#1c1c17] font-medium text-[22px]">
          The Monograph
        </h3>
        <p className="text-[#444748] font-normal text-[14px] ">
          An independent editorial quarterly exploring long-form architectural
          essays, continental criticism, and contemporary aesthetics.
        </p>
      </div>
      <div className="flex flex-col gap-2 max-w-94.5 m-auto ">
        <p className="font-semibold text-[11px] text-[#444748]">
          CURATED INQUIRIES
        </p>
        <div className="flex flex-wrap gap-1">
          <p className="border-0 bg-[#E6E2DB] rounded-2xl px-2 py-1 text-[#444748] font-semibold text-[11px]">
            Architectural Theory
          </p>
          <p className="border-0 bg-[#E6E2DB] rounded-2xl px-2 py-1 font-semibold text-[#444748] text-[11px]">
            Continental Philosophy
          </p>
          <p className="border-0 bg-[#E6E2DB] rounded-2xl px-2 py-1 font-semibold text-[#444748] text-[11px]">
            Print Culture
          </p>
          <p className="border-0 bg-[#E6E2DB] rounded-2xl px-2 py-1 font-semibold text-[#444748] text-[11px]">
            Typography
          </p>
          <p className="border-0 bg-[#E6E2DB] rounded-2xl px-2 py-1 font-semibold text-[#444748] text-[11px]">
            Spatial Poetics
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-2 max-w-94.5 m-auto">
        <p className="text-[#444748] font-semibold text-[11px]">
          THE READING DISPATCH
        </p>
        <p className="font-normal text-[14px] text-[#444748] ">
          Bi-weekly long-form selections and archival marginalia delivered to
          your inbox.
        </p>
        <div className="flex gap-1">
          <input
            className="border-[#444748] px-2 py-2.5 bg-white text-[#747878] w-67.5"
            type="text"
            placeholder="Your Email Address"
          />
          <button className="px-4 py-2 border-black bg-black">
            <p className="text-[#ffff] font-semibold text-[12px]">Subscribe</p>
          </button>
        </div>
      </div>
    </div>
  );
};
export const Footer = () => {
  return (
    <div className="bg-[#e6e7e8] p-12 flex justify-between">
      <div>
        <p className="text-[#444748] text-[11px] font-semibold">
          © 2025 The Monograph Publishing Group. All rights reserved.
        </p>
      </div>
      <div className="text-[#444748] text-[11px] font-semibold flex gap-4">
        <p>Colophon</p>
        <p>Index</p>
        <p>Syndication</p>
      </div>
    </div>
  );
};
