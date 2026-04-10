"use client";

import { QRCodeCanvas } from "qrcode.react";
import { FaUpload } from "react-icons/fa";
import Image from "next/image";
import { useState } from "react";
import { useRef } from "react";

export default function Home() {
  const [linkValue, setLinkValue] = useState<string>("");
  const [fgColor, setFgColor] = useState<string>("#000000");
  const [bgColor, setBgColor] = useState<string>("#ffffff");
  const [logoUrl, setLogoUrl] = useState<string>(
    "https://static.zpao.com/favicon.png",
  );
  const [logoSize, setLogoSize] = useState<number>(38);
  const qrCodeRef = useRef<HTMLDivElement>(null);

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      const reader = new FileReader();

      reader.onload = () => {
        if (reader.result) {
          setLogoUrl(reader.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDownload = () => {
    if (!qrCodeRef.current) return;

    const canvas = qrCodeRef.current.querySelector("canvas");
    if (!canvas) return;

    const link = document.createElement("a");

    link.href = canvas.toDataURL("image/png");
    link.download = "qr-code.png";
    link.click();
  };

  return (
    <main className="container">
      <section className="title-container">
        <h1 className="page-title">
          Gere e customize QR Codes <span>dinâmicos</span>
        </h1>
        <Image
          src="/arrow.svg"
          alt="detail"
          className="arrow-detail"
          width={70}
          height={70}
        />
      </section>

      <section className="qr-code-container">
        <div className="qr-code">
          <div className="link-input">
            <label htmlFor="link">Digite seu link</label>
            <input
              type="text"
              id="link"
              placeholder="Seu link aqui"
              value={linkValue}
              onChange={(e) => setLinkValue(e.target.value)}
            />
          </div>
          <div className="qr-code-preview">
            <p>QR Code Preview</p>

            <div ref={qrCodeRef}>
              <QRCodeCanvas
                value={linkValue}
                title={linkValue}
                size={180}
                fgColor={fgColor}
                bgColor={bgColor}
                imageSettings={{
                  src: logoUrl,
                  x: undefined,
                  y: undefined,
                  height: logoSize,
                  width: logoSize,
                  opacity: 1,
                  excavate: true,
                  crossOrigin: "anonymous",
                }}
              />
            </div>
          </div>
        </div>
        <div className="qr-code-customization">
          <div className="customization-container">
            <h3>Cores</h3>
            <div className="input-container colors">
              <div className="input-box">
                <label htmlFor="fgColor">Cor Principal</label>
                <input
                  type="color"
                  className="input-color"
                  id="fgColor"
                  value={fgColor}
                  onChangeCapture={(e) => setFgColor(e.target.value)}
                />
              </div>

              <div className="input-box">
                <label htmlFor="bgColor">Cor do Fundo</label>
                <input
                  type="color"
                  className="input-color"
                  id="bgColor"
                  value={bgColor}
                  onChangeCapture={(e) => setBgColor(e.target.value)}
                />
              </div>
            </div>
          </div>
          <div className="customization-container">
            <h3>Logo</h3>
            <div className="input-container">
              <div className="input-box">
                <label htmlFor="logo">Insira sua logo</label>
                <input
                  type="file"
                  className="input-file"
                  id="logo"
                  accept="image/*"
                  onChange={handleLogoChange}
                />
                <button className="input-file-button">
                  <FaUpload />
                  Selecionar Imagem
                </button>
              </div>

              <div className="input-box">
                <label htmlFor="logoSize">Tamanho da Logo</label>
                <select
                  name="logoSize"
                  id="logoSize"
                  value={logoSize}
                  onChange={(e) => setLogoSize(Number(e.target.value))}
                >
                  <option value="24">24px x 24px</option>
                  <option value="38">38px x 38px</option>
                  <option value="50">50px x 50px</option>
                </select>
              </div>
            </div>
          </div>
          <button className="download-button" onClick={handleDownload}>
            Baixar Qr Code
          </button>
        </div>
      </section>
    </main>
  );
}
