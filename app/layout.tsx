import './globals.css';

// Pages that have no link of their own in the top bar
const OTHER_TOOLS: [string, string][] = [
  ['/aem-visualizer', 'AEM Visualizer'],
  ['/bases-ranking', 'Bases Ranking'],
  ['/bid-update', 'Bid Update'],
  ['/historical-analysis', 'Historical Analysis'],
  ['/inflation', 'Inflation Index'],
  ['/planet-repairs', 'Planet Repairs'],
  ['/pmmg', 'PMMG Leaderboard'],
  ['/pmmg-gdp', 'PMMG GDP'],
  ['/pmmg-mms', 'PMMG MMS'],
  ['/best-recipes-history', 'Recipe History'],
  ['/resupply', 'Resupply'],
  ['/star-map', 'Star Map'],
  ['/xit-converter', 'XIT Converter'],
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <title>PRUN Production Optimizer</title>
      </head>
      <body>
        <nav className="terminal-nav">
          <a href="/">Main Report</a>
          <a href="/best-recipes">Best Recipes</a>
          <details className="nav-dropdown">
            <summary>Other Tools</summary>
            <div className="nav-dropdown-menu">
              {OTHER_TOOLS.map(([href, label]) => (
                <a key={href} href={href}>{label}</a>
              ))}
            </div>
          </details>
        </nav>
        <main className="terminal-container">
          {children}
        </main>
      </body>
    </html>
  );
}
