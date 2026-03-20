const formatCurrency = (currency: number) => {
  if(!currency || (currency === 0) || isNaN(currency)) return;
  const formattedCurrency =new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
}).format(currency);

return formattedCurrency;
}

export default formatCurrency;