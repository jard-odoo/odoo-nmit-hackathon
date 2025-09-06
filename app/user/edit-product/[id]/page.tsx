import { Metadata } from "next"
import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { getProductById } from "@/lib/actions/product.actions"
import EditProductForm from "./edit-product-form"

export const metadata: Metadata = {
  title: 'Edit Product'
}

interface EditProductPageProps {
  params: Promise<{ id: string }>
}

const EditProductPage = async ({ params }: EditProductPageProps) => {
  const { id } = await params
  const session = await auth()
  
  if (!session || !session.user) {
    redirect('/sign-in')
  }

  const product = await getProductById(id)
  
  if (!product) {
    redirect('/user/my-listings')
  }

  // Check if user owns this product
  if (product.sellerId !== session.user.id) {
    redirect('/unauthorized')
  }

  return (
    <div className="space-y-2">
      <h1 className="h1-bold">Edit Product</h1>
      <p className="text-sm text-muted-foreground">
        Update your product details and manage your listing.
      </p>
      
      <EditProductForm product={product} userId={session.user.id!} />
    </div>
  )
}

export default EditProductPage
