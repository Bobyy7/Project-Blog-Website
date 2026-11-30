export const Header = () => {
  return (
    <div className="flex justify-between px-[48px] py-[22px] items-center border-b-3 ">
      <div className="text-[26px] font-medium text-[#1C1C17]">
        <h1>The Monograph</h1>
      </div>
      <div className="flex gap-20 text-[16px] font-normal text-[#444748] ">
        <p className="border-b-2 ">ESSAYS</p>
        <p>ARCHIVE</p>
        <p>ABOUT</p>
        <p>NEWSLETTER</p>
        <p>SEARCH</p>
      </div>
      <div className="text-[16px] font-normal text-[#444748] ">
        <p>ACCOUNT</p>
      </div>
    </div>
  );
};
