'use client'

import { Product } from "@/types"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import Link from "next/link"
import { Edit, Trash2, Plus, Eye, Power, PowerOff } from "lucide-react"
import { deleteUserProduct, toggleProductStatus } from "@/lib/actions/product.actions"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { toast } from "sonner"

interface MyListingsContentProps {
  products: Product[]
}

const MyListingsContent = ({ products }: MyListingsContentProps) => {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState<string | null>(null)

  const handleDelete = async (productId: string, productName: string) => {
    if (!confirm(`Are you sure you want to delete "${productName}"? This action cannot be undone.`)) {
      return
    }

    setIsLoading(productId)
    try {
      const result = await deleteUserProduct(productId)
      if (result.success) {
        toast.success('Product deleted successfully')
        router.refresh()
      } else {
        toast.error(result.message)
      }
    } catch (error) {
      toast.error('Failed to delete product')
    } finally {
      setIsLoading(null)
    }
  }

  const handleToggleStatus = async (productId: string, currentStatus: boolean) => {
    setIsLoading(productId)
    try {
      const result = await toggleProductStatus(productId, !currentStatus)
      if (result.success) {
        toast.success(`Product ${!currentStatus ? 'activated' : 'deactivated'} successfully`)
        router.refresh()
      } else {
        toast.error(result.message)
      }
    } catch (error) {
      toast.error('Failed to update product status')
    } finally {
      setIsLoading(null)
    }
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="max-w-md mx-auto">
          <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
            <Plus className="w-12 h-12 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold mb-2">No listings yet</h3>
          <p className="text-muted-foreground mb-6">
            Start selling by creating your first product listing. It's quick and easy!
          </p>
          <Button asChild>
            <Link href="/user/add-product">
              <Plus className="w-4 h-4 mr-2" />
              Add Your First Product
            </Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-sm text-muted-foreground">
            {products.length} product{products.length !== 1 ? 's' : ''} listed
          </p>
        </div>
        <Button asChild>
          <Link href="/user/add-product">
            <Plus className="w-4 h-4 mr-2" />
            Add New Product
          </Link>
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <Card key={product.id} className="overflow-hidden">
            <div className="relative">
              <div className="aspect-square relative">
                <Image
                  src={product.images[0] || '/images/placeholder.png'}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute top-2 right-2 flex gap-2">
                <Badge variant={product.isActive ? "default" : "secondary"} className="text-xs">
                  {product.isActive ? "Active" : "Inactive"}
                </Badge>
                {product.condition && (
                  <Badge variant="outline" className="text-xs capitalize">
                    {product.condition.replace('-', ' ')}
                  </Badge>
                )}
              </div>
            </div>
            
            <CardHeader className="pb-3">
              <CardTitle className="text-lg line-clamp-1">{product.name}</CardTitle>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold">${product.price}</span>
                <span className="text-sm text-muted-foreground">
                  Stock: {product.stock}
                </span>
              </div>
            </CardHeader>
            
            <CardContent className="pt-0">
              <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                {product.description}
              </p>
              
              <div className="flex gap-2">
                <Button variant="outline" size="sm" asChild>
                  <Link href={`/product/${product.slug}`}>
                    <Eye className="w-4 h-4 mr-1" />
                    View
                  </Link>
                </Button>
                
                <Button variant="outline" size="sm" asChild>
                  <Link href={`/user/edit-product/${product.id}`}>
                    <Edit className="w-4 h-4 mr-1" />
                    Edit
                  </Link>
                </Button>
                
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleToggleStatus(product.id, product.isActive || false)}
                  disabled={isLoading === product.id}
                >
                  {product.isActive ? (
                    <PowerOff className="w-4 h-4 mr-1" />
                  ) : (
                    <Power className="w-4 h-4 mr-1" />
                  )}
                  {product.isActive ? 'Deactivate' : 'Activate'}
                </Button>
                
                <Button 
                  variant="destructive" 
                  size="sm"
                  onClick={() => handleDelete(product.id, product.name)}
                  disabled={isLoading === product.id}
                >
                  <Trash2 className="w-4 h-4 mr-1" />
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default MyListingsContent
