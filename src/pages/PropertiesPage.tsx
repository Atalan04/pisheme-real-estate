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
  const totalPages = Math.ceil(properties.length / itemsPerPage);

  useEffect(() => {
    getProperties().then(setProperties);
    getAgents().then(setAgents);
  }, []);
  const currentItems = properties.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  return (
    <div className="dark:bg-black">
      <h4>Properties</h4>
      <div>
        <div>
          <Search />
          <PropertyGrid properties={currentItems} agents={agents} />
          <div className="flex items-center justify-center gap-4  dark:text-orange-400 text-lg font-medium">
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
