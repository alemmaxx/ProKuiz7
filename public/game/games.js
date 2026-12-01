/* Senarai game ProKuiz. Format: id|ikon|Tajuk BM|Title EN|Kategori BM|Category EN|warna */
window.PK_GAMES=`
balloon|🎈|Pop Belon|Balloon Pop|Aksi|Action|#19b6e6
breakout|🧱|Pecah Bata|Breakout|Aksi|Action|#3a2b6b
snake|🐍|Ular Lapar|Hungry Snake|Klasik|Classic|#2e9b5a
tetris|🟦|Blok Jatuh|Falling Blocks|Klasik|Classic|#2f6fed
g2048|🔢|2048|2048|Logik|Logic|#f2a541
flappy|🐤|Burung Terbang|Flappy Bird|Aksi|Action|#4fc3f7
pong|🏓|Pong|Pong|Klasik|Classic|#5b6b85
dino|🦖|Lari Dino|Dino Run|Aksi|Action|#7a8b3a
shooter|🚀|Tembak Angkasa|Space Shooter|Aksi|Action|#24124a
catch|🧺|Tangkap Buah|Catch the Fruit|Aksi|Action|#ff9f43
whack|🐹|Ketuk Tikus|Whack-a-Mole|Aksi|Action|#a0662b
memory|🃏|Padan Kad|Memory Match|Ingatan|Memory|#19b6e6
simon|🔷|Ingat Corak|Pattern Memory|Ingatan|Memory|#ff9f43
piano|🎹|Not Muzik|Music Notes|Muzik|Music|#b36bff
colormix|🎨|Campur Warna|Color Mixer|Kreatif|Creative|#ff7ac8
oddcolor|👁️|Cari Warna Beza|Odd Color|Mata|Eyes|#e05297
jigsaw|🧩|Jigsaw|Jigsaw Puzzle|Teka-teki|Puzzle|#f2b705
slide|🔀|Susun Nombor|Slide Puzzle|Teka-teki|Puzzle|#6c7bff
maze|🌀|Larian Maze|Maze Runner|Pengembaraan|Adventure|#2ec4a0
mines|💣|Periuk Api|Minesweeper|Teka-teki|Puzzle|#4a9fe0
ttt|❌|Tic-Tac-Toe|Tic-Tac-Toe|Strategi|Strategy|#ff5d73
connect4|🔴|Connect Four|Connect Four|Strategi|Strategy|#2f6fed
hangman|🔤|Teka Perkataan|Guess the Word|Bahasa|Words|#14a3a3
mathrush|➕|Kira Pantas|Math Rush|Matematik|Math|#e65c2e
guess|🎯|Teka Nombor|Number Guessing|Logik|Logic|#1e90ff
reaction|⚡|Uji Refleks|Reaction Test|Aksi|Action|#e65c2e
tapcount|👆|Ketuk Pantas|Tap Frenzy|Aksi|Action|#ff9f43
aim|🏹|Tembak Sasaran|Aim Trainer|Aksi|Action|#ff5d73
avoid|☄️|Elak Meteor|Dodge the Meteors|Aksi|Action|#24124a
stack|🏗️|Menara Blok|Stack Tower|Aksi|Action|#6c7bff
copter|🚁|Helikopter Gua|Cave Copter|Aksi|Action|#2e9b5a
racer|🏎️|Lumba Kereta|Lane Racer|Aksi|Action|#5b6b85
fishing|🎣|Pancing Ikan|Go Fishing|Aksi|Action|#1b6fa8
samegame|🟣|Pecah Gelembung|Bubble Pop|Teka-teki|Puzzle|#19b6e6
lightsout|💡|Padam Lampu|Lights Out|Teka-teki|Puzzle|#f2b705
sudoku4|🧮|Sudoku Mini|Mini Sudoku|Logik|Logic|#3a2b6b
hanoi|🗼|Menara Hanoi|Tower of Hanoi|Logik|Logic|#a0662b
nummem|🧠|Ingat Nombor|Number Memory|Ingatan|Memory|#b36bff
make10|🔟|Cari Pasangan 10|Make Ten|Matematik|Math|#2ec4a0
times|✖️|Sifir Pantas|Times Tables|Matematik|Math|#e65c2e
compare|⚖️|Besar atau Kecil|Bigger or Smaller|Matematik|Math|#14a3a3
clockq|🕒|Baca Jam|Tell the Time|Matematik|Math|#8b5a2b
money|💰|Kira Duit|Count the Money|Matematik|Math|#2e9b5a
countobj|🍎|Kira Objek|Count the Objects|Matematik|Math|#ff9f43
shapes|🔺|Kenal Bentuk|Name the Shape|Belajar|Learning|#ff7ac8
animals|🦁|Teka Haiwan|Guess the Animal|Belajar|Learning|#f2a541
capitals|🏙️|Ibu Negeri Malaysia|Malaysian State Capitals|Geografi|Geography|#3a2b6b
vocab|📖|Kosa Kata BM-BI|Malay-English Words|Bahasa|Words|#2f6fed
spell|🔠|Susun Huruf|Word Scramble|Bahasa|Words|#14a3a3
typing|⌨️|Taip Pantas|Speed Typing|Bahasa|Words|#5b6b85
wordsearch|🔍|Cari Kata|Word Search|Bahasa|Words|#2ec4a0
rps|✊|Batu Gunting Kertas|Rock Paper Scissors|Klasik|Classic|#ff5d73
ladder|🎲|Ular dan Tangga|Snakes and Ladders|Klasik|Classic|#7a8b3a
reversi|⚫|Othello|Reversi|Strategi|Strategy|#1f7a4a
nim|🥢|Ambil Batang|Nim Sticks|Strategi|Strategy|#a0662b
gomoku|⚪|Lima Sebaris|Five in a Row|Strategi|Strategy|#c8a26b
stroop|🌈|Warna Keliru|Colour Confusion|Mata|Eyes|#e05297
oddemoji|🔎|Cari Emoji Beza|Spot the Odd Emoji|Mata|Eyes|#6c7bff
drawpad|🖍️|Papan Lukis|Drawing Board|Kreatif|Creative|#ff7ac8
drums|🥁|Pad Gendang|Drum Pad|Muzik|Music|#b36bff
`.trim().split('\n').map(l=>{const[id,i,m,e,cm,ce,bg]=l.split('|');return{id,i,t:[m,e],c:[cm,ce],bg}});
