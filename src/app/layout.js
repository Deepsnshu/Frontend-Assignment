// app/layout.js
import "./globals.css";
import Header from "../components/Header";
import { CartProvider } from "../context/CartContext";

export const metadata = {
  title: "My Store",
  description: "An awesome store",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <main>{children}</main>
        </CartProvider>
      </body>
    </html>
  );
}
