import Box from '@mui/material/Box'

export default function BrandMark({ size = 28 }: { size?: number }) {
  return (
    <Box
      component="svg"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 98 100"
      aria-hidden="true"
      sx={{ display: 'block', height: size, width: size }}
    >
      <path fill="#2F5F54" d="M 46 14 A 5 5 0 0 1 46 24 L 26 24 L 26 38 L 40 38 A 5 5 0 0 1 40 48 L 26 48 L 26 56 C 32 56, 38 60, 38 68 L 38 86 A 3 3 0 0 1 32 86 L 32 74 A 2 2 0 0 0 28 74 L 28 86 A 3 3 0 0 1 22 86 L 22 74 A 2 2 0 0 0 18 74 L 18 86 A 3 3 0 0 1 12 86 L 12 68 C 12 60, 14 56, 16 56 L 16 14 Z" />
      <path fill="#2F5F54" d="M 86 14 A 5 5 0 0 1 86 24 L 66 24 L 66 38 L 80 38 A 5 5 0 0 1 80 48 L 66 48 L 66 56 C 78 56, 80 76, 56 88 L 56 14 Z" />
    </Box>
  )
}
