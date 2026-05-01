import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();

  const items = body.items;

  const response = await fetch("https://api.mercadopago.com/checkout/preferences", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer APP_USR-6963799046290797-050101-5cbad23ef5412cc142d50e3b0824dd89-198068961`,
    },
    body: JSON.stringify({
      items: items.map((item: any) => ({
        title: item.nombre,
        quantity: 1,
        unit_price: item.precio,
        currency_id: "ARS",
      })),
    }),
  });

  const data = await response.json();

  return NextResponse.json({ init_point: data.init_point });
}