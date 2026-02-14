

export function Footer() {
  return (
     
          <footer className="border-t border-white/10 bg-black/60">
            <div className="mx-auto max-w-6xl px-6 py-12 grid gap-8 md:grid-cols-4 text-sm text-white/70">
              <div>
                <div className="text-white font-semibold mb-2">Flowwhip</div>
                <p>Automate without limits.</p>
                <p className="text-sm text-gray-500">
        &copy; {new Date().getFullYear()} Flowwhip. All rights reserved.
      </p>
              </div>

              <div>
                <div className="text-white mb-2">Product</div>
                <ul className="space-y-1">
                  <li>Features</li>
                  <li>Templates</li>
                  <li>Integrations</li>
                </ul>
              </div>
              <div>
                <div className="text-white mb-2">Resources</div>
                <ul className="space-y-1">
                  <li>Docs</li>
                  <li>Community</li>
                  <li>Case Studies</li>
                </ul>
              </div>
              <div>
                
                <div className="text-white mb-2">Company</div>
                <ul className="space-y-1">
                  <li>Enterprise</li>
                  <li>Pricing</li>
                  <li>Careers</li>
                </ul>
              </div>
            </div>
          </footer>


    );
}