export interface ImageMetadata {
  // File information
  fileName: string;
  fileSize: number;
  fileType: string;
  dimensions: {
    width: number;
    height: number;
  };
  
  // Camera information
  camera?: {
    make?: string;
    model?: string;
    lens?: string;
  };
  
  // Shooting settings
  settings?: {
    focalLength?: string;
    aperture?: string;
    shutterSpeed?: string;
    iso?: string;
    exposureMode?: string;
    flashMode?: string;
    whiteBalance?: string;
  };
  
  // Date and location
  dateTime?: string;
  gps?: {
    latitude?: number;
    longitude?: number;
    altitude?: number;
  };
  
  // Additional EXIF data
  exif?: {
    [key: string]: any;
  };
}
