# FrameMark - Extract Image Metadata Instantly

A modern, privacy-first tool for extracting and analyzing image metadata and EXIF data. Built with Next.js, ShadCN/UI, and Framer Motion.

![FrameMark Screenshot](./public/screenshot.png)

## Features

- 📸 **Camera Detection**: Automatically identify camera make, model, and lens information
- ⚙️ **Shooting Settings**: Extract focal length, aperture, shutter speed, ISO, and more
- 📍 **GPS Location**: View embedded coordinates, altitude, and location data
- 🔍 **Zoom & Pan**: Navigate large images with smooth controls
- 📤 **Export Metadata**: Save extracted data as JSON files
- 📱 **Mobile-Friendly**: Fully responsive design for any device
- ⚡ **Instant**: Real-time metadata extraction
- 🔒 **Privacy-First**: All processing happens locally in your browser

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/your-username/frame-mark.git
cd frame-mark
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

### Basic Workflow

1. **Upload an Image**: Click "Upload Image" or drag and drop a file
2. **View Metadata**: Automatically extracted EXIF data displayed in info panel
3. **Explore Details**: Browse camera settings, shooting information, and GPS data
4. **Zoom & Navigate**: Use zoom controls to examine high-resolution images
5. **Export Data**: Save extracted metadata as JSON for analysis or archival

### Supported Formats

- **Images**: JPG, PNG, GIF, WebP, SVG, TIFF
- **Cameras**: All major brands (Canon, Nikon, Sony, Fujifilm, etc.)
- **Data Types**: EXIF, GPS, camera settings, technical specifications

### Metadata Structure

Extracted metadata includes:
```typescript
interface ImageMetadata {
  // File information
  fileName: string;
  fileSize: number;
  fileType: string;
  dimensions: { width: number; height: number; };
  
  // Camera information
  camera?: {
    make?: string;     // Camera manufacturer
    model?: string;    // Camera model
    lens?: string;     // Lens information
  };
  
  // Shooting settings
  settings?: {
    focalLength?: string;   // e.g., "70mm"
    aperture?: string;      // e.g., "f/2.8"
    shutterSpeed?: string;  // e.g., "1/200s"
    iso?: string;          // e.g., "ISO100"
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
}
```

## Technology Stack

- **Framework**: [Next.js 15](https://nextjs.org/) with App Router
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Components**: [ShadCN/UI](https://ui.shadcn.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **EXIF Extraction**: [EXIF.js](https://github.com/exif-js/exif-js)
- **State**: React hooks for metadata management

## Project Structure

```
frame-mark/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles and Tailwind config
│   ├── layout.tsx         # Root layout component
│   ├── page.tsx          # Homepage
│   └── playground/       # Dedicated playground page
├── components/           # React components
│   ├── ui/              # ShadCN/UI components
│   ├── navbar.tsx       # Navigation header
│   ├── hero.tsx         # Landing page hero
│   ├── playground.tsx   # Main metadata extractor interface
│   ├── image-info-panel.tsx  # Metadata display component
│   ├── features.tsx     # Feature showcase
│   └── ...             # Other page sections
├── lib/                # Utility functions
│   └── image-metadata.ts    # EXIF extraction logic
├── types/              # TypeScript definitions
│   ├── image-metadata.ts    # Metadata interfaces
│   └── bookmark.ts     # Legacy bookmark types
└── public/           # Static assets
```

## Development

### Adding New Features

1. **Components**: Add new UI components to `components/`
2. **Types**: Define TypeScript interfaces in `types/`
3. **Styles**: Extend Tailwind classes in `globals.css`

### Customization

- **Colors**: Modify CSS variables in `globals.css`
- **Fonts**: Update font imports in `layout.tsx`
- **Animations**: Extend Framer Motion variants in components

### Building for Production

```bash
npm run build
npm start
```

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [ShadCN](https://twitter.com/shadcn) for the incredible UI component library
- [Framer](https://www.framer.com/) for the smooth animation library
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Radix UI](https://www.radix-ui.com/) for the accessible primitives

---

**Live Demo**: [framemark.app](https://framemark.app)  
**Feedback**: [hello@framemark.app](mailto:hello@framemark.app)
