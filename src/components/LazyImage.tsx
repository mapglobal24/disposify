import React from 'react'
import Image from 'next/image'
import { useLazyImage } from '../utils/useIntersectionObserver'

interface LazyImageProps {
  src: string
  alt: string
  width?: number
  height?: number
  fill?: boolean
  className?: string
  sizes?: string
  quality?: number
  priority?: boolean
  placeholder?: 'blur' | 'empty'
  blurDataURL?: string
  onClick?: () => void
  triggerOnce?: boolean
}

export default function LazyImage({
  src,
  alt,
  width,
  height,
  fill = false,
  className = '',
  sizes,
  quality = 80,
  priority = false,
  placeholder = 'blur',
  blurDataURL,
  onClick,
  triggerOnce = false
}: LazyImageProps) {
  const { elementRef, isIntersecting } = useLazyImage(triggerOnce)

  // Default blur placeholder if none provided
  const defaultBlurDataURL = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="

  return (
    <div 
      ref={elementRef} 
      className={`relative overflow-hidden ${className}`}
      onClick={onClick}
    >
      {/* Placeholder/Blur Image */}
      {!isIntersecting && !priority && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse">
          {placeholder === 'blur' && (
            <Image
              src={blurDataURL || defaultBlurDataURL}
              alt=""
              fill
              className="object-cover opacity-50"
              sizes="100vw"
              priority={false}
            />
          )}
        </div>
      )}

      {/* Main Image - Only render when intersecting or priority */}
      {(isIntersecting || priority) && (
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          fill={fill}
          className={`object-cover transition-opacity duration-500 ${
            isIntersecting ? 'opacity-100' : 'opacity-0'
          }`}
          sizes={sizes}
          quality={quality}
          priority={priority}
          placeholder={placeholder}
          blurDataURL={blurDataURL || defaultBlurDataURL}
          loading={priority ? 'eager' : 'lazy'}
        />
      )}
    </div>
  )
}
