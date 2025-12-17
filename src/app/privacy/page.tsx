'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { 
  ArrowLeft, 
  Shield, 
  Eye, 
  Database, 
  Users, 
  Lock,
  FileText,
  Mail,
  Phone
} from 'lucide-react';
import Link from 'next/link';

export default function PrivacyPolicy() {
  const [activeSection, setActiveSection] = useState('intro');

  const sections = [
    { id: 'intro', title: 'Pendahuluan', icon: FileText },
    { id: 'data-collection', title: 'Pengumpulan Data', icon: Database },
    { id: 'data-usage', title: 'Penggunaan Data', icon: Eye },
    { id: 'data-protection', title: 'Perlindungan Data', icon: Lock },
    { id: 'user-rights', title: 'Hak Pengguna', icon: Users },
    { id: 'contact', title: 'Kontak', icon: Mail }
  ];

  const sectionContent = {
    intro: {
      title: 'Kebijakan Privasi CV BIMA AKBAR',
      content: `
        <p class="mb-4">Selamat datang di CV BIMA AKBAR. Kami sangat menghargai privasi Anda dan berkomitmen untuk melindungi data pribadi Anda. Kebijakan Privasi ini menjelaskan bagaimana kami mengumpulkan, menggunakan, dan melindungi informasi pribadi Anda saat menggunakan layanan kami.</p>
        
        <p class="mb-4">CV BIMA AKBAR adalah perusahaan yang bergerak di bidang perdagangan besar daging sapi. Dalam menjalankan bisnis kami, kami mungkin mengumpulkan informasi pribadi dari pelanggan, mitra bisnis, dan pengunjung website kami.</p>
        
        <p class="mb-4">Dengan menggunakan layanan kami, Anda menyetujui praktik-praktik yang dijelaskan dalam kebijakan privasi ini. Jika Anda tidak setuju dengan praktik-praktik ini, jangan gunakan layanan kami.</p>
        
        <p class="mb-4">Kebijakan Privasi ini terakhir diperbarui pada tanggal 1 Januari 2024 dan dapat berubah sewaktu-waktu tanpa pemberitahuan sebelumnya.</p>
      `
    },
    'data-collection': {
      title: 'Pengumpulan Data Pribadi',
      content: `
        <h3 class="text-xl font-semibold mb-3">Informasi yang Kami Kumpulkan</h3>
        <p class="mb-4">CV BIMA AKBAR dapat mengumpulkan jenis-jenis informasi berikut:</p>
        
        <h4 class="text-lg font-semibold mb-2">1. Informasi Identifikasi Pribadi</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Nama lengkap</li>
          <li>Alamat email</li>
          <li>Nomor telepon</li>
          <li>Alamat lengkap</li>
          <li>Nama perusahaan (jika applicable)</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">2. Informasi Bisnis</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Jenis usaha</li>
          <li>Kebutuhan produk</li>
          <li>Volume pembelian</li>
          <li>Informasi pengiriman</li>
          <li>Riwayat transaksi</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">3. Informasi Teknis</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Alamat IP</li>
          <li>Jenis browser</li>
          <li>Informasi perangkat</li>
          <li>Cookies dan data tracking</li>
        </ul>
        
        <h3 class="text-xl font-semibold mb-3">Cara Pengumpulan Data</h3>
        <p class="mb-4">Kami mengumpulkan informasi melalui:</p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Formulir pendaftaran online</li>
          <li>Komunikasi langsung (telepon, email, WhatsApp)</li>
          <li>Kunjungan website</li>
          <li>Transaksi bisnis</li>
          <li>Event dan promosi</li>
        </ul>
      `
    },
    'data-usage': {
      title: 'Penggunaan Data Pribadi',
      content: `
        <h3 class="text-xl font-semibold mb-3">Tujuan Penggunaan Data</h3>
        <p class="mb-4">CV BIMA AKBAR menggunakan data pribadi Anda untuk:</p>
        
        <h4 class="text-lg font-semibold mb-2">1. Layanan Pelanggan</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Memproses pesanan dan transaksi</li>
          <li>Memberikan informasi produk</li>
          <li>Menangani pertanyaan dan keluhan</li>
          <li>Memberikan dukungan teknis</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">2. Komunikasi Bisnis</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Mengirimkan penawaran produk</li>
          <li>Informasi promosi dan diskon</li>
          <li>Update produk baru</li>
          <li>Newsletter bisnis</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">3. Analisis dan Peningkatan</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Analisis perilaku pelanggan</li>
          <li>Penelitian pasar</li>
          <li>Peningkatan layanan</li>
          <li>Pengembangan produk</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">4. Kepatuhan Hukum</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Memenuhi kewajiban hukum</li>
          <li>Perlindungan keamanan</li>
          <li>Prevention fraud</li>
          <li>Audit internal</li>
        </ul>
        
        <h3 class="text-xl font-semibold mb-3">Berbagi Data</h3>
        <p class="mb-4">Kami tidak menjual data pribadi Anda kepada pihak ketiga. Data hanya akan dibagikan kepada:</p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Penyedia layanan pengiriman</li>
          <li>Payment processors</li>
          <li>Otoritas hukum (jika diperlukan)</li>
          <li>Partner bisnis terpercaya (dengan persetujuan)</li>
        </ul>
      `
    },
    'data-protection': {
      title: 'Perlindungan Data Pribadi',
      content: `
        <h3 class="text-xl font-semibold mb-3">Keamanan Data</h3>
        <p class="mb-4">CV BIMA AKBAR berkomitmen untuk melindungi data pribadi Anda dengan:</p>
        
        <h4 class="text-lg font-semibold mb-2">1. Teknologi Keamanan</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Enkripsi data sensitif</li>
          <li>Firewall dan sistem keamanan</li>
          <li>Secure Socket Layer (SSL)</li>
          <li>Regular security updates</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">2. Akses Terbatas</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Hanya personil berwenang yang dapat mengakses data</li>
          <li>Password protection</li>
          <li>Two-factor authentication</li>
          <li>Regular access reviews</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">3. Penyimpanan Data</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Server yang aman dan terpercaya</li>
          <li>Backup data teratur</li>
          <li>Data retention policy</li>
          <li>Secure data destruction</li>
        </ul>
        
        <h3 class="text-xl font-semibold mb-3">Durasi Penyimpanan</h3>
        <p class="mb-4">Data pribadi akan disimpan selama:</p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Masa hubungan bisnis aktif</li>
          <li>5 tahun setelah hubungan bisnis berakhir</li>
          <li>Sesuai dengan kewajiban hukum</li>
          <li>Sampai dengan permintaan penghapusan</li>
        </ul>
        
        <h3 class="text-xl font-semibold mb-3">Cookies</h3>
        <p class="mb-4">Website kami menggunakan cookies untuk:</p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Mengingat preferensi pengguna</li>
          <li>Analisis traffic website</li>
          <li>Personalisasi konten</li>
          <li>Security purposes</li>
        </ul>
      `
    },
    'user-rights': {
      title: 'Hak Pengguna',
      content: `
        <h3 class="text-xl font-semibold mb-3">Hak Anda Sebagai Pengguna</h3>
        <p class="mb-4">Sebagai pengguna layanan CV BIMA AKBAR, Anda memiliki hak-hak berikut:</p>
        
        <h4 class="text-lg font-semibold mb-2">1. Hak Akses</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Mengakses data pribadi yang kami simpan</li>
          <li>Meminta salinan data pribadi Anda</li>
          <li>Mengetahui tujuan penggunaan data</li>
          <li>Informasi tentang pihak yang menerima data</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">2. Hak Koreksi</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Memperbaiki data yang tidak akurat</li>
          <li>Menambahkan informasi yang lengkap</li>
          <li>Update informasi kontak</li>
          <li>Koreksi data bisnis</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">3. Hak Penghapusan</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Meminta penghapusan data pribadi</li>
          <li>Withdraw consent untuk penggunaan data</li>
          <li>Object terhadap pengolahan data</li>
          <li>Request data portability</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">4. Hak Pembatasan</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Membatasi pengolahan data tertentu</li>
          <li>Suspend penggunaan data sementara</li>
          <li>Limitasi sharing data</li>
          <li>Control komunikasi marketing</li>
        </ul>
        
        <h3 class="text-xl font-semibold mb-3">Cara Melaksanakan Hak Anda</h3>
        <p class="mb-4">Untuk melaksanakan hak-hak Anda, dapat:</p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Menghubungi tim privasi kami</li>
          <li>Mengirim email ke privacy@bimaakbar.co.id</li>
          <li>Menghubungi 087729887781</li>
          <li>Mengunjungi kantor kami</li>
        </ul>
        
        <h3 class="text-xl font-semibold mb-3">Waktu Respon</h3>
        <p class="mb-4">Kami akan merespon permintaan Anda dalam:</p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>7 hari kerja untuk permintaan akses</li>
          <li>14 hari kerja untuk koreksi data</li>
          <li>30 hari kerja untuk penghapusan data</li>
          <li>Kasus kompleks: maksimal 60 hari kerja</li>
        </ul>
      `
    },
    contact: {
      title: 'Hubungi Kami',
      content: `
        <h3 class="text-xl font-semibold mb-3">Informasi Kontak Privasi</h3>
        <p class="mb-4">Jika Anda memiliki pertanyaan atau kekhawatiran tentang kebijakan privasi kami, silakan hubungi:</p>
        
        <h4 class="text-lg font-semibold mb-2">Tim Privasi CV BIMA AKBAR</h4>
        <div class="bg-gray-50 p-6 rounded-lg mb-6">
          <div class="space-y-4">
            <div class="flex items-center gap-3">
              <Mail class="w-5 h-5 text-red-700" />
              <div>
                <span class="font-semibold">Email:</span> privacy@bimaakbar.co.id
              </div>
            </div>
            <div class="flex items-center gap-3">
              <Phone class="w-5 h-5 text-red-700" />
              <div>
                <span class="font-semibold">Telepon:</span> 087729887781
              </div>
            </div>
            <div class="flex items-start gap-3">
              <div class="w-5 h-5 text-red-700 mt-1">📍</div>
              <div>
                <span class="font-semibold">Alamat:</span><br />
                JALAN WOLTER MONGINSIDI, Desa/Kelurahan SaraE, Kec. Rasanae Barat, 
                Kota Bima, Provinsi Nusa Tenggara Barat, Kode Pos 84117
              </div>
            </div>
          </div>
        </div>
        
        <h3 class="text-xl font-semibold mb-3">Jam Operasional</h3>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Senin - Jumat: 08:00 - 17:00 WITA</li>
          <li>Sabtu: 08:00 - 15:00 WITA</li>
          <li>Minggu & Hari Libur: Tutup</li>
        </ul>
        
        <h3 class="text-xl font-semibold mb-3">Emergency Contact</h3>
        <p class="mb-4">Untuk keadaan darurat terkait privasi data, dapat menghubungi:</p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Hotline: 087729887781 (24/7)</li>
          <li>Email: emergency@bimaakbar.co.id</li>
        </ul>
        
        <h3 class="text-xl font-semibold mb-3">Update Kebijakan</h3>
        <p class="mb-4">Kebijakan privasi ini dapat diperbarui dari waktu ke waktu. Perubahan akan diinformasikan melalui:</p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Website resmi CV BIMA AKBAR</li>
          <li>Email notification</li>
          <li>WhatsApp broadcast</li>
          <li>Pengumuman di kantor</li>
        </ul>
        
        <div class="bg-blue-50 border-l-4 border-blue-500 p-4 mt-6">
          <p class="text-sm">
            <strong>Catatan:</strong> CV BIMA AKBAR berkomitmen untuk melindungi privasi Anda sesuai dengan 
            peraturan perundang-undangan yang berlaku di Indonesia, termasuk UU No. 27 Tahun 2022 
            tentang Perlindungan Data Pribadi.
          </p>
        </div>
      `
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center space-x-4">
                <img 
                  src="/bima-akbar-logo.png" 
                  alt="CV BIMA AKBAR" 
                  className="h-10 w-auto"
                />
                <div>
                  <h1 className="text-lg font-bold text-red-900">CV BIMA AKBAR</h1>
                  <p className="text-xs text-gray-600">Privacy Policy</p>
                </div>
              </Link>
            </div>
            
            <Link href="/">
              <Button variant="outline" className="flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                Kembali ke Beranda
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-6">
                  <Shield className="w-5 h-5 text-red-700" />
                  <h3 className="font-semibold">Navigasi Kebijakan</h3>
                </div>
                <nav className="space-y-2">
                  {sections.map((section) => {
                    const Icon = section.icon;
                    return (
                      <button
                        key={section.id}
                        onClick={() => setActiveSection(section.id)}
                        className={`w-full text-left px-4 py-3 rounded-lg transition-colors flex items-center gap-3 ${
                          activeSection === section.id
                            ? 'bg-red-100 text-red-700 font-medium'
                            : 'hover:bg-gray-100 text-gray-700'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span className="text-sm">{section.title}</span>
                      </button>
                    );
                  })}
                </nav>
              </CardContent>
            </Card>
          </div>

          {/* Content Area */}
          <div className="lg:col-span-3">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="prose prose-red max-w-none">
                  <h1 className="text-3xl font-bold text-gray-900 mb-6">
                    {sectionContent[activeSection].title}
                  </h1>
                  <div 
                    className="text-gray-700 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: sectionContent[activeSection].content }}
                  />
                </div>

                {/* Quick Actions */}
                <div className="mt-8 pt-6 border-t">
                  <div className="flex flex-wrap gap-4">
                    <Button 
                      onClick={() => window.print()}
                      variant="outline"
                      className="flex items-center gap-2"
                    >
                      <FileText className="w-4 h-4" />
                      Cetak Halaman
                    </Button>
                    <Button 
                      onClick={() => navigator.share?.({
                        title: 'Privacy Policy CV BIMA AKBAR',
                        url: window.location.href
                      })}
                      variant="outline"
                      className="flex items-center gap-2"
                    >
                      <Users className="w-4 h-4" />
                      Bagikan
                    </Button>
                    <Link href="/terms">
                      <Button variant="outline" className="flex items-center gap-2">
                        <FileText className="w-4 h-4" />
                        Terms & Conditions
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Related Information */}
            <div className="mt-8 grid md:grid-cols-2 gap-6">
              <Card className="border-0 shadow">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                      <Shield className="w-5 h-5 text-red-700" />
                    </div>
                    <h3 className="font-semibold">Keamanan Data</h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">
                    Kami menggunakan teknologi enkripsi terkini untuk melindungi data pribadi Anda.
                  </p>
                  <Button variant="outline" size="sm">
                    Pelajari Lebih Lanjut
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-0 shadow">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                      <Users className="w-5 h-5 text-red-700" />
                    </div>
                    <h3 className="font-semibold">Hak Pengguna</h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">
                    Anda memiliki kontrol penuh atas data pribadi yang kami simpan.
                  </p>
                  <Button variant="outline" size="sm">
                    Kelola Data
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <img 
                src="/bima-akbar-logo.png" 
                alt="CV BIMA AKBAR" 
                className="h-8 w-auto"
              />
              <div>
                <h3 className="text-sm font-bold">CV BIMA AKBAR</h3>
                <p className="text-xs text-gray-400">Perdagangan Besar Daging Sapi</p>
              </div>
            </div>
            
            <div className="flex gap-6 text-sm">
              <Link href="/" className="hover:text-red-400 transition-colors">Beranda</Link>
              <Link href="/privacy" className="hover:text-red-400 transition-colors">Privacy</Link>
              <Link href="/terms" className="hover:text-red-400 transition-colors">Terms</Link>
            </div>
          </div>
          
          <Separator className="my-6 bg-gray-800" />
          
          <div className="text-center text-sm text-gray-400">
            <p>&copy; 2024 CV BIMA AKBAR. Hak Cipta Dilindungi.</p>
            <p className="mt-2">Kebijakan Privasi ini berlaku mulai 1 Januari 2024</p>
          </div>
        </div>
      </footer>
    </div>
  );
}