import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { motion, AnimatePresence } from "framer-motion";

export function NameNumberSidebar({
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
            <h2 className='text-lg font-semibold'>Name & Number</h2>
            <Button
              variant='ghost'
              size='icon'
              onClick={onClose}
              className='rounded-md hover:bg-gray-100'
            >
              <X size={18} />
            </Button>
          </div>

          {/* Content */}
          <div className='flex-1 overflow-y-auto p-5 space-y-6 text-sm'>
            {/* Step 1 */}
            <div className='flex items-center gap-4'>
              <span className='font-medium'>Step 1:</span>
              <div className='flex items-center gap-2'>
                <Checkbox id='names' />
                <label htmlFor='names' className='cursor-pointer'>
                  Add Names
                </label>
              </div>
              <div className='flex items-center gap-2'>
                <Checkbox id='numbers' />
                <label htmlFor='numbers' className='cursor-pointer'>
                  Add Numbers
                </label>
              </div>
            </div>

            <hr />

            {/* Side */}
            <div className='flex justify-between items-center'>
              <span className='w-16'>Side:</span>
              <Select defaultValue='Front'>
                <SelectTrigger className='w-[120px]'>
                  <SelectValue placeholder='Front' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='Front'>Front</SelectItem>
                  <SelectItem value='Back'>Back</SelectItem>
                  <SelectItem value='Sleeve'>Sleeve</SelectItem>
                </SelectContent>
              </Select>

              <Select defaultValue='Front'>
                <SelectTrigger className='w-[120px]'>
                  <SelectValue placeholder='Front' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='Front'>Front</SelectItem>
                  <SelectItem value='Back'>Back</SelectItem>
                  <SelectItem value='Sleeve'>Sleeve</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Height */}
            <div className='flex justify-between items-center'>
              <span className='w-16'>Height:</span>
              <Select defaultValue='1in'>
                <SelectTrigger className='w-[120px]'>
                  <SelectValue placeholder='1 In' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='1in'>1 In</SelectItem>
                  <SelectItem value='2in'>2 In</SelectItem>
                  <SelectItem value='3in'>3 In</SelectItem>
                </SelectContent>
              </Select>

              <Select defaultValue='2in'>
                <SelectTrigger className='w-[120px]'>
                  <SelectValue placeholder='2 In' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='1in'>1 In</SelectItem>
                  <SelectItem value='2in'>2 In</SelectItem>
                  <SelectItem value='3in'>3 In</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Color */}
            <div className='flex justify-between items-center'>
              <span className='w-16'>Color:</span>

              <div className='flex items-center gap-2'>
                <span className='text-xs text-gray-700'>Pure Black</span>
                <div className='w-6 h-6 bg-black border rounded' />
              </div>

              <div className='flex items-center gap-2'>
                <span className='text-xs text-gray-700'>Pure Black</span>
                <div className='w-6 h-6 bg-black border rounded' />
              </div>
            </div>

            {/* Action Button */}
            <Button className='w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold mt-6'>
              Enter Names & Numbers
            </Button>

            <hr className='mt-6' />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
