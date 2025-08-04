import { Rate } from '@/types/rate';
import { NextRequest, NextResponse } from 'next/server';

const ALLOWED_ORIGINS = [
  'http://localhost:3000',
  process.env.NEXT_PUBLIC_APP_URL,
];

export async function POST(req: NextRequest) {
  // CORS: Only allow requests from allowed origins
  const origin = req.headers.get('origin');
  if (origin && !ALLOWED_ORIGINS.includes(origin)) {
    return NextResponse.json({ error: 'Forbidden: Invalid origin.' }, { status: 403 });
  }

  try {
    const { fromAddress, toAddress, parcel } = await req.json();

    // Validate US addresses only
    if (
      fromAddress.country !== 'US' ||
      toAddress.country !== 'US'
    ) {
      return NextResponse.json({ error: 'Only US addresses are supported.' }, { status: 400 });
    }

    const apiKey = process.env.EASYPOST_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'EasyPost API key not configured.' }, { status: 500 });
    }

    // Create shipment via EasyPost API
    const shipmentRes = await fetch('https://api.easypost.com/v2/shipments', {
      method: 'POST',
      headers: {
        'Authorization': 'Basic ' + Buffer.from(apiKey + ':').toString('base64'),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        shipment: {
          to_address: toAddress,
          from_address: fromAddress,
          parcel,
          carrier_accounts: [],
        },
      }),
    });

    const shipmentData = await shipmentRes.json();

    if (!shipmentRes.ok) {
      return NextResponse.json({ error: shipmentData.error || 'Failed to create shipment.' }, { status: 500 });
    }

    // Buy the lowest USPS label
    const uspsRate = shipmentData.rates?.find(
      (rate: Rate) => rate.carrier === 'USPS'
    );
    if (!uspsRate) {
      return NextResponse.json({ error: 'No USPS rates found.' }, { status: 400 });
    }

    const buyRes = await fetch(`https://api.easypost.com/v2/shipments/${shipmentData.id}/buy`, {
      method: 'POST',
      headers: {
        'Authorization': 'Basic ' + Buffer.from(apiKey + ':').toString('base64'),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ rate: { id: uspsRate.id } }),
    });

    const buyData = await buyRes.json();

    if (!buyRes.ok) {
      return NextResponse.json({ error: buyData.error || 'Failed to buy label.' }, { status: 500 });
    }

    return NextResponse.json({
      labelUrl: buyData.postage_label?.label_url,
      trackingCode: buyData.tracking_code,
      rate: uspsRate,
    });
  } catch (err: unknown) {
    const message =
      err instanceof Error
        ? err.message
        : typeof err === 'string'
        ? err
        : 'Internal server error.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
