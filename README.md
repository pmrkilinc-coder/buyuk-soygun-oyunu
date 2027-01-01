# Büyük Soygun

Türkiye şehirlerinde geçen, tarayıcıda çalışan 3D açık dünya aksiyon oyunu. Telefonda dokunmatik düğmelerle, bilgisayarda klavye ve fareyle oynanır.

## Oynamak

Oyunun tamamı tek dosyadır: `index.html`. Tarayıcıda açmak yeterlidir, kurulum gerekmez.

GitHub Pages ile yayınlamak için: depo ayarları > Pages > Source: `main` dalı, `/ (root)` klasörü.

## Dosyalar

- `index.html`: oyunun kendisi (motor, modeller ve kod tek dosyada, yaklaşık 16 MB).
- `kaynak/ek.js`: galeri, taksi işi, sokak yarışları, gizli paketler, gardırop ve kariyer ekranını ekleyen modülün okunabilir kaynağı. `index.html` içine gömülüdür; bu kopya yalnızca başvuru içindir.
- `kaynak/ek2.js`: tek ana hikâye zinciri (32 görev), görev tekrar deneme, kasa matkabı, kayıt aktarma ekranı ve görüntü efektlerinin okunabilir kaynağı. O da `index.html` içine gömülüdür.
- `kaynak/ek3.js, kaynak/ek4.js, kaynak/ek5.js, kaynak/ek6.js, kaynak/ek7.js, kaynak/ek8.js, kaynak/ek9.js, kaynak/ek10.js, kaynak/ek11.js, kaynak/ek12.js, ek13.js, ek14.js, ek15.js, ek16.js, ek17.js, ek18.js, ek19.js, ek20.js, ek21.js, ek22.js, ek23.js, ek24.js, ek25.js, ek26.js, ek27.js, ek28.js, ek29.js`: çete mahalleleri, kapkaç olayları, polisin başkalarına müdahalesi, teslim olma, korku tepkileri, ev halkı ve düşüş/darbe hareketlerinin okunabilir kaynağı.
- `kaynak/patch.py`: özgün oyun paketine uygulanan değişikliklerin listesi (başvuru içindir).
- `.nojekyll`: GitHub Pages'in dosyayı işlemeden sunması için.

## Kayıt

Kayıt tarayıcının yerel belleğinde tutulur. Başka cihaza taşımak için oyun içinde Menü > Kayıt aktar > "Kayıt metni oluştur" kullanılır; öbür cihazda açılış ekranındaki "Kayıt metniyle yükle" düğmesine yapıştırılır.

## Katkılar

Kullanılan model ve kütüphanelerin lisans bilgileri oyun içinde Ayarlar > Katkılar bölümündedir.
