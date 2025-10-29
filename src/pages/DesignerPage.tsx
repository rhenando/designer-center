import { useState } from "react";
import { DesignerToolbar } from "@/components/DesignerToolbar";
import { DesignerCanvas } from "@/components/DesignerCanvas";
import { DesignerSidebar } from "@/components/DesignerSidebar";
import { Button } from "@/components/ui/button";
import { Minus, Plus } from "lucide-react";

export default function DesignerPage() {
  const [zoom, setZoom] = useState(1);
  const [view, setView] = useState<
    "front" | "back" | "sleeveLeft" | "sleeveRight"
  >("front");

  const [addTextTrigger, setAddTextTrigger] = useState(0);

  // 🧱 Default new text state (completely empty now)
  const [lastTextData, setLastTextData] = useState<{
    text: string;
    font: string;
  }>({
    text: "", // ✅ blank — no placeholder text at all
    font: "Arial",
  });

  // 🧩 When Add Text is clicked from toolbar or sidebar
  const handleAddText = (text = "", font = "Arial") => {
    setLastTextData({ text, font });
    setAddTextTrigger((n) => n + 1);
  };

  return (
    <div className='flex h-screen w-full bg-[#f7f7f3] overflow-hidden'>
      {/* Toolbar — pass callback for adding text */}
      <DesignerToolbar
        onAddText={handleAddText}
        selectedText={null}
        updateSelectedTextStyle={() => {}}
      />

      <div className='flex flex-col flex-1'>
        <div className='flex flex-1 items-center justify-center gap-6 px-4'>
          <div className='flex flex-col items-center justify-center flex-1'>
            {/* ✅ Pass all props to canvas */}
            <DesignerCanvas
              zoom={zoom}
              view={view}
              addTextTrigger={addTextTrigger}
              lastTextData={lastTextData}
            />

            {/* ─── Zoom + View Controls ───────────────────── */}
            <div className='flex items-center justify-center gap-4 mt-6'>
              {/* Zoom controls */}
              <div className='flex items-center gap-2 mr-6'>
                <Button
                  variant='outline'
                  size='icon'
                  className='h-8 w-8'
                  onClick={() => setZoom((z) => Math.max(0.5, z - 0.1))}
                >
                  <Minus size={16} />
                </Button>
                <span className='text-sm font-medium text-gray-700 select-none w-10 text-center'>
                  {Math.round(zoom * 100)}%
                </span>
                <Button
                  variant='outline'
                  size='icon'
                  className='h-8 w-8'
                  onClick={() => setZoom((z) => Math.min(2, z + 0.1))}
                >
                  <Plus size={16} />
                </Button>
              </div>

              {/* View buttons */}
              <div className='flex gap-3'>
                {(["front", "back", "sleeveLeft", "sleeveRight"] as const).map(
                  (side) => (
                    <Button
                      key={side}
                      variant={view === side ? "secondary" : "outline"}
                      className={view === side ? "bg-[#5c5830] text-white" : ""}
                      onClick={() => setView(side)}
                    >
                      {side === "sleeveLeft"
                        ? "Sleeve left"
                        : side === "sleeveRight"
                        ? "Sleeve right"
                        : `${
                            side.charAt(0).toUpperCase() + side.slice(1)
                          } side`}
                    </Button>
                  )
                )}
              </div>
            </div>
          </div>

          <DesignerSidebar />
        </div>
      </div>
    </div>
  );
}
