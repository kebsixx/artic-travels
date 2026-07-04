import { getLandingPageData } from './actions';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import TabGallery from '@/components/TabGallery';
import InquiryForm from '@/components/InquiryForm';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const response = await getLandingPageData();

  const regions = response.success ? response.data?.regions ?? [] : [];
  const resorts = response.success ? response.data?.resorts ?? [] : [];
  const lodgings = response.success ? response.data?.lodgings ?? [] : [];
  const passes = response.success ? response.data?.passes ?? [] : [];

  return (
    <>
      <Header />
      <Hero />
      <TabGallery regions={regions} resorts={resorts} lodgings={lodgings} passes={passes} />
      <InquiryForm resorts={resorts} />
    </>
  );
}