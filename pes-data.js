/* PES station song lists. One YouTube video per song: videoId|length|Artist - Song.
   Only songs with an official YouTube upload are included. */
const PRESET_VIDS = {
  p01: `-tJYN-eG1zk|2:15|Queen - We Will Rock You
04854XqcfCY|3:05|Queen - We Are the Champions`,
  p02: `uH2hP6c_rfg|3:36|Kasabian - Club Foot`,
  p03: `pmPoo3aszRo|2:36|Kaiser Chiefs - Thank You Very Much`,
  p04: `kf6YB-hfLmY|3:55|10-Feet - Super Stomper
WccfbPQNMbg|3:26|Andrew W.K. - Party Hard
fQqIRw8wV60|4:33|Black Kids - Hurricane Jane
MRwgNtcmkjI|3:53|David Holmes - Holy Pictures
YHhmyyahh4s|4:55|Delphic - Counterpoint
aanD031-UTw|2:56|DJ Shadow - Artifact
QNHQZ53Mjg0|4:43|Guillemots - Kriss Kross
WkGVz6FLzeg|4:03|Guillemots - Trains to Brazil
in_cm5PqnXg|3:13|Hoobastank - Sick of Hanging On
r-rgIPIkCl4|3:19|Kaiser Chiefs - Never Miss a Beat
7SKe562BeXE|3:23|Kaiser Chiefs - Ruby
L_zrx93jIWs|3:51|Keane - Again and Again
YEu77kOXlxM|3:48|Keane - Pretend That You're Alone
yUbkex3qPXU|3:19|Klaxons - Atlantis to Interzone
lezoqO0d4g4|3:08|Klaxons - Gravity's Rainbow
HtELxQ2mkt8|5:02|Ocean Colour Scene - Up on the Downside
CBtk0rkchrk|3:00|Paul Weller - Come On / Let's Go
bcoXP0OfJo0|4:32|Pay Money to My Pain - The Answer is Not in the TV
SzBJQnD7TRM|4:03|Stereophonics - Dakota
d-S1o5OmMMo|3:12|Stereophonics - A Thousand Trees
gPDcwjJ8pLg|3:14|The All-American Rejects - Dirty Little Secret
AybGKskqF-I|3:28|The Chemical Brothers - Galaxy Force
cHtoBqmRYfA|4:11|The Chemical Brothers - Midnight Madness
YC8FET-EGVM|3:25|The Courteeners - Not Nineteen Forever`,
  p05: `SKztIRY_Xp0|3:01|Apples - Theo
tBJeV9oJ8t8|6:37|Azymuth - Roda Piao
2DcMBxiW8Uw|3:35|Babasonicos - Microdancing
-9cJfp8LQJA|4:11|Balkan Beat Box - Marcha de la Vida
C56aBZYsxko|10:57|Beethoven - Ode to Joy
KniRILXez9A|3:18|Black Blood - A.I.E. A MWANA
KPEXxu6fGkA|3:07|Coldrain - Die Tomorrow
IsxNUl1IHnE|3:29|Crystal Castles - Celestica
ZXVucdrupN8|4:44|Data - Aerius Light
zZuNl2M6Y_o|3:36|Democustico - Pêra
7iMJAQiMEi4|3:25|Destine - In Your Arms
FWUluByxDEk|7:00|Elite Force - The Law of Life
4F-CpE73o2M|3:56|Fever Ray - When I Grow Up
OqvHWUZZdP0|2:29|Grieg - In the Hall of the Mountain King
6HWEF83pwZY|3:49|Jabberloop x Soft Lipa - Dental Driller
zI9C9j0QgU4|3:40|Keane ft. K'Naan - Stop for a Minute
sXBz9SpC_HU|11:52|Konono N°1 - Wumbanzanga
EkjoCMvc-lI|3:06|Nina Zilli - 50mila
SKopYX3duwA|2:44|Nina Zilli - L'Inferno
9U-Ul5qnLeQ|4:47|Passion Pit - The Reeling
lOL4fDlkz0A|3:06|Phoenix - Armistice
s0bOA4q1h40|4:08|Shihad - Sleepeater
jxKjOOR9sPU|3:55|The Temper Trap - Sweet Disposition
Pib8eYDSFEI|3:22|The xx - Crystalized (Rory Phillips Remix)
1e0u11rgd9Q|2:37|Vampire Weekend - Cousins
1LzBXe9--oM|2:23|Verdi - Requiem - Dies Irae
Jx1H0Kvzu-Y|3:41|Whitley - Head, First, Down`,
  p06: `eyoFN0Z0ChQ|2:58|Alex Malheiros & Banda Utopia - The Wave (IG Culture Original Twist)
0Wwr3dWfTes|3:54|Casiokids - Dresinen
DqrYtmHp57M|3:02|Cold Cave - Life Magazine
cqwa1qWvh54|4:41|Foals - This Orient (Starkey Remix)
QeCf1ERJQ9U|3:57|Goose - Black Gloves (The Bloody Beetroots Remix)
SJYZatzB6l8|5:19|Jupiter - Vox Populi
DPkYGDS0GZw|24:15|Ludwig van Beethoven - Symphony No.9 'Choral' - IV.
k_jOkWf1lRg|3:14|Sub Focus - Rock It
1hDDECads8A|5:22|The Chemical Brothers - Swoon (Boys Noize Summer Mix)`,
  p07: `Fos2z4II2oc|4:20|Brad Oberhofer - Gold
u_ESrTCCsoo|3:42|El Negro 5 Estrellas - Suename el Timbal
cxmMD5OvYRQ|3:13|Imagine Dragons - On Top of the World
zKRb3Fgh9Dc|3:55|Lee Adams, Charles Strouse - A Healty, Normal, American Boy
hcm55lU9knw|2:46|Michel Teló - Ai Se Eu Te Pego
R8kHa2Cd5Fs|3:52|Rednek - They Call Me (Radio Mix)
qH4ryqWze6U|4:18|Savoir Adore - Dreamers
6DCNWakHkSM|4:28|Teeth - See Spaces
iYOdAC39axo|3:06|Vakeró - Tu Pai`,
  p08: `dLB56lFYlBI|4:02|Dario G - Carnaval De Paris
-zv-O3O9FdI|3:41|El Bicho, Ojos de Brujo, Josemi Cardona, Amparanoia & Huecco - Guajira Guantanamera
wvfz23jZz6c|7:36|Gustav Holst - The Planets: Jupiter - the Bringer of Jollity
cWc7vYjgnTs|3:16|Giacomo Puccini - Nessun Dorma from Turandot
F2y0adkMOY0|4:15|Giuseppe Verdi - Aida: Grand March
1LzBXe9--oM|2:23|Giuseppe Verdi - Dies Irae`,
  p09: `IcrbM1l_BoI|4:33|Avicii ft. Aloe Blacc - Wake Me Up
wutzv7JjX7k|3:14|American Authors - Best Day of My Life
F90Cw4l-8NY|3:53|Bastille - Pompeii
JwlgC-jSPTk|3:18|Bombay Bicycle Club - Luna
D-Kl124MBAg|23:35|Ludwig van Beethoven, Boston Symphony Orchestra - Symphony No. 9 in D Minor, Op. 125 (Choral)
EetawUz3I64|8:26|Frederic Chopin - Funeral March (3rd Movement)
AtKZKl7Bgu0|3:47|Calvin Harris feat. Ellie Goulding - I Need Your Love
1F6gAN6MOII|3:17|Cold War Kids - Miracle Mile
mWRsgZuwf_8|3:57|Imagine Dragons - Demons
DVPbR_r8XLU|3:34|Linkin Park - All for Nothing
A6qNM0FLSMk|3:09|Morning Parade - Shake the Cage
M8XmoroZ3zo|3:38|The Preatures - Is This How You Feel?
I9QGpHScGug|2:52|Wilkinson - Afterglow`,
  p10: `BgS5WxeRrsg|4:19|Asgeir - In Harmony
NeiqMuky3oo|3:41|Broken Bells - After the Disco
m-M1AtrxztU|4:29|Clean Bandit ft. Jess Glynne - Rather Be
OMHRzWguFjA|4:20|CTS - Love the Past, Play the Future
ESIC2RwHX1g|3:22|Dillon Francis & Sultan + Ned Shepard feat. The Chain Gang of 1974 - When We Were Young
Zeai3SnvzyI|23:37|Erich Leinsdorf - Symphony No. 9
Ep9ppY7u6Ug|3:28|Joywave - Somebody New
CGCnoVrgf9c|3:20|Madeon ft. Kyan - You're On
wAvr6h7QvJY|4:25|Passion Pit - Lifted Up
-tJYN-eG1zk|2:15|Queen - We Will Rock You
jhgVu2lsi_k|3:18|Royal Blood - Figure It Out
IyVPyKrx0Xo|3:30|Saint Motel - My Type
N8aM18_G76Q|4:34|St. Lucia - Elevate
wwD32wDO7l4|3:14|Vinyl Theatre - Shine On`,
  p11: `9emog93bOEc|2:49|Adil Paula - La Bamboula
iUh8X705Xrc|3:37|All Tvvins - Thank You
4JfoF-a7nDY|3:35|Big Data - Clean
H202k7KfZL0|4:05|Ellie Goulding - On My Mind
aZ5gkJDmZv4|3:50|Galantis - In My Head
G1k1vPIB50k|3:28|Hunter Hunted - Keep Together
mqiH0ZSkM9I|4:07|James Bay - Hold Back the River
hnzwoDoBb-g|3:37|JR JR - In the Middle
P_SlAzsXa7E|4:08|Miike Snow - Genghis Khan
ATuipUY9DxQ|4:00|Peking Duk ft. Nicole Millar - High
nntGTK2Fhb0|4:12|Skrillex and Diplo feat. Justin Bieber - Where Are U Now
Pw-0pbY9JeU|3:46|Twenty One Pilots - Ride
Z5wSb8UWig4|2:50|VANT - Parking Lot`,
  p12: `XvhwhvEtNxU|3:21|Bag Raiders feat Mayer Hawthorne - Beat Me to the Punch
gaL-G9zVxzk|3:16|Blondie - Long Time
UqyT8IEBkvY|3:47|Bruno Mars - 24K Magic
zKRb3Fgh9Dc|3:55|Charles Strouse, Lee Adams - A Healthy Normal American Boy
aatr_2MstrI|4:06|Clean Bandit ft. Zara Larsson - Symphony
gk9iZItvtcA|2:48|Findlay - Off & On
OV5_LQArLa0|2:49|Gerry & The Pacemakers - You'll Never Walk Alone
3zUUtf7gOe8|3:57|Ivan Doroschuk - Pop Goes the World
USsewgYaTqU|4:12|Jacques Morali, Henri Belolo, Edward V. Willis - Go West
NmCFY1oYDeM|4:15|John Legend - Love Me Now
AQ4MQ_uhBSs|3:25|Jonas Blue ft. RAYE - By Your Side
LpMHjzkO35M|2:19|Karl-Heinz Bandosz - Heja BVB
D7ab595h0AU|3:43|Linkin Park - Battle Symphony
_Vm61VmtpBU|3:28|Mallory Knox - Giving It Up
FM7MFYoylVs|4:08|The Chainsmokers and Coldplay - Something Just Like This
TPvshX0tGgI|3:37|The Unlikely Candidates - Your Love Could Start a War`,
  p13: `hFRiNWD1aqY|2:30|Alizzz - Flex
iloGX6r_2Ac|4:37|AWOLNATION - Passion
cDWQLr7YmOI|2:06|Boy Azooga - Loner Boogie
-0IqiSKZoSI|2:41|Clap! Clap! - Ar-Raqis
5Ic7fDy1U40|3:42|Clément Bazin - Roméo
JDUpbzl30us|4:22|Demob Happy - Dead Dreamers
myQVv2sBGA0|1:59|FEMME - Dum Dum
g9C4-EHIlog|5:02|George FitzGerald - Two Moons Under
ePi5BLJogyA|3:38|Kelela - LMK
_hzkpnyemvE|3:50|Kíruma - How Did We Get Here
Pfq_SJiw5ms|3:27|Jay Prince - Father, Father
JTDG6ogsQf4|2:16|NVDES - Ou La La La (All Eyes on Us)
OCUgBOPsU6s|3:34|Sampa the Great - I Am Me
YEQAO_POenw|4:04|Suzi Island - Show Me the Way
w_Av9oYYa-I|4:32|The Amazons - Black Magic
evwkrcL8P6g|3:22|The Go! Team - Mayday
aqXW57WM9TA|3:17|X Ambassadors, Jamie N Commons - Jungle
qp_ttk_nKoI|3:13|Zak Abel - Still Want UUU
XJQRs9zsBnQ|2:46|Anna of the North - Fire
b80H91U8tAI|3:40|Saba ft. Daoud - Where Ideas Sing
w3xcybdis1k|4:27|The Killers - The Man`,
  p14: `0ZLVSJ6rJJ0|1:17|Biig Piig ft. Mac Wetha - Dinners Gettin' Cold
xC2sHHQ2FW0|2:31|Blimes & Redinho - Snake Skin Boots
Ja_h2MAyuoI|3:19|Branko & PEDRO - MPTS
TUnBzVU8SeE|4:32|The Brian Jonestown Massacre - Forgotten Graves
1vgRLodSd6Q|2:56|Broncho - Boys Got to Go
klthhD2nsfA|3:31|Buzzard Buzzard Buzzard - Double Denim Hop
KrKVB95Zk4o|2:40|CLiQ ft. Ms Banks & Alika - Anything I Do
AjuUhPjyoss|3:33|Dirty Nice ft. Desta French - Luvin U
MWzLUldKZEQ|2:39|Dylan Cartlidge - Higher
D4dtT-Pvrkk|3:16|Empress Of - When I'm With Him
9sNHoNCroJ0|3:34|Gengahr - Heavenly Maybe
vFnnxmb7Z9g|3:43|Georgia - Started Out
ihcf8-pXUp8|3:44|Johnny Marr - Armatopia
IwJU6fmGsc0|2:42|Jordan Rakei - Say Something
oPX1Mx5xIB8|2:20|Leo Justi + Empara Mi - Bounce
0VJHESil60g|4:03|Low Island - In Person
fsxf541UI-8|3:37|Nilüfer Yanya - In Your Head
9pewGVdnjV8|3:17|Obongjayar - Frens
eZXS8Jpkiac|2:45|Parquet Courts - Wide Awake
6XYutdkMjno|2:32|Party Favor feat. Bipolar Sunshine - Circle Up
AhPxMSIzt9o|4:49|Pumarosa - Heaven
BSPCwQWwCtQ|6:17|Ross from Friends - The Revolution
h4mewwymxbI|3:07|Sharon Van Etten - Comeback Kid
JRxUwwLEW1Q|3:41|Te'Amir - Afrika
VHw7zap8BME|2:51|Tasha the Amazon - Intercontinental`,
  p15: `uT4v4L3gIl0|2:58|BANANAGUN - Do Yeah
tm6x0q2INSs|3:05|Benny Sings - Not Enough
GWjVgtS5s8I|3:29|Bibio - Old Graffiti
1OijD72t4XY|5:08|The Big Moon - Your Light
nlk5GfvDbzY|3:39|Bombay Bicycle Club - Eat, Sleep, Wake (Nothing But You)
hCkTyEsCNL4|3:52|Charlotte Adigéry - High Lights
V0kzgU0eQTk|5:30|Darkstar - Wolf
fS1Zo6001ZI|2:27|Epp - Boss
GgF2bSwauf4|3:36|Flamingods - Olympia
Ig9NmFMugsk|4:31|Here Lies Man - Clad in Silver
Psp9QP8oFyM|3:33|Jaakko Eino Kalevi - I Am Looking Forward
WbUe1DnpADo|2:43|The Japanese House - You Seemed So Happy
YHz0KYb7wV8|4:48|Jessie Ware - Mirage (Don't Stop)
XgLO4OKr-54|3:23|Joy Crookes - Hurts
Wlf2M56Qbcc|3:48|Låpsley - Womxn
1pI9kVTynX0|3:30|Little Dragon - Rush
eiKfZwMUJXY|3:49|The Magic Gang - Think
VGuQs-6rmZQ|4:36|O'Flynn - Sunspear
qQ8BIzk9JVM|4:50|OTHERLiiNE - Chimes
3aTpjiBT3p8|3:17|PONGO - Quem Manda No Mic
BJDMSctOnQY|2:31|Sudan Archives - Glorious
EROTAyfoHMo|5:17|Ultraista - Water in My Veins
WffATcSKUQE|2:46|White Denim - Shanalala
bcar1hUxwmc|3:24|Winston Surfshirt - Smile
X_7Vpi48nok|3:49|Working Men's Club - Golden`,
  p16: `2-aCZ2XYDoc|2:51|Butcher Brown - 1992
otPB54Wxf5c|3:16|Dayglow - Close to You
TiexnNnX3E8|3:18|Ella Eyre - New Me
tcrXqXoaxV4|3:34|Emma-Jean Thackray - Movementt
oIruUTeetwA|2:58|Emotional Oranges ft. Chiiild - Bonafide
QwQzFllf6Hc|3:23|Franc Moody - Dream in Colour
QZFucosnSBY|3:11|Franky Wah - Come Together
yC_2tlsnpMw|3:31|Future Islands - For Sure
kqot8uyJ3LI|4:06|Grouplove - Deleter
P5J8Nc6eXKc|3:26|Hearty Har - Can't Keep Waiting
ccE_4D4cZIg|2:18|Jacob Banks - Parade
3YHVC1DcHmo|3:43|Jon Batiste - FREEDOM
_dKUpYlJdAk|2:42|Keys N Krates - Double Dutch
oc50wHexbwg|5:44|Khruangbin - Time (You and I)
6yv2Nuqqsss|3:07|Kiko Bun - My Thing
_gRLaGRA1gQ|2:37|lau.ra - Body Go
dpp06DHo4n0|4:00|Machinedrum ft. Mono/Poly & Tanerellé - Star (Shelley FKA DRAM Remix)
fReBarq6sLs|2:50|Mr Jukes ft. Barney Artist - Blowin Steam (Open Up Your Mind)
Y-GX9bpT3MI|3:34|NAO ft. Adekunle Gold - Antidote
dNQZCGEbyds|3:07|Raf Rundell ft. Terri Walker - Always Fly
_eEe2P6LOU8|2:56|Remi Wolf - Down the Line
uv5i5yg-zNc|3:04|Rina Sawayama - Comme Des Garçons (Like the Boys)
7HeJUzPvZtE|2:23|Robert Glasper ft. H.E.R. and Meshell Ndegeocello - Better Than I Imagined (DJ Tunez Remix)
E7lr7pU9fYA|4:06|Sigrid - Mirror
EO5dUydK2vU|4:01|Tom Misch & Yussef Dayes - Last 100`,
  p17: `roRsOfySKzM|3:26|Alfie Templeman - 3D Feelings
_7-r0KON9GI|3:32|alt-J - Hard Drive Gold
h2-RZSVHNVQ|4:15|Belle and Sebastian - Unnecessary Drama
yznRcWl15VI|5:13|Bonobo - Closer
CPgdfLUn4Bs|3:46|Congee - Be Alright
euRULwGb44E|3:19|Eels - Good Night on Earth
B2nZ_e0_jHc|4:32|Hatchie - The Rhythm
dBuOJF_rX40|3:36|Horsegirl - Anti-glory
2ZfcZEIo6Bw|3:27|Japanese Breakfast - Be Sweet
Vu_dLDFa-mA|3:20|Joy Anonymous - JOY (You Got to Learn)
GagBLLdXxes|3:15|Kae Tempest ft. Kevin Abstract - More Pressure
q2-U9VJr2Iw|3:37|Leftfield - Pulse
jlYmW_sgEMo|3:45|Liam Gallagher - Everything’s Electric
bu-f1mEGXWI|3:53|Lost Girl - Listen
TlhIk7iPU9o|4:09|Magdalena Bay - Secrets (Your Fire)
DYZCXoPIH40|3:34|MØ - New Moon
wZXBit4J598|4:06|Model Man - Clarity
03oSIavvl2Q|3:16|Nia Archives - Luv Like
oMR4v3YBU5Y|6:10|Nubiyan Twist feat K.O.G. - If I Know
yTgp_9lnQyo|2:37|Poppy Ajudha - HOLIDAY FROM REALITY
Kkf4BIxZkuo|2:46|Priya Ragu - Illuminous
vDUkFJM0hjo|4:00|Samm Henshaw - Chicken Wings
3ukO2pW9c0o|3:15|Spoon - Wild
bihZ8J35BHM|2:44|Σtella - Another Nation`,
  p18: `vt2buHEdWd4|3:04|Branko - 000
yhNhrjJGwVY|2:17|Chlothegod - Camille
mqKxGzy2km4|3:46|Devon Gilfillian - Imma Let My Body Move
2zcM9ziaNOg|4:05|DMA’s - How Many Dreams?
Om0QQ1fZL-8|3:53|Eli Smart - Cry At The Comedy
Ne4Be8DK8kY|3:23|Elsy Wameyo - River Nile
M6QKZJeK-5w|3:52|Everything But The Girl - Nothing Left To Lose
KS3OqvkKnTg|2:20|Flying Lotus - You Don’t Know (feat. Devin Tracy)
CSb5jJhbolI|4:24|Gaz Coombes - Long Live The Strange
fZDyj-Ud2fU|3:12|Guvna B - Replay
Dse4BZCxHHk|4:03|INJI - THE ONE
cUdMeZCSbQY|3:07|Jessica Winter - Clutter (feat. Lynks)
N6x0w-aqnVQ|3:37|Khazali - High Hopes
7Qb6Te4zH-I|3:41|Marlowe - My People
DF6JhvbSMxs|2:43|Milky Chance - Synchronize
monJkVSJUQ0|3:49|Overmono - Is U
v5WdbMj4-BQ|3:36|Petite Noir - Finding Paradise
c37AGelHBeI|3:27|Rachel Chinouriri - I’m Not Perfect (But I’m Trying)
Ysf6UULedRk|4:07|Rahill - Fables (feat. Beck)
3aFF09jjZwk|3:55|Romy & Fred again.. - Strong
nY908VTBPos|3:46|Sam Ryder - Somebody
ULLsuL0y-Fk|4:24|Shame - Fingers Of Steel
mHi2m9Yfxzg|5:00|TSHA - Water (ft Oumou Sangaré)
FtGtQMcLRho|2:58|Yaeji - Done (Let’s Get It)`,
  p19: `zo68Mwyknyc|3:03|30 Seconds to Mars - Stuck
uFgFSaKNYnY|2:29|Butcher Brown ft. Jay Prince - MOVE (RIDE)
7kEaeuuzMHQ|2:26|Crystal Fighters - Manifest
pqU4g5iJk2Y|4:15|The Chemical Brothers ft. Halo Maud - Live Again
_uBmQTYrKFM|2:32|Dai Burger - Dai Dreamin'
aTXHYhG4Bzg|2:59|Elyanna - MAMA EH
VZ0fwC2P2nw|3:20|Feiertag ft. Pete Josef - Give a Little
kvsfXeIZMtA|3:53|The Hives - Countdown to Shutdown
92Ke-C-JcE0|3:21|ITZY - Escalator
8HC4maVOv0U|4:44|Jamie xx - It's So Good
UNo0TG9LwwI|3:47|Jung Kook - Standing Next to You
BZqMYcgR8tg|3:29|Jungle - Dominoes
UL8mbi2Gblc|2:54|JW Francis - Orbit
bt-I0zzi-CA|2:44|KAWALA - American Adrenaline
kSiITPfDrzg|3:05|Leo Justi & MariaDennis - We on the Loose
gZJ7mgFOmZ4|2:04|Louis Culture - CITY
AigYpwjnXzA|5:16|LP Giobbi & hermixalot - How Deep Is Your Love
ucqN9PE-QbI|2:25|Nohemy - VELOCIDAD
IKt1sWmeg40|3:34|Nubiyan Twist ft. Nile Rodgers - Lights Out
bq0XUrtddWU|4:19|Plano - Vámonos
QxzjOapTEEs|2:34|Royal Cinema - Anything I Want
jEHTyv44TE8|2:49|The Snuts - Dreams
obEGuw46CU4|2:24|SOFI TUKKER, Mari Merenda & Sophia Ardessore - Veneno
wyKccbQm1f0|2:41|Spyro - Who Is Your Guy?
1JltlSJH5bY|3:24|Tems - Me & U`,
  p20: `b50JIZVRTM8|3:24|Balming Tiger - Wash Away
XHdRcFul8i0|3:47|Charlie Bereal ft. JMo and the Greats - Energy
PrSr9DhLkMA|2:18|Childish Gambino - Real Love
_7DMFNoj8zE|3:35|ChopLife SoundSystem, Jessi Selm, Mr Eazi & Les Teriba - Never Walk Alone
YN5uk3jyJUo|3:29|Circa Waves - We Made It
d0gQY32Su0c|3:04|Franz Ferdinand - Build It Up
iXn3hrQ45ys|3:54|Jayda G - Feeling Alive
umNXl-LiZuI|2:24|Jordyn - I Wanna Dance
Tzyn5z8Tp84|3:14|Miraa May - No Bad Energy
AfFt-fc9GjY|3:26|Nao - Wildflowers
MA_B8RU9BsQ|3:29|NCT 127 - Walk
m3pAX_DNrbo|2:55|NOISY - GREEN LIGHT
M601cW8KAqY|3:38|The Offspring - Make It All Right
9PwEcNf54hM|3:47|Oscar Jerome - The Potato
SokNlKRH8sE|2:42|PONGO - Celebrate
IkXWvqNgJM8|2:27|Prinz - Proud
ZhwreHt9w_4|3:06|Richard Carter & The Imports - Magic
78lNnCitcBM|2:57|RIIZE - Boom Boom Bass
5cXCUp6j5M8|5:11|Sam Fender - People Watching
nkRyAVQdqAA|2:35|Sean Paul & INNA - Let It Talk to Me
ZEuk6oJw70Q|2:49|Serhat Durmus - Nightfall
-0yXKHq-5dU|4:28|Seun Kuti & Egypt 80 ft. Damian Marley - Dey (Gaudi & Don Letts Remix)
SDWObVaJ1Jg|3:22|Shelhiel - Colours
Y1rbjo036Ck|3:28|Tom Misch - Invincible
4EVczw6lhYI|2:05|Wallows - Anytime, Always`,
  p21: `IjtDozgr7mo|2:42|Adekunle Gold - Many People
16xjvUI_XzI|1:38|Alleh & Yorghaki - LA FORMULA
BGxBY7atiY8|2:58|Arlo Parks - 2SIDED
oiY-NlAeQYc|2:12|ASHI - Jibouli
-SyHhgrny0E|3:58|Buhos, Albert Kick & Mon DJ - Volcans (Club Mix)
qeZEFYkAYKY|2:45|CxM - Fiesta
tCqMFvL6y0U|3:37|Danny Brown - Lift You Up
Lgy4a0tXz7M|2:56|Foo Fighters - Your Favorite Toy
hZWjRffNyeI|3:40|Finn Wolfhard - Objection!
U8A9wfSgmhw|2:57|Good Neighbours - Walk Walk Walk
dVcLIHLod_o|3:50|Hayley Williams - Showbiz
GBFx2JpiiBI|3:20|Jordan Rakei & Tom McFarland - Easy To Love
aOOKTQqrEDg|3:10|Joy Anonymous, Ezra Collective & Stush - JOY (This One)
3_l-UI4prVY|3:00|KiiiKiii - 404 (New Era)
VLzf5v-mFCs|3:15|Lola Amour feat. RIIKI REID - One Day Away
2nQRghXvovA|2:49|Louis Tomlinson - Palaces
lpNr3akwajI|2:58|Luci Gang - raincoat
PgepkSk8tmI|4:12|Mura Masa - JUMP
_NEM7EnH-1E|3:53|Paul Spencer, Stephen Spencer & Scott Rosser - Carnaval De Paris
PwKD9-0xDgY|3:47|Pur Harmony - Go West (Olé, jetzt kommt der BvB)
j9PzLngDN84|3:02|Rachel Chinouriri - 23:42
vitil9qMN6A|3:39|Robyn - Dopamine
0UPDBODtxzw|3:31|Tame Impala & JENNIE - Dracula (JENNIE Remix)
3xIjUGJ1dW8|2:53|The Cribs - Never the Same
ifjLHfXEdfk|4:43|The F16s - Mt. Whateverest
VaarZIwAIj4|2:28|Young Franco & Charlotte Plank - Peaches
SyLoIrE8JAs|3:04|Young Jonn & Rema - Lalala`
};
const ABOUT = {"p01": {"y": "October 25, 2002 (EU); April 25, 2002 (JP)", "p": "PlayStation, PlayStation 2", "c": [], "n": ["Master League with fictional player names"], "m": "Queen's \"We Will Rock You\" opens the game"}, "p02": {"y": "October 21, 2005 (EU); August 4, 2005 (JP)", "p": "PC, PlayStation 2, Xbox, PSP", "c": ["John Terry", "Thierry Henry"], "n": ["Online play on PlayStation 2"], "m": ""}, "p03": {"y": "October 26, 2007 (EU)", "p": "PC, PlayStation 2, PlayStation 3, Xbox 360, PSP, Nintendo DS, Wii", "c": ["Cristiano Ronaldo"], "n": ["Teamvision adaptive AI", "First PES on PS3 and Xbox 360"], "m": ""}, "p04": {"y": "October 23, 2009", "p": "PC, PlayStation 2, PlayStation 3, Xbox 360, Wii, PSP, iOS", "c": ["Lionel Messi", "Fernando Torres"], "n": ["360-degree dribbling", "UEFA Europa League licensed"], "m": ""}, "p05": {"y": "October 8, 2010 (EU)", "p": "PC, PlayStation 2, PlayStation 3, Xbox 360, Wii, PSP, 3DS", "c": ["Lionel Messi"], "n": ["Copa Libertadores licensed for the first time", "Manual passing"], "m": ""}, "p06": {"y": "September 27, 2011 (NA)", "p": "PC, PlayStation 2, PlayStation 3, Xbox 360, Wii, PSP, 3DS", "c": ["Cristiano Ronaldo"], "n": ["Off-the-ball control", "Active AI"], "m": ""}, "p07": {"y": "September 20, 2012 (AU)", "p": "PC, PlayStation 2, PlayStation 3, Xbox 360, Wii, PSP, 3DS", "c": ["Cristiano Ronaldo"], "n": ["Full Control passing and shooting", "Player ID star traits"], "m": ""}, "p08": {"y": "September 20, 2013 (EU)", "p": "PC, PlayStation 2, PlayStation 3, Xbox 360, PSP, 3DS", "c": [], "n": ["First PES on the Fox Engine"], "m": ""}, "p09": {"y": "November 11, 2014 (NA)", "p": "PC, PlayStation 3, Xbox 360, PlayStation 4, Xbox One", "c": ["Mario Götze"], "n": ["First PES on PS4 and Xbox One", "myClub mode"], "m": ""}, "p10": {"y": "September 15, 2015 (NA)", "p": "PC, PlayStation 3, Xbox 360, PlayStation 4, Xbox One", "c": ["Neymar"], "n": ["20th anniversary of the series", "Peter Drury on commentary"], "m": ""}, "p11": {"y": "September 13, 2016 (NA)", "p": "PC, PlayStation 3, Xbox 360, PlayStation 4, Xbox One", "c": [], "n": ["FC Barcelona partnership with Camp Nou", "Real Touch ball control"], "m": ""}, "p12": {"y": "September 12, 2017 (NA)", "p": "PC, PlayStation 3, Xbox 360, PlayStation 4, Xbox One", "c": [], "n": ["Last PES with UEFA Champions League licences", "Random Selection Match mode"], "m": ""}, "p13": {"y": "August 28, 2018 (NA)", "p": "PC, PlayStation 4, Xbox One", "c": [], "n": ["Visible fatigue", "New licensed leagues from Scotland, Russia and more"], "m": ""}, "p14": {"y": "September 10, 2019", "p": "PC, PlayStation 4, Xbox One", "c": ["Lionel Messi"], "n": ["Renamed eFootball PES", "Matchday mode", "UEFA Euro 2020 licence"], "m": ""}, "p15": {"y": "September 15, 2020", "p": "PC, PlayStation 4, Xbox One", "c": ["Lionel Messi"], "n": ["Season update of PES 2020", "25th anniversary edition", "Exclusive Roma partnership"], "m": ""}, "p16": {"y": "September 30, 2021", "p": "PC, PlayStation 4, PlayStation 5, Xbox One, Xbox Series X|S, iOS, Android", "c": ["Lionel Messi"], "n": ["Renamed eFootball and made free-to-play", "Unreal Engine replaces Fox Engine"], "m": ""}, "p17": {"y": "August 25, 2022", "p": "PC, PlayStation 4, PlayStation 5, Xbox One, Xbox Series X|S, iOS, Android", "c": [], "n": ["Season update of eFootball", "Dream Team mode"], "m": ""}, "p18": {"y": "September 7, 2023", "p": "PC, PlayStation 4, PlayStation 5, Xbox One, Xbox Series X|S, iOS, Android", "c": [], "n": ["Season update of eFootball"], "m": ""}, "p19": {"y": "September 12, 2024", "p": "PC, PlayStation 4, PlayStation 5, Xbox One, Xbox Series X|S, iOS, Android", "c": [], "n": ["Season update of eFootball"], "m": ""}, "p20": {"y": "August 14, 2025", "p": "PC, PlayStation 4, PlayStation 5, Xbox One, Xbox Series X|S, iOS, Android", "c": [], "n": ["Season update of eFootball"], "m": ""}, "p21": {"y": "August 13, 2026", "p": "PC, PlayStation 4, PlayStation 5, Xbox One, Xbox Series X|S, iOS, Android", "c": [], "n": ["Season update of eFootball"], "m": ""}};
