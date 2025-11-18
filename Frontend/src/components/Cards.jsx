import React from "react";

function Cards({ item }) {
  return (
    <div className="m-5 dark:bg-slate-900 dark:text-white dark:border bg-base-100 dark:bg-slate-900 shadow-xl rounded-xl overflow-hidden border dark:border-slate-700 transition hover:scale-[1.02] duration-200">

      <img
        src={item.image}
        alt={item.name}
        className="h-48 w-full object-cover"
      />

      <div className="p-5 space-y-3">

        <div className="flex items-center justify-between">
          <h2 className="font-bold text-lg">{item.name}</h2>
          <span className="badge badge-secondary">{item.category}</span>
        </div>

        <p className="text-sm opacity-70">{item.title}</p>

        <div className="flex items-center justify-between pt-2">
          <span className="badge badge-outline">${item.price}</span>

          <button className="btn btn-sm btn-outline rounded-full hover:bg-pink-600 hover:text-white">
            Buy Now
          </button>
        </div>

      </div>
    </div>
  );
}

export default Cards;
