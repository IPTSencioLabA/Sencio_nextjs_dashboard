import CustomerForm from '@/app/ui/customers/customer-form';
import { lusitana } from '@/app/ui/fonts';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Create Customer',
};

export default function Page() {
  return (
    <main>
      <h1 className={`${lusitana.className} mb-8 text-xl md:text-2xl`}>
        Create Customer
      </h1>
      <CustomerForm />
    </main>
  );
}
