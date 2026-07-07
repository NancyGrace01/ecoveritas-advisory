export default function Spinner({ size = 'md', color = 'emerald' }) {
  const sizes = { sm: 'w-5 h-5', md: 'w-8 h-8', lg: 'w-12 h-12' }
  return (
    <div className="flex items-center justify-center">
      <div className={`${sizes[size]} border-4 border-${color}-200 border-t-${color}-500 rounded-full animate-spin`} />
    </div>
  )
}
