import { Manrope } from "next/font/google";
import "./globals.css";
import { ToastProvider } from "@/components/ui/Toast";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata = {
  title: {
    default: "DriveOn — Premium Car Rental",
    template: "%s · DriveOn",
  },
  description:
    "Premium cars. Flexible rentals. Unforgettable journeys. Book hatchbacks, sedans, SUVs and luxury cars across India with DriveOn.",
  keywords: [
    "car rental",
    "self drive cars",
    "luxury car hire",
    "DriveOn",
    "rent a car India",
  ],
};

export const viewport = {
  themeColor: "#f7f6f1",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${manrope.variable} h-full antialiased`}>
      <body className="min-h-full bg-cream text-ink flex flex-col overflow-x-hidden">
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
