import { useState } from "react"
import { Heart } from "lucide-react"

export function Footer() {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <footer className="fixed bottom-0 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-t">
      <div className="container flex h-14 items-center justify-between">
        <p className="mx-6 text-sm text-muted-foreground">
          Built by <a href="https://pythagora.ai" target="_blank" rel="noopener noreferrer">Pythagora</a>
        </p>
        <div 
          className="flex items-center space-x-2 text-xs text-muted-foreground transition-all duration-300 hover:text-emerald-600 cursor-pointer"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <span>FRA Atlas v1.2.0</span>
          <Heart 
            className={`h-3 w-3 transition-all duration-300 ${
              isHovered ? 'text-red-500 scale-110' : 'text-muted-foreground'
            }`}
            fill={isHovered ? 'currentColor' : 'none'}
          />
        </div>
      </div>
    </footer>
  )
}