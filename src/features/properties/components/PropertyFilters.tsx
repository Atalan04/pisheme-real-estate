import type { Property } from "../types/property";

export function filterProperties(properties: Property[], query: string) {
  const searchText = query.trim().toLowerCase();

  if (searchText === "") return properties;

  return properties.filter((property) =>
    [
      property.title,
      property.city,
      property.purpose,
      property.propertyType,
      property.address,
      String(property.price),
    ].some((value) => value.toLowerCase().includes(searchText)),
  );
}
