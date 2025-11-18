import React from "react";

function Banner() {
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-row items-center gap-10 my-24">

        {/* LEFT SECTION */}
        <div className="w-full md:w-1/2 space-y-8 mt-10 md:mt-32">

          <h1 className="text-4xl md:text-6xl font-logo leading-tight tracking-wide">
            Discover Endless <span className="text-secondary">Stories</span><br />
            Start Your <span className="text-primary">Reading Journey</span>
          </h1>

          <p className="text-sm md:text-lg text-base-content/70 font-body">
            Explore thousands of trending books, hand-picked recommendations,
            and curated categories designed for every reader.
          </p>

          {/* EMAIL INPUT */}
          <label className="input input-bordered flex items-center gap-2 rounded-full px-6 py-3 shadow-md">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 16 16"
              fill="currentColor"
              className="w-5 h-5 opacity-60"
            >
              <path d="M2.5 3A1.5 1.5 0 0 0 1 4.5v.793c.026.009.051.02.076.032L7.674 8.51c.206.1.446.1.652 0l6.598-3.185A.755.755 0 0 1 15 5.293V4.5A1.5 1.5 0 0 0 13.5 3h-11Z" />
              <path d="M15 6.954 8.978 9.86a2.25 2.25 0 0 1-1.956 0L1 6.954V11.5A1.5 1.5 0 0 0 2.5 13h11a1.5 1.5 0 0 0 1.5-1.5V6.954Z" />
            </svg>
            <input
              type="text"
              className="grow bg-transparent outline-none"
              placeholder="Enter your email..."
            />
          </label>

          <button className="btn btn-secondary rounded-full px-10 py-3 text-lg shadow-lg">
            Get Started
          </button>
        </div>

        {/* RIGHT SECTION — TRENDING IMAGE */}
       <div className="w-full md:w-1/2 flex justify-center mt-20">
  <img
    src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=1200&auto=format&fit=crop"
    alt="Trending Book Banner"
    className="rounded-3xl shadow-2xl w-[90%] md:w-[550px] md:h-[450px] object-cover"
  />
</div>


      </div>
    </>
  );
}

export default Banner;
