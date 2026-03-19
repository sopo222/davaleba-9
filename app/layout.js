import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header>
          <h1>🛍️ My Store</h1>
          <nav>
            <a href="/">Home</a> | <a href="/products">Products</a>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  )};
