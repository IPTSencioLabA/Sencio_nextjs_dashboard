'use client';

import { TrashIcon } from '@heroicons/react/24/outline';
import { deleteCustomer } from '@/app/lib/action';

export default function DeleteCustomerButton({
  id,
  name,
}: {
  id: string;
  name: string;
}) {
  const deleteCustomerWithId = deleteCustomer.bind(null, id);

  return (
    <form
      action={deleteCustomerWithId}
      onSubmit={(event) => {
        if (!window.confirm(`Delete ${name}?`)) {
          event.preventDefault();
        }
      }}
    >
      <button
        type="submit"
        aria-label={`Delete ${name}`}
        className="rounded-md border p-2 text-red-600 hover:bg-red-50"
      >
        <TrashIcon className="w-4" />
      </button>
    </form>
  );
}
