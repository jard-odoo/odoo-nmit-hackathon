'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { X, Upload, ImagePlus } from 'lucide-react'
import Image from 'next/image'

interface ImageUploadProps {
  images: string[]
  onImagesChange: (images: string[]) => void
  maxImages?: number
}

const ImageUpload = ({ images, onImagesChange, maxImages = 6 }: ImageUploadProps) => {
  const [isUploading, setIsUploading] = useState(false)

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (!files || files.length === 0) return

    setIsUploading(true)

    try {
      const newImages: string[] = []
      
      for (let i = 0; i < files.length && images.length + newImages.length < maxImages; i++) {
        const file = files[i]
        
        // Check file type
        if (!file.type.startsWith('image/')) {
          continue
        }

        // Check file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
          continue
        }

        // Convert to base64 for storage
        const base64 = await convertToBase64(file)
        newImages.push(base64)
      }

      if (newImages.length > 0) {
        onImagesChange([...images, ...newImages])
      }
    } catch (error) {
      console.error('Error uploading images:', error)
    } finally {
      setIsUploading(false)
      // Reset input
      event.target.value = ''
    }
  }

  const convertToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve(reader.result as string)
      reader.onerror = reject
      reader.readAsDataURL(file)
    })
  }

  const removeImage = (index: number) => {
    const newImages = images.filter((_, i) => i !== index)
    onImagesChange(newImages)
  }

  const addPlaceholderImage = () => {
    // Fallback: Add placeholder images if user doesn't upload real ones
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
      onImagesChange([...images, randomImage])
    }
  }

  return (
    <div className="space-y-4">
      <Label>Product Images</Label>
      
      {/* Image Grid */}
      <div className="grid grid-cols-3 gap-4">
        {images.map((image, index) => (
          <div key={index} className="relative group">
            <div className="aspect-square relative rounded-lg overflow-hidden border">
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
              className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity w-6 h-6 p-0"
              onClick={() => removeImage(index)}
            >
              <X className="w-3 h-3" />
            </Button>
          </div>
        ))}
        
        {/* Upload Button */}
        {images.length < maxImages && (
          <div className="aspect-square border-2 border-dashed border-muted-foreground rounded-lg flex flex-col items-center justify-center gap-2 hover:border-primary transition-colors cursor-pointer">
            <Input
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileUpload}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              disabled={isUploading}
            />
            <Upload className="w-6 h-6 text-muted-foreground" />
            <span className="text-xs text-muted-foreground text-center">
              {isUploading ? 'Uploading...' : 'Upload Images'}
            </span>
          </div>
        )}
      </div>

      {/* Instructions and Placeholder Option */}
      <div className="space-y-2">
        <p className="text-sm text-muted-foreground">
          Upload your own photos (JPG, PNG, max 5MB each) or use sample images.
        </p>
        
        {images.length < maxImages && (
          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={addPlaceholderImage}
            >
              <ImagePlus className="w-4 h-4 mr-2" />
              Add Sample Image
            </Button>
          </div>
        )}
        
        <p className="text-xs text-muted-foreground">
          {images.length}/{maxImages} images • You can upload real photos from your computer
        </p>
      </div>
    </div>
  )
}

export default ImageUpload
