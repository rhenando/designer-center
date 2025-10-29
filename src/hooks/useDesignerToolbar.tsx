import { useState } from "react";
import { Upload, Type, Image, IdCard, Package } from "lucide-react"; // ✅ Added Package icon for Products

export function useDesignerToolbar() {
  // ✅ allow null so we can close the sidebar properly
  const [activeTool, setActiveTool] = useState<string | null>(null);

  // 🧱 Top-level section (Products)
  const primaryItem = {
    key: "products",
    icon: <Package size={28} />,
    label: "Products",
  };

  // 🧱 Other design tools
  const secondaryItems = [
    { key: "text", icon: <Type size={26} />, label: "Add text" },
    { key: "upload", icon: <Upload size={26} />, label: "Upload" },
    { key: "graphics", icon: <Image size={26} />, label: "Graphics" },
    { key: "nameNumber", icon: <IdCard size={26} />, label: "Name & Number" },
  ];

  // ✅ accept string or null
  function handleClick(key: string | null) {
    setActiveTool(key);
    console.log("Selected tool:", key);
  }

  return { primaryItem, secondaryItems, activeTool, handleClick };
}
