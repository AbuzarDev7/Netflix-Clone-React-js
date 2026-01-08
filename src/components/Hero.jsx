import heroImg from "../assets/Hero.jpg";

const HeroSection = () => {
  return (
    <div className="relative min-h-screen overflow-hidden ">

 
      <img
        src={heroImg}
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover"
      />      
      <div className="absolute inset-0 bg-black/60"></div>


      <div className="relative z-20 flex justify-around items-center px-12 py-6">
        <h1 className="text-red-600 text-5xl font-black">
          NETFLIX
        </h1>
        <button className="bg-red-600 text-white px-4 py-1 rounded">
          Sign In
        </button>
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen text-center px-6">
        <div className="max-w-3xl">
          <h1 className="text-white text-5xl md:text-6xl font-bold mb-4">
            Unlimited movies, TV shows, and more
          </h1>

          <p className="text-white text-xl mb-2">
            Starts at Rs 250. Cancel anytime.
          </p>

          <p className="text-white text-lg mb-8">
            Ready to watch? Enter your email to create or restart your membership.
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <input
              type="email"
              placeholder="Email address"
              className="w-full md:w-96 px-4 py-4 bg-black/70 border border-gray-500 text-white rounded"
            />
            <button className="bg-red-600 text-white px-8 py-4 rounded text-xl font-semibold">
              Get Started →
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};

export default HeroSection;
