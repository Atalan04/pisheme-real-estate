import Search from "../components/ui/Search";
import PropertyCard from "../features/properties/components/PropertyCard";

function PropertiesPage() {
  return (
    <div>
      <h4>Properties</h4>
      <div>
        <div>
          <Search />
          <PropertyCard/>
        </div>
      </div>
    </div>
  );
}

export default PropertiesPage;
