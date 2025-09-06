import { Metadata } from "next"
import { auth } from "@/auth"
import { redirect } from "next/navigation"
import AddProductForm from "./add-product-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { LogIn, UserPlus } from "lucide-react"

export const metadata: Metadata = {
  title: 'Add New Product'
}

const AddProductPage = async () => {
  const session = await auth()
  
  // If user is not logged in, show login prompt
  if (!session || !session.user) {
    return (
      <div className="max-w-md mx-auto mt-12">
        <Card>
          <CardHeader className="text-center">
            <CardTitle>Sign In to Sell</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground text-center">
              Join EcoFinds to start listing your pre-owned items and contribute to sustainable consumption.
            </p>
            <div className="space-y-2">
              <Button asChild className="w-full">
                <Link href="/sign-in">
                  <LogIn className="w-4 h-4 mr-2" />
                  Sign In
                </Link>
              </Button>
              <Button asChild variant="outline" className="w-full">
                <Link href="/sign-up">
                  <UserPlus className="w-4 h-4 mr-2" />
                  Create Account
                </Link>
              </Button>
            </div>
            <p className="text-xs text-muted-foreground text-center">
              It's free to join and list your items!
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      <h1 className="h1-bold">Add New Product</h1>
      <p className="text-sm text-muted-foreground">
        List your pre-owned item and contribute to sustainable consumption.
      </p>
      
      <AddProductForm userId={session.user.id!} />
    </div>
  )
}

export default AddProductPage
