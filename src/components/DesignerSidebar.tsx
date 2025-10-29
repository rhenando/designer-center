import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Card } from "@/components/ui/card";
import { Undo2, Redo2, RotateCcw } from "lucide-react"; // ✅ added RotateCcw for reset

export function DesignerSidebar() {
  return (
    <div className='w-[280px] bg-white border-l rounded-l-none rounded-md shadow-sm p-4 overflow-y-auto'>
      {/* Undo / Redo / Reset Controls */}
      <div className='flex items-center justify-between mb-4'>
        <div className='flex items-center gap-2'>
          <Button variant='outline' size='icon' className='h-9 w-9'>
            <Undo2 size={18} />
          </Button>
          <Button variant='outline' size='icon' className='h-9 w-9'>
            <Redo2 size={18} />
          </Button>
        </div>
        <Button
          variant='outline'
          size='sm'
          className='text-xs font-medium px-3 h-9'
        >
          <RotateCcw size={14} className='mr-1' /> Reset
        </Button>
      </div>

      <Separator className='my-3' />

      {/* Design Summary */}
      <Card className='p-3 mb-4 text-sm'>
        <div className='flex justify-between items-center mb-2'>
          <span className='font-medium'>Design Summary</span>
          <span className='bg-blue-100 text-blue-600 text-xs font-medium px-2 py-0.5 rounded'>
            0 Elements
          </span>
        </div>
        <div className='grid grid-cols-2 gap-2 text-gray-700 text-sm'>
          <span>Front: 0</span>
          <span>Back: 0</span>
          <span>Left: 0</span>
          <span>Right: 0</span>
        </div>
      </Card>

      {/* Color Selection */}
      <Card className='p-3 mb-4 text-sm'>
        <span className='font-medium block mb-1'>Select Color</span>
        <p className='text-gray-700'>
          Selected: <b>White</b>
        </p>
      </Card>

      {/* Sizes & Quantities */}
      <Card className='p-3 mb-4 text-sm'>
        <span className='font-medium block mb-1'>
          Select Sizes & Quantities
        </span>
        <p className='text-gray-700'>Total Quantity: 0</p>
      </Card>

      {/* Price Summary */}
      <Card className='p-3 mb-4 text-sm'>
        <div className='flex justify-between'>
          <span>Product Price:</span>
          <span>$0.00</span>
        </div>
        <div className='flex justify-between font-semibold text-blue-600'>
          <span>Total Price:</span>
          <span>$0.00</span>
        </div>
      </Card>

      {/* Action Buttons */}
      <div className='flex gap-2'>
        <Button variant='outline' className='flex-1'>
          Cancel
        </Button>
        <Button className='flex-1 bg-blue-600 text-white'>Add to Cart</Button>
      </div>
    </div>
  );
}
