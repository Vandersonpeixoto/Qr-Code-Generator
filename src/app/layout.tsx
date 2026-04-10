import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import './styles.css';

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "Qr Code Generator",
  description: "Qr Code Generator é uma aplicação web que permite criar códigos QR personalizados de forma rápida e fácil. Com uma interface intuitiva, os usuários podem gerar códigos QR para URLs, textos, contatos e muito mais, personalizando cores e estilos para atender às suas necessidades. Ideal para marketing, eventos ou uso pessoal, o Qr Code Generator é a solução perfeita para criar códigos QR exclusivos e funcionais.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${poppins.className}`}>
      <body>{children}</body>
    </html>
  );
}
