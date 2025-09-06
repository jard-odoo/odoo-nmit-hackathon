'use client'

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { updateUserProduct } from "@/lib/actions/product.actions"
import { toast } from "sonner"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import ImageUpload from "@/components/shared/image-upload"
import { Product } from "@/types"

interface EditProductFormProps {
  product: Product
  userId: string
}

const CATEGORIES = [
  "Electronics",
  "Clothing & Accessories", 
  "Home & Garden",
  "Sports & Outdoors",
  "Books & Media",
  "Toys & Games",
  "Automotive",
  "Health & Beauty",
  "Art & Crafts",
  "Musical Instruments",
  "Furniture",
  "Kitchen & Dining",
  "Other"
]

const CONDITIONS = [
  { value: "new", label: "New" },
  { value: "like-new", label: "Like New" },
  { value: "good", label: "Good" },
  { value: "fair", label: "Fair" },
  { value: "poor", label: "Poor" }
]

const EditProductForm = ({ product, userId }: EditProductFormProps) => {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [images, setImages] = useState<string[]>(product.images || [])
  const [formData, setFormData] = useState({
    name: product.name || '',
    description: product.description || '',
    category: product.category || '',
    brand: product.brand || '',
    price: product.price?.toString() || '',
    stock: product.stock?.toString() || '1',
    condition: (product as any).condition || 'good',
    location: (product as any).location || '',
    isFeatured: product.isFeatured || false
  })

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleImageAdd = () => {
    const placeholderImages = [
      '/images/sample-products/p1-1.jpg',
      '/images/sample-products/p2-1.jpg',
      '/images/sample-products/p3-1.jpg',
      '/images/sample-products/p4-1.jpg',
      '/images/sample-products/p5-1.jpg',
      '/images/sample-products/p6-1.jpg'
    ]
    
    const randomImage = placeholderImages[Math.floor(Math.random() * placeholderImages.length)]
    if (!images.includes(randomImage)) {
      setImages(prev => [...prev, randomImage])
    }
  }

  const handleImageRemove = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index))
  }

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (images.length === 0) {
      toast.error('Please add at least one image')
      return
    }

    setIsLoading(true)
    
    try {
      const slug = generateSlug(formData.name)
      
      const productData = {
        id: product.id,
        ...formData,
        slug,
        images,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
        sellerId: userId,
        banner: images[0],
        rating: parseFloat(product.rating || '0'),
        numReviews: product.numReviews || 0,
        isActive: (product as any).isActive ?? true
      }

      const result = await updateUserProduct(productData)
      
      if (result.success) {
        toast.success('Product updated successfully!')
        router.push('/user/my-listings')
      } else {
        toast.error(result.message)
      }
    } catch (error) {
      toast.error('Failed to update product')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <Button variant="ghost" asChild className="mb-4">
          <Link href="/user/my-listings">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to My Listings
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Edit Product Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Product Images */}
            <div className="space-y-2">
              <Label>Product Images</Label>
              <div className="grid grid-cols-3 gap-4">
                {images.map((image, index) => (
                  <div key={index} className="relative group">
                    <div className="aspect-square relative rounded-lg overflow-hidden">
                      <Image
                        src={image}
                        alt={`Product image ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => handleImageRemove(index)}
                    >
                      ×
                    </Button>
                  </div>
                ))}
                
                {images.length < 6 && (
                  <Button
                    type="button"
                    variant="outline"
                    className="aspect-square border-dashed"
                    onClick={handleImageAdd}
                  >
                    <div className="flex flex-col items-center gap-2">
                      <ImagePlus className="w-6 h-6" />
                      <span className="text-xs">Add Image</span>
                    </div>
                  </Button>
                )}
              </div>
            </div>

            {/* Basic Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Product Title *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="e.g., Vintage Leather Jacket"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Category *</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => handleInputChange('category', value)}
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                placeholder="Describe your item's condition, features, and any relevant details..."
                rows={4}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="brand">Brand</Label>
                <Input
                  id="brand"
                  value={formData.brand}
                  onChange={(e) => handleInputChange('brand', e.target.value)}
                  placeholder="e.g., Nike, Apple"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="condition">Condition *</Label>
                <Select
                  value={formData.condition}
                  onValueChange={(value) => handleInputChange('condition', value)}
                  required
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {CONDITIONS.map((condition) => (
                      <SelectItem key={condition.value} value={condition.value}>
                        {condition.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  placeholder="City, State"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="price">Price ($) *</Label>
                <Input
                  id="price"
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.price}
                  onChange={(e) => handleInputChange('price', e.target.value)}
                  placeholder="0.00"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="stock">Quantity *</Label>
                <Input
                  id="stock"
                  type="number"
                  min="1"
                  value={formData.stock}
                  onChange={(e) => handleInputChange('stock', e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="featured"
                checked={formData.isFeatured}
                onCheckedChange={(checked) => handleInputChange('isFeatured', checked as boolean)}
              />
              <Label htmlFor="featured" className="text-sm">
                Feature this product (appears in featured listings)
              </Label>
            </div>

            <div className="flex gap-4 pt-4">
              <Button type="submit" disabled={isLoading} className="flex-1">
                {isLoading ? 'Updating...' : 'Update Product'}
              </Button>
              <Button type="button" variant="outline" asChild>
                <Link href="/user/my-listings">Cancel</Link>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default EditProductForm
