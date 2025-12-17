'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  CheckCircle, 
  Shield, 
  Truck,
  Award,
  Users,
  TrendingUp,
  Package,
  Heart
} from 'lucide-react';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Navigation Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <img 
                src="/bima-akbar-logo.png" 
                alt="CV BIMA AKBAR" 
                className="h-12 w-auto"
              />
              <div>
                <h1 className="text-xl font-bold text-red-900">CV BIMA AKBAR</h1>
                <p className="text-xs text-gray-600">Perdagangan Besar Daging Sapi</p>
              </div>
            </div>
            
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#beranda" className="text-gray-700 hover:text-red-700 transition-colors">Beranda</a>
              <a href="#tentang" className="text-gray-700 hover:text-red-700 transition-colors">Tentang</a>
              <a href="#layanan" className="text-gray-700 hover:text-red-700 transition-colors">Layanan</a>
              <a href="#kontak" className="text-gray-700 hover:text-red-700 transition-colors">Kontak</a>
              <a href="/privacy" className="text-gray-700 hover:text-red-700 transition-colors">Privacy</a>
              <a href="/terms" className="text-gray-700 hover:text-red-700 transition-colors">Terms</a>
            </nav>

            <Button 
              variant="outline" 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              Menu
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="container mx-auto px-4 py-4 space-y-3">
              <a href="#beranda" className="block text-gray-700 hover:text-red-700">Beranda</a>
              <a href="#tentang" className="block text-gray-700 hover:text-red-700">Tentang</a>
              <a href="#layanan" className="block text-gray-700 hover:text-red-700">Layanan</a>
              <a href="#kontak" className="block text-gray-700 hover:text-red-700">Kontak</a>
              <a href="/privacy" className="block text-gray-700 hover:text-red-700">Privacy</a>
              <a href="/terms" className="block text-gray-700 hover:text-red-700">Terms</a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="beranda" className="relative py-20 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-red-100 text-red-800 hover:bg-red-200">
                Terpercaya Sejak 2020
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Supplier Daging Sapi <span className="text-red-700">Premium</span> Terpercaya
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                CV BIMA AKBAR adalah mitra terpercaya dalam perdagangan besar daging sapi berkualitas tinggi. 
                Kami menyediakan produk terbaik dengan jaminan kesegaran dan keamanan pangan.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-red-700 hover:bg-red-800">
                  Hubungi Kami
                </Button>
                <Button size="lg" variant="outline">
                  Lihat Produk
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-red-100 to-amber-50 rounded-2xl p-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-red-700">500+</div>
                    <div className="text-sm text-gray-600">Pelanggan Setia</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-red-700">10+</div>
                    <div className="text-sm text-gray-600">Tahun Pengalaman</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-red-700">100%</div>
                    <div className="text-sm text-gray-600">Halal Certified</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-red-700">24/7</div>
                    <div className="text-sm text-gray-600">Pengiriman</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="tentang" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Mengapa Memilih <span className="text-red-700">CV BIMA AKBAR</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Kami berkomitmen untuk menyediakan daging sapi berkualitas tertinggi dengan standar keamanan pangan yang ketat
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-red-700" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Kualitas Terjamin</h3>
                <p className="text-gray-600">
                  Semua produk kami melalui proses quality control yang ketat dan bersertifikat halal
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Truck className="w-8 h-8 text-red-700" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Pengiriman Cepat</h3>
                <p className="text-gray-600">
                  Layanan pengiriman 24/7 dengan armada dingin untuk menjaga kesegaran produk
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-red-700" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Harga Kompetitif</h3>
                <p className="text-gray-600">
                  Harga langsung dari distributor dengan kualitas premium yang tetap terjaga
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="layanan" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Produk & Layanan Kami
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Berbagai jenis daging sapi berkualitas dengan kemasan yang sesuai kebutuhan bisnis Anda
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all hover:scale-105">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
                  <Package className="w-6 h-6 text-amber-700" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Daging Sapi Segar</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Daging sapi segar pilihan dengan kualitas terbaik
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Has dalam
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Has luar
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Sirloin
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all hover:scale-105">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
                  <Heart className="w-6 h-6 text-amber-700" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Daging Olahan</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Produk daging olahan siap pakai untuk kebutuhan HORECA
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Daging giling
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Sapi slice
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Rendang pack
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all hover:scale-105">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-amber-700" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Supplier Restoran</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Suplai reguler untuk restoran, hotel, dan katering
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Kontrak bulanan
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Harga khusus
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Pengiriman rutin
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all hover:scale-105">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6 text-amber-700" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Konsultasi Bisnis</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Layanan konsultasi untuk pengembangan bisnis daging
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Analisis pasar
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Manajemen stok
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Training produk
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-red-700 to-red-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Siap Bekerja Sama dengan Kami?
          </h2>
          <p className="text-xl text-red-100 mb-8 max-w-2xl mx-auto">
            Bergabunglah dengan ratusan pelanggan setia yang telah mempercayai kebutuhan daging sapi mereka kepada kami
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-red-700 hover:bg-gray-100">
              <Phone className="w-4 h-4 mr-2" />
              Hubungi Sekarang
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-red-700">
              <Mail className="w-4 h-4 mr-2" />
              Kirim Email
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="kontak" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Hubungi <span className="text-red-700">CV BIMA AKBAR</span>
            </h2>
            <p className="text-lg text-gray-600">
              Kami siap melayani kebutuhan daging sapi berkualitas untuk bisnis Anda
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div>
              <h3 className="text-2xl font-semibold mb-6">Informasi Kontak</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-red-700" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Alamat</h4>
                    <p className="text-gray-600">
                      JALAN WOLTER MONGINSIDI, Desa/Kelurahan SaraE, Kec. Rasanae Barat, 
                      Kota Bima, Provinsi Nusa Tenggara Barat, Kode Pos 84117
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-red-700" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Telepon</h4>
                    <p className="text-gray-600">087729887781</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-red-700" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Email</h4>
                    <p className="text-gray-600">info@bimaakbar.co.id</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-red-700" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Jam Operasional</h4>
                    <p className="text-gray-600">
                      Senin - Sabtu: 06:00 - 20:00<br />
                      Minggu: 06:00 - 18:00
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-6">Kirim Pesan</h3>
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Nama Lengkap</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      placeholder="Masukkan nama Anda"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <input 
                      type="email" 
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      placeholder="email@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Subjek</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      placeholder="Subjek pesan"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Pesan</label>
                    <textarea 
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      rows={4}
                      placeholder="Tulis pesan Anda..."
                    />
                  </div>
                  <Button className="w-full bg-red-700 hover:bg-red-800">
                    Kirim Pesan
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <img 
                  src="/bima-akbar-logo.png" 
                  alt="CV BIMA AKBAR" 
                  className="h-10 w-auto"
                />
                <div>
                  <h3 className="text-lg font-bold">CV BIMA AKBAR</h3>
                  <p className="text-xs text-gray-400">Perdagangan Besar Daging Sapi</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                Mitra terpercaya dalam penyediaan daging sapi berkualitas tinggi untuk kebutuhan bisnis Anda.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Layanan</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Daging Sapi Segar</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Daging Olahan</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Supplier Restoran</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Konsultasi Bisnis</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Perusahaan</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#tentang" className="hover:text-white transition-colors">Tentang Kami</a></li>
                <li><a href="#layanan" className="hover:text-white transition-colors">Layanan</a></li>
                <li><a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="/terms" className="hover:text-white transition-colors">Terms & Conditions</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Kontak</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  087729887781
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  info@bimaakbar.co.id
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5" />
                  <span>Kota Bima, NTB</span>
                </li>
              </ul>
            </div>
          </div>

          <Separator className="my-8 bg-gray-800" />

          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <p>&copy; 2024 CV BIMA AKBAR. Hak Cipta Dilindungi.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="/terms" className="hover:text-white transition-colors">Terms & Conditions</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}