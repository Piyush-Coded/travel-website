import { NextResponse } from 'next/server';

const STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY;

export async function POST(request: Request) {
  try {
    const { destinationId, destinationName, price, travelers, startDate, endDate } = await request.json();

    if (!STRIPE_SECRET_KEY) {
      // Mock response when Stripe is not configured
      return NextResponse.json({
        sessionId: 'mock_session_' + Date.now(),
        url: 'https://checkout.stripe.com/pay/mock',
        message: 'Stripe is not configured. This is a mock response.',
      });
    }

    // Real Stripe integration (when configured)
    const stripe = require('stripe')(STRIPE_SECRET_KEY);

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: `${destinationName} Trip`,
              description: `${travelers} traveler(s), ${startDate} to ${endDate}`,
            },
            unit_amount: price * 100,
          },
          quantity: travelers,
        },
      ],
      mode: 'payment',
      success_url: `${process.env.NEXTAUTH_URL}/bookings?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXTAUTH_URL}/destinations/${destinationId}`,
      metadata: {
        destinationId,
        travelers: travelers.toString(),
        startDate,
        endDate,
      },
    });

    return NextResponse.json({ sessionId: session.id, url: session.url });
  } catch (error) {
    console.error('Stripe checkout error:', error);
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}
