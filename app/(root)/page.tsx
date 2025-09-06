import ProductList from "@/components/shared/product/product-list"
import { getLatestProducts,getFeaturedProducts } from "@/lib/actions/product.actions"
import ProductCarousel from "@/components/shared/product/product-carousel"
import ViewAllProductsButton from "@/components/view-all-products"
import HeroSection from "@/components/shared/hero-section"



const HomePage = async () => {
  const latestProducts= await getLatestProducts()
  const featuresProducts=await getFeaturedProducts()
 
  return (
    <div>
      <HeroSection />
      {featuresProducts.length>0 &&<ProductCarousel data={featuresProducts}/>}
      <ProductList
        data={latestProducts}
        title="Latest Listings"
      />
      <ViewAllProductsButton/>
      

    </div>
  )
}

export default HomePage