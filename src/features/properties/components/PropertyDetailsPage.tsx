import type { Dispatch, SetStateAction } from "react";
import type { Property } from "../types/property";
import type { Agent } from "../../agents/types/agent";

type MyModalProps = {
  data: Property;
  agent: Agent;
  setIsModalOpen: Dispatch<SetStateAction<boolean>>;
};

function PropertyDetailsPage({ setIsModalOpen, data, agent }: MyModalProps) {
  const {
    title,
    city,
    images,
    price,
    currency,
    bedrooms,
    bathrooms,
    area,
    areaUnit,
    features,
    status,
    propertyType,
    description,
  } = data;
  const { name, avatar } = agent;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 ">
      <div className=" relative w-full max-w-4xl rounded-xl bg-white dark:bg-black px-6 pb-6 pt-16 text-gray-900 ">
        <button
          type="button"
          onClick={() => setIsModalOpen(false)}
          className="absolute right-4 top-2 rounded-md  hover:bg-blue-300"
        >
          ❌
        </button>
        <div className="flex justify-between dark:text-blue-300 pb-4 font-bold">
          <h1>{title}</h1>
          <h3>{city}</h3>
        </div>
        <div className="pb-4">
          <img src={images[0]} alt={title} className="rounded-xl" />
        </div>
        <div className="flex items-baseline gap-2 text-2xl dark:text-orange-400">
          <span>{price}</span>
          <span>{currency}</span>
        </div>
        <div className="flex flex-col text-xl dark:text-blue-300">
          <span>{`Status: ${status}`}</span>
          <span>{`Property Type: ${propertyType}`}</span>
          <span>{`Bedrooms: ${bedrooms}`}</span>
          <span>{`Bathrooms: ${bathrooms}`}</span>
        </div>
        <div className="dark:text-orange-400">
          <span>{` Area Unit: ${area} ${areaUnit}`}</span>
        </div>

        <div className="pt-4">
          <h2 className="mb-2 font-semibold dark:text-blue-300">Features</h2>

          <ul className="flex flex-wrap gap-2">
            {features.map((feature) => (
              <li
                key={feature}
                className="rounded-full bg-blue-50 px-3 py-1 text-sm text-blue-800 dark:bg-blue-950 dark:text-blue-200"
              >
                {feature}
              </li>
            ))}
          </ul>
        </div>
        <div className="pt-2 dark:text-blue-300">{`Description: ${description}`}</div>
        <div className="dark:text-orange-400 pt-4 font-semibold">
          {name}
          <img src={avatar} alt="" className=" w-16 rounded-full " />
        </div>
      </div>
    </div>
  );
}

export default PropertyDetailsPage;
