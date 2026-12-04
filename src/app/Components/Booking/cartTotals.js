/* Sum of the priced items; allPriced = every item has a price. */
export function cartTotals(cart) {
  const priced = cart.filter((i) => i.price != null);
  return {
    sum: priced.reduce((s, i) => s + Number(i.price || 0), 0),
    allPriced: cart.length > 0 && priced.length === cart.length,
  };
}
