export const productLink = (item) => ({
  to: `/product/${item.productName.toLowerCase().split(" ").join("")}`,
  state: { item },
});
