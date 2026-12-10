import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/", active: true },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  return (
    <header className="p-3 sm:p-4">
      <nav
        aria-label="Main"
        className="flex flex-wrap items-center rounded-[28px] bg-white px-5 py-5 shadow-[0_4px_24px_rgba(76,29,149,0.06)] sm:px-6 lg:px-12 lg:py-7 mx-auto max-w-[1600px]"
      >
        <Link
          href="/"
          aria-label="FixMate home"
          className="flex shrink-0 items-center gap-2.5 sm:gap-3"
        >
          <Image
            src="/Images/02_fixmate_logo-Photoroom.png"
            alt="FixMate"
            width={485}
            height={155}
            preload
            className="h-7 w-auto sm:h-8 lg:h-10"
          />
        </Link>

        <ul className="order-last mt-5 flex w-full list-none items-center justify-center gap-5 sm:gap-6 lg:order-none lg:mt-0 lg:ml-14 lg:w-auto lg:justify-start lg:gap-10">
          {navLinks.map((link) => {
            const className = `relative inline-flex pb-2 text-[15px] transition-colors lg:text-base ${link.active
              ? "font-medium text-[#7c3aed]"
              : "text-[#333333] hover:text-[#7c3aed]"
              }`;
            const content = (
              <>
                {link.label}
                {link.active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[3px] rounded-full bg-[#7c3aed]"
                  />
                )}
              </>
            );

            return (
              <li key={link.label}>
                {link.href === "/" ? (
                  <Link
                    href="/"
                    className={className}
                    aria-current={link.active ? "page" : undefined}
                  >
                    {content}
                  </Link>
                ) : (
                  <a href={link.href} className={className}>
                    {content}
                  </a>
                )}
              </li>
            );
          })}
        </ul>

        <div className="ml-auto flex shrink-0 items-center gap-3 sm:gap-4">
          <a
            href="#login"
            className="inline-flex h-11 items-center justify-center rounded-full border-2 border-[#7c3aed] px-5 text-[15px] font-medium text-[#7c3aed] transition-colors hover:bg-[#7c3aed]/10 sm:h-12 sm:px-6 lg:text-base"
          >
            Login
          </a>
          <a
            href="#signup"
            className="inline-flex h-11 items-center justify-center rounded-full bg-[#7c3aed] px-5 text-[15px] font-medium text-white transition-colors hover:bg-[#6d28d9] sm:h-12 sm:px-6 lg:text-base"
          >
            Sign Up
          </a>
        </div>
      </nav>
    </header>
  );
}
