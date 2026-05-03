# Favicon Setup Instructions

This portfolio currently has an SVG placeholder favicon. To generate proper favicon files in all sizes, follow these steps:

## Option 1: Using Online Tools (Easiest)

1. **Create Your Logo/Icon**
   - Design a square logo/icon (recommended: 512x512px)
   - Save as PNG with transparent background

2. **Generate Favicons**
   - Visit [Favicon.io](https://favicon.io/) or [RealFaviconGenerator](https://realfavicongenerator.net/)
   - Upload your logo image
   - Download the generated favicon package

3. **Replace Files**
   - Extract the downloaded files
   - Replace the following files in the `/public` folder:
     - `favicon.ico` (16x16, 32x32, 48x48)
     - `favicon-16x16.png`
     - `favicon-32x32.png`
     - `apple-touch-icon.png` (180x180)
     - `android-chrome-192x192.png`
     - `android-chrome-512x512.png`

## Option 2: Using ImageMagick (Command Line)

If you have ImageMagick installed:

```bash
# Create different sizes from your source image
convert logo.png -resize 16x16 favicon-16x16.png
convert logo.png -resize 32x32 favicon-32x32.png
convert logo.png -resize 180x180 apple-touch-icon.png
convert logo.png -resize 192x192 android-chrome-192x192.png
convert logo.png -resize 512x512 android-chrome-512x512.png

# Create .ico file (multi-size)
convert logo.png -define icon:auto-resize=16,32,48 favicon.ico
```

## Current Placeholder

The current `favicon.svg` contains a simple "P" letter with gradient. You should replace this with your own branding.

## Files Required

- ✅ `favicon.ico` - Main favicon (16x16, 32x32, 48x48 multi-size)
- ✅ `favicon-16x16.png` - Small size for browser tabs
- ✅ `favicon-32x32.png` - Standard size
- ✅ `apple-touch-icon.png` - iOS home screen icon (180x180)
- ✅ `android-chrome-192x192.png` - Android home screen
- ✅ `android-chrome-512x512.png` - Android splash screen
- ✅ `site.webmanifest` - PWA manifest (already configured)

## Testing

After adding your favicons:
1. Clear browser cache
2. Reload your site
3. Check the browser tab icon
4. Test on mobile devices (iOS Safari, Android Chrome)

## Design Tips

- Use simple, recognizable shapes
- Ensure good contrast at small sizes
- Test in both light and dark browser themes
- Use your brand colors
- Square aspect ratio works best
