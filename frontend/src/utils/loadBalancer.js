export default function loadBalancer(chefs, orders) {
  if (chefs.length === 0 || orders.length === 0) {
    return [];
  }

  const assignments = [];
  let chefIndex = 0;
  for (const order of orders) {
    const chef = chefs[chefIndex];
    assignments.push({ chef, order });
    chefIndex = (chefIndex + 1) % chefs.length;
  }
  return assignments;
}