import { useState, useEffect, useRef } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion, AnimatePresence } from "framer-motion";

const fontSamples = [
  "Arial",
  "ABeeZee",
  "Abel",
  "Abhaya Libre",
  "ABORETO",
  "Abril Fatface",
  "Acme",
  "Actor",
  "Adamina",
];

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onAddText: (text: string, font: string, size: number, weight: number) => void;
  selectedText?: {
    id: string;
    text: string;
    font: string;
    fontSize: number;
    color?: string;
  } | null;
  onStyleChange?: (
    updates: Partial<{
      text: string;
      font: string;
      fontSize: number;
      fontWeight: number;
      color: string;
    }>
  ) => void;
};

export function TextSidebar({
  isOpen,
  onClose,
  onAddText,
  selectedText,
  onStyleChange,
}: Props) {
  const [text, setText] = useState("");
  const [selectedFont, setSelectedFont] = useState("Arial");
  const [fontSize, setFontSize] = useState(28);
  const [fontWeight, setFontWeight] = useState<number>(400);
  const [isUserEditing, setIsUserEditing] = useState(false);

  const prevSelectedId = useRef<string | null>(null);

  // 🧠 Sync selected text when a new element is chosen
  useEffect(() => {
    if (selectedText && selectedText.id !== prevSelectedId.current) {
      setText(selectedText.text);
      setSelectedFont(selectedText.font);
      setFontSize(selectedText.fontSize);
      prevSelectedId.current = selectedText.id;
      setIsUserEditing(false);
    }

    // 🧹 If nothing is selected (user just added new text)
    if (!selectedText) {
      setText("");
      setSelectedFont("Arial");
      setFontSize(28);
      setFontWeight(400);
      prevSelectedId.current = null;
      setIsUserEditing(false);
    }
  }, [selectedText]);

  // 🪄 Live update for selected text
  useEffect(() => {
    if (selectedText && onStyleChange && isUserEditing) {
      onStyleChange({
        text,
        font: selectedFont,
        fontSize,
        fontWeight,
      });
    }
  }, [text, selectedFont, fontSize, fontWeight, isUserEditing]);

  const handleAddText = () => {
    if (!text.trim()) return;

    // ✅ Add text to canvas
    onAddText(text, selectedFont, fontSize, fontWeight);

    // ✅ Immediately clear sidebar
    setText("");
    setSelectedFont("Arial");
    setFontSize(28);
    setFontWeight(400);
    setIsUserEditing(false);
    prevSelectedId.current = null;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ x: -400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -400, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className='absolute left-[70px] top-0 w-[380px] h-full bg-white border-l shadow-lg z-10 flex flex-col'
        >
          {/* Header */}
          <div className='flex justify-between items-center px-5 py-4 border-b'>
            <h2 className='text-lg font-semibold'>Text Tools</h2>
            <Button
              variant='ghost'
              size='icon'
              onClick={onClose}
              className='rounded-md hover:bg-gray-100'
            >
              <X size={18} />
            </Button>
          </div>

          {/* Text Input Section */}
          <div className='p-5 border-b space-y-3'>
            <label className='text-xs font-medium text-gray-600'>
              Your Text
            </label>
            <Input
              placeholder='Type your text here...'
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                setIsUserEditing(true);
              }}
              className='bg-gray-50 focus-visible:ring-0 focus-visible:border-gray-300'
            />

            {/* Font Size + Weight Controls */}
            <div className='flex items-center justify-between mt-3'>
              <div className='flex flex-col'>
                <label className='text-xs font-medium text-gray-600 mb-1'>
                  Font Size
                </label>
                <input
                  type='range'
                  min={12}
                  max={100}
                  step={1}
                  value={fontSize}
                  onChange={(e) => {
                    setFontSize(parseInt(e.target.value));
                    setIsUserEditing(true);
                  }}
                  className='w-40 accent-gray-500'
                />
                <span className='text-xs text-gray-500 mt-1'>{fontSize}px</span>
              </div>

              {/* Weight */}
              <div className='flex flex-col items-end'>
                <label className='text-xs font-medium text-gray-600 mb-1'>
                  Weight
                </label>
                <div className='flex gap-2'>
                  {[400, 600, 700].map((w) => (
                    <Button
                      key={w}
                      variant={fontWeight === w ? "secondary" : "outline"}
                      size='sm'
                      onClick={() => {
                        setFontWeight(w);
                        setIsUserEditing(true);
                      }}
                      className='text-xs'
                    >
                      {w}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Font Selector */}
          <div className='p-5 flex-1 overflow-y-auto space-y-3'>
            <h3 className='font-medium text-sm mb-2'>Choose Font</h3>
            <div className='space-y-1'>
              {fontSamples.map((font, i) => (
                <div
                  key={i}
                  onClick={() => {
                    setSelectedFont(font);
                    setIsUserEditing(true);
                  }}
                  className={`border py-2 px-3 text-sm rounded cursor-pointer transition-all duration-100 ${
                    selectedFont === font
                      ? "bg-gray-200 border-gray-400"
                      : "hover:bg-gray-50"
                  }`}
                  style={{ fontFamily: font }}
                >
                  {font}
                </div>
              ))}
            </div>
          </div>

          {/* Add Button */}
          {!selectedText && (
            <div className='border-t p-4'>
              <Button
                className='w-full bg-[#5c5830] hover:bg-[#484523] text-white'
                onClick={handleAddText}
                disabled={!text.trim()}
              >
                Add to Canvas
              </Button>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
