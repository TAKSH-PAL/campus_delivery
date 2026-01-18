import { getPayUClient } from "../../../../lib/paymentGateway";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const payuClient = getPayUClient();

    const {
      amount,
      firstName,
      email,
      phone,
      orderId,
      address,
      pg,
      productInfo = "payu",
      city = "Delhi",
      state = "Delhi",
      country = "India",
      surl = "http://localhost:3000/api/payment-gateway/redirect",
      furl = "http://localhost:3000/api/payment-gateway/redirect",
    } = await req.json();

    const form = payuClient.paymentInitiate({
      txnid: orderId,
      amount: `${amount}.00`,
      firstname: firstName,
      email,
      phone,
      surl,
      furl,
      city,
      state,
      address,
      productinfo: productInfo,
      country,
      enforce_paymethod: pg,
    });

    return NextResponse.json({ success: true, form });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { success: false, error: e.message },
      { status: 500 }
    );
  }
}
