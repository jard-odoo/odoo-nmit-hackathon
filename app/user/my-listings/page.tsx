import { Metadata } from "next"
import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { getUserProducts } from "@/lib/actions/product.actions"
import MyListingsContent from "./my-listings-content"

export const metadata: Metadata = {
  title: 'My Listings'
}

const MyListingsPage = async () => {
  const session = await auth()
  
  if (!session || !session.user) {
    redirect('/sign-in')
  }

  const userProducts = await getUserProducts(session.user.id!)

  return (
    <div className="space-y-2">
      <h1 className="h1-bold">My Listings</h1>
      <p className="text-sm text-muted-foreground">
        Manage your product listings. You can edit, delete, or add new products.
      </p>
      
      <MyListingsContent products={userProducts} />
    </div>
  )
}

export default MyListingsPage
