import { ShopCatalog } from "@/components/shop-catalog"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export const metadata = { title: "Products — ESA Technology" }

export default function ProductsPage() {
  return (
    <>
      <Navbar />
      <ShopCatalog />
      <Footer />
    </>
  )
}
