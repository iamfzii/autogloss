/**
 * Static blur placeholder data URLs for above-the-fold images
 * These tiny base64 images load instantly and prevent LCP issues
 * 
 * Generated using: https://plaiceholder.co or Sharp library
 */

// Tiny 10x10 blur placeholder for the hero image
// This provides instant visual feedback while the real image loads
export const blurDataURL = {
    // Hero background - dark blue gradient blur
    hero: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAMCAgMCAgMDAwMEAwMEBQgFBQQEBQoHBwYIDAoMCwsKCwsNDhIQDQ4RDgsLEBYQERMUFRUVDA8XGBYUGBIUFRT/2wBDAQMEBAUEBQkFBQkUDQsNFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBT/wAARCAAKAAoDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAABgcI/8QAIxAAAgEEAgICAwAAAAAAAAAAAQIDBAUGEQAHEiExQQgTUf/EABQBAQAAAAAAAAAAAAAAAAAAAAX/xAAcEQABBAMBAAAAAAAAAAAAAAABAAIDBAURMUH/2gAMAwEAAhEDEEA/AJDkXYeR5JcaebH7PRWqyxSFoJJYjLNKASD5Hfpdu9eoB/OrHb3sXJrnWUE+VwWo01FKsn7KCl8C4Un0T7/WtbB/D/Hj7q7v+AJ+rZ/O0XwAAFgQOAAMIF//2Q==',

    // Transformation gallery images - light gray blur
    transformation: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAMCAgMCAgMDAwMEAwMEBQgFBQQEBQoHBwYIDAoMCwsKCwsNDhIQDQ4RDgsLEBYQERMUFRUVDA8XGBYUGBIUFRT/2wBDAQMEBAUEBQkFBQkUDQsNFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBT/wAARCAAKAAoDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAUH/8QAIBAAAgEEAgMBAAAAAAAAAAAAAQIDAAQFESESBhMxQf/EABQBAQAAAAAAAAAAAAAAAAAAAAX/xAAYEQEBAQEBAAAAAAAAAAAAAAABAgADEf/aAAwDAQACEQMRAD8A0HxzybP8jvmN5YWYQxMVVYYiRov7yTz8+ao2moqKUZgZbOWU2NpnuCT/2Q==',

    // Logo placeholder - small square blur
    logo: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAFUlEQVR42mNkYPhfz0AEYBxVSF+FAP5ADfcB9fKuAAAAAElFTkSuQmCC',
}

// Skeleton color for loading states (matches brand)
export const skeletonColors = {
    base: '#e2e8f0', // slate-200
    highlight: '#f1f5f9', // slate-100
}

/**
 * Generate a shimmer gradient for loading states
 * Use this in CSS or inline styles for skeleton loaders
 */
export const shimmerGradient = `
  linear-gradient(
    90deg,
    ${skeletonColors.base} 0%,
    ${skeletonColors.highlight} 50%,
    ${skeletonColors.base} 100%
  )
`
