'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { 
  ArrowLeft, 
  FileText, 
  Scale, 
  Shield, 
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  DollarSign,
  Truck,
  Users,
  Mail,
  Phone
} from 'lucide-react';
import Link from 'next/link';

export default function TermsAndConditions() {
  const [activeSection, setActiveSection] = useState('intro');

  const sections = [
    { id: 'intro', title: 'Pendahuluan', icon: FileText },
    { id: 'services', title: 'Layanan', icon: CheckCircle },
    { id: 'terms', title: 'Syarat & Ketentuan', icon: Scale },
    { id: 'payment', title: 'Pembayaran', icon: DollarSign },
    { id: 'delivery', title: 'Pengiriman', icon: Truck },
    { id: 'warranty', title: 'Garansi', icon: Shield },
    { id: 'dispute', title: 'Sengketa', icon: AlertTriangle },
    { id: 'contact', title: 'Kontak', icon: Mail }
  ];

  const sectionContent = {
    intro: {
      title: 'Syarat dan Ketentuan CV BIMA AKBAR',
      content: `
        <p class="mb-4">Selamat datang di CV BIMA AKBAR. Syarat dan Ketentuan ini mengatur penggunaan layanan perdagangan besar daging sapi yang kami sediakan. Dengan menggunakan layanan kami, Anda setuju untuk terikat oleh syarat dan ketentuan ini.</p>
        
        <p class="mb-4">CV BIMA AKBAR adalah perusahaan yang bergerak di bidang perdagangan besar daging sapi yang berlokasi di Kota Bima, Nusa Tenggara Barat. Kami menyediakan produk daging sapi berkualitas tinggi untuk kebutuhan bisnis Anda.</p>
        
        <h3 class="text-xl font-semibold mb-3">Definisi</h3>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li><strong>"Perusahaan"</strong> merujuk pada CV BIMA AKBAR</li>
          <li><strong>"Pelanggan"</strong> merujuk pada individu atau perusahaan yang menggunakan layanan kami</li>
          <li><strong>"Produk"</strong> merujuk pada daging sapi dan produk olahan yang kami jual</li>
          <li><strong>"Layanan"</strong> merujuk pada seluruh aktivitas perdagangan yang kami sediakan</li>
          <li><strong>"Transaksi"</strong> merujuk pada proses jual beli antara Perusahaan dan Pelanggan</li>
        </ul>
        
        <h3 class="text-xl font-semibold mb-3">Penerapan Syarat dan Ketentuan</h3>
        <p class="mb-4">Syarat dan Ketentuan ini berlaku untuk:</p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Semua transaksi perdagangan daging sapi</li>
          <li>Pemesanan melalui telepon, email, WhatsApp, atau langsung</li>
          <li>Pengiriman produk ke lokasi pelanggan</li>
          <li>Layanan konsultasi bisnis</li>
          <li>Semua interaksi bisnis dengan CV BIMA AKBAR</li>
        </ul>
        
        <div class="bg-yellow-50 border-l-4 border-yellow-500 p-4 mt-6">
          <p class="text-sm">
            <strong>Penting:</strong> Syarat dan Ketentuan ini terakhir diperbarui pada 1 Januari 2024. 
            Dengan melanjutkan penggunaan layanan kami, Anda menyetujui perubahan yang ada.
          </p>
        </div>
      `
    },
    services: {
      title: 'Layanan Kami',
      content: `
        <h3 class="text-xl font-semibold mb-3">Produk yang Tersedia</h3>
        <p class="mb-4">CV BIMA AKBAR menyediakan berbagai produk daging sapi berkualitas:</p>
        
        <h4 class="text-lg font-semibold mb-2">1. Daging Sapi Segar</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Has dalam (premium quality)</li>
          <li>Has luar (medium quality)</li>
          <li>Sirloin (high quality)</li>
          <li>Tetelan (mixed)</li>
          <li>Sandung lamur (marbled)</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">2. Daging Olahan</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Daging giling (berbagai kualitas)</li>
          <li>Sapi slice (untuk hotplate/suki)</li>
          <li>Rendang pack (siap masak)</li>
          <li>Bakso pack (siap olah)</li>
          <li>Sosis sapi (berbagai rasa)</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">3. Layanan Tambahan</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Potongan daging sesuai permintaan</li>
          <li>Pengemasan khusus untuk HORECA</li>
          <li>Konsultasi menu daging sapi</li>
          <li>Training pengolahan daging</li>
          <li>Analisis kebutuhan bisnis</li>
        </ul>
        
        <h3 class="text-xl font-semibold mb-3">Kualitas Produk</h3>
        <p class="mb-4">Kami menjamin:</p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>100% daging sapi asli (tidak campur)</li>
          <li>Sertifikat halal dari MUI</li>
          <li>Kesehatan terjamin (surat keterangan kesehatan hewan)</li>
          <li>Kesegaran terjamin (cold chain maintenance)</li>
          <li>Tidak menggunakan pengawet berbahaya</li>
        </ul>
        
        <h3 class="text-xl font-semibold mb-3">Target Pasar</h3>
        <p class="mb-4">Layanan kami difokuskan untuk:</p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Restoran dan rumah makan</li>
          <li>Hotel dan resort</li>
          <li>Katering services</li>
          <li>Pedagang daging pasar tradisional</li>
          <li>Supermarket dan minimarket</li>
          <li>Institusi (sekolah, rumah sakit, kantor)</li>
        </ul>
      `
    },
    terms: {
      title: 'Syarat dan Ketentuan Umum',
      content: `
        <h3 class="text-xl font-semibold mb-3">Syarat Menjadi Pelanggan</h3>
        <p class="mb-4">Untuk dapat melakukan transaksi dengan CV BIMA AKBAR, calon pelanggan harus:</p>
        
        <h4 class="text-lg font-semibold mb-2">1. Persyaratan Dokumen</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Identitas diri (KTP/SIM/Paspor)</li>
          <li>Surat izin usaha (untuk perusahaan)</li>
          <li>NPWP (untuk transaksi besar)</li>
          <li>Referensi bisnis (jika diperlukan)</li>
          <li>Formulir pendaftaran pelanggan</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">2. Persyaratan Lokasi</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Berada dalam area layanan pengiriman</li>
          <li>Memiliki fasilitas penyimpanan yang memadai</li>
          <li>Akses kendaraan pengiriman</li>
          <li>Lingkungan yang bersih dan higienis</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">3. Persyaratan Pembayaran</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Kemampuan pembayaran sesuai syarat</li>
          <li>Rekening bank yang valid</li>
          <li>Histori kredit yang baik (untuk kredit)</li>
          <li>Deposit untuk pelanggan baru (jika diperlukan)</li>
        </ul>
        
        <h3 class="text-xl font-semibold mb-3">Kewajiban Pelanggan</h3>
        <p class="mb-4">Sebagai pelanggan, Anda wajib:</p>
        
        <h4 class="text-lg font-semibold mb-2">1. Informasi Akurat</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Memberikan informasi yang benar dan lengkap</li>
          <li>Update informasi kontak secara berkala</li>
          <li>Informasikan perubahan alamat pengiriman</li>
          <li>Laporkan masalah dengan segera</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">2. Penerimaan Produk</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Siap menerima pengiriman sesuai jadwal</li>
          <li>Periksa kondisi produk saat diterima</li>
          <li>Berikan tanda terima resmi</li>
          <li>Simpan produk dengan benar</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">3. Pembayaran Tepat Waktu</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Bayar sesuai jatuh tempo</li>
          <li>Informasikan jika ada keterlambatan</li>
          <li>Gunakan metode pembayaran yang disetujui</li>
          <li>Simpan bukti pembayaran</li>
        </ul>
        
        <h3 class="text-xl font-semibold mb-3">Batasan Tanggung Jawab</h3>
        <p class="mb-4">CV BIMA AKBAR tidak bertanggung jawab atas:</p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Kerusakan produk akibat penyimpanan yang salah</li>
          <li>Keterlambatan akibat force majeure</li>
          <li>Kehilangan produk setelah serah terima</li>
          <li>Kontaminasi setelah produk diterima</li>
          <li>Penggunaan produk yang tidak sesuai</li>
        </ul>
      `
    },
    payment: {
      title: 'Syarat Pembayaran',
      content: `
        <h3 class="text-xl font-semibold mb-3">Metode Pembayaran</h3>
        <p class="mb-4">CV BIMA AKBAR menerima berbagai metode pembayaran:</p>
        
        <h4 class="text-lg font-semibold mb-2">1. Transfer Bank</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Bank BCA: XXX-XXX-XXX (a.n. CV BIMA AKBAR)</li>
          <li>Bank Mandiri: XXX-XXX-XXX (a.n. CV BIMA AKBAR)</li>
          <li>Bank BNI: XXX-XXX-XXX (a.n. CV BIMA AKBAR)</li>
          <li>Konfirmasi pembayaran wajib dilakukan</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">2. Tunai</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Pembayaran di kantor (cash on counter)</li>
          <li>Pembayaran saat pengiriman (COD)</li>
          <li>Maksimal tunai: Rp 50.000.000</li>
          <li>Wajib menggunakan uang pas</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">3. Transfer Digital</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>GoPay, OVO, Dana (maksimal Rp 10.000.000)</li>
          <li>QRIS (semua e-wallet)</li>
          <li>Virtual account</li>
          <li>Link pembayaran (payment gateway)</li>
        </ul>
        
        <h3 class="text-xl font-semibold mb-3">Syarat Kredit</h3>
        <p class="mb-4">Untuk pelanggan yang ingin melakukan pembayaran kredit:</p>
        
        <h4 class="text-lg font-semibold mb-2">1. Kriteria Pelanggan Kredit</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Minimal 6 bulan menjadi pelanggan reguler</li>
          <li>Riwayat pembayaran yang baik</li>
          <li>Volume pembelian minimal Rp 50.000.000/bulan</li>
          <li>Memiliki referensi bisnis yang valid</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">2. Limit dan Jangka Waktu</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Limit kredit: Rp 100.000.000 - Rp 500.000.000</li>
          <li>Jangka waktu: 14-30 hari</li>
          <li>Deposit: 20-50% dari limit</li>
          <li>Review setiap 6 bulan</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">3. Denda Keterlambatan</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>1-7 hari: 2% dari total tagihan</li>
          <li>8-14 hari: 5% dari total tagihan</li>
          <li>15-30 hari: 10% dari total tagihan</li>
          <li>>30 hari: Penangguhan layanan</li>
        </ul>
        
        <h3 class="text-xl font-semibold mb-3">Faktur dan Pajak</h3>
        <p class="mb-4">Dokumen yang kami sediakan:</p>
        
        <h4 class="text-lg font-semibold mb-2">1. Faktur Penjualan</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Faktur asli dengan cap perusahaan</li>
          <li>Rincian barang dan harga</li>
          <li>Syarat dan ketentuan pembayaran</li>
          <li>Informasi rekening pembayaran</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">2. Dokumen Pajak</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Faktur Pajak (untuk PKP)</li>
          <li>Surat Keterangan Bebas Pajak (jika applicable)</li>
          <li>Bukti potong pajak</li>
          <li>Laporan pajak bulanan/ tahunan</li>
        </ul>
        
        <div class="bg-blue-50 border-l-4 border-blue-500 p-4 mt-6">
          <p class="text-sm">
            <strong>Informasi:</strong> Semua transaksi akan dikenakan PPN 11% sesuai peraturan perundang-undangan yang berlaku.
          </p>
        </div>
      `
    },
    delivery: {
      title: 'Syarat Pengiriman',
      content: `
        <h3 class="text-xl font-semibold mb-3">Area Layanan Pengiriman</h3>
        <p class="mb-4">CV BIMA AKBAR melayani pengiriman ke:</p>
        
        <h4 class="text-lg font-semibold mb-2">1. Area Prioritas (Same Day)</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Kota Bima (seluruh kecamatan)</li>
          <li>Kabupaten Bima (area tertentu)</li>
          <li>Pengiriman: 09:00 - 17:00 WITA</li>
          <li>Biaya: Gratis (minimum order Rp 5.000.000)</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">2. Area Reguler (1-2 Hari)</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Kabupaten Bima (seluruh area)</li>
          <li>Kota Mataram dan sekitarnya</li>
          <li>Lombok Barat, Lombok Tengah</li>
          <li>Biaya: Rp 100.000 - Rp 500.000</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">3. Area Jauh (3-5 Hari)</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Sumbawa, Dompu</li>
          <li>Pulau-pulau sekitar</li>
          <li>Pengiriman via cargo</li>
          <li>Biaya: Sesuai tarif cargo</li>
        </ul>
        
        <h3 class="text-xl font-semibold mb-3">Jadwal Pengiriman</h3>
        <p class="mb-4">Waktu pengiriman reguler:</p>
        
        <h4 class="text-lg font-semibold mb-2">1. Pengiriman Pagi</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Pemesanan: H-1 sebelum pukul 17:00</li>
          <li>Pengiriman: 06:00 - 12:00 WITA</li>
          <li>Suitable: Restoran, hotel</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">2. Pengiriman Sore</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Pemesanan: H-1 sebelum pukul 17:00</li>
          <li>Pengiriman: 13:00 - 18:00 WITA</li>
          <li>Suitable: Pasar, retail</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">3. Pengiriman Khusus</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Available: 24/7 (emergency)</li>
          <li>Biaya tambahan: 50-100%</li>
          <li>Minimum order: Rp 10.000.000</li>
        </ul>
        
        <h3 class="text-xl font-semibold mb-3">Kondisi Pengiriman</h3>
        <p class="mb-4">Standar pengiriman kami:</p>
        
        <h4 class="text-lg font-semibold mb-2">1. Kendaraan</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Mobil berpendingin (cool box)</li>
          <li>Suhu terkontrol: 0-4°C</li>
          <li>Kapasitas: 100-500 kg</li>
          <li>GPS tracking</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">2. Kemasan</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Styrofoam box food grade</li>
          <li>Ice packs/ dry ice</li>
          <li>Vacuum sealed packaging</li>
          <li>Label informasi produk</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">3. Proses Serah Terima</h4>
          <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Pemeriksaan suhu produk</li>
          <li>Verifikasi kuantitas dan kualitas</li>
          <li>Tanda terima resmi</li>
          <li>Dokumen pendukung (faktur, surat jalan)</li>
        </ul>
        
        <h3 class="text-xl font-semibold mb-3">Biaya Tambahan</h3>
        <p class="mb-4">Biaya yang mungkin timbul:</p>
        
        <h4 class="text-lg font-semibold mb-2">1. Biaya Pengiriman</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Area Kota Bima: Gratis (min. order Rp 5jt)</li>
          <li>Area luar: Rp 100-500 per kg</li>
          <li>Pengiriman darat: Sesuai jarak</li>
          <li>Pengiriman laut/udara: Sesuai tarif</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">2. Biaya Tambahan</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Biaya bongkar muat: Rp 50.000-100.000</li>
          <li>Biaya parkir: Sesuai lokasi</li>
          <li>Biaya tol: Sesuai rute</li>
          <li>Biaya emergency: 50-100%</li>
        </ul>
        
        <div class="bg-green-50 border-l-4 border-green-500 p-4 mt-6">
          <p class="text-sm">
            <strong>Gratis Ongkir:</strong> Pelanggan setia dengan order rutin > Rp 50jt/bulan mendapatkan gratis ongkir untuk seluruh area layanan.
          </p>
        </div>
      `
    },
    warranty: {
      title: 'Garansi dan Pengembalian',
      content: `
        <h3 class="text-xl font-semibold mb-3">Kebijakan Garansi</h3>
        <p class="mb-4">CV BIMA AKBAR memberikan garansi untuk:</p>
        
        <h4 class="text-lg font-semibold mb-2">1. Garansi Kualitas</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Kesegaran produk (24 jam dari pengiriman)</li>
          <li>Kualitas daging sesuai spesifikasi</li>
          <li>Keaslian produk (100% daging sapi)</li>
          <li>Kelayakan konsumsi (halal & sehat)</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">2. Garansi Berat</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Toleransi berat: ±2%</li>
          <li>Timbangan ulang jika diperlukan</li>
          <li>Kompensasi jika berat kurang</li>
          <li>Verifikasi timbangan tersertifikasi</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">3. Garansi Kemasan</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Kemasan utuh dan bersih</li>
          <li>Tidak ada kebocoran</li>
          <li>Label informasi lengkap</li>
          <li>Tanggal kedaluwarsa jelas</li>
        </ul>
        
        <h3 class="text-xl font-semibold mb-3">Syarat Klaim Garansi</h3>
        <p class="mb-4">Untuk melakukan klaim garansi:</p>
        
        <h4 class="text-lg font-semibold mb-2">1. Waktu Klaim</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Maksimal 2 jam setelah pengiriman</li>
          <li>Untuk kualitas: 24 jam</li>
          <li>Untuk berat: 1 jam</li>
          <li>Untuk kemasan: Saat penerimaan</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">2. Bukti Pendukung</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Foto/video produk bermasalah</li>
          <li>Faktur pembelian</li>
          <li>Tanda terima pengiriman</li>
          <li>Saksi (jika diperlukan)</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">3. Prosedur Klaim</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Laporkan ke customer service</li>
          <li>Isi form klaim garansi</li>
          <li>Tunggu verifikasi (maks 2 jam)</li>
          <li>Keputusan dan solusi</li>
        </ul>
        
        <h3 class="text-xl font-semibold mb-3">Kebijakan Pengembalian</h3>
        <p class="mb-4">Syarat dan proses pengembalian:</p>
        
        <h4 class="text-lg font-semibold mb-2">1. Produk yang Dapat Dikembalikan</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Produk tidak segar (bau, warna berubah)</li>
          <li>Produk terkontaminasi</li>
          <li>Salah jenis/kualitas</li>
          <li>Kemasan rusak parah</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">2. Produk yang TIDAK Dapat Dikembalikan</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Kerusakan akibat penyimpanan salah</li>
          <li>Produk yang sudah diproses</li>
          <li>Klaim setelah batas waktu</li>
          <li>Kerusakan minor yang tidak mempengaruhi kualitas</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">3. Solusi Pengembalian</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Penggantian produk (same day)</li>
          <li>Refund 100% (untuk cacat berat)</li>
          <li>Refund partial (untuk cacat ringan)</li>
          <li>Voucher untuk pembelian berikutnya</li>
        </ul>
        
        <h3 class="text-xl font-semibold mb-3">Penanganan Komplain</h3>
        <p class="mb-4">Proses penanganan komplain:</p>
        
        <h4 class="text-lg font-semibold mb-2">1. Saluran Komplain</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Customer service: 087729887781</li>
          <li>Email: complaint@bimaakbar.co.id</li>
          <li>WhatsApp: 087729887781</li>
          <li>Langsung di kantor</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">2. Respon Time</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Respon awal: 30 menit</li>
          <li>Investigasi: 2-4 jam</li>
          <li>Solusi: 24 jam</li>
          <li>Follow up: 48 jam</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">3. Escalation</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Level 1: Customer service</li>
          <li>Level 2: Supervisor</li>
          <li>Level 3: Manager operasional</li>
          <li>Level 4: Direktur</li>
        </ul>
        
        <div class="bg-red-50 border-l-4 border-red-500 p-4 mt-6">
          <p class="text-sm">
            <strong>Penting:</strong> Produk yang dikembalikan harus dalam kondisi utuh dan belum diproses. 
            Kami berhak menolak pengembalian jika syarat tidak terpenuhi.
          </p>
        </div>
      `
    },
    dispute: {
      title: 'Penyelesaian Sengketa',
      content: `
        <h3 class="text-xl font-semibold mb-3">Mekanisme Penyelesaian Sengketa</h3>
        <p class="mb-4">CV BIMA AKBAR berkomitmen untuk menyelesaikan sengketa secara damai dan profesional:</p>
        
        <h4 class="text-lg font-semibold mb-2">1. Tahap 1: Negosiasi Langsung</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Diskusi antara pelanggan dan customer service</li>
          <li>Waktu: 1-3 hari kerja</li>
          <li>Fokus: Solusi win-win</li>
          <li>Dokumentasi: Email tertulis</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">2. Tahap 2: Mediasi</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Melibatkan pihak ketiga netral</li>
          <li>Waktu: 7-14 hari kerja</li>
          <li>Biaya: Ditanggung bersama</li>
          <li>Hasil: Mengikat kedua belah pihak</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">3. Tahap 3: Arbitrase</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Arbitrase nasional Indonesia</li>
          <li>Waktu: 30-60 hari</li>
          <li>Biaya: Sesuai kesepakatan</li>
          <li>Keputusan: Final dan mengikat</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">4. Tahap 4: Pengadilan</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Pengadilan Negeri Bima</li>
          <li>Hukum acara perdata Indonesia</li>
          <li>Waktu: 6-24 bulan</li>
          <li>Biaya: Sesuai tarif pengadilan</li>
        </ul>
        
        <h3 class="text-xl font-semibold mb-3">Jenis Sengketa yang Sering Terjadi</h3>
        
        <h4 class="text-lg font-semibold mb-2">1. Sengketa Kualitas</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Produk tidak sesuai spesifikasi</li>
          <li>Kualitas dibawah standar</li>
          <li>Produk rusak saat pengiriman</li>
          <li>Solusi: Penggantian atau refund</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">2. Sengketa Pembayaran</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Keterlambatan pembayaran</li>
          <li>Pembayaran tidak lengkap</li>
          <li>Dispute tagihan</li>
          <li>Solusi: Cicilan atau diskon</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">3. Sengketa Pengiriman</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Keterlambatan pengiriman</li>
          <li>Produk salah alamat</li>
          <li>Kerusakan dalam perjalanan</li>
          <li>Solusi: Kompensasi atau penggantian</li>
        </ul>
        
        <h3 class="text-xl font-semibold mb-3">Dokumen yang Diperlukan</h3>
        <p class="mb-4">Untuk penyelesaian sengketa, siapkan:</p>
        
        <h4 class="text-lg font-semibold mb-2">1. Dokumen Kontrak</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Perjanjian kerjasama (jika ada)</li>
          <li>Surat pesanan (Purchase Order)</li>
          <li>Faktur penjualan</li>
          <li>Syarat dan ketentuan berlaku</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">2. Bukti Transaksi</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Bukti pembayaran</li>
          <li>Tanda terima barang</li>
          <li>Foto/video produk</li>
          <li>Korespondensi terkait</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">3. Dokumen Pendukung</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Sertifikat halal</li>
          <li>Surat keterangan kesehatan</li>
          <li>Testimoni pihak ketiga</li>
          <li>Expert opinion (jika diperlukan)</li>
        </ul>
        
        <h3 class="text-xl font-semibold mb-3">Biaya Penyelesaian Sengketa</h3>
        
        <h4 class="text-lg font-semibold mb-2">1. Biaya Negosiasi</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Tidak ada biaya</li>
          <li>Ditanggung masing-masing pihak</li>
          <li>Fokus pada solusi cepat</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">2. Biaya Mediasi</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Mediator: Rp 5.000.000 - 20.000.000</li>
          <li>Administrasi: Rp 2.000.000</li>
          <li>Ditanggung bersama (50:50)</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">3. Biaya Arbitrase</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Pendaftaran: 1% dari nilai sengketa</li>
          <li>Arbiter: Rp 10.000.000 - 50.000.000</li>
          <li>Administrasi: Rp 5.000.000</li>
          <li>Biaya pihak yang kalah</li>
        </ul>
        
        <h3 class="text-xl font-semibold mb-3">Preventive Measures</h3>
        <p class="mb-4">Untuk mencegah sengketa:</p>
        
        <h4 class="text-lg font-semibold mb-2">1. Kontrak yang Jelas</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Spesifikasi produk detail</li>
          <li>Syarat pembayaran jelas</li>
          <li>Kebijakan pengembalian</li>
          <li>Klausul force majeure</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">2. Komunikasi Terbuka</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Update status reguler</li>
          <li>Informasi perubahan segera</li>
          <li>Dokumentasi semua kesepakatan</li>
          <li>Feedback mechanism</li>
        </ul>
        
        <h4 class="text-lg font-semibold mb-2">3. Quality Control</h4>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Inspeksi sebelum pengiriman</li>
          <li>Quality check list</li>
          <li>Photo documentation</li>
          <li>Customer sign-off</li>
        </ul>
        
        <div class="bg-purple-50 border-l-4 border-purple-500 p-4 mt-6">
          <p class="text-sm">
            <strong>Rekomendasi:</strong> Sebagian besar sengketa dapat diselesaikan melalui negosiasi langsung. 
            Pertimbangkan biaya dan waktu sebelum naik ke tahap berikutnya.
          </p>
        </div>
      `
    },
    contact: {
      title: 'Hubungi Kami',
      content: `
        <h3 class="text-xl font-semibold mb-3">Informasi Kontak Resmi</h3>
        <p class="mb-4">Untuk pertanyaan atau bantuan terkait Syarat dan Ketentuan, hubungi:</p>
        
        <h4 class="text-lg font-semibold mb-2">Kantor Pusat</h4>
        <div class="bg-gray-50 p-6 rounded-lg mb-6">
          <div class="space-y-4">
            <div class="flex items-center gap-3">
              <div class="w-5 h-5 text-red-700">📍</div>
              <div>
                <span class="font-semibold">Alamat:</span><br />
                JALAN WOLTER MONGINSIDI, Desa/Kelurahan SaraE, Kec. Rasanae Barat, 
                Kota Bima, Provinsi Nusa Tenggara Barat, Kode Pos 84117
              </div>
            </div>
            <div class="flex items-center gap-3">
              <Phone class="w-5 h-5 text-red-700" />
              <div>
                <span class="font-semibold">Telepon:</span> 087729887781
              </div>
            </div>
            <div class="flex items-center gap-3">
              <Mail class="w-5 h-5 text-red-700" />
              <div>
                <span class="font-semibold">Email:</span> info@bimaakbar.co.id
              </div>
            </div>
          </div>
        </div>
        
        <h4 class="text-lg font-semibold mb-2">Divisi Terkait</h4>
        
        <div class="grid md:grid-cols-2 gap-6 mb-6">
          <div class="bg-blue-50 p-6 rounded-lg">
            <h5 class="font-semibold mb-3">Customer Service</h5>
            <ul class="space-y-2 text-sm">
              <li><strong>Telepon:</strong> 087729887781</li>
              <li><strong>WhatsApp:</strong> 087729887781</li>
              <li><strong>Email:</strong> cs@bimaakbar.co.id</li>
              <li><strong>Jam:</strong> 07:00 - 21:00 WITA</li>
            </ul>
          </div>
          
          <div class="bg-green-50 p-6 rounded-lg">
            <h5 class="font-semibold mb-3">Sales & Marketing</h5>
            <ul class="space-y-2 text-sm">
              <li><strong>Telepon:</strong> 087729887782</li>
              <li><strong>WhatsApp:</strong> 087729887782</li>
              <li><strong>Email:</strong> sales@bimaakbar.co.id</li>
              <li><strong>Jam:</strong> 08:00 - 17:00 WITA</li>
            </ul>
          </div>
          
          <div class="bg-yellow-50 p-6 rounded-lg">
            <h5 class="font-semibold mb-3">Finance & Billing</h5>
            <ul class="space-y-2 text-sm">
              <li><strong>Telepon:</strong> 087729887783</li>
              <li><strong>WhatsApp:</strong> 087729887783</li>
              <li><strong>Email:</strong> finance@bimaakbar.co.id</li>
              <li><strong>Jam:</strong> 08:00 - 16:00 WITA</li>
            </ul>
          </div>
          
          <div class="bg-red-50 p-6 rounded-lg">
            <h5 class="font-semibold mb-3">Complaint & Dispute</h5>
            <ul class="space-y-2 text-sm">
              <li><strong>Telepon:</strong> 087729887784</li>
              <li><strong>WhatsApp:</strong> 087729887784</li>
              <li><strong>Email:</strong> complaint@bimaakbar.co.id</li>
              <li><strong>Jam:</strong> 24/7 Emergency</li>
            </ul>
          </div>
        </div>
        
        <h3 class="text-xl font-semibold mb-3">Jam Operasional</h3>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li><strong>Senin - Jumat:</strong> 06:00 - 20:00 WITA</li>
          <li><strong>Sabtu:</strong> 06:00 - 18:00 WITA</li>
          <li><strong>Minggu:</strong> 06:00 - 15:00 WITA</li>
          <li><strong>Hari Libur:</strong> 07:00 - 15:00 WITA</li>
          <li><strong>Emergency:</strong> 24/7 (khusus keluhan serius)</li>
        </ul>
        
        <h3 class="text-xl font-semibold mb-3">Media Sosial</h3>
        <p class="mb-4">Follow kami untuk update terbaru:</p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li><strong>Facebook:</strong> CV BIMA AKBAR Official</li>
          <li><strong>Instagram:</strong> @cvbimaakbar</li>
          <li><strong>WhatsApp Business:</strong> 087729887781</li>
          <li><strong>Website:</strong> www.bimaakbar.co.id</li>
        </ul>
        
        <h3 class="text-xl font-semibold mb-3">Form Pengaduan Online</h3>
        <p class="mb-4">Anda juga dapat mengisi form pengaduan online di:</p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Website: www.bimaakbar.co.id/complaint</li>
          <li>Google Form: bit.ly/bimaakbar-complaint</li>
          <li>Email: complaint@bimaakbar.co.id</li>
        </ul>
        
        <h3 class="text-xl font-semibold mb-3">Respons Time</h3>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li><strong>Email umum:</strong> 24 jam</li>
          <li><strong>WhatsApp:</strong> 1-2 jam</li>
          <li><strong>Telepon:</strong> Langsung</li>
          <li><strong>Keluhan serius:</strong> 30 menit</li>
          <li><strong>Emergency:</strong> 15 menit</li>
        </ul>
        
        <div class="bg-blue-50 border-l-4 border-blue-500 p-4 mt-6">
          <p class="text-sm">
            <strong>Tip:</strong> Untuk respon lebih cepat, sertakan nomor pelanggan Anda dan detail 
            pertanyaan/keluhan saat menghubungi kami.
          </p>
        </div>
        
        <div class="bg-green-50 border-l-4 border-green-500 p-4 mt-4">
          <p class="text-sm">
            <strong>Komitmen Kami:</strong> Kami berkomitmen untuk memberikan layanan terbaik dan 
            menyelesaikan semua pertanyaan/keluhan dengan profesional dan tepat waktu.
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
                  <p className="text-xs text-gray-600">Terms & Conditions</p>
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
                  <Scale className="w-5 h-5 text-red-700" />
                  <h3 className="font-semibold">Navigasi Syarat</h3>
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
                        title: 'Terms & Conditions CV BIMA AKBAR',
                        url: window.location.href
                      })}
                      variant="outline"
                      className="flex items-center gap-2"
                    >
                      <Users className="w-4 h-4" />
                      Bagikan
                    </Button>
                    <Link href="/privacy">
                      <Button variant="outline" className="flex items-center gap-2">
                        <Shield className="w-4 h-4" />
                        Privacy Policy
                      </Button>
                    </Link>
                    <Link href="/">
                      <Button className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4" />
                        Setuju & Lanjut
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Related Information */}
            <div className="mt-8 grid md:grid-cols-3 gap-6">
              <Card className="border-0 shadow">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-red-700" />
                    </div>
                    <h3 className="font-semibold">Persetujuan</h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">
                    Dengan menggunakan layanan kami, Anda menyetujui semua syarat dan ketentuan yang berlaku.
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
                      <AlertTriangle className="w-5 h-5 text-red-700" />
                    </div>
                    <h3 className="font-semibold">Perubahan</h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">
                    Syarat dan ketentuan dapat berubah sewaktu-waktu. Kami akan memberitahukan perubahan penting.
                  </p>
                  <Button variant="outline" size="sm">
                    Lihat Riwayat
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-0 shadow">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                      <Mail className="w-5 h-5 text-red-700" />
                    </div>
                    <h3 className="font-semibold">Bantuan</h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">
                    Butuh bantuan atau klarifikasi tentang syarat dan ketentuan kami?
                  </p>
                  <Button variant="outline" size="sm">
                    Hubungi Kami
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
            <p className="mt-2">Syarat dan Ketentuan ini berlaku mulai 1 Januari 2024</p>
          </div>
        </div>
      </footer>
    </div>
  );
}