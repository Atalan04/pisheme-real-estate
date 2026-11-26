//Pure logic
//src/utils/formatCurrency.ts

//Coverting a price of estate to a formatted string with currency symbol

const formatCurrency = (value: number, currency: string = "AED"): string => {
  //management of ,
  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency,
    maximumFractionDigits: 0, //no fracton for estate
  });
  return formatter.format(value);
};

export { formatCurrency };
