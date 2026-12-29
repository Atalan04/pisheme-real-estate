import { useEffect, useState } from "react";
import type { Property } from "../features/properties/types/property";
import type { Agent } from "../features/agents/types/agent";

import Search from "../components/ui/Search";
import PropertyGrid from "../features/properties/components/PropertyGrid";
import { getProperties } from "../features/properties/services/propertyService";
import { getAgents } from "../features/agents/services/agentService";

const itemsPerPage = 12;

function PropertiesPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [agents, setAgents] = useState<Agent[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [query, setQuery] = useState("");

  useEffect(() => {
    getProperties().then(setProperties);
    getAgents().then(setAgents);
  }, []);

  const searchText = query.trim().toLowerCase();
  const result = properties.filter(
    (property) =>
      property.title.toLowerCase().includes(searchText) ||
      property.city.toLowerCase().includes(searchText) ||
      property.purpose.toLowerCase().includes(searchText) ||
      property.propertyType.toLowerCase().includes(searchText) ||
      property.address.toLowerCase().includes(searchText) ||
      String(property.price).includes(searchText),
  );

  const totalPages = Math.ceil(result.length / itemsPerPage);
  const currentItems = result.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  return (
    <div className="dark:bg-black  ">
      <div className="container mx-auto">
        <h4 className=" flex justify-center text-xl font-bold  p-4 dark:text-orange-400">
          Properties
        </h4>
        <div>
          <div className="flex justify-center pt-2 pb-6">
            <Search
              value={query}
              onChange={(value) => {
                setQuery(value);
                setCurrentPage(1);
              }}
            />
          </div>
          <PropertyGrid properties={currentItems} agents={agents} />
          <div className="flex items-center justify-center gap-4  dark:text-orange-400 text-lg font-medium p-4">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => prev - 1)}
            >
              Previous
            </button>
            <span>
              Page {currentPage} of {totalPages}
            </span>
            <button
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage((prev) => prev + 1)}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PropertiesPage;
