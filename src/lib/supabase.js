import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();

export const supabase =
  supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

export async function saveProjectInquiry({
  name,
  email,
  phone = null,
  company = null,
  projectType,
  scopeDetail = null,
  message = null,
  source = 'contact_form',
}) {
  if (!supabase) {
    throw new Error('Supabase is not configured. Missing VITE_SUPABASE_URL or key.');
  }

  const { error } = await supabase.from('project_inquiries').insert({
    name: name.trim(),
    email: email.trim().toLowerCase(),
    phone: phone ? phone.trim() : null,
    company: company ? company.trim() : null,
    project_type: projectType,
    scope_detail: scopeDetail || null,
    message: message ? message.trim() : null,
    source,
  });

  if (error) throw error;
}

export async function subscribeNewsletter({ email, source = 'homepage_newsletter' }) {
  if (!supabase) {
    throw new Error('Supabase is not configured. Missing VITE_SUPABASE_URL or key.');
  }

  const { error } = await supabase.from('newsletter_subscribers').insert({
    email: email.trim().toLowerCase(),
    source,
  });

  // 23505 = unique violation (already subscribed) — treat gracefully
  if (error && error.code !== '23505') {
    throw error;
  }

  return { alreadySubscribed: error?.code === '23505' };
}

export async function saveKickoffOrder({
  clientName,
  clientEmail,
  clientPhone,
  company = null,
  notes = null,
  servicePath,
  selectedScope,
  depositAmountInr,
  paymentMethod = null,
  paymentStatus = 'test_preview',
  razorpayPaymentId = null,
}) {
  if (!supabase) {
    throw new Error('Supabase is not configured. Missing VITE_SUPABASE_URL or key.');
  }

  const { error } = await supabase.from('project_kickoff_orders').insert({
    client_name: clientName.trim(),
    client_email: clientEmail.trim().toLowerCase(),
    client_phone: clientPhone.trim(),
    company: company ? company.trim() : null,
    notes: notes ? notes.trim() : null,
    service_path: servicePath,
    selected_scope: selectedScope,
    deposit_amount_inr: depositAmountInr,
    payment_method: paymentMethod,
    payment_status: paymentStatus,
    razorpay_payment_id: razorpayPaymentId,
  });

  if (error) throw error;
}
