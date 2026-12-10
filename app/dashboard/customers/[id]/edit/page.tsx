import { fetchCustomerById } from '@/app/lib/data';
import CustomerForm from '@/app/ui/customers/customer-form';
import { lusitana } from '@/app/ui/fonts';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Edit Customer',
};

export default async function Page(props: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await props.params;
  const customer = await fetchCustomerById(id);

  if (!customer) {
    notFound();
  }

  return (
    <main>
      <h1 className={`${lusitana.className} mb-8 text-xl md:text-2xl`}>
        Edit Customer
      </h1>
      <CustomerForm customer={customer} />
    </main>
  );
}
