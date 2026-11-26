//src/utils/formatArea.ts

type AreaUnit = "sqft" | "sqm";

//Converting a numerical area value into a readable string with a unit of measurement

const formatArea = (area: number, unit: AreaUnit = "sqft"): string => {
  const formattedNumber = area.toLocaleString("en-US");

  const label = unit === "sqft" ? "sq ft" : "m²";
  return `${formattedNumber} ${label}`;
};

export { formatArea };
