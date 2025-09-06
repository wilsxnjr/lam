import React from "react";
import TripCard from "./TripCard";

const Destinos = () => {
  return (
    <section>
      <div className="max-w-[1280px] m-auto px-4 pt-44 pb-20">
        <h2 className="font-semibold text-center text-2xl pb-8">Destinos</h2>
        <TripCard />
      </div>
    </section>
  );
};

export default Destinos;
