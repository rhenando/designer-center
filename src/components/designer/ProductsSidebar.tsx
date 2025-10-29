import { X, Shirt, ShoppingBag, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

export function ProductsSidebar({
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
          {/* ─── Header ───────────────────────────────────────── */}
          <div className='flex justify-between items-center px-5 py-4 border-b'>
            <h2 className='text-lg font-semibold'>Products</h2>
            <Button
              variant='ghost'
              size='icon'
              onClick={onClose}
              className='rounded-md hover:bg-gray-100'
            >
              <X size={18} />
            </Button>
          </div>

          {/* ─── Product Categories ─────────────────────────────── */}
          <div className='flex-1 overflow-y-auto p-5 space-y-6 text-sm'>
            {/* T-Shirts */}
            <div>
              <div className='flex justify-between items-center mb-3'>
                <div className='flex items-center gap-2'>
                  <Shirt size={18} />
                  <h3 className='font-medium text-gray-800'>T-Shirts</h3>
                </div>
                <button className='text-xs text-gray-500 hover:underline'>
                  See all
                </button>
              </div>
              <div className='grid grid-cols-2 gap-3'>
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className='aspect-square bg-gray-50 border rounded-md flex items-center justify-center hover:bg-gray-100 cursor-pointer'
                  >
                    <span className='text-xs text-gray-600'>Mockup {i}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Hoodies */}
            <div>
              <div className='flex justify-between items-center mb-3'>
                <div className='flex items-center gap-2'>
                  <ShoppingBag size={18} />
                  <h3 className='font-medium text-gray-800'>Hoodies</h3>
                </div>
                <button className='text-xs text-gray-500 hover:underline'>
                  See all
                </button>
              </div>
              <div className='grid grid-cols-2 gap-3'>
                {[1, 2].map((i) => (
                  <div
                    key={i}
                    className='aspect-square bg-gray-50 border rounded-md flex items-center justify-center hover:bg-gray-100 cursor-pointer'
                  >
                    <span className='text-xs text-gray-600'>Mockup {i}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Accessories */}
            <div>
              <div className='flex justify-between items-center mb-3'>
                <div className='flex items-center gap-2'>
                  <Gift size={18} />
                  <h3 className='font-medium text-gray-800'>Accessories</h3>
                </div>
                <button className='text-xs text-gray-500 hover:underline'>
                  See all
                </button>
              </div>
              <div className='grid grid-cols-2 gap-3'>
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className='aspect-square bg-gray-50 border rounded-md flex items-center justify-center hover:bg-gray-100 cursor-pointer'
                  >
                    <span className='text-xs text-gray-600'>Mockup {i}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ─── Footer ─────────────────────────────────────────── */}
          <div className='bg-gray-50 border-t p-4 text-center'>
            <Button className='w-full bg-blue-600 text-white hover:bg-blue-700'>
              View All Products
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
