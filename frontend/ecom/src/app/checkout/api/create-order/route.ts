import Razorpay from 'razorpay';
import { NextRequest, NextResponse } from 'next/server';

const razorpay = new Razorpay({
    key_id: "rzp_test_2ooCeeApaPxJ0B",
    key_secret: "Excjj34xem5WuTWQNWioRtwd"
});

export async function POST(request: NextRequest) {
    const { amount, currency } = (await request.json()) as {
        amount: string;
        currency: string;
    };
    console.log(`${amount}-${currency}`);
    var options = {
        amount: amount,
        currency: currency,
        receipt: 'rcp1',
    };
    const order = await razorpay.orders.create(options);
    console.log(order);
    return NextResponse.json({ orderId: order.id }, { status: 200 });
}