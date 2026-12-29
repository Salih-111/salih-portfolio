import { useState } from "react"
import { Menu, Moon, Sun, X } from "lucide-react"

type NavbarProps = { isDark: boolean; onToggleTheme: () => void }

function Navbar({ isDark, onToggleTheme }: NavbarProps) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  const links = ["About", "Skills", "Projects", "Contact"].map(label => (
    <a key={label} href={"#" + label.toLowerCase()} onClick={close}
      className="py-3 text-sm text-[var(--text-muted)] hover:text-[var(--text)]">
      {label}
    </a>
  ))
  const resume = (
    <a href="/Salih_Resume.pdf" download onClick={close}
      className="rounded-full bg-[var(--accent)] px-5 py-2.5 text-center text-sm font-medium text-white">
      Download Resume
    </a>
  )
  const control = "grid size-10 place-items-center rounded-full border border-[var(--border)] bg-[var(--surface-soft)]"
  return (
    <nav aria-label="Main" onKeyDown={event => {
      if (event.key === "Escape" && open) {
        close()
        document.getElementById("menu-toggle")?.focus()
      }
    }} className="sticky top-0 z-50 border-b border-[var(--border)] text-[var(--text)] backdrop-blur-md"
      style={{ backgroundColor: "color-mix(in srgb, var(--bg) 90%, transparent)" }}>
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-center justify-between gap-4 py-4">
          <a href="#home" onClick={close} className="text-xl font-bold tracking-[0.25em]">SALIH</a>
          <div className="hidden items-center gap-6 md:flex">{links}</div>
          <div className="flex items-center gap-3">
            <button type="button" className={control} onClick={onToggleTheme}
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}>
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <div className="hidden md:flex">{resume}</div>
            <button type="button" id="menu-toggle" className={control + " md:hidden"}
              aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}
              aria-controls="mobile-nav" onClick={() => setOpen(value => !value)}>
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        <div id="mobile-nav" className={open ? "flex flex-col pb-5 md:hidden" : "hidden"}>
          {links}{resume}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
