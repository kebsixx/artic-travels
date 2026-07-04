'use server';

import { supabase } from '@/lib/supabase';
import type { ActionResponse, LandingPageData } from '@/types';

export async function getLandingPageData(): Promise<ActionResponse<LandingPageData>> {
  try {
    const [regionsRes, resortsRes, lodgingsRes, passesRes] = await Promise.all([
      supabase.from('regions').select('*').eq('is_active', true).order('created_at', { ascending: true }),
      supabase.from('resorts').select('*').eq('is_active', true).order('created_at', { ascending: true }),
      supabase.from('lodgings').select('*').eq('is_active', true).order('created_at', { ascending: true }),
      supabase.from('passes').select('*').eq('is_active', true).order('created_at', { ascending: true }),
    ]);

    if (regionsRes.error) throw regionsRes.error;
    if (resortsRes.error) throw resortsRes.error;
    if (lodgingsRes.error) throw lodgingsRes.error;
    if (passesRes.error) throw passesRes.error;

    const data: LandingPageData = {
      regions: regionsRes.data,
      resorts: resortsRes.data,
      lodgings: lodgingsRes.data,
      passes: passesRes.data,
    };

    return { success: true, data };
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : 'Failed to fetch landing page data' };
  }
}

export async function submitInquiry(formData: FormData): Promise<ActionResponse> {
  const fullName = formData.get('full_name')?.toString().trim();
  const email = formData.get('email')?.toString().trim();
  const phone = formData.get('phone')?.toString().trim();
  let interestedResortId = formData.get('interested_resort_id')?.toString().trim();
  const message = formData.get('message')?.toString().trim();

  if (!fullName || !email) {
    return { success: false, message: 'Full name and email are required' };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { success: false, message: 'Invalid email format' };
  }

  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  if (interestedResortId && !uuidRegex.test(interestedResortId)) {
    interestedResortId = undefined;
  }

  try {
    const { error } = await supabase.from('inquiries').insert({
      full_name: fullName,
      email,
      phone: phone || undefined,
      interested_resort_id: interestedResortId || undefined,
      message: message || undefined,
      status: 'pending',
    });

    if (error) throw error;

    return { success: true, message: 'Your inquiry has been received. We will contact you soon.' };
  } catch (error) {
    console.error('Supabase Insert Error:', error);
    return { success: false, message: error instanceof Error ? error.message : 'Failed to submit inquiry' };
  }
}