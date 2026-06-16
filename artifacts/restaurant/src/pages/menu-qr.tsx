import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { QRCodeSVG } from "qrcode.react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download } from "lucide-react";

export default function MenuQR() {
  const [activeTab, setActiveTab] = useState("table");
  const menuUrl = window.location.origin + "/#menu";

  const downloadQR = () => {
    const svg = document.getElementById("qr-code-svg");
    if (!svg) return;
    
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();
    
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      if(ctx) {
        ctx.fillStyle = "#FFF8F0"; // Background color
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0);
      }
      const pngFile = canvas.toDataURL("image/png");
      const downloadLink = document.createElement("a");
      downloadLink.download = `SpiceGarden_Menu_QR_${activeTab}.png`;
      downloadLink.href = `${pngFile}`;
      downloadLink.click();
    };
    
    img.src = "data:image/svg+xml;base64," + btoa(svgData);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Helmet>
        <title>Digital Menu QR | Spice Garden</title>
      </Helmet>
      
      <Navbar />

      <main className="flex-grow container mx-auto px-4 py-24 max-w-4xl pt-32">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-serif font-bold text-foreground mb-4">Digital Menu QR Codes</h1>
          <p className="text-muted-foreground text-lg">Generate and download QR codes for your tables and counters.</p>
        </div>

        <Tabs defaultValue="table" onValueChange={setActiveTab} className="w-full max-w-2xl mx-auto">
          <TabsList className="grid w-full grid-cols-2 mb-8 h-12">
            <TabsTrigger value="table" className="text-lg">Table Tent</TabsTrigger>
            <TabsTrigger value="counter" className="text-lg">Counter Display</TabsTrigger>
          </TabsList>
          
          <div className="bg-card border border-border rounded-3xl p-8 flex flex-col items-center justify-center shadow-lg relative overflow-hidden">
            {/* Background design elements */}
            <div className="absolute top-0 left-0 w-full h-2 bg-primary" />
            
            <div className="mb-8 text-center space-y-2 mt-4">
              <h2 className="text-3xl font-serif font-bold text-primary tracking-tight">Spice Garden</h2>
              <p className="text-foreground font-medium uppercase tracking-widest text-sm">Authentic North Indian</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8 inline-block">
              <QRCodeSVG 
                id="qr-code-svg"
                value={menuUrl} 
                size={250}
                level="Q"
                includeMargin={true}
                fgColor="#3D1C02" /* Foreground */
                bgColor="#ffffff"
                imageSettings={{
                  src: "/favicon.svg", // We can use the default vite icon as a placeholder
                  x: undefined,
                  y: undefined,
                  height: 40,
                  width: 40,
                  excavate: true,
                }}
              />
            </div>

            <div className="text-center space-y-2 mb-8">
              <h3 className="text-2xl font-bold text-foreground">Scan to view menu</h3>
              {activeTab === "table" ? (
                <p className="text-muted-foreground">Please order with your server when ready</p>
              ) : (
                <p className="text-muted-foreground">Order at the counter when you're ready</p>
              )}
            </div>

            <Button onClick={downloadQR} size="lg" className="w-full sm:w-auto gap-2">
              <Download className="w-5 h-5" />
              Download as PNG
            </Button>
          </div>
        </Tabs>
      </main>

      <Footer />
    </div>
  );
}
