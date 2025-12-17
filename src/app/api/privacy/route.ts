import { NextRequest, NextResponse } from 'next/server';

export async function GET() {
  try {
    const privacyData = {
      title: "Kebijakan Privasi CV BIMA AKBAR",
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
          content: "CV BIMA AKBAR menghargai privasi Anda dan berkomitmen untuk melindungi data pribadi Anda."
        },
        {
          id: "data-collection",
          title: "Pengumpulan Data",
          content: "Kami mengumpulkan informasi identifikasi pribadi, informasi bisnis, dan informasi teknis."
        },
        {
          id: "data-usage",
          title: "Penggunaan Data",
          content: "Data digunakan untuk layanan pelanggan, komunikasi bisnis, analisis, dan kepatuhan hukum."
        },
        {
          id: "data-protection",
          title: "Perlindungan Data",
          content: "Kami menggunakan teknologi enkripsi, akses terbatas, dan penyimpanan yang aman."
        },
        {
          id: "user-rights",
          title: "Hak Pengguna",
          content: "Anda memiliki hak akses, koreksi, penghapusan, dan pembatasan data."
        },
        {
          id: "contact",
          title: "Kontak",
          content: "Hubungi tim privasi kami untuk pertanyaan atau keluhan."
        }
      ]
    };

    return NextResponse.json({
      success: true,
      data: privacyData
    });

  } catch (error) {
    console.error('Error fetching privacy data:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}