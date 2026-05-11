import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getStripe } from '@/lib/stripe';
import { getSupabase } from '@/lib/supabase';

export async function POST(request: Request) {
  try {
    const cookieStore = await cookies();
    const userCookie = cookieStore.get('github_user')?.value;
    if (!userCookie) return NextResponse.json({ error: 'No autorizado' }, { status: 401 });

    const user = JSON.parse(userCookie);
    const { priceId, mode } = await request.json();

    const supabase = getSupabase();
    const stripe = getStripe();
    const { data: dbUser } = await supabase
      .from('users')
      .select('*')
      .eq('github_id', user.id)
      .single();

    if (!dbUser) return NextResponse.json({ error: 'Usuario no encontrado' }, { status: 404 });

    const origin = request.headers.get('origin') || 'http://localhost:3000';

    if (mode === 'lifetime') {
      const session = await stripe.checkout.sessions.create({
        mode: 'payment',
        line_items: [{ price: priceId, quantity: 1 }],
        success_url: `${origin}/dashboard?success=true`,
        cancel_url: `${origin}/dashboard/billing?canceled=true`,
        metadata: { userId: dbUser.id, type: 'lifetime' },
      });
      return NextResponse.json({ url: session.url });
    }

    const session = await stripe.checkout.sessions.create({
      customer: dbUser.stripe_customer_id || undefined,
      mode: 'subscription',
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${origin}/dashboard?success=true`,
      cancel_url: `${origin}/dashboard/billing?canceled=true`,
      metadata: { userId: dbUser.id },
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error('Stripe error:', error);
    return NextResponse.json({ error: 'Error al crear sesión' }, { status: 500 });
  }
}
