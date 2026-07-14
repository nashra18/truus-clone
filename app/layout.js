
import "./globals.css";


export const metadata = {
  title: "Creative Agency",
  description: "we make creative website and advertising for you ",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
