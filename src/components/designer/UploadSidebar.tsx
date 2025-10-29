import { X, Monitor } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import DropboxIcon from "@/assets/dropbox.svg";
import GdriveIcon from "@/assets/gdrive.svg";

export function UploadSidebar({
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
          <div className='flex justify-between items-center px-5 py-4 border-b'>
            <h2 className='text-lg font-semibold'>New upload</h2>
            <Button
              variant='ghost'
              size='icon'
              onClick={onClose}
              className='rounded-md hover:bg-gray-100'
            >
              <X size={18} />
            </Button>
          </div>

          <div className='flex flex-col gap-3 p-5'>
            <Button variant='outline' className='justify-start gap-3'>
              <Monitor size={22} />
              My device
            </Button>

            <Button variant='outline' className='justify-start gap-3'>
              <img src={DropboxIcon} alt='Dropbox' className='w-5 h-5' />
              Dropbox
            </Button>

            <Button variant='outline' className='justify-start gap-3'>
              <img src={GdriveIcon} alt='Dropbox' className='w-5 h-5' />
              Google Drive
            </Button>
          </div>

          <div className='bg-gray-50 border-t mt-auto p-4 text-sm text-gray-700 leading-relaxed'>
            <h3 className='font-semibold mb-2'>Print file requirements</h3>
            <ul className='list-disc ml-5 space-y-1'>
              <li>JPG, PNG and SVG file types supported</li>
              <li>Maximum 100 MiB (JPG, PNG) or 20 MiB (SVG)</li>
              <li>Print area size 4494 × 5097 px (300 DPI)</li>
              <li>Maximum resolution 30000 × 30000 px</li>
            </ul>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
