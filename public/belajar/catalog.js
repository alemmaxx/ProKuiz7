/* Katalog 100 aplikasi pembelajaran (50 Kanak-Kanak + 50 Dewasa). Format: id|ikon|Tajuk BM|Title EN */
window.PK_CATALOG=(s=>s.trim().split('\n').map(l=>{const[x,i,m,e]=l.split('|');return{id:x,a:x[0]==='k'?'kids':'adult',i:i,t:[m,e]}}))(`
k01|🐶|Haiwan|Animals
k02|🐄|Haiwan Ladang|Farm Animals
k03|🍎|Buah-buahan|Fruits
k04|🥕|Sayur-sayuran|Vegetables
k05|🚗|Kenderaan|Vehicles
k06|🎨|Warna|Colors
k07|🔺|Bentuk|Shapes
k08|👀|Anggota Badan|Body Parts
k09|👪|Keluarga|Family
k10|🍚|Makanan|Food
k11|👕|Pakaian|Clothes
k12|🌦️|Cuaca|Weather
k13|✏️|Alat Sekolah|School Items
k14|🛏️|Dalam Rumah|At Home
k15|🌳|Alam Semula Jadi|Nature
k16|🐠|Hidupan Laut|Sea Life
k17|🦋|Serangga|Insects
k18|🎸|Alat Muzik|Instruments
k19|👩‍🏫|Pekerjaan|Jobs
k20|⚽|Sukan|Sports
k21|➕|Tambah 1–10|Add 1–10
k22|➕|Tambah hingga 20|Add up to 20
k23|➖|Tolak 1–10|Subtract 1–10
k24|➖|Tolak hingga 20|Subtract up to 20
k25|✖️|Darab 2 & 3|Times 2 & 3
k26|✖️|Darab 4 & 5|Times 4 & 5
k27|✖️|Darab 6 & 7|Times 6 & 7
k28|✖️|Darab 8 & 9|Times 8 & 9
k29|➗|Bahagi Mudah|Easy Division
k30|⚖️|Mana Lebih Besar?|Which is Bigger?
k31|🔢|Kira Objek|Count Objects
k32|↔️|Sebelum & Selepas|Before & After
k33|🎲|Genap atau Ganjil|Even or Odd
k34|📈|Urutan Nombor|Number Patterns
k35|🔤|Huruf A–Z|Letters A–Z
k36|🕌|Huruf Hijaiyah|Hijaiyah Letters
k37|📅|Hari dalam Seminggu|Days of the Week
k38|🗓️|Bulan dalam Setahun|Months of the Year
k39|↕️|Perkataan Berlawan|Opposites
k40|🔊|Bunyi Haiwan|Animal Sounds
k41|📝|Eja Perkataan|Spell the Word
k42|🅰️|Bermula Dengan Huruf|Starts With the Letter
k43|🧠|Padan Memori: Haiwan|Memory: Animals
k44|🧠|Padan Memori: Buah|Memory: Fruits
k45|🧐|Mana yang Berbeza?|Odd One Out
k46|🔁|Teka Corak|Guess the Pattern
k47|🍎|Tambah Gambar|Add the Pictures
k48|🔟|Nombor dalam Perkataan|Number Words
k49|🕐|Baca Jam|Read the Clock
k50|🌈|Campur Warna|Mix the Colors
a01|🏛️|Ibu Negeri Malaysia|Malaysian State Capitals
a02|🌏|Ibu Negara Asia|Asian Capitals
a03|🏰|Ibu Negara Eropah|European Capitals
a04|🌍|Ibu Negara Dunia Lain|Capitals: Africa, Americas, Oceania
a05|📜|Peribahasa Melayu|Malay Proverbs
a06|🪐|Planet & Sistem Suria|Planets & the Solar System
a07|⚗️|Simbol Unsur Kimia|Chemical Elements
a08|🔬|Sains Asas|Basic Science
a09|🫀|Tubuh Manusia|Human Body
a10|🥗|Kesihatan & Pemakanan|Health & Nutrition
a11|💰|Kewangan Peribadi|Personal Finance
a12|🔐|Keselamatan Siber|Cyber Safety
a13|🗺️|Pengetahuan Am Malaysia|Malaysia General Knowledge
a14|✍️|Tatabahasa English|English Grammar
a15|📚|Kosa Kata English|English Vocabulary
a16|➕|Kira Pantas: Tambah|Quick Math: Addition
a17|➖|Kira Pantas: Tolak|Quick Math: Subtraction
a18|✖️|Kira Pantas: Darab|Quick Math: Multiplication
a19|➗|Kira Pantas: Bahagi|Quick Math: Division
a20|💯|Peratus|Percentages
a21|🍕|Pecahan|Fractions
a22|√|Kuasa Dua & Punca|Squares & Roots
a23|🧮|Algebra Asas|Basic Algebra
a24|📊|Purata|Averages
a25|📐|Luas & Perimeter|Area & Perimeter
a26|🚗|Laju, Jarak & Masa|Speed, Distance & Time
a27|⚖️|Nisbah|Ratios
a28|🏛️|Angka Roman|Roman Numerals
a29|💻|Binari|Binary Numbers
a30|📈|Urutan Nombor|Number Sequences
a31|🔍|Nombor Perdana|Prime Numbers
a32|📏|Tukar Unit|Unit Conversion
a33|⏱️|Tukar Masa|Time Conversion
a34|🏷️|Diskaun & Harga|Discounts & Prices
a35|⚖️|Kalkulator BMI|BMI Calculator
a36|🏦|Kalkulator Pinjaman|Loan Calculator
a37|🚘|Pinjaman Kadar Flat|Flat-rate Loan
a38|📈|Simpanan Kompaun|Compound Savings
a39|➗|Kalkulator Peratus|Percentage Calculator
a40|🔄|Penukar Unit|Unit Converter
a41|🎂|Kalkulator Umur|Age Calculator
a42|📆|Beza Tarikh|Date Difference
a43|🧾|Bahagi Bil|Bill Splitter
a44|🈯|Perkataan English–Melayu|English–Malay Words
a45|💬|Frasa English Harian|Everyday English Phrases
a46|⌨️|Ujian Menaip|Typing Test
a47|⚡|Ujian Refleks|Reaction Test
a48|🔢|Latihan Ingatan Nombor|Digit Memory
a49|🔀|Susun Huruf|Word Scramble
a50|🎯|Teka Kata|Hangman
`);
