"use client"

import { useState, useRef, useCallback, useEffect } from "react"
import { motion } from "framer-motion"
import { 
  Upload, 
  Download, 
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Info
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Toaster } from "@/components/ui/sonner"

import { ImageMetadata } from "@/types/image-metadata"
import { extractImageMetadata } from "@/lib/image-metadata"
import { ImageInfoPanel } from "@/components/image-info-panel"
import { toast } from "sonner"

export function Playground() {
  const [image, setImage] = useState<string | null>(null)
  const [imageMetadata, setImageMetadata] = useState<ImageMetadata | null>(null)
  const [showImageInfo, setShowImageInfo] = useState(true)
  const [isUploading, setIsUploading] = useState(false)
  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [isDragOver, setIsDragOver] = useState(false)

  const canvasRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const dropZoneRef = useRef<HTMLDivElement>(null)

  const processFile = useCallback((file: File) => {
    setIsUploading(true)
    const reader = new FileReader()
    reader.onload = (e) => {
      const imageUrl = e.target?.result as string
      setImage(imageUrl)
      
      // Create image element to extract metadata
      const img = new Image()
      img.onload = async () => {
        try {
          const metadata = await extractImageMetadata(file, img)
          setImageMetadata(metadata)
          setShowImageInfo(true) // Auto-show info panel when image is uploaded
          toast.success('Image uploaded with metadata extracted!')
        } catch (error) {
          console.error('Failed to extract metadata:', error)
          toast.success('Image uploaded successfully!')
        }
        setIsUploading(false)
      }
      img.onerror = () => {
        setIsUploading(false)
        toast.success('Image uploaded successfully!')
      }
      img.src = imageUrl
      
      setImageMetadata(null) // Clear previous metadata
    }
    reader.readAsDataURL(file)
  }, [])

  const handleImageUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      processFile(file)
    }
  }, [processFile])

  // Drag and drop handlers
  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
    
    const files = Array.from(e.dataTransfer.files)
    const imageFile = files.find(file => file.type.startsWith('image/'))
    
    if (imageFile) {
      processFile(imageFile)
    } else {
      toast.error('Please drop an image file')
    }
  }, [processFile])

  const exportMetadata = useCallback(() => {
    if (!imageMetadata) return
    
    const data = {
      image,
      metadata: imageMetadata,
      exportedAt: new Date().toISOString(),
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'image-metadata.json'
    a.click()
    URL.revokeObjectURL(url)
    toast.success('Metadata exported!')
  }, [image, imageMetadata])

  const resetZoom = () => {
    setZoom(1)
    setPan({ x: 0, y: 0 })
  }

  return (
    <section id="playground" className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-4">Image Metadata Extractor</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Upload an image to automatically extract and view camera metadata, EXIF data, 
            shooting settings, and technical information.
          </p>
        </div>

        <Card className="h-[80vh] flex overflow-hidden">
          <div className="flex-1 relative bg-muted/50 overflow-hidden">
            {/* Hidden file input */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
            
            {!image ? (
              <div 
                ref={dropZoneRef}
                className="absolute inset-0 flex items-center justify-center"
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                <div 
                  className={`border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-all ${
                    isDragOver 
                      ? 'border-primary bg-primary/5 scale-105' 
                      : 'border-muted-foreground/25 hover:border-muted-foreground/50'
                  }`}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload className={`h-12 w-12 mx-auto mb-4 transition-colors ${
                    isDragOver ? 'text-primary' : 'text-muted-foreground'
                  }`} />
                  <p className={`text-lg font-medium mb-2 transition-colors ${
                    isDragOver ? 'text-primary' : 'text-muted-foreground'
                  }`}>
                    {isDragOver ? 'Drop your image here!' : 'Upload an image to extract metadata'}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {isDragOver ? 'Release to upload' : 'Click here or drag and drop an image file'}
                  </p>
                </div>
              </div>
            ) : (
              <div className="relative w-full h-full">
                {/* Controls */}
                <div className="absolute top-4 left-4 z-10 flex gap-2">
                  <Button 
                    size="sm"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUploading}
                  >
                    <Upload className="h-4 w-4 mr-2" />
                    {isUploading ? 'Uploading...' : 'New Image'}
                  </Button>
                  {imageMetadata && (
                    <Button 
                      size="sm"
                      variant="outline"
                      onClick={exportMetadata}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Export Metadata
                    </Button>
                  )}
                </div>

                <div className="absolute top-4 right-4 z-10 flex gap-2">
                  {imageMetadata && (
                    <Button 
                      size="icon" 
                      variant={showImageInfo ? "default" : "outline"} 
                      onClick={() => setShowImageInfo(!showImageInfo)}
                    >
                      <Info className="h-4 w-4" />
                    </Button>
                  )}
                  <Button size="icon" variant="outline" onClick={() => setZoom(Math.min(zoom + 0.25, 3))}>
                    <ZoomIn className="h-4 w-4" />
                  </Button>
                  <Button size="icon" variant="outline" onClick={() => setZoom(Math.max(zoom - 0.25, 0.25))}>
                    <ZoomOut className="h-4 w-4" />
                  </Button>
                  <Button size="icon" variant="outline" onClick={resetZoom}>
                    <RotateCcw className="h-4 w-4" />
                  </Button>
                </div>

                {/* Image Canvas */}
                <div
                  ref={canvasRef}
                  className="relative w-full h-full overflow-hidden"
                  style={{
                    transform: `scale(${zoom}) translate(${pan.x}px, ${pan.y}px)`,
                    transformOrigin: 'center center'
                  }}
                >
                  <img
                    src={image}
                    alt="Uploaded content"
                    className="w-full h-full object-contain"
                    draggable={false}
                  />
                </div>

                {/* Image Info Panel */}
                {imageMetadata && (
                  <ImageInfoPanel
                    metadata={imageMetadata}
                    isOpen={showImageInfo}
                    onClose={() => setShowImageInfo(false)}
                  />
                )}
              </div>
            )}
          </div>
        </Card>
      </div>
      <Toaster />
    </section>
  )
}
