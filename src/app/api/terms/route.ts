import { NextRequest, NextResponse } from 'next/server';

export async function GET() {
  try {
    const termsData = {
      title: "Syarat dan Ketentuan CV BIMA AKBAR",
      version: "1.0",
      lastUpdated: "2024-01-01",
      company: {
        name: "CV BIMA AKBAR",
        address: "JALAN WOLTER MONGINSIDI, Desa/Kelurahan SaraE, Kec. Rasanae Barat, Kota Bima, Provinsi Nusa Tenggara Barat, Kode Pos 84117",
        phone: "087729887781",
        email: "info@bimaakbar.co.id"
      },
      sections: [
        {
          id: "intro",
          title: "Pendahuluan",
          content: "Syarat dan Ketentuan ini mengatur penggunaan layanan perdagangan besar daging sapi yang kami sediakan."
        },
        {
          id: "services",
          title: "Layanan",
          content: "CV BIMA AKBAR menyediakan daging sapi segar, daging olahan, dan layanan tambahan."
        },
        {
          id: "terms",
          title: "Syarat & Ketentuan",
          content: "Persyaratan dokumen, lokasi, dan pembayaran untuk menjadi pelanggan."
        },
        {
          id: "payment",
          title: "Pembayaran",
          content: "Metode pembayaran, syarat kredit, faktur, dan pajak."
        },
        {
          id: "delivery",
          title: "Pengiriman",
          content: "Area layanan, jadwal, kondisi, dan biaya pengiriman."
        },
        {
          id: "warranty",
          title: "Garansi",
          content: "Kebijakan garansi kualitas, berat, kemasan, dan pengembalian."
        },
        {
          id: "dispute",
          title: "Sengketa",
          content: "Mekanisme penyelesaian sengketa dari negosiasi hingga pengadilan."
        },
        {
          id: "contact",
          title: "Kontak",
          content: "Informasi kontak resmi untuk pertanyaan dan bantuan."
        }
      ]
    };

    return NextResponse.json({
      success: true,
      data: termsData
    });

  } catch (error) {
    console.error('Error fetching terms data:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}