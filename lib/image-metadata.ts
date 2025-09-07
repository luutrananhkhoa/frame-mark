import EXIF from 'exif-js';
import { ImageMetadata } from '@/types/image-metadata';

export function extractImageMetadata(file: File, imageElement: HTMLImageElement): Promise<ImageMetadata> {
  return new Promise((resolve) => {
    const metadata: ImageMetadata = {
      fileName: file.name,
      fileSize: file.size,
      fileType: file.type,
      dimensions: {
        width: imageElement.naturalWidth,
        height: imageElement.naturalHeight,
      },
    };

    // Extract EXIF data
    EXIF.getData(imageElement, function(this: HTMLImageElement) {
      const exifData = EXIF.getAllTags(this);
      
      if (Object.keys(exifData).length > 0) {
        metadata.exif = exifData;
        
        // Camera information
        metadata.camera = {
          make: exifData.Make,
          model: exifData.Model,
          lens: exifData.LensModel || exifData.LensSpecification,
        };
        
        // Shooting settings
        metadata.settings = {
          focalLength: exifData.FocalLength ? `${exifData.FocalLength}mm` : undefined,
          aperture: exifData.FNumber ? `f/${exifData.FNumber}` : undefined,
          shutterSpeed: formatShutterSpeed(exifData.ExposureTime),
          iso: exifData.ISOSpeedRatings ? `ISO${exifData.ISOSpeedRatings}` : undefined,
          exposureMode: getExposureMode(exifData.ExposureMode),
          flashMode: getFlashMode(exifData.Flash),
          whiteBalance: getWhiteBalance(exifData.WhiteBalance),
        };
        
        // Date and time
        if (exifData.DateTime || exifData.DateTimeOriginal) {
          metadata.dateTime = exifData.DateTimeOriginal || exifData.DateTime;
        }
        
        // GPS information
        if (exifData.GPSLatitude && exifData.GPSLongitude) {
          metadata.gps = {
            latitude: convertDMSToDD(exifData.GPSLatitude, exifData.GPSLatitudeRef),
            longitude: convertDMSToDD(exifData.GPSLongitude, exifData.GPSLongitudeRef),
            altitude: exifData.GPSAltitude,
          };
        }
      }
      
      resolve(metadata);
    });
  });
}

function formatShutterSpeed(exposureTime: number | undefined): string | undefined {
  if (!exposureTime) return undefined;
  
  if (exposureTime >= 1) {
    return `${exposureTime}s`;
  } else {
    const denominator = Math.round(1 / exposureTime);
    return `1/${denominator}s`;
  }
}

function getExposureMode(mode: number | undefined): string | undefined {
  if (mode === undefined) return undefined;
  
  const modes: { [key: number]: string } = {
    0: 'Auto',
    1: 'Manual',
    2: 'Auto bracket',
  };
  
  return modes[mode] || `Unknown (${mode})`;
}

function getFlashMode(flash: number | undefined): string | undefined {
  if (flash === undefined) return undefined;
  
  const flashModes: { [key: number]: string } = {
    0: 'No flash',
    1: 'Flash fired',
    5: 'Flash fired, return not detected',
    7: 'Flash fired, return detected',
    9: 'Flash fired, compulsory flash mode',
    13: 'Flash fired, compulsory flash mode, return not detected',
    15: 'Flash fired, compulsory flash mode, return detected',
    16: 'Flash did not fire, compulsory flash mode',
    24: 'Flash did not fire, auto mode',
    25: 'Flash fired, auto mode',
    29: 'Flash fired, auto mode, return not detected',
    31: 'Flash fired, auto mode, return detected',
    32: 'No flash function',
    65: 'Flash fired, red-eye reduction mode',
    69: 'Flash fired, red-eye reduction mode, return not detected',
    71: 'Flash fired, red-eye reduction mode, return detected',
    73: 'Flash fired, compulsory flash mode, red-eye reduction mode',
    77: 'Flash fired, compulsory flash mode, red-eye reduction mode, return not detected',
    79: 'Flash fired, compulsory flash mode, red-eye reduction mode, return detected',
    89: 'Flash fired, auto mode, red-eye reduction mode',
    93: 'Flash fired, auto mode, return not detected, red-eye reduction mode',
    95: 'Flash fired, auto mode, return detected, red-eye reduction mode',
  };
  
  return flashModes[flash] || `Unknown (${flash})`;
}

function getWhiteBalance(wb: number | undefined): string | undefined {
  if (wb === undefined) return undefined;
  
  const whiteBalanceModes: { [key: number]: string } = {
    0: 'Auto',
    1: 'Manual',
  };
  
  return whiteBalanceModes[wb] || `Unknown (${wb})`;
}

function convertDMSToDD(dms: number[], ref: string): number {
  let dd = dms[0] + dms[1] / 60 + dms[2] / 3600;
  if (ref === 'S' || ref === 'W') dd = dd * -1;
  return dd;
}

export function formatFileSize(bytes: number): string {
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  if (bytes === 0) return '0 Bytes';
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
}
