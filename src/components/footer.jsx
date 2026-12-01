export const FooterHeader = () => {
  return (
    <div className="mt-12 px-12 flex">
      <div>
        <h3>The Monograph</h3>
        <p>
          An independent editorial quarterly exploring long-form architectural
          essays, continental criticism, and contemporary aesthetics.
        </p>
      </div>
      <div className="flex flex-col">
        <p>CURATED INQUIRIES</p>
        <div>
          <p className="border-2 px-2 py-1">Architectural Theory</p>
          <p className="border-2 px-2 py-1">Continental Philosophy</p>
          <p className="border-2 px-2 py-1">Print Culture</p>
          <p className="border-2 px-2 py-1">Typography</p>
          <p className="border-2 px-2 py-1">Spatial Poetics</p>
        </div>
      </div>
      <div>
        <p>THE READING DISPATCH</p>
        <p>
          Bi-weekly long-form selections and archival marginalia delivered to
          your inbox.
        </p>
        <div className="flex gap-1">
          <input
            className="border-2 px-2 py-2.5"
            type="text"
            placeholder="Your Email Address"
          />
          <button className="px-4 py-2 border-2">
            <p>Subscribe</p>
          </button>
        </div>
      </div>
    </div>
  );
};
export const Footer = () => {
  return;
};
