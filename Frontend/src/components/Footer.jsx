import React from "react";

function Footer() {
  return (
    <footer className="w-full mt-20 bg-base-100 dark:bg-base-200 py-14 shadow-inner font-body">

      {/* MAIN CONTAINER */}
      <div className="max-w-screen-xl mx-auto px-6">

        {/* SECTIONS */}
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-10">

          {/* LEFT — BRAND */}
          <div className="text-center md:text-left">
            <h2 className="text-4xl font-logo tracking-wide">BookStore</h2>
            <p className="mt-2 opacity-70">Your place to explore endless stories.</p>
          </div>

          {/* CENTER — LINKS */}
          <nav className="flex flex-wrap justify-center gap-6 text-lg">
            {["About Us", "Contact", "Jobs", "Press Kit"].map((item) => (
              <span
                key={item}
                className="relative cursor-pointer hover:text-primary transition group"
              >
                {item}
                <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-gradient-to-r from-primary to-secondary rounded-full group-hover:w-full transition-all duration-300"></span>
              </span>
            ))}
          </nav>

          {/* RIGHT — SOCIAL ICONS */}
          <div className="flex gap-5">

            {/* Twitter */}
            <a className="p-3 rounded-full bg-base-200 dark:bg-base-300 hover:scale-110 transition shadow-md">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" className="">
                <path d="M21.533 5.768c.015.213.015.427.015.64 0 6.51-4.954 14.01-14.01 14.01A13.93 13.93 0 0 1 0 17.987a10.2 10.2 0 0 0 1.194.061 9.88 9.88 0 0 0 6.114-2.105 4.94 4.94 0 0 1-4.612-3.42c.305.046.61.076.93.076.442 0 .884-.061 1.299-.152A4.93 4.93 0 0 1 .98 7.847v-.061c.66.366 1.415.594 2.226.625A4.92 4.92 0 0 1 1.67 3.983a13.98 13.98 0 0 0 10.15 5.145 5.548 5.548 0 0 1-.122-1.129A4.92 4.92 0 0 1 19.44 4.45a9.72 9.72 0 0 0 3.122-1.194 4.93 4.93 0 0 1-2.162 2.723 9.862 9.862 0 0 0 2.827-.762 10.39 10.39 0 0 1-2.694 2.551Z"/>
              </svg>
            </a>

            {/* YouTube */}
            <a className="p-3 rounded-full bg-base-200 dark:bg-base-300 hover:scale-110 transition shadow-md">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor">
                <path d="M19.6 3.2c-3.6-.3-11.6-.3-15.2 0C1 3.5.5 5.8.5 12s.5 8.5 3.9 8.8c3.6.3 11.6.3 15.2 0 3.9-.3 4.4-2.6 4.4-8.8s-.5-8.5-4.4-8.8zM10 16V8l6 4-6 4z" />
              </svg>
            </a>

            {/* Facebook */}
            <a className="p-3 rounded-full bg-base-200 dark:bg-base-300 hover:scale-110 transition shadow-md">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor">
                <path d="M13 3h-2c-2.2 0-4 1.8-4 4v3H5v4h2v8h4v-8h3l1-4h-4V7c0-.6.4-1 1-1h3V3z"/>
              </svg>
            </a>

          </div>
        </div>

        {/* BOTTOM TEXT */}
        <div className="text-center mt-10 opacity-70 text-sm">
          © 2024 BookStore — All rights reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;
