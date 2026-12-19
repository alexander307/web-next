// Общий каталог демо-тарифов.
// Shared demo pricing plans catalog.
export const pricingPlans = [
  {
    id: "starter",
    name: "Стартовый",
    features: [
      "Базовый набор возможностей (демо)",
      "Одно демонстрационное преимущество",
    ],
  },
  {
    id: "standard",
    name: "Стандартный",
    features: [
      "Расширенный набор возможностей (демо)",
      "Два демонстрационных преимущества",
    ],
  },
  {
    id: "premium",
    name: "Премиум",
    features: [
      "Полный набор возможностей (демо)",
      "Три демонстрационных преимущества",
    ],
  },
];

// Получить тариф по ID из каталога.
// Get a plan from the catalog by ID.
export function getPlanById(id: string) {
  return pricingPlans.find((plan) => plan.id === id);
}

// Проверить, существует ли тариф в каталоге.
// Check if a plan exists in the catalog.
export function isPlanValid(id: string): boolean {
  return pricingPlans.some((plan) => plan.id === id);
}
