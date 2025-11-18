import React from "react";
import Cards from "./Cards";
import list from "../../public/list.json";
import Navbar from "./navbar";
import Footer from "./Footer";

const Course = () => {
  const paidBooks = list.filter((data) => data.price !== 0);

  return (
    <>
    <Navbar/>
    <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 mt-24">
      
      <h1 className="text-4xl font-logo text-center mb-10">
        HERE ARE THE PREMIUM BOOKS FOR YOU
      </h1>

      {/* FIXED GRID LAYOUT */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 place-items-center">
        {paidBooks.map((item) => (
          <Cards key={item.id} item={item} />
        ))}
      </div>

    </div>
    <Footer/>
    </>
  );
};

export default Course;
