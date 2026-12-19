// Owner-requested temporary pause. Restore this flag to reopen the parts store.
export const PARTS_STOREFRONT_ENABLED = false;
export const ACCESSORIES_STOREFRONT_ENABLED = false;
export const PARTS_PAUSED_MESSAGE = "Online replacement parts ordering is temporarily unavailable. Please call 417-732-9775 for help.";

export function isStorefrontCategoryEnabled(categoryId: string) {
  return (PARTS_STOREFRONT_ENABLED || categoryId !== "parts") &&
    (ACCESSORIES_STOREFRONT_ENABLED || categoryId !== "accessories");
}
