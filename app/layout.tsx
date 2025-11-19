
import './globals.css';
import Navbar from '../components/Navbar';

export const metadata = {
  title: "Ultimate Game Portal",
  description: "Full-featured Game Portal"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-black text-white min-h-screen">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
