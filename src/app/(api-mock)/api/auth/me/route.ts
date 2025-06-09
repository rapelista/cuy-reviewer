import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    data: {
      fullName: 'Admin Gamatecha',
      email: 'admin@gamatecha.com',
    },
  });
}
