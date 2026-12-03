
import "./globals.css";

export const metadata = {
  title: "Algo Hive | WhatsApp Automation",
  description: "Algo Hive WhatsApp Chatbot Dashboard",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
