import { createContext, useContext, useMemo, useState } from "react";

const LANGUAGE_STORAGE_KEY = "ecommerce-language";
const translations = {
  tr: {
    Home: "Ana Sayfa",
    Shop: "Mağaza",
    Team: "Ekibimiz",
    About: "Hakkımızda",
    Blog: "Blog",
    Contact: "İletişim",
    "Sign Up": "Kayıt Ol",
    Pages: "Sayfalar",
    Men: "Erkek",
    Women: "Kadın",
    Accessories: "Aksesuarlar",
    Kids: "Çocuk",
    "Login / Register": "Giriş / Kayıt",
    "Editor’s Pick": "Editörün Seçimi",
    "Editor's Pick": "Editörün Seçimi",
    "Featured Products": "Öne Çıkan Ürünler",
    "Bestseller Products": "Çok Satan Ürünler",
    "Men's clothing": "Erkek Giyim",
    "Women's clothing": "Kadın Giyim",
    "Fake Store API has no matching products in this category.":
      "Fake Store API'de bu kategoriye uygun ürün bulunmuyor.",
    "Fake Store sample products cannot be submitted to this store's order service.":
      "Fake Store örnek ürünleri bu mağazanın sipariş servisine gönderilemez.",
    "Problems trying to resolve the conflict between": "Farklı tarzları keşfedin",
    "Problems trying to resolve the conflict between the two major realms of Classical physics: Newtonian mechanics":
      "Klasik fiziğin iki temel alanı arasındaki ilişkiyi keşfedin: Newton mekaniği.",
    "Part of the Neural Universe": "Neural Universe’ün bir parçası",
    "We know how large objects will act, but things on a small scale.":
      "Büyük parçaların etkisini biliyoruz; küçük dokunuşlar da fark yaratır.",
    "Buy now": "Şimdi satın al",
    "Read more": "Devamını oku",
    "Practice Advice": "Stil Önerileri",
    "Featured Posts": "Öne Çıkan Yazılar",
    News: "Haberler",
    "Loudest à la Madison #1 (L'integral)": "Madison'ın En Gürültülüsü #1 (Tamamı)",
    "A colorful city guide for your next weekend": "Hafta sonunuz için renkli bir şehir rehberi",
    "Bright ideas to bring more color into every day": "Günlerinize renk katacak parlak fikirler",
    Trending: "Trend",
    New: "Yeni",
    "We focus on ergonomics and meeting you where you work. It's only a keystroke away.":
      "Günlük yaşamınıza uyum sağlayan ilham verici fikirleri keşfedin.",
    "22 April 2025": "22 Nisan 2025",
    "10 comments": "10 yorum",
    "Learn More": "Daha Fazla",
    "Company Info": "Şirket Bilgileri",
    Legal: "Yasal",
    Features: "Özellikler",
    Resources: "Kaynaklar",
    "Get In Touch": "Bize Ulaşın",
    "About Us": "Hakkımızda",
    Careers: "Kariyer",
    "We are hiring": "Ekibimize katılın",
    Carrier: "Taşıyıcı",
    "Terms & Conditions": "Şartlar ve Koşullar",
    "Privacy Policy": "Gizlilik Politikası",
    "Business Marketing": "İş Pazarlaması",
    "User Analytics": "Kullanıcı Analitiği",
    "Live Chat": "Canlı Destek",
    "Unlimited Support": "Kesintisiz Destek",
    "iOS & Android": "iOS ve Android",
    "Watch a Demo": "Demoyu İzle",
    Customers: "Müşteriler",
    "Made With Love By Bandage All Right Reserved":
      "Bandage tarafından sevgiyle hazırlanmıştır. Tüm hakları saklıdır.",
    "English Department": "Moda Departmanı",
    "Browse the shop": "Mağazaya göz at",
    "Back to shop": "Mağazaya dön",
    "Continue shopping": "Alışverişe devam et",
    Availability: "Stok durumu:",
    "in stock": "stokta",
    "Out of stock": "Stokta yok",
    "Add to cart": "Sepete ekle",
    "Related products": "Benzer ürünler",
    "Product unavailable": "Ürün bulunamadı",
    "We couldn't load that product.": "Bu ürün yüklenemedi.",
    "Shopping Cart": "Alışveriş Sepeti",
    "Your cart is empty": "Sepetiniz boş",
    "Add products to your cart and they will appear here.":
      "Sepetinize eklediğiniz ürünler burada görünecek.",
    "Browse products": "Ürünleri keşfet",
    Product: "Ürün",
    Price: "Fiyat",
    Quantity: "Adet",
    Subtotal: "Ara toplam",
    "Products total": "Ürünler toplamı",
    "Order summary and checkout will be available in the next step.":
      "Sipariş özeti ve ödeme bir sonraki adımda kullanılabilir.",
    Shipping: "Kargo",
    Discount: "İndirim",
    "Grand total": "Genel toplam",
    "Order Summary": "Sipariş Özeti",
    "Create Order": "Sipariş Oluştur",
    "Review your order history and the products in each order.":
      "Sipariş geçmişinizi ve siparişlerdeki ürünleri inceleyin.",
    "No orders yet": "Henüz sipariş yok",
    "Orders you place will appear here with their products and details.":
      "Verdiğiniz siparişler ürün ve detaylarıyla burada görünecek.",
    "Start shopping": "Alışverişe başla",
    Order: "Sipariş",
    Date: "Tarih",
    Status: "Durum",
    Products: "Ürünler",
    Total: "Toplam",
    "Payment pending": "Ödeme bekleniyor",
    "Login": "Giriş Yap",
    "Welcome back": "Tekrar hoş geldiniz",
    "Enter your account details to continue.":
      "Devam etmek için hesap bilgilerinizi girin.",
    Email: "E-posta",
    Password: "Şifre",
    "Remember me": "Beni hatırla",
    "Signing in...": "Giriş yapılıyor...",
    "Sign in": "Giriş yap",
    "Don't have an account?": "Hesabınız yok mu?",
    "Sign up": "Kayıt ol",
    "Create account": "Hesap oluştur",
    "Join Bandage": "Bandage'e katılın",
    "Create an account to get started. All fields are required.":
      "Başlamak için hesap oluşturun. Tüm alanlar zorunludur.",
    Name: "Ad",
    "Your full name": "Adınız ve soyadınız",
    "Confirm password": "Şifreyi doğrula",
    Role: "Hesap türü",
    "Loading roles...": "Hesap türleri yükleniyor...",
    "Select a role": "Hesap türü seçin",
    "Retry loading roles": "Hesap türlerini yeniden yükle",
    "Store details": "Mağaza bilgileri",
    "Store name": "Mağaza adı",
    "Store phone (Türkiye)": "Mağaza telefonu (Türkiye)",
    "Tax ID": "Vergi numarası",
    "Bank account (Turkish IBAN)": "Banka hesabı (Türkiye IBAN)",
    "Creating account...": "Hesap oluşturuluyor...",
    "Select a city": "İl seçin",
    "Filter products": "Ürünleri filtrele",
    Featured: "Öne çıkanlar",
    Filter: "Filtrele",
    Retry: "Yeniden dene",
    "Products could not be loaded.": "Ürünler yüklenemedi.",
    "No products match these filters.": "Bu filtrelere uygun ürün bulunamadı.",
    "Price: low to high": "Fiyat: artan",
    "Price: high to low": "Fiyat: azalan",
    "Rating: low to high": "Puan: artan",
    "Rating: high to low": "Puan: azalan",
    "Summer 2025": "Yaz 2025",
    "Shop now": "Alışverişe başla",
    "Find your everyday favorite": "Her güne uygun favorinizi bulun",
    "STYLE THAT MOVES WITH YOU": "Tarzınızla özgürce hareket edin",
    "Thoughtful essentials and new-season pieces for every day.":
      "Her güne uygun temel parçalar ve yeni sezon ürünleri.",
    "Add Address": "Adres Ekle",
    "Select shipping address": "Teslimat adresi seçin",
    "Select billing address": "Fatura adresi seçin",
    "Add a new address": "Yeni adres ekle",
    "Language": "Dil",
    "Address title": "Adres başlığı",
    Phone: "Telefon",
    Surname: "Soyadı",
    "City (İl)": "İl",
    "District (İlçe)": "İlçe",
    "Neighborhood (Mahalle)": "Mahalle",
    "Address details (street, building and door number)": "Adres detayları (cadde, bina ve kapı numarası)",
    "Save address": "Adresi kaydet",
    Cancel: "İptal",
    "Card number": "Kart numarası",
    "Enter the full card number to update": "Güncellemek için kart numarasının tamamını girin",
    "Expiry month": "Son kullanma ayı",
    "Expiry year": "Son kullanma yılı",
    Month: "Ay",
    Year: "Yıl",
    "Name on card": "Kart üzerindeki isim",
    "Save card": "Kartı kaydet",
    "Payment Method": "Ödeme yöntemi",
    "Select a saved card or add a new one.": "Kayıtlı bir kart seçin veya yeni kart ekleyin.",
    "Add new card": "Yeni kart ekle",
    "Add a new card": "Yeni kart ekle",
    "No saved cards yet": "Henüz kayıtlı kart yok",
    "Add a card to save it to your account.": "Hesabınıza kaydetmek için kart ekleyin.",
    Expires: "Son kullanma",
    "Update card": "Kartı güncelle",
    "For security, saved card numbers are masked. Enter the full card number to update it.":
      "Güvenlik nedeniyle kayıtlı kart numaraları maskelenir. Güncellemek için kart numarasının tamamını girin.",
    "Card details are encrypted in the database and only the last four digits are shown. Payment processing is not connected.":
      "Kart bilgileri veritabanında şifreli saklanır ve yalnızca son dört hane gösterilir. Ödeme işlemi henüz bağlı değildir.",
    "Use the same address for billing": "Fatura için aynı adresi kullan",
    Use: "Kullan",
    address: "adresi",
    Edit: "Düzenle",
    Delete: "Sil",
    "Could not load your saved addresses.": "Kayıtlı adresler yüklenemedi.",
    "Could not load your saved cards.": "Kayıtlı kartlar yüklenemedi.",
    "Address updated.": "Adres güncellendi.",
    "Address saved.": "Adres kaydedildi.",
    "Could not save your address.": "Adres kaydedilemedi.",
    "Address deleted.": "Adres silindi.",
    "Could not delete the address.": "Adres silinemedi.",
    "Card updated.": "Kart güncellendi.",
    "Card saved.": "Kart kaydedildi.",
    "Could not save your card.": "Kart kaydedilemedi.",
    "Card deleted.": "Kart silindi.",
    "Could not delete the card.": "Kart silinemedi.",
    "Select or add a shipping address before ordering.": "Sipariş vermeden önce teslimat adresi seçin veya ekleyin.",
    "Select or add a saved payment method before ordering.": "Sipariş vermeden önce kayıtlı bir ödeme yöntemi seçin veya ekleyin.",
    "Select at least one product in your cart.": "Sepetinizden en az bir ürün seçin.",
    "Could not create your order.": "Sipariş oluşturulamadı.",
    "Add or select a shipping address to continue.": "Devam etmek için teslimat adresi ekleyin veya seçin.",
    "Add or select a billing address to continue.": "Devam etmek için fatura adresi ekleyin veya seçin.",
    "Thank you for your order!": "Siparişiniz için teşekkürler!",
    "Your order has been created successfully.": "Siparişiniz başarıyla oluşturuldu.",
    "Payment is pending; no payment was charged.": "Ödeme beklemede; kartınızdan tahsilat yapılmadı.",
    "Order number": "Sipariş numarası",
    "Order total": "Sipariş toplamı",
    "Loading saved addresses": "Kayıtlı adresler yükleniyor",
    "Step 1": "Adım 1",
    "Address Information": "Adres bilgileri",
    "Step 2": "Adım 2",
    "Payment Options": "Ödeme seçenekleri",
    "Addresses are saved securely to your account and can be reused for shipping or billing.":
      "Adresler hesabınıza güvenle kaydedilir ve teslimat veya fatura için tekrar kullanılabilir.",
    "Shipping Address": "Teslimat adresi",
    "Billing Address": "Fatura adresi",
    "Edit address": "Adresi düzenle",
    "Loading saved cards...": "Kayıtlı kartlar yükleniyor...",
    "Back to addresses": "Adreslere dön",
    "Save and continue": "Kaydet ve devam et",
    "Creating order...": "Sipariş oluşturuluyor...",
    "Return to cart": "Sepete dön",
    "No categories available.": "Kategori bulunamadı.",
    "Shop categories": "Mağaza kategorileri",
    "Browse category": "Kategoriyi keşfet",
    "Showing {start}-{end} of {total} products": "{total} üründen {start}-{end} arası gösteriliyor",
    "{total} products": "{total} ürün",
    "Sort products": "Ürünleri sırala",
    Previous: "Önceki",
    Next: "Sonraki",
    "Page {current} of {count}": "Sayfa {current} / {count}",
    "Loading products": "Ürünler yükleniyor",
    "No products available.": "Ürün bulunamadı.",
    sold: "satış",
    ratings: "değerlendirme",
    "Stock information unavailable": "Stok bilgisi mevcut değil",
    "{count} in stock": "{count} adet stokta",
    "Loading previous orders": "Önceki siparişler yükleniyor",
    "{count} items": "{count} ürün",
    "Product ID": "Ürün numarası",
    Details: "Detaylar",
    "Email is required.": "E-posta zorunludur.",
    "Enter a valid email address.": "Geçerli bir e-posta adresi girin.",
    "Password is required.": "Şifre zorunludur.",
    "Name is required.": "Ad zorunludur.",
    "Name must be at least 3 characters.": "Ad en az 3 karakter olmalıdır.",
    "Use at least 8 characters with uppercase, lowercase, a number, and a special character.":
      "En az 8 karakter; büyük harf, küçük harf, rakam ve özel karakter kullanın.",
    "Please confirm your password.": "Lütfen şifrenizi doğrulayın.",
    "Passwords do not match.": "Şifreler eşleşmiyor.",
    "Store name is required.": "Mağaza adı zorunludur.",
    "Store name must be at least 3 characters.": "Mağaza adı en az 3 karakter olmalıdır.",
    "Store phone is required.": "Mağaza telefonu zorunludur.",
    "Enter a valid Türkiye phone number.": "Geçerli bir Türkiye telefon numarası girin.",
    "Tax ID is required.": "Vergi numarası zorunludur.",
    "Tax ID must match TXXXXVXXXXXX.": "Vergi numarası TXXXXVXXXXXX biçiminde olmalıdır.",
    "Bank account is required.": "Banka hesabı zorunludur.",
    "Enter a valid Turkish IBAN.": "Geçerli bir Türkiye IBAN numarası girin.",
    "Our story": "Hikâyemiz",
    "Making everyday shopping feel better.": "Günlük alışverişi daha keyifli hâle getiriyoruz.",
    "Bandage is built around a simple idea: finding the things you need should be easy, inspiring, and enjoyable. We bring everyday essentials and thoughtful finds together in one welcoming place.":
      "Bandage basit bir fikirle yola çıktı: İhtiyacınız olan ürünleri bulmak kolay, ilham verici ve keyifli olmalı. Günlük ihtiyaçları ve özenle seçilmiş ürünleri tek bir yerde buluşturuyoruz.",
    "Our team combines careful planning with full-stack craftsmanship to create a store that puts people first, from the first browse to the final delivery.":
      "Ekibimiz, ilk keşiften teslimata kadar insanı ön planda tutan bir mağaza deneyimi sunmak için özenli planlamayı uçtan uca geliştirme deneyimiyle birleştiriyor.",
    "Explore the shop": "Mağazayı keşfet",
    "Meet our team": "Ekibimizle tanışın",
    "What matters to us": "Önem verdiklerimiz",
    "The values behind every visit": "Her ziyaretin arkasındaki değerler",
    "We keep the experience simple and useful by focusing on the things that matter most.":
      "En önemli konulara odaklanarak deneyimi sade ve kullanışlı tutuyoruz.",
    "People first": "Önce insan",
    "We make the shopping experience friendlier, clearer, and more useful for everyone.":
      "Alışveriş deneyimini herkes için daha samimi, anlaşılır ve kullanışlı hâle getiriyoruz.",
    "Thoughtful choices": "Özenli seçimler",
    "We focus on the details that make discovering everyday favorites feel effortless.":
      "Günlük favorilerinizi kolayca keşfetmenizi sağlayan ayrıntılara odaklanıyoruz.",
    "Trust in every step": "Her adımda güven",
    "Helpful service and a dependable experience are at the heart of what we do.":
      "Yardımcı hizmet ve güvenilir deneyim yaptığımız işin merkezinde.",
    "Get to know the team": "Ekibimizi tanıyın",
    "Meet the people bringing the Bandage experience to life.":
      "Bandage deneyimini hayata geçiren kişilerle tanışın.",
    "We'd love to hear from you.": "Sizden haber almayı çok isteriz.",
    "Questions about an order or need a hand finding something? Our friendly team is ready to help.":
      "Siparişinizle ilgili sorularınız mı var veya bir ürün bulmakta yardıma mı ihtiyacınız var? Ekibimiz size yardımcı olmaya hazır.",
    "Call Us": "Bizi arayın",
    "Visit Us": "Bizi ziyaret edin",
    "Email Us": "E-posta gönderin",
    "We usually reply within a day": "Genellikle bir gün içinde yanıtlıyoruz",
    "Follow us": "Bizi takip edin",
    "Send us a message": "Bize mesaj gönderin",
    "Fill out the form and your email app will open with your message ready to send.":
      "Formu doldurduğunuzda e-posta uygulamanız gönderime hazır mesajla açılır.",
    "Your name": "Adınız",
    "Enter your name": "Adınızı girin",
    "Email address": "E-posta adresi",
    Subject: "Konu",
    "How can we help?": "Size nasıl yardımcı olabiliriz?",
    Message: "Mesaj",
    "Write your message here...": "Mesajınızı buraya yazın...",
    "Send message": "Mesaj gönder",
    "Come say hello": "Bize uğrayın",
    "Get directions": "Yol tarifi al",
    "Our Team": "Ekibimiz",
    "Meet the people behind Bandage": "Bandage'in arkasındaki kişilerle tanışın",
    "A small team with big ideas": "Büyük fikirleri olan küçük bir ekip",
    "We bring thoughtful planning and full-stack craftsmanship together to make shopping feel simple.":
      "Alışverişi kolaylaştırmak için özenli planlamayı uçtan uca yazılım becerileriyle bir araya getiriyoruz.",
    "Project Manager": "Proje Yöneticisi",
    "Keeps the team aligned and turns ideas into thoughtful experiences.":
      "Ekibin uyum içinde çalışmasını sağlar ve fikirleri özenli deneyimlere dönüştürür.",
    "Full Stack Developer": "Full Stack Geliştirici",
    "Builds polished, reliable experiences from the interface to the server.":
      "Arayüzden sunucuya kadar kullanışlı ve güvenilir deneyimler geliştirir.",
    "Want to work with us?": "Bizimle çalışmak ister misiniz?",
    "We're always happy to hear from people who care about building useful, welcoming experiences.":
      "Kullanışlı ve samimi deneyimler geliştirmeye önem veren kişilerden haber almaktan mutluluk duyarız.",
    "Get in touch": "İletişime geçin",
    "Page not found": "Sayfa bulunamadı",
    "Return home": "Ana sayfaya dön",
    "Previous Orders": "Önceki Siparişler",
    "View all products": "Tüm ürünleri gör",
    "Your cart is empty.": "Sepetiniz boş.",
    "View full cart": "Sepetin tamamını gör",
    "Shopping cart items": "Sepet ürünleri",
    "Shopping cart": "Alışveriş sepeti",
    Favorites: "Favoriler",
    "No favorites yet": "Henüz favori ürününüz yok",
    "Save products you love and they will appear here.":
      "Beğendiğiniz ürünleri kaydedin, burada görüntüleyin.",
    "Login or register": "Giriş yap veya kayıt ol",
    "Toggle shop categories": "Mağaza kategorilerini aç/kapat",
    "Search products": "Ürün ara",
    "Close menu": "Menüyü kapat",
    "Open menu": "Menüyü aç",
    "Account menu for": "Hesap menüsü:",
    "Loading product": "Ürün yükleniyor",
    Breadcrumb: "İçerik yolu",
    "Product images": "Ürün görselleri",
    Rated: "Puanı",
    "out of 5": "üzerinden 5",
    "Add to favorites": "Favorilere ekle",
    "Remove from favorites": "Favorilerden çıkar",
    "Added to favorites.": "Favorilere eklendi.",
    "Removed from favorites.": "Favorilerden çıkarıldı.",
    "Unable to update favorites.": "Favoriler güncellenemedi.",
    "Share product": "Ürünü paylaş",
    "Product pages": "Ürün sayfaları",
    "NEW COLLECTION": "YENİ KOLEKSİYON",
    "Vita Classic Product": "Vita Klasik Ürün",
    "New Season, New Style": "Yeni Sezon, Yeni Tarz",
    "This category shows local demo examples because the catalog API has no men's trousers. They are not real catalog products or stock information.":
      "Katalog API'sinde erkek pantolonu bulunmadığı için bu kategoride yerel demo örnekleri gösterilir. Bunlar gerçek katalog ürünü veya stok bilgisi değildir.",
    Tişört: "Tişört",
    Ayakkabı: "Ayakkabı",
    Ceket: "Ceket",
    Elbise: "Elbise",
    Etek: "Etek",
    Gömlek: "Gömlek",
    Kazak: "Kazak",
    Pantalon: "Pantolon",
    "Registration successful.": "Kayıt başarılı.",
    "Please select a role.": "Lütfen bir hesap türü seçin.",
    "Find the pieces that make every day feel a little more special.":
      "Her güne özel bir dokunuş katacak parçaları keşfedin.",
    "added to cart.": "sepete eklendi.",
  },
  en: {
    Tişört: "T-shirt",
    Ayakkabı: "Shoes",
    Ceket: "Jacket",
    Elbise: "Dress",
    Etek: "Skirt",
    Gömlek: "Shirt",
    Kazak: "Sweater",
    Pantalon: "Trousers",
  },
};

function getInitialLanguage() {
  try {
    const storedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return storedLanguage === "tr" || storedLanguage === "en"
      ? storedLanguage
      : "en";
  } catch (error) {
    console.error("Could not read the saved language preference.", error);
    return "en";
  }
}

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(getInitialLanguage);

  function setLanguage(nextLanguage) {
    if (nextLanguage !== "en" && nextLanguage !== "tr") {
      throw new Error(`Unsupported language: ${nextLanguage}`);
    }

    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLanguage);
      setLanguageState(nextLanguage);
    } catch (error) {
      console.error("Could not save the language preference.", error);
      throw error;
    }
  }

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t: (key) => translations[language][key] || key,
    }),
    [language],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider.");
  }
  return context;
}
