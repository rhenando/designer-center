// src/components/DesignerTopbar.tsx
export function DesignerTopbar() {
  return (
    <div className='flex justify-between items-center px-6 py-3 border-b bg-white'>
      <div className='flex items-center gap-3'>
        <button className='bg-[#5c5830] text-white px-4 py-1.5 rounded'>
          Edit
        </button>
        <button className='border border-gray-400 text-gray-700 px-4 py-1.5 rounded'>
          Preview
        </button>
      </div>
      <button className='bg-[#f5f5ef] text-gray-500 px-5 py-1.5 rounded border'>
        Save product
      </button>
    </div>
  );
}
