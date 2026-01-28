import Image from "next/image"
import Link from "next/link"
import Button from "./Button"
import { NAV_LINKS } from "../constants"

const Navbar = () => {
  return (
    <nav className="relative z-30 py-5">
      <div className="flexBetween max-container padding-container">
        
        {/* Logo */}
        <Link href="/">
          <Image src="/hilink-logo.svg" alt="logo" width={74} height={29} />
        </Link>

        {/* Desktop nav links */}
        <ul className="hidden lg:flex gap-12">
          {NAV_LINKS.map((link) => (
            <li key={link.key}>
              <Link
                href={link.href}
                className="regular-16 text-black-100 cursor-pointer transition-all hover:font-bold"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right section */}
        <div className="flex items-center gap-6">
          {/* Login button (desktop only) */}
          <div className="hidden lg:flex">
            <Button
              type="button"
              title="Login"
              icon="/user.svg"
              variant="btn_dark_green"
            />
          </div>

          {/* Mobile menu icon */}
          <Image
            src="/menu.svg"
            alt="menu"
            width={40}
            height={40}
            className="cursor-pointer lg:hidden"
          />
        </div>

      </div>
    </nav>
  )
}

export default Navbar
