import { useDesignerToolbar } from "@/hooks/useDesignerToolbar";
import { ProductsSidebar } from "@/components/designer/ProductsSidebar";
import { UploadSidebar } from "@/components/designer/UploadSidebar";
import { TextSidebar } from "@/components/designer/TextSidebar";
import { GraphicsSidebar } from "@/components/designer/GraphicsSidebar";
import { NameNumberSidebar } from "@/components/designer/NameNumberSidebar";

type DesignerToolbarProps = {
  onAddText: (text?: string, font?: string) => void;
  selectedText: any | null; // ✅ from DesignerCanvas
  updateSelectedTextStyle: (updates: any) => void; // ✅ for real-time updates
};

export function DesignerToolbar({
  onAddText,
  selectedText,
  updateSelectedTextStyle,
}: DesignerToolbarProps) {
  const { primaryItem, secondaryItems, activeTool, handleClick } =
    useDesignerToolbar();

  const handleAddText = () => {
    onAddText?.();
  };

  return (
    <>
      <div className='flex flex-col items-center py-6 w-20 bg-white border-r relative z-20'>
        {/* Primary Icon (Products) */}
        <button
          onClick={() => handleClick(primaryItem.key)}
          className={`flex flex-col items-center text-gray-700 hover:text-black mb-6 transition-transform ${
            activeTool === primaryItem.key ? "scale-110 text-black" : ""
          }`}
        >
          <div
            className={`p-3 rounded-md transition-all duration-150 ${
              activeTool === primaryItem.key
                ? "bg-gray-200"
                : "hover:bg-gray-100"
            }`}
          >
            {primaryItem.icon}
          </div>
          <span className='text-[12px] mt-1 text-center font-semibold'>
            {primaryItem.label}
          </span>
        </button>

        <div className='w-8 border-b border-gray-300 mb-4' />

        {/* Secondary Tools */}
        {secondaryItems.map((item) => (
          <button
            key={item.key}
            onClick={() => {
              handleClick(item.key);
              if (item.key === "text") handleAddText();
            }}
            className={`flex flex-col items-center text-gray-600 hover:text-black my-2 transition-transform ${
              activeTool === item.key ? "scale-110 text-black" : ""
            }`}
          >
            <div
              className={`p-2 rounded-md transition-all duration-150 ${
                activeTool === item.key ? "bg-gray-200" : "hover:bg-gray-100"
              }`}
            >
              {item.icon}
            </div>
            <span className='text-[12px] mt-1 text-center font-bold'>
              {item.label}
            </span>
          </button>
        ))}
      </div>

      {/* Sidebars */}
      <ProductsSidebar
        isOpen={activeTool === "products"}
        onClose={() => handleClick(null)}
      />
      <UploadSidebar
        isOpen={activeTool === "upload"}
        onClose={() => handleClick(null)}
      />
      <TextSidebar
        isOpen={activeTool === "text"}
        selectedText={selectedText}
        onStyleChange={updateSelectedTextStyle}
        onClose={() => handleClick(null)}
        onAddText={(text, font) => onAddText(text, font)}
      />
      <GraphicsSidebar
        isOpen={activeTool === "graphics"}
        onClose={() => handleClick(null)}
      />
      <NameNumberSidebar
        isOpen={activeTool === "nameNumber"}
        onClose={() => handleClick(null)}
      />
    </>
  );
}
