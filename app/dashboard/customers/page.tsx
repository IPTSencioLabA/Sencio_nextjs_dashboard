import { fetchCustomersPages, fetchFilteredCustomers } from '@/app/lib/data';
import CustomersTable from '@/app/ui/customers/table';
import { Metadata } from 'next';
import { redirect } from 'next/navigation';
import Pagination from '@/app/ui/invoices/pagination';

export const metadata: Metadata = {
  title: 'Customers',
};

export default async function Page(props: {
  searchParams?: Promise<{
    query?: string;
    page?: string;
    error?: string;
  }>;
}) {
  const searchParams = await props.searchParams;
  const query = searchParams?.query || '';
  const totalPages = await fetchCustomersPages(query);
  const requestedPage = Number(searchParams?.page) || 1;
  const currentPage = Math.min(
    Math.max(requestedPage, 1),
    Math.max(totalPages, 1),
  );
  const customers = await fetchFilteredCustomers(query, currentPage);
  const errorMessages: Record<string, string> = {
    'has-invoices':
      'This customer has invoices and cannot be deleted. Keep the customer record to preserve invoice history.',
    'delete-failed': 'The customer could not be deleted. Please try again.',
    'not-found': 'That customer no longer exists.',
  };
  const errorMessage = searchParams?.error
    ? errorMessages[searchParams.error]
    : undefined;

  if (searchParams?.error && !errorMessage) {
    redirect('/dashboard/customers');
  }

  return (
    <main>
      {errorMessage && (
        <p
          className="mb-4 rounded-md bg-red-50 p-4 text-sm text-red-700"
          role="alert"
        >
          {errorMessage}
        </p>
      )}
      <CustomersTable customers={customers} />
      <div className="mt-5 flex w-full justify-center">
        <Pagination totalPages={totalPages} />
      </div>
    </main>
  );
}
