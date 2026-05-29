export default function SolarisLogo({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none">
      <ellipse cx="60" cy="65" rx="29" ry="29" fill="#9b7ef8" opacity=".9"/>
      <ellipse cx="60" cy="57" rx="22" ry="12" fill="#c4b5fd" opacity=".45"/>
      <ellipse cx="60" cy="65" rx="53" ry="14" fill="none" stroke="#9b7ef8" strokeWidth="5" opacity=".55"/>
    </svg>
  )
}
