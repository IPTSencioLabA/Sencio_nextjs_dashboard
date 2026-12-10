'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { Button } from '@/app/ui/button';
import {
  createCustomer,
  CustomerState,
  updateCustomer,
} from '@/app/lib/action';
import { CustomerFormData } from '@/app/lib/definitions';
import { customerAvatars } from '@/app/lib/customer-avatars';

export default function CustomerForm({
  customer,
}: {
  customer?: CustomerFormData;
}) {
  const initialState: CustomerState = { message: null, errors: {} };
  const action = customer
    ? updateCustomer.bind(null, customer.id)
    : createCustomer;
  const [state, formAction] = useActionState(action, initialState);

  return (
    <form action={formAction}>
      <div className="rounded-md bg-gray-50 p-4 md:p-6">
        <div className="mb-4">
          <label htmlFor="name" className="mb-2 block text-sm font-medium">
            Customer name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            defaultValue={customer?.name}
            placeholder="Enter customer name"
            maxLength={255}
            required
            aria-describedby="name-error"
            className="block w-full rounded-md border border-gray-200 py-2 px-3 text-sm outline-2"
          />
          <div id="name-error" aria-live="polite">
            {state.errors?.name?.map((error) => (
              <p className="mt-2 text-sm text-red-500" key={error}>
                {error}
              </p>
            ))}
          </div>
        </div>

        <div className="mb-4">
          <label htmlFor="email" className="mb-2 block text-sm font-medium">
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            defaultValue={customer?.email}
            placeholder="Enter email address"
            maxLength={255}
            required
            aria-describedby="email-error"
            className="block w-full rounded-md border border-gray-200 py-2 px-3 text-sm outline-2"
          />
          <div id="email-error" aria-live="polite">
            {state.errors?.email?.map((error) => (
              <p className="mt-2 text-sm text-red-500" key={error}>
                {error}
              </p>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="imageUrl" className="mb-2 block text-sm font-medium">
            Profile image
          </label>
          <select
            id="imageUrl"
            name="imageUrl"
            defaultValue={customer?.image_url ?? customerAvatars[0].imageUrl}
            required
            aria-describedby="image-error"
            className="block w-full rounded-md border border-gray-200 py-2 px-3 text-sm outline-2"
          >
            {customerAvatars.map((avatar) => (
              <option key={avatar.imageUrl} value={avatar.imageUrl}>
                {avatar.label}
              </option>
            ))}
          </select>
          <div id="image-error" aria-live="polite">
            {state.errors?.imageUrl?.map((error) => (
              <p className="mt-2 text-sm text-red-500" key={error}>
                {error}
              </p>
            ))}
          </div>
        </div>

        {state.message && (
          <p className="mt-4 text-sm text-red-500" role="alert">
            {state.message}
          </p>
        )}
      </div>

      <div className="mt-6 flex justify-end gap-4">
        <Link
          href="/dashboard/customers"
          className="flex h-10 items-center rounded-lg bg-gray-100 px-4 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-200"
        >
          Cancel
        </Link>
        <Button type="submit">
          {customer ? 'Update Customer' : 'Create Customer'}
        </Button>
      </div>
    </form>
  );
}
