import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import ProductPrice from "./product-price"
import { Product } from "@/types"
import { MapPin, User } from "lucide-react"

// Helper function to fix image URLs
function fixImageUrl(url: string | null | undefined): string {
  if (!url) return '/images/sample-products/p1-1.jpg'; // fallback
  
  // If it's already a valid path or URL, return as is
  if (url.startsWith('/') || url.startsWith('http')) {
    return url;
  }
  
  // For any other case, add /images/ prefix if it looks like a filename
  return `/images/sample-products/${url}`;
}

const ProductCard = ({product}:{product:Product}) => {
  return (
    <Card className="w-full max-w-sm group hover:shadow-lg transition-shadow">
        <CardHeader className="p-0 items-center relative">
            <Link href={`/product/${product.slug}`}>
                <Image
                    src={fixImageUrl(product.images?.[0])}
                    alt={product.name}
                    height={300}
                    width={300}
                    priority={true}
                    className="rounded-t-lg object-cover w-full h-48"
                />
            </Link>
            {product.stock <= 0 && (
                <Badge 
                    variant="destructive" 
                    className="absolute top-2 right-2 text-xs"
                >
                    Out of Stock
                </Badge>
            )}
        </CardHeader>
        <CardContent className="p-4 space-y-3">
            <div className="space-y-1">
                <div className="text-xs text-muted-foreground">{product.brand}</div>
                <Link href={`/product/${product.slug}`}>
                    <h2 className="text-sm font-medium line-clamp-2 group-hover:text-primary transition-colors">
                        {product.name}
                    </h2>
                </Link>
            </div>
            
            {/* Location and Rating */}
            <div className="flex items-center justify-between text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                    <User className="w-3 h-3" />
                    <span>Seller</span>
                </div>
                <div className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    <span>Local</span>
                </div>
            </div>
            
            <div className="flex items-center justify-between">
                <div className="text-xs text-muted-foreground">
                    ⭐ {product.rating} ({product.numReviews || 0})
                </div>
                {product.stock > 0 ? (
                    <ProductPrice
                        value={Number(product.price)}
                    />
                ):(
                    <p className="text-destructive text-sm">Out of Stock</p>
                )}
            </div>

        </CardContent>
    </Card>
  )
}

export default  ProductCard