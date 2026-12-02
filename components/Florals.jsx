// Fixed floral frame. The images live in /public/images and stay in place while the pages scroll.
export default function Florals() {
  return (
    <>
      <div className="bg" aria-hidden="true" />
      <div className="frame" aria-hidden="true">
        <img className="fl top l" src="/images/floral-top.svg" alt="" />
        <img className="fl top r" src="/images/floral-top.svg" alt="" />
        <img className="fl side l" src="/images/floral-side.svg" alt="" />
        <img className="fl side r" src="/images/floral-side.svg" alt="" />
        <img className="fl bot l" src="/images/floral-bottom.svg" alt="" />
        <img className="fl bot r" src="/images/floral-bottom.svg" alt="" />
      </div>
    </>
  );
}
