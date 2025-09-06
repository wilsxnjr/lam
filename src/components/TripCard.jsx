import React from "react";
import madagascar from "../assets/madagascar.jpg";
import capaTown from "../assets/capetown.jpg";
import joanesburgo from "../assets/joanesburgo.jpg";
import lisboa from "../assets/lisboa.jpg";
import { MapPin, Ruler, UserRound } from "lucide-react";

const TripCard = () => {
  const data = [
    { image: madagascar, cityName: "Morondava, Madagáscar", people: "+157 mil", extension: "35" },
    { image: capaTown, cityName: "Cidade do Cabo, África do Sul", people: "+3,7 M", extension: "2446" },
    { image: joanesburgo, cityName: "Joanesburgo, África do Sul", people: "+957 mil", extension: "1645" },
    { image: lisboa, cityName: "Lisboa, Portugal", people: "+575 mil", extension: "100" },
  ];
  return (
    <div className="grid md:grid-cols-4 gap-4 items-center">
      {data.map((item, index) => (
        <div key={index} className="flex flex-col gap-4">
          <div className="h-[200px]">
            <img
              src={item.image}
              alt={item.cityName}
              className="object-cover h-full w-full rounded-lg"
            />
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-1">
              <span className="text-primary  rounded-full inline-block">
                <MapPin size={16} />
              </span>
              <p className="text-sm font-medium">
                {item.cityName}
              </p>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-primary  rounded-full inline-block">
                <UserRound size={16} />
              </span>
              <p className="text-sm font-medium">
                {`${item.people} pessoas`}
              </p>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-primary  rounded-full inline-block">
                <Ruler size={16} />
              </span>
              <p className="text-sm font-medium">
                {`${item.extension} km`}<sup>2</sup>
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TripCard;
