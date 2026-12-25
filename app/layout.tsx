import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/jetbrains-mono/index.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ashish Kumar — DevOps & Cloud Security",
  description: "DevOps intern at Paytm in Noida, India. Explore Ashish Kumar’s work in payment infrastructure, AWS, Kubernetes and cybersecurity.",
};

export const viewport: Viewport = { colorScheme: "dark light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html:
          'try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch{}'
        }} />
        {children}
      </body>
    </html>
  );
}
