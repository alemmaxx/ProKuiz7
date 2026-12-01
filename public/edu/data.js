/* ProKuiz Belajar: data untuk 16 game asli (perkataan, bendera, ibu negara, trivia).
   Semua kandungan ditulis untuk ProKuiz. Bendera dilukis dengan bentuk ringkas (jalur/bulatan/bintang). */
window.PK_EDU_DATA = (function () {
  /* perkataan + emoji petunjuk: [perkataan, emoji, tahap 1-3] */
  const BM = [
    ['ayam','🐔',1],['bola','⚽',1],['buku','📖',1],['ikan','🐟',1],['jam','⏰',1],['topi','🧢',1],['ular','🐍',1],['epal','🍎',1],['kunci','🔑',1],['bulan','🌙',1],
    ['rumah','🏠',1],['pintu','🚪',1],['katak','🐸',1],['lembu','🐄',1],['susu','🥛',1],['roti','🍞',1],['kasut','👟',1],['bunga','🌸',1],['pisang','🍌',1],['kereta','🚗',1],
    ['gajah','🐘',2],['kucing','🐱',2],['payung','☂️',2],['burung','🐦',2],['pokok','🌳',2],['kerusi','🪑',2],['pensel','✏️',2],['nanas','🍍',2],['basikal','🚲',2],['sekolah','🏫',2],
    ['harimau','🐯',2],['tembikai','🍉',2],['pelangi','🌈',2],['bintang','⭐',2],['matahari','☀️',2],['kapal','🚢',2],['pesawat','✈️',2],['doktor','🧑‍⚕️',2],['gitar','🎸',2],['lampu','💡',2],
    ['komputer','💻',3],['jambatan','🌉',3],['angkasawan','🧑‍🚀',3],['gunung','⛰️',3],['rama-rama','🦋',3],['penyu','🐢',3],['durian','🍈',3],['keretapi','🚆',3],['telefon','📱',3],['bomba','🚒',3],
    ['ambulans','🚑',3],['kamus','📕',3],['teleskop','🔭',3],['magnet','🧲',3],['gerhana','🌘',3],['mikroskop','🔬',3],['dinosaur','🦕',3],['beruang','🐻',3],['arnab','🐰',3],['ketam','🦀',3]
  ];
  const EN = [
    ['cat','🐱',1],['dog','🐶',1],['sun','☀️',1],['egg','🥚',1],['hat','🎩',1],['pen','🖊️',1],['bus','🚌',1],['cow','🐄',1],['fish','🐟',1],['book','📖',1],
    ['cake','🎂',1],['duck','🦆',1],['frog','🐸',1],['milk','🥛',1],['moon','🌙',1],['star','⭐',1],['ship','🚢',1],['tree','🌳',1],['bird','🐦',1],['ball','⚽',1],
    ['apple','🍎',2],['house','🏠',2],['water','💧',2],['chair','🪑',2],['train','🚆',2],['tiger','🐯',2],['zebra','🦓',2],['grape','🍇',2],['bread','🍞',2],['clock','⏰',2],
    ['rabbit','🐰',2],['monkey','🐒',2],['flower','🌸',2],['rocket','🚀',2],['pencil','✏️',2],['turtle','🐢',2],['guitar','🎸',2],['banana','🍌',2],['rainbow','🌈',2],['bicycle','🚲',2],
    ['elephant','🐘',3],['butterfly','🦋',3],['computer','💻',3],['umbrella','☂️',3],['mountain','⛰️',3],['dinosaur','🦕',3],['airplane','✈️',3],['telescope','🔭',3],['microscope','🔬',3],['astronaut','🧑‍🚀',3],
    ['penguin','🐧',3],['dolphin','🐬',3],['volcano','🌋',3],['pineapple','🍍',3],['strawberry','🍓',3],['ambulance','🚑',3],['library','📚',3],['hospital','🏥',3],['magnet','🧲',3],['octopus','🐙',3]
  ];
  /* perkataan untuk game menaip (tanpa emoji) */
  const TYPE_BM = ['saya','kamu','buku','meja','pagi','malam','makan','minum','main','baca','tulis','lari','rumah','sekolah','guru','murid','kawan','emak','ayah','adik','kakak','abang','bola','pasar','kedai','kereta','jalan','sungai','laut','pantai','hujan','panas','sejuk','besar','kecil','tinggi','rendah','cantik','pandai','rajin','gembira','sedih','marah','takut','berani','bersih','kotor','cepat','lambat','terima','kasih','tolong','maaf','selamat','datang','belajar','bermain','berlari','menulis','membaca','matematik','sains','sejarah','geografi','komputer','perpustakaan','kemerdekaan','persahabatan','kebersihan','kesihatan'];
  const TYPE_EN = ['cat','dog','sun','run','sit','red','big','map','box','cup','book','tree','fish','milk','jump','play','read','blue','green','happy','water','apple','house','chair','table','light','sound','music','plant','friend','school','teacher','pencil','yellow','orange','purple','window','garden','animal','summer','winter','science','history','library','picture','monkey','rabbit','rocket','planet','ocean','island','forest','river','bridge','castle','dragon','wizard','journey','question','answer','computer','keyboard','elephant','butterfly','mountain','umbrella','adventure','beautiful','different','important'];
  /* bendera: [kunci, nama BM, nama EN, bentuk] bentuk: h=jalur mendatar, v=jalur menegak, w=berat jalur(opsyenal), circ=bulatan, star=bintang */
  const FLAGS = [
    { k:'id', n:['Indonesia','Indonesia'], t:'h', c:['#ce1126','#ffffff'] },
    { k:'de', n:['Jerman','Germany'], t:'h', c:['#000000','#dd0000','#ffce00'] },
    { k:'fr', n:['Perancis','France'], t:'v', c:['#002395','#ffffff','#ed2939'] },
    { k:'it', n:['Itali','Italy'], t:'v', c:['#009246','#ffffff','#ce2b37'] },
    { k:'ie', n:['Ireland','Ireland'], t:'v', c:['#169b62','#ffffff','#ff883e'] },
    { k:'be', n:['Belgium','Belgium'], t:'v', c:['#000000','#fdda24','#ef3340'] },
    { k:'nl', n:['Belanda','Netherlands'], t:'h', c:['#ae1c28','#ffffff','#21468b'] },
    { k:'ru', n:['Rusia','Russia'], t:'h', c:['#ffffff','#0039a6','#d52b1e'] },
    { k:'at', n:['Austria','Austria'], t:'h', c:['#ed2939','#ffffff','#ed2939'] },
    { k:'pl', n:['Poland','Poland'], t:'h', c:['#ffffff','#dc143c'] },
    { k:'ua', n:['Ukraine','Ukraine'], t:'h', c:['#0057b7','#ffd700'] },
    { k:'th', n:['Thailand','Thailand'], t:'h', c:['#a51931','#f4f5f8','#2d2a4a','#f4f5f8','#a51931'], w:[1,1,2,1,1] },
    { k:'ee', n:['Estonia','Estonia'], t:'h', c:['#0072ce','#000000','#ffffff'] },
    { k:'lt', n:['Lithuania','Lithuania'], t:'h', c:['#fdb913','#006a44','#c1272d'] },
    { k:'hu', n:['Hungary','Hungary'], t:'h', c:['#ce2939','#ffffff','#477050'] },
    { k:'bg', n:['Bulgaria','Bulgaria'], t:'h', c:['#ffffff','#00966e','#d62612'] },
    { k:'ro', n:['Romania','Romania'], t:'v', c:['#002b7f','#fcd116','#ce1126'] },
    { k:'ml', n:['Mali','Mali'], t:'v', c:['#14b53a','#fcd116','#ce1126'] },
    { k:'gn', n:['Guinea','Guinea'], t:'v', c:['#ce1126','#fcd116','#009460'] },
    { k:'ng', n:['Nigeria','Nigeria'], t:'v', c:['#008751','#ffffff','#008751'] },
    { k:'pe', n:['Peru','Peru'], t:'v', c:['#d91023','#ffffff','#d91023'] },
    { k:'jp', n:['Jepun','Japan'], t:'circ', c:['#ffffff','#bc002d'], cx:.5 },
    { k:'bd', n:['Bangladesh','Bangladesh'], t:'circ', c:['#006a4e','#f42a41'], cx:.45 },
    { k:'la', n:['Laos','Laos'], t:'hcirc', c:['#ce1126','#002868','#ce1126','#ffffff'], w:[1,2,1] },
    { k:'vn', n:['Vietnam','Vietnam'], t:'star', c:['#da251d','#ffff00'] }
  ];
  /* ibu negara: [negara BM, negara EN, ibu negara] */
  const CAPS = [
    ['Malaysia','Malaysia','Kuala Lumpur'],['Thailand','Thailand','Bangkok'],['Singapura','Singapore','Singapura (Singapore)'],['Brunei','Brunei','Bandar Seri Begawan'],
    ['Filipina','Philippines','Manila'],['Vietnam','Vietnam','Hanoi'],['Kemboja','Cambodia','Phnom Penh'],['Laos','Laos','Vientiane'],['Myanmar','Myanmar','Naypyidaw'],
    ['Jepun','Japan','Tokyo'],['China','China','Beijing'],['Korea Selatan','South Korea','Seoul'],['India','India','New Delhi'],['Pakistan','Pakistan','Islamabad'],
    ['Bangladesh','Bangladesh','Dhaka'],['Arab Saudi','Saudi Arabia','Riyadh'],['Mesir','Egypt','Kaherah (Cairo)'],['Turkiye','Turkiye','Ankara'],['United Kingdom','United Kingdom','London'],
    ['Perancis','France','Paris'],['Jerman','Germany','Berlin'],['Itali','Italy','Rom (Rome)'],['Sepanyol','Spain','Madrid'],['Rusia','Russia','Moscow'],['Australia','Australia','Canberra'],
    ['New Zealand','New Zealand','Wellington'],['Kanada','Canada','Ottawa'],['Amerika Syarikat','United States','Washington, D.C.'],['Brazil','Brazil','Brasilia'],['Argentina','Argentina','Buenos Aires'],
    ['Nigeria','Nigeria','Abuja'],['Kenya','Kenya','Nairobi'],['Iran','Iran','Tehran'],['Norway','Norway','Oslo'],['Sweden','Sweden','Stockholm'],['Greece','Greece','Athens'],['Portugal','Portugal','Lisbon'],
    ['Switzerland','Switzerland','Bern'],['Mexico','Mexico','Mexico City']
  ];
  /* trivia: [kategori, soalan BM, jawapan betul, salah1, salah2, salah3] */
  const TRIVIA = [
    ['sains','Planet manakah paling hampir dengan Matahari?','Utarid','Marikh','Bumi','Musytari'],
    ['sains','Planet manakah paling besar dalam Sistem Suria?','Musytari','Zuhal','Bumi','Neptun'],
    ['sains','Gas apakah yang kita perlukan untuk bernafas?','Oksigen','Karbon dioksida','Nitrogen','Helium'],
    ['sains','Air membeku pada suhu berapa (°C)?','0','10','100','-10'],
    ['sains','Air mendidih pada suhu berapa (°C) di aras laut?','100','50','80','120'],
    ['sains','Organ manakah yang mengepam darah ke seluruh badan?','Jantung','Paru-paru','Hati','Buah pinggang'],
    ['sains','Berapakah bilangan kaki seekor serangga?','6','8','4','10'],
    ['sains','Berapakah bilangan kaki seekor labah-labah?','8','6','10','4'],
    ['sains','Tumbuhan membuat makanan melalui proses…','Fotosintesis','Respirasi','Penyejatan','Pendebungaan'],
    ['sains','Bahan manakah yang ditarik oleh magnet?','Besi','Plastik','Kayu','Kaca'],
    ['sains','Apakah satelit semula jadi Bumi?','Bulan','Matahari','Marikh','Zuhal'],
    ['sains','Bunyi tidak boleh bergerak melalui…','Vakum','Air','Udara','Besi'],
    ['sains','Haiwan yang makan tumbuhan sahaja dipanggil…','Herbivor','Karnivor','Omnivor','Pemangsa'],
    ['sains','Pelangi mempunyai berapa warna?','7','5','6','8'],
    ['malaysia','Apakah ibu negara Malaysia?','Kuala Lumpur','Putrajaya','Johor Bahru','Melaka'],
    ['malaysia','Bilakah Persekutuan Tanah Melayu mencapai kemerdekaan?','31 Ogos 1957','16 September 1963','31 Ogos 1963','1 Januari 1957'],
    ['malaysia','Malaysia dibentuk pada…','16 September 1963','31 Ogos 1957','16 September 1957','1 Februari 1963'],
    ['malaysia','Apakah bunga kebangsaan Malaysia?','Bunga raya','Orkid','Melur','Ros'],
    ['malaysia','Berapakah bilangan negeri di Malaysia?','13','14','12','11'],
    ['malaysia','Gunung tertinggi di Malaysia ialah…','Gunung Kinabalu','Gunung Tahan','Gunung Ledang','Gunung Jerai'],
    ['malaysia','Sungai terpanjang di Malaysia ialah…','Sungai Rajang','Sungai Pahang','Sungai Perak','Sungai Kelantan'],
    ['malaysia','Siapakah Perdana Menteri pertama Malaysia?','Tunku Abdul Rahman','Tun Abdul Razak','Tun Hussein Onn','Tun Dr. Mahathir'],
    ['malaysia','Apakah nama bendera Malaysia?','Jalur Gemilang','Sang Saka','Union Jack','Bintang Timur'],
    ['malaysia','Mata wang Malaysia ialah…','Ringgit','Rupiah','Baht','Dolar'],
    ['malaysia','Negeri manakah terletak di Pulau Borneo?','Sabah','Johor','Kedah','Pahang'],
    ['malaysia','Apakah lagu kebangsaan Malaysia?','Negaraku','Jalur Gemilang','Tanah Pusaka','Malaysia Berjaya'],
    ['geografi','Benua manakah paling besar?','Asia','Afrika','Eropah','Amerika Utara'],
    ['geografi','Lautan manakah paling besar?','Lautan Pasifik','Lautan Hindi','Lautan Atlantik','Lautan Artik'],
    ['geografi','Gunung tertinggi di dunia ialah…','Gunung Everest','Gunung Kinabalu','Gunung Fuji','Gunung Kilimanjaro'],
    ['geografi','Gurun panas terbesar di dunia ialah…','Gurun Sahara','Gurun Gobi','Gurun Kalahari','Gurun Thar'],
    ['geografi','Negara manakah berbentuk seperti but?','Itali','Sepanyol','Greece','Portugal'],
    ['geografi','Berapakah bilangan benua di dunia?','7','5','6','8'],
    ['geografi','Kutub manakah terletak di benua Antartika?','Kutub Selatan','Kutub Utara','Khatulistiwa','Garisan Masa'],
    ['geografi','Negara manakah mempunyai penduduk paling ramai di Asia Tenggara?','Indonesia','Filipina','Vietnam','Thailand'],
    ['haiwan','Haiwan darat manakah paling besar?','Gajah','Zirafah','Badak sumbu','Kuda nil'],
    ['haiwan','Haiwan manakah paling tinggi?','Zirafah','Gajah','Unta','Kuda'],
    ['haiwan','Haiwan laut manakah paling besar?','Ikan paus biru','Jerung','Sotong gergasi','Ikan lumba-lumba'],
    ['haiwan','Ikan lumba-lumba ialah sejenis…','Mamalia','Ikan','Reptilia','Amfibia'],
    ['haiwan','Katak ialah sejenis…','Amfibia','Reptilia','Mamalia','Serangga'],
    ['haiwan','Haiwan manakah dikenali sebagai "kapal padang pasir"?','Unta','Kuda','Gajah','Keldai'],
    ['haiwan','Burung manakah tidak boleh terbang?','Burung unta','Helang','Merpati','Burung hantu'],
    ['haiwan','Rama-rama berasal daripada…','Ulat beluncas','Telur ikan','Berudu','Cacing'],
    ['haiwan','Haiwan manakah tidur sambil berdiri?','Kuda','Kucing','Arnab','Tikus'],
    ['am','Berapakah bilangan hari dalam setahun (tahun biasa)?','365','366','360','364'],
    ['am','Berapakah bilangan minit dalam satu jam?','60','100','30','24'],
    ['am','Berapakah bilangan jam dalam sehari?','24','12','60','48'],
    ['am','Bulan manakah paling pendek?','Februari','April','Jun','November'],
    ['am','Warna apakah terhasil jika biru dicampur kuning?','Hijau','Ungu','Jingga','Coklat'],
    ['am','Warna apakah terhasil jika merah dicampur kuning?','Jingga','Hijau','Ungu','Merah jambu'],
    ['am','Segi tiga mempunyai berapa sisi?','3','4','5','6'],
    ['am','Heksagon mempunyai berapa sisi?','6','5','8','7'],
    ['am','Berapakah bilangan pemain satu pasukan bola sepak di padang?','11','10','9','12'],
    ['am','Sukan manakah menggunakan bulu tangkis?','Badminton','Tenis','Ping pong','Sepak takraw'],
    ['am','Alat apakah digunakan untuk mengukur suhu badan?','Termometer','Pembaris','Jam','Kompas'],
    ['am','Alat apakah digunakan untuk mencari arah?','Kompas','Termometer','Teleskop','Kalkulator']
  ];
  return { BM, EN, TYPE_BM, TYPE_EN, FLAGS, CAPS, TRIVIA };
})();
