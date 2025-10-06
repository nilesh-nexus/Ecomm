"use client";
import { forwardRef, useImperativeHandle } from "react";
import Script from "next/script";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/stores/useCartStores";
const Payment = forwardRef((_, ref) => {
  const clearCart = useCartStore((state) => state.clearCart);

  const router = useRouter();
  function openPayment(payload: any) {
    const options: any = {
      key: payload.keyId,
      amount: payload.amount,
      currency: payload.currency,
      name: "Jack Jewellery",
      description: "Checkout Payment",
      order_id: payload.rzp_orderId,
      notes:{
        order_id:payload.order_id
      },
      prefill: 'Jack Ryan',
      handler: async (response: any) => {
        console.log(`ORDER ID UUID : ${payload.order_id}`);
        var verifyResponse =  {
          razorpayPaymentId: response.razorpay_payment_id,
          razorpayOrderId: response.razorpay_order_id,
          razorpaySignature: response.razorpay_signature,
          order_id: payload.order_id
        }
        const verifyRes = await axios.post("http://localhost:5000/api/verify-payment",
          verifyResponse
        );
        const data = await verifyRes.data;
        if (data.isOk){
          clearCart();
          alert("Payment Success ✅");
          router.push(`/order-confirmation/${payload.order_id}`)
        } else{
          alert(data.message || "Verification failed ❌");
        }
          
      },
    };

    const rzp = new (window as any).Razorpay(options);
    rzp.on("payment.failed", (resp: any) => {
      alert(resp.error.description);
    });
    rzp.open();
  }

  useImperativeHandle(ref, () => ({ openPayment }));

  return <Script src="https://checkout.razorpay.com/v1/checkout.js" />;
});

export default Payment;
