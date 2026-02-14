// app/api/cryptomus/route.ts
export async function POST() {
  const res = await fetch("https://api.cryptomus.com/v1/payment", {
    headers: {
      "merchant": process.env.CRYPTOMUS_MERCHANT!,
      "sign": process.env.CRYPTOMUS_SIGN!,
    },
    body: JSON.stringify({ amount: "50", currency: "USDT" }),
  });

  return Response.json(await res.json());
}
