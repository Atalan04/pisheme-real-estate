import type { Property } from "../types/property";
import type {Agent} from "../../agents/types/agent"
import PropertyCard from "./PropertyCard";

type PropertyGridProps = {
  properties: Property[],
  agents: Agent[]
};

function PropertyGrid({ properties,agents }: PropertyGridProps) {
  
  return (
    <div className="container mx-auto">
      <ul className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {properties.map((property) => {
          
          const agent = agents.find(item => item.id === property.agentId)
             if (!agent) return null;
          return <li key={property.id}>
            <PropertyCard data={property} agent={agent}/>
          </li>
        }
         
        )}
      </ul>
    </div>
  );
}

export default PropertyGrid;
