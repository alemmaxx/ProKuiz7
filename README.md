# ProKuiz+ (https://prokuiz.web.app)

Portal ProKuiz dengan Sekolah Pintar (BM, BI, Matematik, Sains & Jawi, Prasekolah hingga Tahun 6).

## Auto deploy
Setiap perubahan pada folder `public/`, `firebase.json` atau `firestore.rules` di branch `main`
akan dideploy sendiri ke Firebase Hosting oleh GitHub Actions (`.github/workflows/deploy.yml`).

Perlu satu secret di **Settings > Secrets and variables > Actions**:
`FIREBASE_SERVICE_ACCOUNT` = isi penuh fail JSON kunci akaun servis Google Cloud
untuk projek `prokuiz-aplikasi-b518a`.

Sistem bayaran ToyyibPay (`functions/`) masih dideploy dari komputer dengan `DEPLOY.bat`.
