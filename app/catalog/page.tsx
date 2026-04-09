import { ProductCatalog } from "@/components/product-catalog"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "Product Catalog — ESA Technology",
  description: "Browse enterprise servers and workstations. Configure, price, and order HPE ProLiant and Dell PowerEdge systems.",
}

export default function CatalogPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <ProductCatalog />
      <Footer />
    </main>
  )
}
