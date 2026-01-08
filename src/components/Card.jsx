

 
const Card = () => {
    return (
<div className="relative bg-black pt-28 overflow-hidden">
  {/* Curve + light */}
  <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[130%] h-56">
    
    {/* Center light */}
    <div
      className="absolute inset-0 rounded-[100%]"
      style={{
        background:
          "radial-gradient(ellipse at center, rgba(80,90,255,0.35), rgba(0,0,0,0.9) 70%)",
        filter: "blur(40px)",
      }}
    ></div>

    {/* Red curved line */}
    <div
      className="absolute bottom-6 left-0 w-full h-[2px]"
      style={{
        background:
          "linear-gradient(to right, transparent, #e50914, transparent)",
      }}
    ></div>

  </div>

  {/* Text */}
  <h2 className="relative z-10 text-white text-2xl font-bold px-12">
    Trending Now
  </h2>

</div>



    );
}
 

 
export default Card ;