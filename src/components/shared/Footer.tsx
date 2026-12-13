import Link from "next/link";

const exploreLinks = [
  { name: "Home", href: "/" },
  { name: "Books", href: "/books" },
  { name: "Listed Books", href: "/listed-books" },
  { name: "Pages to Read", href: "/pages-read" },
];

const libraryLinks = [
  { name: "Browse All Books", href: "/books" },
  { name: "Your Listed Books", href: "/listed-books" },
  { name: "Pages to Read Chart", href: "/pages-read" },
];

const linkClassName =
  "text-gray-300 transition-colors hover:text-[#23BE0A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#23BE0A]";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-[#131313] text-gray-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex items-center justify-center rounded-lg bg-[#23BE0A] p-2 text-[#131313]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                </svg>
              </span>
              <span className="font-[Playfair_Display] text-2xl font-bold text-white">
                Book Vibe
              </span>
            </Link>
            <p className="mt-4 max-w-sm leading-7 text-gray-400">
              A cozy corner for book lovers to browse books, track the pages
              they have read, and build a wishlist of what to read next.
            </p>
            <a
              href="https://github.com/shirsendu-dev/Book-Vibe-NextJs-App"
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-5 inline-flex items-center gap-1.5 font-medium ${linkClassName}`}
            >
              View source on GitHub
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M7 17L17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </a>
          </div>

          {/* Explore */}
          <nav aria-label="Footer">
            <h2 className="font-[Playfair_Display] text-base font-semibold tracking-wide text-white">
              Explore
            </h2>
            <ul className="mt-4 space-y-3">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClassName}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Your library */}
          <nav aria-label="Your library">
            <h2 className="font-[Playfair_Display] text-base font-semibold tracking-wide text-white">
              Your Library
            </h2>
            <ul className="mt-4 space-y-3">
              {libraryLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClassName}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col items-center justify-between gap-2 border-t border-white/10 py-6 text-sm text-gray-400 sm:flex-row">
          <p>© {currentYear} Book Vibe. All rights reserved.</p>
          <p>Built with Next.js, Tailwind CSS and daisyUI.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
