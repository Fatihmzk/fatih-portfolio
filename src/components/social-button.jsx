import { Instagram, Linkedin, PenLine, Dribbble, Briefcase } from "lucide-react"

const icons = {
  instagram: Instagram,
  linkedin: Linkedin,
  medium: PenLine,
  dribbble: Dribbble,
  behance: Briefcase,
}

export default function SocialButton({ label, href, icon }) {
  const Icon = icons[icon]

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="
        inline-flex items-center gap-2
        px-4 py-2
        rounded-full
        border border-gray-700
        text-sm text-gray-300
        hover:bg-gray-800 hover:border-gray-600
        transition
      "
    >
      {Icon && <Icon size={16} />}
      {label}
    </a>
  )
}
