# EnvanTrack

Türkçe envanter, bakım ve QR demo uygulaması.

## Yerel geliştirme

```powershell
npm install
npm run dev
```

`.env.example` dosyasını `.env` olarak kopyalayıp Supabase proje URL'si ve publishable/anon anahtarını ekleyin. Değerler yoksa uygulama yalnızca bu tarayıcıya ait yerel demo modunda çalışır.

## Cihazlar arası ortak demo kurulumu

1. Supabase'te bir proje oluşturun ve SQL Editor'de `supabase/schema.sql` dosyasını çalıştırın.
2. Authentication > Users bölümünden ekip için e-posta/şifre hesabı oluşturun.
3. Ekip üyesinin e-postasını SQL Editor'de yetkili listeye ekleyin:

   ```sql
   insert into public.inventory_editors(email)
   values ('ekip-uyesi@example.com')
   on conflict do nothing;
   ```

4. Repository Settings > Secrets and variables > Actions > Variables bölümünde `VITE_SUPABASE_URL` ve `VITE_SUPABASE_ANON_KEY` değişkenlerini tanımlayın.
5. GitHub Actions'tan `Deploy EnvanTrack to GitHub Pages` workflow'unu yeniden çalıştırın.

Uygulama herkese görüntüleme izni verir; yalnızca `inventory_editors` tablosunda kayıtlı hesaplar değişiklik yapabilir. Supabase `service_role` anahtarını istemciye veya GitHub değişkenlerine koymayın. Demo verileri herkese açık olduğundan gerçek kişi veya kuruma ait hassas envanter bilgisi girmeyin.
