export function getCartId() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("cartId");
}

export function setCartId(cartId: string) {
  localStorage.setItem("cartId", cartId);
}
