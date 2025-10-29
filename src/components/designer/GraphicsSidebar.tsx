import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

// Placeholder data
const shapes = [
  { type: "star" },
  { type: "heart" },
  { type: "line" },
  { type: "triangle" },
  { type: "circle" },
  { type: "square" },
];

const curvedTexts = [
  "WHOLENESS",
  "WYVZ",
  "art lover boutique",
  "be good do good",
  "NEW DAY",
  "Progress",
  "REAL APPAREL CO.",
  "SARCASM",
  "HUSTLE MORE COFFEE",
];

const textElements = [
  { text: "you are literally the only person I like", color: "#C34E4E" },
  { text: "BRIDE crew", color: "#000" },
  { text: "I love you with all my butt", color: "#111" },
  { text: "YOU’RE A MOTHER LIKE NO OTHER", color: "#111" },
  { text: "Good Day for a Birthday", color: "#E27C45" },
  { text: "HAPPY AND DAZZLING", color: "#4C8F80" },
];

const packagingTemplates = ["Thanks", "Gracias", "Thank You", "Your Order"];

export function GraphicsSidebar({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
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
            <h2 className='text-lg font-semibold'>Graphics</h2>
            <Button
              variant='ghost'
              size='icon'
              onClick={onClose}
              className='rounded-md hover:bg-gray-100'
            >
              <X size={18} />
            </Button>
          </div>

          {/* Scrollable body */}
          <div className='flex-1 overflow-y-auto p-5 space-y-8'>
            {/* Shapes */}
            <div>
              <div className='flex justify-between items-center mb-3'>
                <div className='flex items-center gap-2'>
                  <h3 className='font-medium text-sm'>Shapes</h3>
                  <span className='bg-gray-100 text-xs px-2 py-0.5 rounded'>
                    Editable
                  </span>
                </div>
                <button className='text-xs text-gray-500 hover:underline'>
                  Show more
                </button>
              </div>

              <div className='grid grid-cols-3 gap-3'>
                {shapes.map((shape, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-center bg-[url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQYV2O0dOjYfwAHTwLgT9NylAAAAABJRU5ErkJggg==')] border rounded-md aspect-square hover:bg-gray-50 cursor-pointer"
                  >
                    <div className='w-10 h-10 flex items-center justify-center bg-[#5b563a] text-white text-xs font-medium rounded-sm'>
                      {shape.type}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Curved Text */}
            <div>
              <div className='flex justify-between items-center mb-3'>
                <div className='flex items-center gap-2'>
                  <h3 className='font-medium text-sm'>Curved Text</h3>
                  <span className='bg-gray-100 text-xs px-2 py-0.5 rounded'>
                    Editable
                  </span>
                </div>
                <button className='text-xs text-gray-500 hover:underline'>
                  Show more
                </button>
              </div>

              <div className='grid grid-cols-3 gap-3'>
                {curvedTexts.map((text, i) => (
                  <div
                    key={i}
                    className='flex items-center justify-center border rounded-md text-[10px] text-center p-3 hover:bg-gray-50 cursor-pointer'
                  >
                    {text}
                  </div>
                ))}
              </div>
            </div>

            {/* Text Elements */}
            <div>
              <div className='flex justify-between items-center mb-3'>
                <div className='flex items-center gap-2'>
                  <h3 className='font-medium text-sm'>Text elements</h3>
                  <span className='bg-gray-100 text-xs px-2 py-0.5 rounded'>
                    Editable
                  </span>
                </div>
                <button className='text-xs text-gray-500 hover:underline'>
                  Show more
                </button>
              </div>

              <div className='grid grid-cols-3 gap-3'>
                {textElements.map((el, i) => (
                  <div
                    key={i}
                    className='flex items-center justify-center border rounded-md text-[10px] text-center p-3 hover:bg-gray-50 cursor-pointer'
                    style={{ color: el.color }}
                  >
                    {el.text}
                  </div>
                ))}
              </div>
            </div>

            {/* Packaging Insert Templates */}
            <div>
              <div className='flex justify-between items-center mb-3'>
                <div className='flex items-center gap-2'>
                  <h3 className='font-medium text-sm'>
                    Packaging Insert Templates
                  </h3>
                  <span className='bg-gray-100 text-xs px-2 py-0.5 rounded'>
                    Editable
                  </span>
                </div>
                <button className='text-xs text-gray-500 hover:underline'>
                  Show more
                </button>
              </div>

              <div className='grid grid-cols-3 gap-3'>
                {packagingTemplates.map((tpl, i) => (
                  <div
                    key={i}
                    className='flex items-center justify-center border rounded-md text-[11px] font-medium text-center p-3 hover:bg-gray-50 cursor-pointer'
                  >
                    {tpl}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
