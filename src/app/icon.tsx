import { ImageResponse } from 'next/og'
import { brand } from '@/content/site'

export const size = { width: 48, height: 48 }
export const contentType = 'image/png'

export default function Icon() {
  return new ImageResponse(
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%',
      height: '100%',
      color: '#fffaf4',
      backgroundColor: '#171715',
      fontSize: 18,
      fontWeight: 700,
    }}>
      {brand.wordmark}
    </div>,
    size,
  )
}
