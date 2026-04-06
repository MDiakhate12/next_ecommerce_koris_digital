import { redirect } from 'next/navigation';

export async function GET() {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  const text = encodeURIComponent(process.env.NEXT_PUBLIC_WHATSAPP_TEXT as string);
  if (!number) {
    return new Response('Not configured', { status: 404 });
  }
  redirect(`https://wa.me/?phone=${number}&text=${text}`);
}
