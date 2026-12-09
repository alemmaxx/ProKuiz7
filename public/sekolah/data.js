/* Sekolah Pintar ProKuiz: bank kandungan asli (Prasekolah hingga Tahun 6).
   Tahap: 0 = Prasekolah, 1..6 = Tahun 1..6. */
window.SK_DATA = (function () {
  const LEVELS = [['Prasekolah', 'Preschool'], ['Tahun 1', 'Year 1'], ['Tahun 2', 'Year 2'], ['Tahun 3', 'Year 3'], ['Tahun 4', 'Year 4'], ['Tahun 5', 'Year 5'], ['Tahun 6', 'Year 6']];

  /* ---------- BAHASA MELAYU ---------- */
  /* [perkataan, emoji, tahap kesukaran 1-3] */
  const BMW = [
    ['ayam','🐔',1],['bola','⚽',1],['buku','📖',1],['ikan','🐟',1],['jam','⏰',1],['topi','🧢',1],['ular','🐍',1],['epal','🍎',1],['kunci','🔑',1],['bulan','🌙',1],
    ['rumah','🏠',1],['pintu','🚪',1],['katak','🐸',1],['lembu','🐄',1],['susu','🥛',1],['roti','🍞',1],['kasut','👟',1],['bunga','🌸',1],['pisang','🍌',1],['kereta','🚗',1],
    ['gajah','🐘',2],['kucing','🐱',2],['payung','☂️',2],['burung','🐦',2],['pokok','🌳',2],['kerusi','🪑',2],['pensel','✏️',2],['nanas','🍍',2],['basikal','🚲',2],['sekolah','🏫',2],
    ['harimau','🐯',2],['tembikai','🍉',2],['pelangi','🌈',2],['bintang','⭐',2],['matahari','☀️',2],['kapal','🚢',2],['pesawat','✈️',2],['doktor','🧑‍⚕️',2],['gitar','🎸',2],['lampu','💡',2],
    ['komputer','💻',3],['jambatan','🌉',3],['angkasawan','🧑‍🚀',3],['gunung','⛰️',3],['penyu','🐢',3],['durian','🍈',3],['keretapi','🚆',3],['telefon','📱',3],['bomba','🚒',3],
    ['ambulans','🚑',3],['kamus','📕',3],['teleskop','🔭',3],['magnet','🧲',3],['mikroskop','🔬',3],['dinosaur','🦕',3],['beruang','🐻',3],['arnab','🐰',3],['ketam','🦀',3],
    ['hidung','👃',1],['mata','👁️',1],['kaki','🦶',1],['tangan','✋',1],['mulut','👄',1],['telinga','👂',2],['gigi','🦷',1],['awan','☁️',1],['hujan','🌧️',1],['api','🔥',1]
  ];
  /* lawan kata [a, b, tahap minimum] */
  const BM_ANT = [['besar','kecil',0],['tinggi','rendah',0],['panas','sejuk',0],['siang','malam',0],['buka','tutup',0],['naik','turun',0],['masuk','keluar',1],['cepat','lambat',1],
    ['panjang','pendek',1],['gemuk','kurus',1],['bersih','kotor',1],['berat','ringan',1],['tua','muda',1],['jauh','dekat',1],['kaya','miskin',2],['rajin','malas',2],
    ['gembira','sedih',2],['berani','takut',2],['terang','gelap',2],['tebal','nipis',2],['luas','sempit',3],['murah','mahal',3],['menang','kalah',3],['jujur','bohong',3],
    ['dalam','cetek',3],['awal','lewat',3],['kasar','halus',4],['sukar','mudah',4],['maju','mundur',4],['untung','rugi',4],['positif','negatif',5],['tekun','culas',5]];
  /* seerti [a, b, tahap minimum] */
  const BM_SIN = [['cantik','indah',1],['besar','agung',3],['gembira','riang',1],['pandai','bijak',1],['marah','berang',3],['laju','pantas',1],['ibu','emak',0],['ayah','bapa',0],
    ['rumah','kediaman',3],['hadiah','ganjaran',3],['kawan','sahabat',1],['sejuk','dingin',2],['segar','nyaman',3],['malu','segan',2],['kuat','gagah',2],['sedih','pilu',3],
    ['senang','mudah',2],['banyak','ramai',2],['takut','gentar',4],['terkenal','masyhur',4],['berusaha','gigih',5],['cerdik','pintar',2],['mula','awal',2],['habis','tamat',3]];
  /* penjodoh bilangan [benda, emoji, penjodoh, tahap minimum] */
  const BM_PJ = [['kucing','🐱','seekor',0],['ikan','🐟','seekor',0],['kereta','🚗','sebuah',1],['rumah','🏠','sebuah',1],['bola','⚽','sebiji',1],['epal','🍎','sebiji',1],
    ['pensel','✏️','sebatang',2],['buku','📖','sebuah',2],['kertas','📄','sehelai',2],['baju','👕','sehelai',2],['kasut','👟','sepasang',2],
    ['bunga','🌸','sekuntum',3],['surat','✉️','sepucuk',3],['cincin','💍','sebentuk',3],['payung','☂️','sekaki',3],['roti','🍞','sebuku',3],['kapal','🚢','sebuah',2],
    ['pisau','🔪','sebilah',4],['senapang','🎯','selaras',5],['tali','🪢','seutas',4],['rantai','⛓️','seutas',4],['lagu','🎵','sebuah',4],['awan','☁️','segumpal',5],['gunung','⛰️','sebuah',4]];
  /* peribahasa [peribahasa, maksud betul, salah, salah, tahap minimum] */
  const BM_PERI = [
    ['Bagai aur dengan tebing','Saling tolong-menolong','Selalu bergaduh','Hidup bersendirian',3],
    ['Seperti katak di bawah tempurung','Berpengetahuan sempit','Suka melompat','Rajin bekerja',3],
    ['Bulat air kerana pembetung, bulat manusia kerana muafakat','Sepakat membawa kejayaan','Air mengalir laju','Manusia suka bertengkar',4],
    ['Berat sama dipikul, ringan sama dijinjing','Bersama dalam susah dan senang','Membawa barang berat','Malas membantu',3],
    ['Melentur buluh biarlah dari rebungnya','Mendidik anak sejak kecil','Memotong buluh muda','Menanam pokok buluh',4],
    ['Sediakan payung sebelum hujan','Bersedia sebelum sesuatu berlaku','Suka membawa payung','Tidak suka hujan',3],
    ['Hujan emas di negeri orang, hujan batu di negeri sendiri, baik lagi negeri sendiri','Tanah air sendiri paling baik','Negeri orang lebih kaya','Hujan batu itu bahaya',5],
    ['Seperti aur ditarik sungsang','Sukar untuk dilakukan','Sangat mudah','Cepat selesai',5],
    ['Bagai menatang minyak yang penuh','Menjaga dengan penuh kasih sayang','Membawa minyak ke kedai','Cuai dan leka',4],
    ['Air dicincang tidak akan putus','Adik-beradik tidak akan berpisah walaupun bergaduh','Air tidak boleh dipotong','Bergaduh setiap hari',5],
    ['Sikit-sikit, lama-lama jadi bukit','Usaha sedikit demi sedikit akhirnya berjaya','Bukit semakin kecil','Malas berusaha',3],
    ['Ringan tulang','Rajin bekerja','Badan kurus','Suka tidur',3],
    ['Panjang tangan','Suka mencuri','Tangan yang panjang','Suka menolong',3],
    ['Besar kepala','Sombong dan degil','Sangat pandai','Kepala yang besar',4],
    ['Kaki bangku','Tidak pandai bermain bola','Kaki kerusi','Pemain hebat',4],
    ['Buah hati','Orang yang disayangi','Buah-buahan','Jantung',3],
    ['Tangan terbuka','Suka menolong dan menerima orang','Tangan yang luka','Kedekut',5],
    ['Rezeki jangan ditolak, musuh jangan dicari','Terima rezeki dan elakkan permusuhan','Cari musuh sebanyak-banyaknya','Tolak semua pemberian',5],
    ['Di mana bumi dipijak, di situ langit dijunjung','Hormati adat tempat kita tinggal','Suka memanjat','Melihat langit',5],
    ['Seperti kacang lupakan kulit','Lupa asal-usul selepas berjaya','Suka makan kacang','Rajin berkebun',4]
  ];
  /* isi tempat kosong [ayat dengan ___, betul, salah, salah, tahap minimum] */
  const BM_AYAT = [
    ['Adik ___ susu setiap pagi.','minum','makan','tidur',0],['Saya ___ buku di perpustakaan.','membaca','memasak','mandi',1],
    ['Ibu ___ nasi di dapur.','memasak','menulis','berlari',1],['Kucing itu ___ di atas kerusi.','tidur','terbang','berenang',0],
    ['Burung ___ di udara.','terbang','berenang','merangkak',0],['Ali ___ ke sekolah dengan basikal.','pergi','tidur','makan',1],
    ['Kami ___ sampah ke dalam tong.','membuang','memakan','menanam',1],['Ayah ___ kereta di garaj.','membasuh','membaca','menyanyi',1],
    ['Murid-murid ___ lagu Negaraku.','menyanyikan','memasak','mencuci',2],['Pak Abu ___ padi di sawah.','menanam','menulis','melukis',2],
    ['Saya ___ gigi sebelum tidur.','memberus','memotong','memasak',1],['Abang ___ bola sepak di padang.','bermain','berenang','memasak',1],
    ['Siti ___ gambar bunga.','melukis','meminum','menjahit',2],['Cikgu ___ kerja rumah kami.','menyemak','memakan','menanam',3],
    ['Hujan turun ___ lebat.','dengan','kepada','daripada',4],['Surat itu ditulis ___ Ahmad.','oleh','dengan','pada',4],
    ['Saya menerima hadiah ___ ibu.','daripada','dari','kepada',4],['Dia berasal ___ Kedah.','dari','daripada','kepada',4],
    ['Kami ___ kelas dengan bersih.','membersihkan','kebersihan','bersih',5],['Pertandingan itu ___ oleh murid Tahun 6.','dimenangi','memenangi','kemenangan',5],
    ['Semua murid ___ hadir ke majlis itu.','dijemput','menjemput','jemputan',5],['Rumah itu ___ oleh ayah.','dicat','mengecat','pengecat',6],
    ['___ jatuh, Ali tetap tersenyum.','Walaupun','Kerana','Supaya',6],['Dia belajar bersungguh-sungguh ___ lulus peperiksaan.','supaya','walaupun','tetapi',6]
  ];

  /* ---------- ENGLISH ---------- */
  const ENW = [
    ['cat','🐱',1],['ant','🐜',1],['sun','☀️',1],['egg','🥚',1],['hat','🎩',1],['pen','🖊️',1],['bus','🚌',1],['cow','🐄',1],['fish','🐟',1],['book','📖',1],
    ['cake','🎂',1],['duck','🦆',1],['frog','🐸',1],['milk','🥛',1],['moon','🌙',1],['star','⭐',1],['ship','🚢',1],['tree','🌳',1],['bird','🐦',1],['ball','⚽',1],
    ['hen','🐔',1],['nose','👃',1],['eye','👁️',1],['hand','✋',1],['ear','👂',1],['car','🚗',1],['key','🔑',1],['bed','🛏️',1],['owl','🦉',1],['bee','🐝',1],
    ['apple','🍎',2],['house','🏠',2],['water','💧',2],['chair','🪑',2],['train','🚆',2],['tiger','🐯',2],['zebra','🦓',2],['grape','🍇',2],['bread','🍞',2],['clock','⏰',2],
    ['rabbit','🐰',2],['monkey','🐒',2],['flower','🌸',2],['rocket','🚀',2],['pencil','✏️',2],['turtle','🐢',2],['guitar','🎸',2],['banana','🍌',2],['rainbow','🌈',2],['bicycle','🚲',2],
    ['elephant','🐘',3],['butterfly','🦋',3],['computer','💻',3],['umbrella','☂️',3],['mountain','⛰️',3],['dinosaur','🦕',3],['airplane','✈️',3],['telescope','🔭',3],['microscope','🔬',3],['astronaut','🧑‍🚀',3],
    ['penguin','🐧',3],['dolphin','🐬',3],['volcano','🌋',3],['pineapple','🍍',3],['strawberry','🍓',3],['ambulance','🚑',3],['library','📚',3],['hospital','🏥',3],['magnet','🧲',3],['octopus','🐙',3]
  ];
  const EN_ANT = [['big','small',0],['hot','cold',0],['up','down',0],['day','night',0],['open','close',0],['happy','sad',1],['fast','slow',1],['tall','short',1],['old','new',1],
    ['clean','dirty',1],['full','empty',2],['heavy','light',2],['near','far',2],['early','late',2],['strong','weak',2],['rich','poor',3],['brave','afraid',3],['wide','narrow',3],
    ['cheap','expensive',3],['win','lose',2],['before','after',3],['always','never',4],['remember','forget',4],['difficult','easy',3],['arrive','leave',4],['polite','rude',5],
    ['ancient','modern',5],['generous','selfish',5],['victory','defeat',6],['increase','decrease',5]];
  /* jamak [tunggal, jamak, salah, salah, tahap minimum] */
  const EN_PL = [['cat','cats','cates','catz',1],['box','boxes','boxs','boxies',2],['bus','buses','buss','busies',2],['baby','babies','babys','babyes',2],['child','children','childs','childes',3],
    ['mouse','mice','mouses','mices',3],['foot','feet','foots','feets',3],['tooth','teeth','tooths','teeths',3],['man','men','mans','mens',2],['woman','women','womans','womens',3],
    ['leaf','leaves','leafs','leafes',4],['knife','knives','knifes','knifs',4],['tomato','tomatoes','tomatos','tomatoies',4],['sheep','sheep','sheeps','sheepes',4],['fish','fish','fishs','fishies',4],
    ['dish','dishes','dishs','dishies',2],['city','cities','citys','cityes',3],['toy','toys','toies','toyes',3],['goose','geese','gooses','geeses',5],['ox','oxen','oxes','oxs',6]];
  /* kala lampau [kini, lampau, salah, salah, tahap minimum] */
  const EN_PAST = [['play','played','plaied','playd',2],['go','went','goed','gone',2],['eat','ate','eated','eaten',2],['run','ran','runned','runs',2],['see','saw','seed','seen',3],
    ['swim','swam','swimmed','swum',3],['write','wrote','writed','written',3],['buy','bought','buyed','buys',3],['catch','caught','catched','catchs',4],['teach','taught','teached','teachs',4],
    ['jump','jumped','jumpt','jumpping',2],['cry','cried','cryed','crys',3],['drink','drank','drinked','drunk',3],['sing','sang','singed','sung',3],['fly','flew','flied','flown',4],
    ['bring','brought','bringed','brang',4],['think','thought','thinked','thank',5],['choose','chose','choosed','chosen',5],['begin','began','begun','beginned',5],['forget','forgot','forgetted','forgets',5]];
  /* ayat [ayat ___, betul, salah, salah, tahap minimum] */
  const EN_SENT = [['I ___ a red ball.','have','has','having',1],['She ___ my sister.','is','am','are',1],['They ___ playing football.','are','is','am',1],['This is ___ apple.','an','a','the',1],
    ['That is ___ cat.','a','an','two',1],['The book is ___ the table.','on','in','at',1],['We go to school ___ Monday.','on','in','at',2],['He ___ to school every day.','walks','walk','walking',2],
    ['I was born ___ 2018.','in','on','at',3],['My father ___ a doctor.','is','are','am',1],['___ you like ice cream?','Do','Does','Is',2],['She ___ not like spiders.','does','do','is',3],
    ['There ___ three birds on the tree.','are','is','am',2],['Ali is taller ___ Abu.','than','then','that',3],['This is the ___ day of my life.','best','good','better',4],['I have lived here ___ 2020.','since','for','from',5],
    ['If it rains, we ___ stay at home.','will','was','are',5],['The cake ___ baked by my mother.','was','is being','were',6],['She has ___ her homework.','finished','finish','finishing',5],['Neither Ali nor Abu ___ late.','was','were','are',6]];

  /* ---------- SAINS ---------- */
  /* dunia: 0 Manusia, 1 Haiwan, 2 Tumbuhan, 3 Bahan, 4 Bumi & Angkasa, 5 Daya & Tenaga
     [tahap, dunia, soalan, betul, salah, salah, emoji] */
  const SC = [
    [0,0,'Kita menghidu dengan…','hidung','kaki','telinga','👃'],[0,0,'Kita melihat dengan…','mata','mulut','tangan','👁️'],[0,0,'Kita mendengar dengan…','telinga','hidung','lutut','👂'],
    [0,0,'Kita merasa makanan dengan…','lidah','mata','rambut','👅'],[0,0,'Kita menyentuh dengan…','kulit','gigi','telinga','✋'],[0,0,'Berapakah bilangan jari di sebelah tangan?','5','3','10','🖐️'],
    [0,1,'Haiwan manakah boleh terbang?','burung','kucing','ikan','🐦'],[0,1,'Haiwan manakah hidup di dalam air?','ikan','ayam','lembu','🐟'],[0,1,'Lembu memberi kita…','susu','telur ikan','madu','🐄'],
    [0,1,'Ayam membiak dengan…','bertelur','beranak','berbuah','🐔'],[0,1,'Lebah menghasilkan…','madu','susu','sutera','🐝'],[0,2,'Tumbuhan memerlukan … untuk hidup.','air','gula-gula','pasir sahaja','🌱'],
    [0,2,'Bahagian pokok yang berwarna hijau ialah…','daun','akar','batang kayu','🍃'],[0,2,'Buah pisang berwarna … apabila masak.','kuning','biru','ungu','🍌'],[0,3,'Ais terasa…','sejuk','panas','berbulu','🧊'],
    [0,3,'Benda manakah lembut?','bantal','batu','besi','🛏️'],[0,4,'Matahari terbit pada waktu…','pagi','malam','tengah malam','🌅'],[0,4,'Pada waktu malam kita boleh melihat…','bulan','pelangi sahaja','matahari terik','🌙'],
    [0,5,'Bola bergolek apabila kita…','menolaknya','melihatnya','memanggilnya','⚽'],[0,5,'Lampu menyala kerana ada…','elektrik','air','pasir','💡'],
    [1,0,'Deria manakah digunakan untuk mengenal bau bunga?','hidung','lidah','kulit','🌸'],[1,0,'Rasa gula ialah…','manis','masin','pahit','🍬'],[1,0,'Rasa garam ialah…','masin','manis','masam','🧂'],
    [1,0,'Rasa limau ialah…','masam','manis','pahit','🍋'],[1,1,'Kucing ditutupi oleh…','bulu','sisik','cengkerang','🐱'],[1,1,'Ikan ditutupi oleh…','sisik','bulu pelepah','rambut','🐟'],
    [1,1,'Burung ditutupi oleh…','bulu pelepah','sisik','cengkerang','🐦'],[1,1,'Kura-kura ditutupi oleh…','cengkerang','bulu','rambut','🐢'],[1,1,'Haiwan manakah bergerak dengan melata?','ular','kuda','burung','🐍'],
    [1,2,'Bahagian tumbuhan yang menyerap air dari tanah ialah…','akar','bunga','buah','🌱'],[1,2,'Biji benih bercambah apabila mendapat…','air','gula','minyak','🌰'],[1,2,'Tumbuhan manakah berbunga?','pokok bunga raya','paku pakis','lumut','🌺'],
    [1,3,'Magnet menarik benda yang diperbuat daripada…','besi','kayu','plastik','🧲'],[1,3,'Benda manakah tenggelam di dalam air?','batu','gabus','bola plastik','🪨'],[1,3,'Benda manakah terapung di dalam air?','gabus','duit syiling','paku','🪵'],
    [1,4,'Air hujan datang dari…','awan','tanah','pokok','🌧️'],[1,5,'Magnet mempunyai dua kutub iaitu…','utara dan selatan','atas dan bawah','kiri dan kanan','🧲'],[1,5,'Kutub magnet yang sama akan…','menolak','menarik','melekat','🧲'],
    [2,0,'Organ yang mengepam darah ialah…','jantung','paru-paru','perut','❤️'],[2,0,'Kita bernafas menggunakan…','paru-paru','jantung','hati','🫁'],[2,0,'Tulang melindungi organ dan…','menyokong badan','menghadam makanan','mendengar bunyi','🦴'],
    [2,1,'Haiwan yang makan tumbuhan sahaja dipanggil…','herbivor','karnivor','omnivor','🐄'],[2,1,'Harimau ialah haiwan…','karnivor','herbivor','omnivor','🐯'],[2,1,'Haiwan yang makan tumbuhan dan haiwan dipanggil…','omnivor','herbivor','karnivor','🐻'],
    [2,1,'Haiwan manakah beranak?','kucing','ayam','penyu','🐱'],[2,1,'Haiwan manakah bertelur?','penyu','lembu','kambing','🐢'],[2,2,'Daun membuat makanan melalui proses…','fotosintesis','respirasi','pencernaan','🍃'],
    [2,2,'Tumbuhan membiak melalui…','biji benih','telur','anak','🌰'],[2,3,'Bahan manakah menyerap air?','span','plastik','kaca','🧽'],[2,3,'Bahan manakah lut sinar?','kaca jernih','kayu','batu','🪟'],
    [2,4,'Bumi mendapat cahaya dan haba daripada…','Matahari','Bulan','bintang kecil','☀️'],[2,5,'Bunyi dihasilkan oleh…','getaran','cahaya','bayang-bayang','🔔'],[2,5,'Bayang-bayang terbentuk apabila cahaya…','dihalang','dipantul','dibengkok','🔦'],
    [3,0,'Gigi yang digunakan untuk mengunyah makanan ialah…','gigi geraham','gigi kacip','gigi taring','🦷'],[3,0,'Kita perlu memberus gigi sekurang-kurangnya … sehari.','dua kali','sekali seminggu','sepuluh kali','🪥'],
    [3,0,'Makanan yang kaya dengan protein ialah…','ikan','gula','minyak','🐟'],[3,0,'Nasi dan roti kaya dengan…','karbohidrat','protein','vitamin C','🍚'],[3,1,'Katak bernafas melalui paru-paru dan…','kulit lembap','insang sahaja','spirakel','🐸'],
    [3,1,'Ikan bernafas melalui…','insang','paru-paru','kulit kering','🐟'],[3,1,'Belalang bernafas melalui…','spirakel','insang','paru-paru','🦗'],[3,2,'Tumbuhan bergerak ke arah…','cahaya','kegelapan','bunyi','🌻'],
    [3,3,'Campuran pasir dan air boleh diasingkan dengan cara…','penurasan','pembekuan','pembakaran','⏳'],[3,3,'Garam melarut di dalam…','air','minyak masak','pasir','🧂'],[3,3,'Tanah manakah paling banyak menyimpan air?','tanah liat','pasir','batu kelikir','🟫'],
    [3,4,'Bumi berputar pada paksinya menyebabkan…','siang dan malam','musim sejuk','gempa bumi','🌍'],[3,5,'Bahan yang membenarkan elektrik mengalir dipanggil…','konduktor','penebat','magnet','🔌'],
    [4,0,'Sistem yang terlibat dalam pernafasan ialah sistem…','respirasi','pencernaan','perkumuhan','🫁'],[4,0,'Udara yang kita hembus mengandungi lebih banyak…','karbon dioksida','oksigen','nitrogen tulen','💨'],
    [4,0,'Darah dibawa ke seluruh badan melalui…','salur darah','tulang','otot','🩸'],[4,0,'Rangka manusia dewasa mempunyai lebih kurang … tulang.','206','50','1000','🦴'],
    [4,1,'Haiwan yang hidup di kawasan sejuk mempunyai…','lapisan lemak tebal','kulit nipis','tiada bulu','🐧'],[4,1,'Landak melindungi diri dengan…','duri tajam','bertukar warna','berpura-pura mati','🦔'],
    [4,1,'Sotong melindungi diri dengan…','memancutkan dakwat','duri','cengkerang keras','🦑'],[4,2,'Pokok kaktus menyimpan air di dalam…','batang','bunga','akar udara','🌵'],
    [4,2,'Pokok semalu menguncup apabila…','disentuh','disiram','disinari','🌿'],[4,3,'Air mendidih pada suhu…','100°C','0°C','50°C','♨️'],[4,3,'Air membeku pada suhu…','0°C','100°C','37°C','🧊'],
    [4,3,'Alat untuk mengukur suhu ialah…','termometer','pembaris','neraca','🌡️'],[4,4,'Planet yang paling hampir dengan Matahari ialah…','Utarid','Bumi','Musytari','🪐'],
    [4,4,'Planet terbesar dalam Sistem Suria ialah…','Musytari','Bumi','Marikh','🪐'],[4,4,'Bulan beredar mengelilingi…','Bumi','Matahari secara langsung','Musytari','🌙'],[4,5,'Unit bagi panjang ialah…','meter','kilogram','liter','📏'],
    [5,0,'Mikroorganisma yang menyebabkan roti berkulat ialah…','kulat','virus','alga','🍞'],[5,0,'Kita perlu mencuci tangan untuk mengelakkan…','penyakit','bunyi','cahaya','🧼'],
    [5,1,'Haiwan yang hampir pupus perlu…','dipelihara dan dilindungi','diburu','dijual','🐅'],[5,1,'Rantai makanan bermula dengan…','tumbuhan hijau','harimau','manusia','🌿'],
    [5,2,'Tumbuhan bersaing untuk mendapatkan cahaya, air, nutrien dan…','ruang','bunyi','haba sahaja','🌳'],[5,3,'Besi berkarat apabila terdedah kepada air dan…','udara','minyak','cat','🔩'],
    [5,3,'Cara mencegah pengaratan ialah dengan…','mengecat','merendam dalam air','membiarkan basah','🎨'],[5,3,'Pengawetan makanan dengan garam dipanggil…','pemasinan','pembekuan','pengetinan','🐟'],
    [5,4,'Fasa bulan apabila bulan kelihatan bulat penuh ialah…','bulan purnama','anak bulan','bulan sabit','🌕'],[5,4,'Bulan kelihatan bercahaya kerana memantulkan cahaya…','Matahari','Bumi','bintang lain','🌙'],
    [5,5,'Cahaya bergerak dalam garis…','lurus','bengkok','bulat','🔦'],[5,5,'Cermin … cahaya.','memantulkan','menyerap semua','menghasilkan','🪞'],[5,5,'Litar elektrik lengkap memerlukan sel kering, wayar dan…','mentol','kayu','getah','💡'],
    [6,0,'Mikroorganisma yang digunakan untuk membuat roti naik ialah…','yis','virus','bakteria penyakit','🍞'],[6,1,'Hubungan lebah dengan bunga ialah…','saling bermanfaat','pemangsa','parasit','🐝'],
    [6,1,'Haiwan yang memburu haiwan lain dipanggil…','pemangsa','mangsa','pengurai','🦅'],[6,2,'Pengurai seperti kulat dan bakteria menguraikan…','benda mati','batu','plastik','🍄'],
    [6,3,'Pengawetan dengan cara menyimpan di bawah suhu rendah dipanggil…','pembekuan','pengeringan','pengasapan','🧊'],[6,3,'Bahan buangan yang boleh dikitar semula ialah…','botol plastik','sisa makanan basi','tisu terpakai','♻️'],
    [6,4,'Gerhana bulan berlaku apabila … berada di antara Matahari dan Bulan.','Bumi','Marikh','komet','🌘'],[6,4,'Gerhana matahari berlaku apabila … berada di antara Matahari dan Bumi.','Bulan','Musytari','asteroid','🌒'],
    [6,4,'Buruj yang menunjukkan arah selatan ialah…','Pari','Belantik','Biduk','✨'],[6,5,'Daya ialah tolakan atau…','tarikan','cahaya','bunyi','💪'],[6,5,'Kelajuan = jarak ÷ …','masa','berat','suhu','🏃'],
    [6,5,'Geseran menyebabkan permukaan menjadi…','panas','sejuk','basah','🔥'],[6,5,'Takal, tuas dan roda ialah contoh…','mesin ringkas','haiwan','planet','⚙️'],[6,5,'Sebuah kereta bergerak 120 km dalam 2 jam. Kelajuannya ialah…','60 km/j','240 km/j','30 km/j','🚗']
  ];

  /* ---------- JAWI ---------- */
  /* [nama, huruf] : 37 huruf Jawi */
  const JL = [['alif','ا'],['ba','ب'],['ta','ت'],['sa','ث'],['jim','ج'],['ca','چ'],['kha','خ'],['dal','د'],['zal','ذ'],['ra','ر'],['zai','ز'],
    ['sin','س'],['syin','ش'],['sad','ص'],['dad','ض'],['ain','ع'],['ghain','غ'],['nga','ڠ'],['fa','ف'],['pa','ڤ'],['qaf','ق'],['kaf','ک'],['ga','ݢ'],
    ['lam','ل'],['mim','م'],['nun','ن'],['wau','و'],['va','ۏ'],['hamzah','ء'],['ya','ي'],['nya','ڽ']];
  /* perkataan [rumi, jawi, emoji, tahap minimum] */
  const JW = [['ibu','ايبو','👩',0],['bapa','باڤ','👨',0],['buku','بوکو','📖',0],['kaki','کاکي','🦶',0],['mata','مات','👁️',0],['bola','بولا','⚽',0],['susu','سوسو','🥛',0],
    ['roti','روتي','🍞',0],['gigi','ݢيݢي','🦷',1],['kuda','کودا','🐴',1],['lori','لوري','🚚',1],['nasi','ناسي','🍚',1],['topi','توڤي','🧢',1],['baju','باجو','👕',1],['api','اڤي','🔥',1],
    ['air','اير','💧',1],['ikan','ايکن','🐟',2],['ayam','ايم','🐔',2],['itik','ايتيق','🦆',2],['jam','جم','⏰',2],['ular','اولر','🐍',2],['awan','اون','☁️',2],['bulan','بولن','🌙',2],
    ['rumah','رومه','🏠',2],['kucing','کوچيڠ','🐱',3],['bunga','بوڠا','🌸',3],['pokok','ڤوکوق','🌳',3],['bintang','بينتڠ','⭐',3],['gajah','ݢاجه','🐘',3],['pisang','ڤيسڠ','🍌',3],
    ['burung','بوروڠ','🐦',3],['lembu','لمبو','🐄',3],['hujan','هوجن','🌧️',3],['telur','تلور','🥚',3],['kasut','کاسوت','👟',4],['pintu','ڤينتو','🚪',4],['cawan','چاون','☕',4],
    ['pensel','ڤنسيل','✏️',4],['kereta','کريتا','🚗',4],['sekolah','سکوله','🏫',4],['guru','ݢورو','🧑‍🏫',4],['durian','دورين','🍈',5],['harimau','هاريماو','🐯',5],['kambing','کمبيڠ','🐐',5],
    ['matahari','ماتاهاري','☀️',5],['murid','موريد','🧒',5],['epal','ايڤل','🍎',5]];

  /* soalan Sains tambahan ikut Tahun (KSSR): [tahap, dunia, soalan, betul, salah1, salah2, emoji] */
  const SC2 = [
    [0,0,"Kita merasa makanan dengan…","lidah","siku","rambut","👅"],[0,0,"Kita menyentuh dan merasa panas dengan…","kulit","gigi","kuku","✋"],
    [0,1,"Haiwan yang berkokok pada waktu pagi ialah…","ayam jantan","kucing","ikan","🐓"],[0,1,"Haiwan yang mempunyai belalai ialah…","gajah","zirafah","kuda","🐘"],
    [0,2,"Pokok memerlukan … untuk hidup.","air","gula-gula","plastik","💧"],[0,3,"Ais akan … jika diletakkan di bawah matahari.","cair","membesar","bertukar menjadi batu","🧊"],
    [0,4,"Pada waktu malam kita dapat melihat…","bulan dan bintang","matahari terik","pelangi","🌙"],[0,5,"Lampu suluh memerlukan … untuk menyala.","bateri","air","pasir","🔦"],
    [1,0,"Deria yang digunakan untuk menghidu bau bunga ialah deria…","bau","rasa","sentuh","🌸"],[1,0,"Benda hidup boleh … dan membesar.","bergerak","berkarat","mencair","🌱"],
    [1,0,"Contoh benda bukan hidup ialah…","batu","kucing","pokok","🪨"],[1,0,"Manusia memerlukan makanan, air dan … untuk hidup.","udara","emas","telefon","🌬️"],
    [1,1,"Ikan bernafas melalui…","insang","paru-paru","kulit kering","🐟"],[1,1,"Haiwan yang bertelur ialah…","itik","kucing","lembu","🦆"],
    [1,1,"Haiwan yang beranak ialah…","kambing","penyu","ayam","🐐"],[1,1,"Rama-rama bergerak dengan cara…","terbang","melata","berenang","🦋"],
    [1,2,"Bahagian tumbuhan yang menyerap air dari tanah ialah…","akar","bunga","buah","🌿"],[1,2,"Biji benih memerlukan air, udara dan … yang sesuai untuk bercambah.","suhu","gula","garam","🌱"],
    [1,2,"Bahagian tumbuhan yang biasanya berwarna hijau ialah…","daun","akar","biji","🍃"],[1,3,"Bahan yang boleh menyerap air ialah…","span","plastik","kaca","🧽"],
    [1,3,"Bahan yang terapung di atas air ialah…","gabus","batu","paku besi","🪵"],[1,3,"Bahan yang lut sinar ialah…","kaca jernih","kayu","besi","🪟"],
    [1,4,"Matahari terbit di sebelah…","timur","barat","utara","🌅"],[1,4,"Bentuk Bumi ialah…","sfera (bulat)","segi empat","leper seperti meja","🌍"],
    [1,5,"Magnet menarik bahan yang diperbuat daripada…","besi","kayu","kertas","🧲"],[1,5,"Kutub magnet dinamakan kutub utara dan kutub…","selatan","timur","barat","🧲"],
    [2,0,"Gigi yang digunakan untuk memotong makanan ialah gigi…","kacip","geraham","taring patah","🦷"],[2,0,"Kita perlu memberus gigi sekurang-kurangnya … sehari.","dua kali","sekali seminggu","sekali sebulan","🪥"],
    [2,0,"Manusia membesar daripada bayi kepada kanak-kanak, remaja dan…","dewasa","telur","larva","🧑"],[2,1,"Kitaran hidup katak: telur → berudu → katak muda → …","katak dewasa","ulat","kepompong","🐸"],
    [2,1,"Kitaran hidup rama-rama: telur → ulat → … → rama-rama","pupa","berudu","anak ikan","🐛"],[2,1,"Haiwan yang hidup di dalam air dan di darat dinamakan…","amfibia","mamalia","burung","🐸"],
    [2,1,"Haiwan yang menyusukan anak dinamakan…","mamalia","reptilia","serangga","🐄"],[2,2,"Tumbuhan yang membiak melalui spora ialah…","cendawan","mangga","padi","🍄"],
    [2,2,"Pokok pisang membiak melalui…","anak pokok (sulur)","spora","telur","🍌"],[2,2,"Tumbuhan hijau membuat makanan sendiri dengan bantuan cahaya…","matahari","bulan","lampu suluh","☀️"],
    [2,3,"Logam seperti besi akan … jika dibiarkan di udara lembap.","berkarat","melebur","bercahaya","🔩"],[2,3,"Bahan yang paling sesuai untuk membuat payung ialah bahan yang…","kalis air","menyerap air","lut sinar","☂️"],
    [2,4,"Planet tempat kita tinggal ialah…","Bumi","Marikh","Zuhal","🌍"],[2,4,"Bulan memantulkan cahaya daripada…","Matahari","Bumi","bintang lain","🌕"],
    [2,5,"Daya ialah tarikan atau…","tolakan","bunyi","warna","🫸"],[2,5,"Bola yang ditendang bergerak kerana dikenakan…","daya","haba","bunyi","⚽"],
    [3,0,"Organ yang mengepam darah ke seluruh badan ialah…","jantung","paru-paru","perut","❤️"],[3,0,"Makanan yang membekalkan tenaga, contohnya nasi, mengandungi…","karbohidrat","vitamin C sahaja","garam","🍚"],
    [3,0,"Susu dan ikan kaya dengan … untuk pertumbuhan badan.","protein","gula","minyak","🥛"],[3,0,"Kekurangan vitamin C boleh menyebabkan penyakit…","skurvi","rabun","patah tulang","🍊"],
    [3,1,"Haiwan yang memakan tumbuhan sahaja dinamakan…","herbivor","karnivor","omnivor","🐄"],[3,1,"Haiwan yang memakan daging sahaja dinamakan…","karnivor","herbivor","omnivor","🦁"],
    [3,1,"Haiwan yang memakan tumbuhan dan daging dinamakan…","omnivor","herbivor","karnivor","🐻"],[3,1,"Haiwan yang bernafas melalui spirakel ialah…","belalang","ikan","kucing","🦗"],
    [3,2,"Bunga matahari membengkok ke arah…","cahaya matahari","tanah","bayang-bayang","🌻"],[3,2,"Akar tumbuhan tumbuh ke arah…","air dan graviti","cahaya","angin","🌱"],
    [3,3,"Campuran air dan garam ialah contoh…","larutan","pepejal","gas","🧂"],[3,3,"Gula yang dimasukkan ke dalam air panas akan…","larut lebih cepat","menjadi batu","terbakar","🍵"],
    [3,3,"Unit ukuran isi padu cecair ialah…","mililiter (ml)","sentimeter (cm)","kilogram (kg)","🧪"],[3,4,"Planet yang paling hampir dengan Matahari ialah…","Utarid","Bumi","Musytari","🪐"],
    [3,4,"Planet yang terbesar dalam Sistem Suria ialah…","Musytari","Bumi","Utarid","🪐"],[3,4,"Bumi beredar mengelilingi Matahari dalam masa lebih kurang…","365 hari","24 jam","30 hari","🌍"],
    [3,5,"Litar elektrik lengkap memerlukan sumber tenaga, wayar dan…","mentol / beban","air","batu","💡"],[3,5,"Bahan yang mengalirkan elektrik dinamakan…","konduktor","penebat","magnet","🔌"],
    [3,5,"Getah dan plastik ialah … elektrik.","penebat","konduktor","sumber","🧤"],
    [4,0,"Organ yang menapis darah dan menghasilkan air kencing ialah…","ginjal","jantung","paru-paru","🫘"],[4,0,"Proses menyingkirkan bahan buangan dari badan dinamakan…","perkumuhan","pernafasan","peredaran","🚽"],
    [4,0,"Kadar pernafasan meningkat apabila kita…","bersenam","tidur","duduk diam","🏃"],[4,0,"Manusia bertindak balas terhadap rangsangan menggunakan…","deria","rambut","kuku","🧠"],
    [4,1,"Kura-kura melindungi diri dengan…","cengkerang keras","duri","bulu tebal","🐢"],[4,1,"Bunglon melindungi diri dengan…","menukar warna kulit","memancut dakwat","menggulung badan","🦎"],
    [4,1,"Haiwan yang berhibernasi semasa musim sejuk ialah…","beruang","ayam","kambing","🐻"],[4,2,"Pokok getah melindungi diri dengan mengeluarkan…","susu getah","duri","bau wangi","🌳"],
    [4,2,"Pokok mawar melindungi diri dengan…","duri","racun pada akar","bulu","🌹"],[4,2,"Tumbuhan di kawasan kering mempunyai daun berbentuk … untuk kurangkan kehilangan air.","duri","lebar","nipis berlubang","🌵"],
    [4,3,"Tiga keadaan jirim ialah pepejal, cecair dan…","gas","air","batu","💨"],[4,3,"Air bertukar menjadi wap apabila…","dipanaskan","disejukkan","dikacau","♨️"],
    [4,3,"Unit ukuran jisim ialah…","kilogram (kg)","meter (m)","liter (l)","⚖️"],[4,3,"Unit ukuran masa ialah…","saat","gram","meter","⏱️"],
    [4,4,"Bulan beredar mengelilingi…","Bumi","Matahari sahaja","Marikh","🌙"],[4,4,"Bentuk bulan yang kelihatan berbeza setiap malam dinamakan…","fasa bulan","gerhana","bayang-bayang","🌓"],
    [4,4,"Bumi berputar pada paksinya dan menyebabkan berlakunya…","siang dan malam","musim hujan","gempa bumi","🌗"],[4,5,"Cahaya bergerak lurus. Bukti: terbentuknya…","bayang-bayang","bunyi","angin","🔦"],
    [4,5,"Sumber tenaga yang boleh diperbaharui ialah…","tenaga suria","petroleum","arang batu","☀️"],[4,5,"Tenaga yang disimpan dalam makanan dan bateri ialah tenaga…","kimia","bunyi","cahaya","🔋"],
    [5,0,"Penyakit yang berjangkit melalui gigitan nyamuk Aedes ialah…","denggi","selesema","cacar air","🦟"],[5,0,"Mikroorganisma yang digunakan untuk membuat roti ialah…","yis","virus","alga","🍞"],
    [5,0,"Cara terbaik untuk elak jangkitan kuman ialah…","membasuh tangan dengan sabun","berkongsi sudu","makan tanpa basuh tangan","🧼"],
    [5,1,"Hubungan antara lebah dengan bunga ialah lebah membantu…","pendebungaan","pengaratan","penyejatan","🐝"],[5,1,"Haiwan yang hampir pupus di Malaysia ialah…","harimau Malaya","ayam","kucing","🐯"],
    [5,1,"Dalam rantai makanan, tumbuhan dikenali sebagai…","pengeluar","pengguna","pengurai","🌾"],[5,1,"Cendawan dan bakteria yang menguraikan benda mati dinamakan…","pengurai","pengeluar","pemangsa","🍄"],
    [5,2,"Proses tumbuhan membuat makanan dinamakan…","fotosintesis","respirasi","pendebungaan","🍃"],[5,2,"Fotosintesis menghasilkan oksigen dan…","kanji (glukosa)","karbon dioksida","garam","🌿"],
    [5,2,"Contoh tumbuhan yang membiak melalui keratan batang ialah…","ubi kayu","kelapa","cendawan","🥔"],
    [5,3,"Asid mempunyai rasa…","masam","manis","tawar","🍋"],[5,3,"Kertas litmus biru bertukar menjadi merah dalam larutan…","berasid","beralkali","neutral","🧪"],
    [5,3,"Air sabun ialah contoh larutan…","beralkali","berasid","neutral","🧼"],[5,3,"Air suling ialah contoh bahan yang…","neutral","sangat berasid","sangat beralkali","💧"],
    [5,4,"Gerhana bulan berlaku apabila … berada di antara Matahari dan Bulan.","Bumi","Marikh","Musytari","🌑"],[5,4,"Gerhana matahari berlaku apabila … berada di antara Matahari dan Bumi.","Bulan","Bumi","Zuhal","🌘"],
    [5,4,"Buruj yang membantu menunjukkan arah selatan ialah…","Pari","Belantik","Biduk","✨"],
    [5,5,"Unit ukuran daya ialah…","newton (N)","kilogram (kg)","meter (m)","🏋️"],[5,5,"Daya yang menentang gerakan antara dua permukaan ialah…","geseran","graviti","magnet","🛞"],
    [5,5,"Bunyi dihasilkan oleh objek yang…","bergetar","diam","sejuk","🔔"],[5,5,"Laju ialah jarak dibahagi dengan…","masa","jisim","isi padu","🚀"],
    [6,0,"Sel darah yang melawan kuman ialah sel darah…","putih","merah","biru","🩸"],[6,0,"Proses pencernaan makanan bermula di…","mulut","usus besar","ginjal","👄"],
    [6,0,"Penyerapan makanan tercerna berlaku di…","usus kecil","perut","esofagus","🫃"],
    [6,1,"Hubungan apabila kedua-dua organisma mendapat faedah dinamakan…","mutualisme","parasitisme","persaingan","🤝"],[6,1,"Kutu pada kepala manusia ialah contoh…","parasit","pengeluar","pengurai","🦟"],
    [6,1,"Pemburuan haram menyebabkan haiwan…","pupus","bertambah banyak","lebih sihat","🚫"],
    [6,2,"Penebangan hutan secara berleluasa boleh menyebabkan…","hakisan tanah","udara lebih bersih","lebih banyak hujan","🪓"],[6,2,"Tumbuhan menyerap gas … semasa fotosintesis.","karbon dioksida","oksigen","nitrogen sahaja","🌳"],
    [6,3,"Pembakaran memerlukan oksigen, haba dan…","bahan api","air","ais","🔥"],[6,3,"Pemadam api jenis karbon dioksida memadam api dengan menghalang…","oksigen","cahaya","bunyi","🧯"],
    [6,3,"Bahan yang boleh dikitar semula ialah…","tin aluminium","sisa makanan basi","lampin pakai buang","♻️"],[6,3,"Pereputan makanan boleh dilambatkan dengan…","menyimpan dalam peti sejuk","membiarkan di tempat panas","membiarkan terbuka","🧊"],
    [6,4,"Bintang yang paling hampir dengan Bumi ialah…","Matahari","Bulan","Marikh","☀️"],[6,4,"Agensi angkasa Malaysia dikenali sebagai…","MYSA","NASA","JAXA","🛰️"],
    [6,4,"Angkasawan pertama Malaysia ialah…","Dr. Sheikh Muszaphar","Neil Armstrong","Yuri Gagarin","👨‍🚀"],[6,4,"Teleskop digunakan untuk melihat…","objek yang jauh","kuman","tulang","🔭"],
    [6,5,"Tuas ialah contoh … ringkas.","mesin","litar","magnet","⚙️"],[6,5,"Takal membantu kita … beban berat ke atas dengan lebih mudah.","menarik","membakar","melarutkan","🏗️"],
    [6,5,"Gear ialah contoh mesin ringkas yang terdapat pada…","basikal","pinggan","bantal","🚲"],[6,5,"Untuk menjimatkan elektrik, kita patut … lampu apabila tidak digunakan.","menutup","menyalakan","memecahkan","💡"]
  ];
  for (const x of SC2) if (!SC.some(y => y[2] === x[2])) SC.push(x);

  return { LEVELS, BMW, BM_ANT, BM_SIN, BM_PJ, BM_PERI, BM_AYAT, ENW, EN_ANT, EN_PL, EN_PAST, EN_SENT, SC, JL, JW };
})();
