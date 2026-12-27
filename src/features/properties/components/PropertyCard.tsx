import type { Property } from "../types/property";
import type { Agent } from "../../agents/types/agent";

type PropertyCardProps = {
  data: Property;
  agent: Agent;
};

function PropertyCard({ data, agent }: PropertyCardProps) {
  const { title, purpose, images, propertyType, price, city, currency } = data;
  const { name, avatar } = agent;

  return (
    <div className="container bg-yellow-100 w-full flex-col rounded-xl border border-gray-400 p-4 shadow-sm dark:border-blue-200 dark:bg-black">
      <div>
        <div className="flex justify-between gap-2 dark:text-blue-300">
          <h2 className="font-semibold text-lg pb-3">{title}</h2>
          <span className="text-s font-medium">{purpose}</span>
        </div>
        <div className=" object-cover ">
          <img src={images[0]} alt={title} className="rounded-xl aspect-16/10" />
        </div>
        <div className="flex justify-between gap-2 text-sm dark:text-orange-300">
          <span>{propertyType}</span>
          <span>{city}</span>
        </div>
        <div className=" flex gap-2 text-xl font-bold dark:text-blue-300">
          <span>{price}</span>
          <span>{currency}</span>
        </div>
        <div className="flex gap-2 text-m items-center  dark:text-blue-300">
          <img src={avatar} alt="" className=" w-16 rounded-full" />
          <h4>{name}</h4>
        </div>
        <div className="flex justify-center bg-rose-900 rounded-xl text-orange-300 mt-2">
          <button>See Details</button>
        </div>
      </div>
    </div>
  );
}

export default PropertyCard;
