const SHOP_PATHS = ['/shop', '/category', '/collection', '/product', '/search', '/cart']

/** Mağaza sayfalarında üst menü ve dar ekran menüsü ürün kategorilerini gösterir. */
export function useShopArea() {
  const route = useRoute()
  return { inShop: computed(() => SHOP_PATHS.some(p => route.path.startsWith(p))) }
}
