"use client"

export default function Footer() {
  return (
    /* Updated footer with arcade aesthetic and game branding */
    <footer className="bg-gradient-to-r from-background via-background to-background border-t-4 border-primary py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-black text-2xl text-foreground mb-4 uppercase tracking-wider">
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                NinjaStreet3d
              </span>
            </h3>
            <p className="text-sm text-foreground/70">The ultimate 3D motorcycle racing experience.</p>
          </div>
          <div>
            <h4 className="font-black text-foreground mb-4 uppercase tracking-wider text-secondary">Game</h4>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li>
                <a href="#" className="hover:text-primary transition font-semibold">
                  Download
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition font-semibold">
                  How to Play
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition font-semibold">
                  Updates
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-black text-foreground mb-4 uppercase tracking-wider text-secondary">Community</h4>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li>
                <a href="#" className="hover:text-primary transition font-semibold">
                  Discord
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition font-semibold">
                  Twitter
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition font-semibold">
                  Forums
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-black text-foreground mb-4 uppercase tracking-wider text-secondary">Legal</h4>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li>
                <a href="#" className="hover:text-primary transition font-semibold">
                  Privacy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition font-semibold">
                  Terms
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition font-semibold">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-primary/30 pt-8 text-center text-sm text-foreground/70">
          <p className="font-semibold">© 2025 NinjaStreet3D </p>
        </div>
      </div>
    </footer>
  )
}
