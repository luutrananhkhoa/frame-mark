"use client"

import { motion } from "framer-motion"
import { Camera, Info, MapPin, Calendar, Settings, FileImage, Monitor } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ImageMetadata } from "@/types/image-metadata"
import { formatFileSize } from "@/lib/image-metadata"

interface ImageInfoPanelProps {
  metadata: ImageMetadata;
  isOpen: boolean;
  onClose: () => void;
}

export function ImageInfoPanel({ metadata, isOpen }: ImageInfoPanelProps) {
  if (!isOpen) return null;

  const hasExifData = metadata.exif && Object.keys(metadata.exif).length > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="absolute top-4 left-4 z-20 w-80 max-h-[calc(100vh-8rem)] overflow-hidden"
    >
      <Card className="border-primary/20 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/90">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <FileImage className="h-5 w-5 text-primary" />
            <CardTitle className="text-lg">Image Information</CardTitle>
          </div>
        </CardHeader>
        
        <CardContent className="p-0">
          <ScrollArea className="h-[32rem]">
            <div className="p-6 pt-0">
              <Tabs defaultValue="general" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="general">General</TabsTrigger>
                  <TabsTrigger value="camera" disabled={!hasExifData}>Camera</TabsTrigger>
                  <TabsTrigger value="technical" disabled={!hasExifData}>Technical</TabsTrigger>
                </TabsList>

                <TabsContent value="general" className="space-y-4 mt-4">
                  {/* File Information */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Info className="h-4 w-4 text-muted-foreground" />
                      <h3 className="font-medium">File Details</h3>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Name:</span>
                        <span className="font-mono text-xs truncate max-w-40" title={metadata.fileName}>
                          {metadata.fileName}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Size:</span>
                        <span>{formatFileSize(metadata.fileSize)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Type:</span>
                        <Badge variant="outline" className="text-xs">
                          {metadata.fileType}
                        </Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Dimensions:</span>
                        <span className="font-mono">
                          {metadata.dimensions.width} × {metadata.dimensions.height}
                        </span>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Date and Location */}
                  {(metadata.dateTime || metadata.gps) && (
                    <>
                      <div>
                        {metadata.dateTime && (
                          <>
                            <div className="flex items-center gap-2 mb-3">
                              <Calendar className="h-4 w-4 text-muted-foreground" />
                              <h3 className="font-medium">Date & Time</h3>
                            </div>
                            <p className="text-sm text-muted-foreground mb-4">
                              {new Date(metadata.dateTime.replace(/:/g, '-').replace(' ', 'T')).toLocaleString()}
                            </p>
                          </>
                        )}
                        
                        {metadata.gps && (
                          <>
                            <div className="flex items-center gap-2 mb-3">
                              <MapPin className="h-4 w-4 text-muted-foreground" />
                              <h3 className="font-medium">Location</h3>
                            </div>
                            <div className="space-y-1 text-sm">
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Latitude:</span>
                                <span className="font-mono text-xs">
                                  {metadata.gps.latitude?.toFixed(6)}°
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Longitude:</span>
                                <span className="font-mono text-xs">
                                  {metadata.gps.longitude?.toFixed(6)}°
                                </span>
                              </div>
                              {metadata.gps.altitude && (
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Altitude:</span>
                                  <span className="font-mono text-xs">
                                    {metadata.gps.altitude.toString()}m
                                  </span>
                                </div>
                              )}
                            </div>
                          </>
                        )}
                      </div>
                    </>
                  )}

                  {!hasExifData && (
                    <>
                      <Separator />
                      <div className="text-center py-4">
                        <Monitor className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                        <p className="text-sm text-muted-foreground">
                          No camera metadata found in this image
                        </p>
                      </div>
                    </>
                  )}
                </TabsContent>

                {hasExifData && (
                  <TabsContent value="camera" className="space-y-4 mt-4">
                    {/* Camera Information */}
                    {metadata.camera && (
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <Camera className="h-4 w-4 text-muted-foreground" />
                          <h3 className="font-medium">Camera</h3>
                        </div>
                        <div className="space-y-2 text-sm">
                          {metadata.camera.make && (
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Make:</span>
                              <span>{metadata.camera.make}</span>
                            </div>
                          )}
                          {metadata.camera.model && (
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Model:</span>
                              <span>{metadata.camera.model}</span>
                            </div>
                          )}
                          {metadata.camera.lens && (
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Lens:</span>
                              <span className="text-xs">{metadata.camera.lens}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    <Separator />

                    {/* Shooting Settings */}
                    {metadata.settings && (
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <Settings className="h-4 w-4 text-muted-foreground" />
                          <h3 className="font-medium">Settings</h3>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          {metadata.settings.focalLength && (
                            <div className="text-center p-2 bg-muted rounded">
                              <div className="font-medium">{metadata.settings.focalLength}</div>
                              <div className="text-xs text-muted-foreground">Focal Length</div>
                            </div>
                          )}
                          {metadata.settings.aperture && (
                            <div className="text-center p-2 bg-muted rounded">
                              <div className="font-medium">{metadata.settings.aperture}</div>
                              <div className="text-xs text-muted-foreground">Aperture</div>
                            </div>
                          )}
                          {metadata.settings.shutterSpeed && (
                            <div className="text-center p-2 bg-muted rounded">
                              <div className="font-medium">{metadata.settings.shutterSpeed}</div>
                              <div className="text-xs text-muted-foreground">Shutter</div>
                            </div>
                          )}
                          {metadata.settings.iso && (
                            <div className="text-center p-2 bg-muted rounded">
                              <div className="font-medium">{metadata.settings.iso}</div>
                              <div className="text-xs text-muted-foreground">ISO</div>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </TabsContent>
                )}

                {hasExifData && (
                  <TabsContent value="technical" className="space-y-4 mt-4">
                    <div>
                      <h3 className="font-medium mb-3">All EXIF Data</h3>
                      <div className="space-y-2 text-xs">
                        {Object.entries(metadata.exif || {}).map(([key, value]) => (
                          <div key={key} className="flex justify-between py-1 border-b border-border/30">
                            <span className="text-muted-foreground font-mono">{key}:</span>
                            <span className="font-mono text-right max-w-32 truncate" title={String(value)}>
                              {String(value)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </TabsContent>
                )}
              </Tabs>
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </motion.div>
  );
}
