/* Station song lists rebuilt from the official soundtracks, one upload per song.
   Loaded after data.js and before app.js; anything here replaces that station's old source. */
const TRACK_UPDATES = {
  f11: `yjepy5ZJRnY|3:15|Adrian Lux - Can't Sleep
yiQ7S38nKog|3:34|Ana Tijoux - 1977
VxPPbPYMPn8|5:16|Caribou - Odessa
S221cOISTxg|2:52|Charlotte Gainsbourg - Trick Pony
AZGR3UC2LnE|3:36|ChocQuibTown - El Bombo
vkbpfPmqqbw|4:36|Chromeo - Don't Turn the Lights On
190Xa4PCjQE|3:46|Dan Black - Wonder
_nCFw9rAUgs|3:46|Dapuntobeat - :O
FL6YBmrq6Yg|2:03|Dum Dum Girls - It Only Takes One Night
hV_SkAfVBsE|3:28|Ebony Bones - W.A.R.R.I.O.R.
7GdsftXc0yU|3:21|Gorillaz - Rhinestone Eyes
WnIN80S29Lk|4:07|Groove Armada - Paper Romance
vZmGHRulOZY|3:20|Howl - Controller
TZZNKSVUbfw|5:19|Jónsi - Around Us
qtuJO7ggbXM|3:38|Jump Jump Dance Dance - White Picket Fences
IqqBd7XOhvw|3:36|Ladytron - Ace of Hz
0d4Xex1Ivuw|5:53|LCD Soundsystem - I Can Change
CpfRXSHb-6Y|4:40|Linkin Park - Blackout
BbhFXDtOtz8|3:30|Locnville - Sun in My Pocket
GDTrg3viaTM|3:31|Malachai - Snowflake
eCvV346r50E|2:48|Maluca - El Tigeraso
fi904pYLkJM|3:50|Mark Ronson feat. Simon Le Bon & Wiley - Record Collection
18erFArxeN0|5:23|Massive Attack - Splitting the Atom
QvSMp7T2Kes|4:24|MGMT - Flash Delirium
0rQWhmLL0co|2:36|Ram Di Dam - Flashbacks
3FV2ILnnTa0|3:50|Scissor Sisters - Fire with Fire
kH0c71-PMiY|3:32|The Black Keys - Tighten Up
UhGx2nXZHkQ|3:36|The Pinker Tones - Sampleame
Bo8Gg6dGIIQ|3:45|Tulipa Ruiz - Efêmera
mYf5nQad-So|2:49|Two Door Cinema Club - I Can Talk
QmjvnU4VKaA|2:16|We Are Scientists - Rules Don't Stop
IX_RD7DT-8k|5:21|Yeasayer - O.N.E.
Q12rQZ04D1o|3:17|Zemaria - The Space Ahead`,
  f12: `pk5kZ5_NYIw|3:29|Alex Metric & Steve Angello feat. Ian Brown - Open Your Eyes
GIqJb5QhXRA|3:15|All Mankind - Break The Spell
314EbUl3THE|4:56|Tittsworth & Alvin Risk feat. Maluca - La Campana
Uj5IWMB_Md8|3:04|Architecture In Helsinki - Escapee
OPiDMM6YwFA|4:30|Chase & Status - No Problem
xqw6u1cSZB8|3:49|Digitalism - Circles
32udqal_lyQ|3:47|Crystal Castles feat. Robert Smith - Not In Love
8hwCsdp4GtI|3:35|Cut Copy - Where I'm Going
lk20zaKMmiA|3:52|DJ Raff - Latino & Proud
lJ8DfrxMMok|3:33|Empresarios - Sabor Tropical
p-dvz3nLRl8|5:21|El Guincho - Bombay (Fresh Touch Dub Mix)
pj5QMSGtRvY|4:00|Foster The People - Call It What You Want
Mx1H5IP8_g8|3:41|Givers - Up Up Up
_DcEcA37eoE|5:17|Glasvegas - The World Is Yours
JLlQ5YunTD0|3:27|Graffiti6 - Stare Into The Sun
38OShWVtztM|4:33|Grouplove - Colours (Captain Cuts Remix)
QPoFkgCheN8|3:36|CSS feat. Bobby Gillespie - Hits Me Like A Rock
Bw05UX4ZnB0|4:16|Kasabian - Switchblade Smiles
5LWoOmNP-hc|3:26|La Vida Bohème - El Buen Salvaje
lgjAbu5PLpQ|3:26|Little Dragon - Nightlight
Y7-xy8p6So8|3:49|Bloco Bleque feat. Gabriel O Pensador - Só Tem Jogador
9fEjtYC-ZFs|3:27|Macaco - Una Sola Voz
FzOrzJ1dNQk|3:33|Marteria feat. Yasha - Verstrahlt
jeZpTVmr64I|7:32|Monarchy - The Phoenix Alive (Kris Menace Remix)
Wn02p8k8VhY|3:09|Pint Shot Riot - Twisted Soul
mDYEzfXAnpY|3:46|Portugal. The Man - Got It All
PpEq_bcW-MQ|2:38|Rock Mafia - The Big Bang
V7t-hEcq7-g|3:30|Spank Rock - Energy
JJr6rvDoeh8|4:03|The Chain Gang of 1974 - Hold On
aBzoCVF0LGw|2:08|The Hives - Thousand Answers
1GQNpJm1hAA|5:23|The Japanese Popstars - Let Go
1s1AnEWV6F8|2:26|The Medics - City
UYsqsCAP92c|3:59|The Naked & Famous - Punching In A Dream
Xt_F4J4O-xo|3:30|The Strokes - Machu Picchu
UieEGtd7m-M|3:19|The Ting Tings - Hands
voTvpsLNk9A|1:24|The Vaccines - Wreckin' Bar (Ra Ra Ra)
uefb0DE4IGc|3:45|Thievery Corporation - Stargazer
dXLpXu9T7j0|3:47|TV on the Radio - Will Do
GEk3wPbyEEw|3:30|Tying Tiffany - Drownin'`,
  f13: `B06GWfX6zcM|3:16|Animal Kingdom - Get Away With It
qZ9epTg5R4k|5:42|Ashtar Command feat. Joshua Radin - Mark IV
ExdBRSiK1dg|2:50|Astro - Panda
cNvlxGqiETQ|3:01|Atlas Genius - If So
ATxbPQv2_Jc|2:57|Band of Horses - Feud
rmxrhgZOqGA|2:55|Bastille - Weight Of Living, Part 2
sg8rQS6tUP8|3:21|Bloc Party - We Are Not Good People
X9ak9zeSS2s|3:39|Cali - Outta My Mind
L52g7pOKdNs|3:46|Clement Marfo & The Frontline - Us Against The World
d9n7DMqbwgU|3:21|Crystal Fighters - Follow
QK1m__CqWAk|4:04|Django Django - Hail Bop
JybGwZoDhBk|4:19|Duologue - Get Out While You Can
7dkEPr94OTc|3:58|Elliphant feat. Adam Kanyama - TeKKno Scene
23m1_z9QpyQ|3:43|Featurecast feat. Pugs Atomz - Got That Fire (Oh La Ha)
gh-pGxZBQ1Y|3:19|Fitz and The Tantrums - Spark
Mp3hg44l3Bw|3:32|Flo Rida feat. Lil Wayne - Let It Roll, Part 2
N7bd6EOKLl8|5:09|Foreign Beggars & Bare Noize - See The Light
qCI1dP49gPI|3:24|Hadouken! - Bliss Out
cxmMD5OvYRQ|3:13|Imagine Dragons - On Top Of The World
KXPgD3i8I48|3:53|Jagwar Ma - What Love
saWajo22t2k|3:27|Jonathan Boulet - You're A Animal
uH2hP6c_rfg|3:36|Kasabian - Club Foot
5eDQdYIqhbE|4:39|Kimbra - Come Into My Head
25TOFwvVAUA|4:41|Kitten - G#
ts8Fe3CCjBc|2:50|Kraftklub - Eure Mädchen
lL1TbMAPbF0|3:46|Ladyhawke - Black White & Blue
j0h2u87JwyA|3:24|Madeon - Finale
NpwXDWRebVk|4:21|Matisyahu - Searchin'
7jiQ1QpNSkA|3:43|Metric - Speed The Collapse
r1cGThDe5CQ|3:39|Miike Snow - Paddling Out
6Bmg3h7RSM4|4:31|Passion Pit - I'll Be Alright
QJelsOHe6xk|4:16|deadmau5 feat. Gerard Way - Professional Griefers
S-Hk3b3Gyjg|5:42|Reptar - Sweet Sipping Soda
f2w6YwDxi0k|3:26|Reverend and the Makers - Shine The Light
DNnmOf2jRhk|4:07|Rock Mafia - Fly Or Die
hhK3HaviHMw|4:37|Royal Teeth - Wild
vTNewsQ5Rng|3:12|Santigold - Big Mouth
tBlreotoFKg|4:13|St. Lucia - September
BuvkgA9BDDw|4:43|Stepdad - Jungles
pl-Xf7WxrH0|3:48|The Chevin - Champion
zT0wAi-ithg|3:13|The Enemy - Saturday
2NN8p5qqs54|3:37|The Heavy - Don't Say Nothing
mPYBOBHe6Ts|3:48|The Presets - Ghosts
N67SV8JUifc|3:48|The Royal Concept - Goldrushed
YNXybY2DtwM|3:50|Two Door Cinema Club - Sleep Alone
98jijv5-xOg|3:15|Walk The Moon - Quesadilla
KjkU8d1UBKA|3:45|Wretch 32 - Blur
MKhu5Mth5qs|3:17|Young Empires - Rain Of Gold
6ECw5DTULQ8|4:18|Youngblood Hawke - We Come Running
0A2GaT_Ntt0|3:41|Zemaria - Past 2`,
  f14: `4bBj_oySx24|5:01|Guards - I Know It's You
Hy_xJRbTq2Q|3:27|American Authors - Hit It
9VrnQL2Udq8|3:06|Amplify Dot - Get Down
Q3EEaPj-5qs|3:17|Bloc Party - Ratchet
RurGIRLrI8k|3:35|CHVRCHES - We Sink
7xAtjGoZXHw|3:20|Crystal Fighters - Love Natural
JNLMbgW4JEM|2:58|Dan Croll - Compliment Your Soul
cqzhzMSuTzw|3:47|David Dallas - Runnin'
q6Zj-f54RnQ|3:08|De Staat - Down Town
5TUIciKQzxI|4:10|Disclosure - F for You
IPKAwJKGSDc|3:34|Empire of the Sun - Alive
2AukrdlZKN8|5:23|Foals - My Number (Trophy Wife Remix)
NdB296pKdPI|5:31|Grouplove - I'm With You
tJJrJveoD1c|4:10|Robert DeLong - Here
INVhIl7olXk|3:55|Illya Kuryaki and the Valderramas - Funky Futurista
YkZ0rQAwPdo|3:09|Jamie N Commons - Marathon
CfihYWRWRTQ|3:56|John Newman - Love Me Again
EcexXRHd1cs|3:24|Los Rakas - Hot
HRGIYenhcO8|3:02|Marcelo D2 - Você Diz que o Amor Não Dói
zj5RKp0inTw|3:25|Miles Kane - Don't Forget Who You Are
qRW-h6v84jY|5:23|Nine Inch Nails - Copy of A
QEaAZFvuLWw|3:34|OK Kid - Am Ende
3eJqKmftCzw|3:47|Oliver - Mechanical
-QPAEMb8p9Y|4:01|Olympic Ayres - Magic
HEZiaz6f9BI|4:11|Portugal. The Man - Purple, Yellow, Red and Blue
MyNsqpGpmI4|3:23|Rock Mafia feat. Wyclef Jean & David Correy - I Am
vMHZdfRWF94|3:38|Smallpools - Dreaming
sSS1IO6Nc3Y|3:27|The 1975 - The City
4PjeRi1y6Zg|3:03|The Chain Gang of 1974 - Miko
2N39tod2tGc|4:34|The Colourist - Little Games (St. Lucia Remix)
nMSWS0B_9Tw|4:33|The Naked and Famous - Hearts Like Ours
3x16JAkiPSA|3:15|The Royal Concept - On Our Way
f5KLYx9jsBA|3:22|Vampire Weekend - Worship You
SdJ7HV8PcvA|4:15|Wretch 32 - 24 Hours
VxldtR106Sg|3:24|You Me at Six - Lived A Lie
FuahvDMrz_o|4:56|Chinza Dopeness - T.U.B.E.
hU3soPwOLDI|3:10|Karol Conka - Boa Noite
CHcRBousY28|3:06|Ki:Theory - Kitty Hawk`,
  f15: `v-Wo60o7Ig4|3:38|A-Trak feat. Andrew Wyatt - Push
XmIgg9De9hY|2:56|Avicii - The Nights
51nafDR-CcY|3:44|Bang La Decks feat. Dominique Young Unique - Utopia
tNnlYyByWQQ|2:49|Broods - L.A.F.
Va75GaPv5jY|4:05|Catfish and the Bottlemen - Cocoon
v6SteqOxR9Q|3:46|ChocQuibTown - Uh La La
uvbu4QsCcX8|2:52|Death From Above 1979 - Crystal Ball
nDUw3OQCTpg|3:13|FMLYBND - Come Alive
oL-WKt9lHKA|4:34|Dirty South feat. SomeKindaWonderful - Tunnel Vision
9apQw4jlbgk|2:55|Elliphant feat. Bunji Garlin & Diplo - All Or Nothing
66-HoaYIZ2U|3:36|Elliphant feat. Doja Cat - Purple Light
ESYs8QxG6ao|2:31|Emicida feat. Rael - Levanta e Anda
dcxu1LSm51w|4:32|Foster The People - Are You What You Want To Be?
foyPi-4RpW4|3:10|Jacob Banks - Move With You
5SanbxtzArs|3:52|Joywave feat. KOPPS - Tongues
xkujEpoOjJ8|3:00|Jungle - Busy Earnin'
ufGGircduW8|4:47|Kasabian - stevie
OEY9uCyQT7Y|3:21|Kinski Gallo - Cumbia Del Corazón
TW9uj83Vq-0|3:41|Kwabs - Walk
y1I0eW99X4Y|4:30|Lowell - Palm Trees
ng4291cptOk|3:21|Madeon - Imperium
Wp_S_8VG96Q|3:39|Magic Man - Tonight
qlGQoxzdwP4|3:50|Milky Chance - Down By The River
KGudV5Ito6U|5:03|MPB4 - Agiboré (Marky's Ye-Mele Refix)
jXDiZRCofqY|6:07|Nico & Vinz - When The Day Comes
quoEU0TYfsE|3:10|Polock - Everlasting
nMyN7Of7M80|3:44|Prides - Out Of The Blue
wdKAhZ1v-dE|5:02|Rudimental feat. Alex Clare - Give You Up (World Cup Remix)
IyVPyKrx0Xo|3:30|Saint Motel - My Type
h7hXS1RULz0|4:24|Saint Raymond - Wild Heart
EPfxkVpoRu0|4:23|Santé Les Amis - Brasil
v7Rf9bopNmk|4:40|Slaptop - Sunrise
gSKmuf2bNTU|3:21|Teddybears feat. Natalie Storm - Sunshine
Q4dtRUgiNdA|2:55|Tensnake feat. Thabo - Pressure
3G5F4QDoIXo|3:46|The Griswolds - 16 Years
HCQW_E_DRH0|3:35|The Kooks - Around Town
hTDjq6HECj0|3:37|The Madden Brothers - We Are Done
O8lpAOre_-8|3:37|The Mountains - The Valleys
K8HkYL8oVlk|3:33|The Ting Tings - Super Critical
j-KulvW2TUQ|3:09|tUnE-yArDs - Water Fountain
1C816p-KTNk|3:55|Vance Joy - Mess Is Mine`,
  f07: `Pd-yuAWg_SY|2:12|Angélique Kidjo - Wele Wele
Jv7CshtZElc|3:09|Belasco - Chloroform
NMz-dzfF9t4|3:23|Bersuit Vergarabat - O Vas A Misa...
Hb_Tm_zn5DM|3:27|Bitman & Roban - Get On The Floor
OwXBPpWnmxI|3:40|Blasted Mechanism - Blasted Empire
7nXW7_Ess5M|3:47|caBas - La Cadena De Oro
dJCIjiOAV2E|3:33|Carlos Jean - Get Down
OR7tXzwdSTY|3:55|Boy Kill Boy - Civil Sin
Ti8Jq1tBv3M|2:04|d.o.c.h.! - Was In Der Zeitung Steht
mPjPe4xF7mY|3:16|Elefant - Uh-Oh Hello
YZWU0fffQRE|3:38|Fertig, Los! - Sie Ist In Mich Verliebt
DAu0JrEdPMw|4:34|Infadels - Can't Get Enough (Mekon Remix)
uP-Kvvrq1Lg|4:01|Keane - Nothing In My Way
NRgRL7NGDd8|3:16|Malibu Stacy - Los Angeles
aGSk_3_mqqo|3:29|Mellowdrone - Oh My
gArVe7KYI9Y|3:36|Mobile - New York Minute
66Ey4nEbcqE|2:55|Morning Runner - Gone Up In Flames
Xsp3_a-PMTw|3:31|Muse - Supermassive Black Hole
N3ZQoOpI1d4|3:16|Nightmare Of You - Dear Scene, I Wish I Were Deaf
x4acVX7oX_k|3:27|Outlandish - Kom Igen
w5I7yr7nho0|1:37|Paul Oakenfold - Beautiful Goal
O1WPOjDQOHA|5:44|Persephone's Bees - Muzika Dlya Fil'ma
zE7woxcB35s|3:35|Plastilina Mosh - Peligroso Pop
wKeN2uiPQ7U|2:36|Polysics - Tei! Tei! Tei!
GwFy9tLYCOI|3:38|Ralph Myerz and The Jack Herren Band - Deepest Red
CQvNORGkL9k|4:33|Seu Jorge - Tive Razão
RFSmvZRLZWU|4:08|Shiny Toy Guns - You Are The One
VfY9J96arz8|3:50|Stijn - Gasoline & Matches
xf3jLKEgo5c|3:25|Surferosa - Royal Uniform
jsHSAuC6T44|3:16|Tahiti 80 - Big Day
x1peC9_QOiE|3:50|The Feeling - Sewn
LbozJRgkK1A|3:47|The Pinker Tones - TMCR Grand Finale
kdpnvCUEfo0|3:49|The Prototypes - Kaleidoscope
YnkVcN3U_ZA|4:56|The Sheer - Understand
nA2cmBnI84U|3:13|The Young Punx - You've Got To...
gKsqtfs9nO8|3:45|Tigarah - Girl Fight
TTKtSlBI4u0|4:15|Trash Inc. - Punk Rock Chick
SdiXI4qSHZ4|4:28|Us3 - Kick This
IWApbwlehO8|4:05|Young Love - Discotech
sHqLlyBlmQI|3:22|Epik High - Fly`,
  f09: `TncH4dZcLDI|3:47|Caesar Palace - 1ne
zLh2uN9V5uo|4:25|Chromeo - Bonafied Lovin' (Yuksek Remix)
jlZwhwroTuc|3:49|CSS - Jager Yoga
ycvj7TI1kUw|5:00|Cut Copy - Lights & Music
974DXuFJI7o|3:18|Damian Marley - Something for You (One Loaf of Bread)
MBRXGFcsrMg|2:57|Datarock - True Stories
aY9T6KNniR4|2:56|DJ Bitman - Me Gustan
y7ZEVA5dy-Y|3:30|Duffy - Mercy
4BcNLA2KB2c|4:19|Foals - Olympic Airways
X2fDyn8Biek|4:49|Gonzales - Working Together (Boys Noize Remix)
7NiNtR56hPk|8:14|Hot Chip - Ready for the Floor (Soulwax Remix)
FKApMw0kaIk|2:58|Jakobinarina - I'm a Villain
Cm0grkW3rJM|4:21|Junkie XL feat. Electrocute - Mad Pursuit
e5dv3S6FXTo|5:45|Jupiter One - Platform Moon
VjODBcrgHPE|4:12|Kasabian - Fast Fuse
PHMynl9QX7g|3:31|Ladytron - Runaway
6PfCTsUhLEg|3:35|Plastilina Mosh - Let U Know
MRFybeuLh54|3:11|Lykke Li - I'm Good, I'm Gone
65qyXoiSGSI|3:23|Macaco - Moving
L5sq9Dst3WA|4:18|Curumin - Magrela Fever
DngxJlZSpPo|5:32|MGMT - Kids
W7UdQq4pZzw|3:54|My Federation - What Gods Are These
PbU2RCRjVTA|4:09|Najwajean - Drive Me
vGipXCB0r88|2:53|Radiopilot - Fahrrad
IKjoF04mlso|3:31|Reverend And The Makers - Open Your Window
eHuebHTD-lY|3:40|Sam Sparro - Black & Gold
KZKsZqH_uNI|2:21|Señor Flavio - Lo Mejor del Mundo
MeegFsoNTlA|4:24|Soprano - Victory
jsiQiBmq-qw|3:25|The Airborne Toxic Event - Gasoline
9i9cM8sF8Hs|4:34|The Bloody Beetroots - Butter
CVFJjCY6RoQ|3:59|The Fratellis - Tell Me A Lie
tqVP9WOYSSU|3:32|The Heavy - That Kind Of Man
NHeNQyi3iDY|4:26|The Kissaway Trail - 61
wh_-IoHD6oM|2:42|The Kooks - Always Where I Need to Be
WHvXqOf8sMQ|3:53|The Pinker Tones - The Whistling Song
O7aNnatPpsI|3:35|The Script - The End Where I Begin
Z5xAuutXXmA|3:45|Black Kids - I'm Not Gonna Teach Your Boyfriend How to Dance With You (The Twelves Remix)
jmn5ZV22zG4|3:24|The Ting Tings - Keep Your Head
uKqriTRYInY|3:44|The Veronicas - Untouched
5jx_fcPXl_w|5:01|The Whip - Muzzle #1
jznxJDBfaiw|3:48|Tom Jones - Feels Like Music (Junkie XL Remix)
qdBFvaxeKf8|4:00|Ungdomskulen - Modern Drummer`,
  f10: `OCFN6l97pKo|2:54|Adiam Dymott - Miss You
GpXWhqKcB2I|3:21|Afrobots - Favela Rock
ZqvFM4CCvH4|4:26|Alex Metric - Head Straight
yzJn-QWuhAY|2:54|The Answering Machine - It's Over! It's Over! It's Over!
HL_KUMLdoWY|3:31|Auletta - Meine Stadt
4271OR0qSTk|4:04|Balkan Beat Box feat. Tomer Yosef and Saz - Ramallah-Tel Aviv
dcf6hbYcLI8|5:38|Bebe - Me Fui
NfS6LzZ222c|4:12|BLK JKS - Lakeside
LVBc_79M7FQ|4:37|Bomba Estéreo - Fuego
DnlEQIURHFE|2:30|The BPA feat. Ashley Beedle - Should I Stay or Should I Blow
-ZwjM_Rfy0o|3:58|Buraka Som Sistema feat. Pongolove - Kalemba (Wegue - Wegue)
bbNfFO-xRGg|2:58|Casiokids - Fot I Hose
uqF-TvQknhU|3:32|Children Collide - Skeleton Dance
izV3hxdCF2Y|3:28|Crookers feat. The Very Best, Two Fingers & Marina Gasolina - Birthday Bash
NeFilISwvec|3:32|Cut Off Your Hands - Happy as Can Be
rkjKOyOydFo|4:04|Dananananaykroyd - Black Wax
SmNR21tY-VM|2:38|Datarock - Give It Up
F4a2dpEQ7lk|3:52|Fabri Fibra - Donna Famosa
y3WGp_ZEGUo|4:07|Fidel Nadal - International Love
XzzS8HUuWNU|4:23|Los Fabulosos Cadillacs - La Luz del Ritmo
ShGKEoiki9Q|3:55|Macaco - Hacen Falta Dos
558F1EaxH8c|3:35|Major Lazer feat. Mr. Lexx & Santigold - Hold the Line
PsNgzbpMETk|3:18|Marcio Local - Soul Do Samba
StmUsUc9Kk8|4:27|Matt and Kim - Daylight (Troublemaker Remix)
FRtd8ArvH_s|4:24|Metric - Gold Guns Girls
WqqGRY1hTOw|4:00|Mexican Institute of Sound - Alocatel
FyDBKFbXb7Y|4:06|Nneka feat. Wesley Williams - Kangpe
1fv57ww-vJo|4:18|Passion Pit - Moth's Wings
8rIguM71LQI|3:05|Peter Bjorn and John - Nothing to Worry About
9yabQWoMT-s|2:23|Pint Shot Riot - Not Thinking Straight
fgWFxFg7-GU|5:10|Playing for Change - War / No More Trouble
Nou04MozBDg|4:42|Rocky Dawuni - Download the Revolution
q2gN6_alzVQ|3:07|Röyksopp - It's What I Want
BfhYrmT7M_8|4:05|SoShy - Dorothy
SZjZvw4YEdw|3:05|The Enemy - Be Somebody
m1vkXxn65ec|3:59|The Temper Trap - Science of Fear
XaGTfyCfR-0|3:14|Tommy Sparks - She's Got Me Dancing
C6CIFEHXYnI|3:42|The Whitest Boy Alive - 1517
BvsvXXwyHuI|5:10|Wyclef Jean - MVP Kompa
kjMQ2DC0Oxo|3:40|Zap Mama - Vibrations`,
  f00: `1GddBJkj1mc|3:22|Robbie Williams - It's Only Us
paFtziOAh7E|3:55|Reel Big Fish - Sell Out
4y4CELGOwH8|3:33|Apollo 440 - Stop The Rock
9qOM93ytEyw|7:02|Lunatic Calm - LC001 (Neon Ray Mix)
8tmvbb4_KVQ|5:02|Gay Dad - Joy!
kUFWstfM6XI|6:06|DJ Sniper - Crossfader Dominator
Fju03C1hvcw|6:56|Elite Force - Call It Brisco (And Why Not?)
J_s1JM1YbgQ|6:43|Junior Blanks - All About Beats (DJ Scissorkicks Mix)`,
  f01: `X16_-BPVUnI|3:14|Grand Theft Audio - We Luv You
VLCPkGZ0gpw|4:41|Utah Saints - Power To The Beats
Vd5EDz2lQ50|3:07|Utah Saints - Funky Music (Levent's Funk-O-Rama Mix Short Edit)
msnr86uKbn8|4:13|The Source - Fly Away
EoODcUKNLRg|10:37|Curve - Chinese Burn (Paul Van Dyk's Forbidden City Remix)
qJlUtYtz6Vg|7:37|Curve - Chinese Burn (Lunatic Calm Remix)
SmBf69QCtH4|3:37|Moby - Bodyrock`,
  f02: `oVkatTa0D4c|3:28|Gorillaz - 19-2000 (Soulchild Remix)
o-Ido7EFZaU|6:36|BT feat. Mike Doughty - Never Gonna Come Back Down (Hybrid's Remix)
IBEEJK5jdNU|9:04|DJ Tiësto - Flight 643
1j2OXDXoalE|11:15|Conjure One - Redemption (Max Graham's Dead Sea Mix)
KtQyotobpBQ|5:03|Vitae - Energy Flow
z3TqvGJ3kJE|4:56|Issi Noho - First Snow (General MIDI Remix)
Gli1Kpvr40Q|8:33|Gouryella - Tenshi
YicHtToBPRU|6:38|DJ Sandy vs. Housetrap - Overdrive
0-9SSpKfL_Y|7:20|Cirrus - Stop and Panic
hjuSJIAf7H8|7:05|The Edison Factor - Repeat the Sequence
syX7Nyllulc|7:30|Schiller - Das Glockenspiel (Tiësto Remix)
tcFdr6FeDtQ|7:29|Terpsichord - The Bells
JIyppsJo-b0|6:00|R4 - Revolution`,
  f03: `NKROkkJvr7s|9:08|a.mia - Jumpin' to the Moon (Unexplored Field Mix)
L5sQYUFGAc0|3:29|Antiloop - In My Mind
RL-qiGOCHrk|4:13|Avril Lavigne - Complicated (Pablo La Rossa Vocal Mix)
dGty8vNUbX8|3:59|Bedroom Rockers - Drivin'
7iJHoNdrdVE|3:55|D.O.G. - Force
VqLyDwgDtos|3:34|Dax Riders - Real Fonky Time
Q89XthKUjJw|3:23|Idlewild - You Held The World In Your Arms
vZexE7wAvBE|4:15|Kosheen - Hide U
Kqrahv7DfzM|4:02|Kosheen - Pride
eyYE6P44MUU|3:38|Ms. Dynamite - Dy-Na-Mi-Tee
IksRDCMYnn8|3:13|Safri Duo - Played-A-Live (The Bongo Song)
NI-7sGIuBPw|2:59|Sportfreunde Stiller - Independent
5UN94KaEWNs|4:15|Spotrunnaz - Bigger and Better
FiMykJg_1BE|6:21|Timo Maas - To Get Down (Fatboy Slim Remix)`,
  f04: `oTREAvZbmME|3:38|Zeca Pagodinho - Deixa a Vida Me Levar
Vt8qY5KY9dQ|3:38|Wir sind Helden - Guten Tag
VDfBe5HQ8v4|4:11|Vicentico - Se Despierta La Ciudad
KsE9iXoXB6s|4:00|Underworld - Two Months Off
-ylqbFjwlOI|4:57|Tosca feat. Tweed - Gute Laune
w2_m2EkS5pU|7:33|Timo Maas - Unite
iR4J_KNnwNg|4:16|The Stone Roses - Fools Gold
Bm1g5Yg0hUw|3:50|The Dandy Warhols - We Used To Be Friends
YfpRm-p7qlY|2:58|The Jam - Town Called Malice
mx57OSNgIWc|3:03|The Individuals - Take A Ride
nq5pYP92Vo0|3:32|The Cooper Temple Clause - Promises, Promises
4h8D-LR2ajc|3:45|Suburbia - Always
kpOdwO9P-vc|2:49|Junior Senior - Rhythm Bandits
vGzJYG5z27g|3:16|The Raveonettes - That Great Love Sound
PxOO8YkB_Og|3:53|Radiohead - Myxomatosis
brBWClogyko|4:00|Paul van Dyk - Nothing But You
iO-9aO0QNL0|3:20|Kasabian - L.S.F.
02ita16CNMc|3:37|Lostprophets - Burn Burn
Dv7vr6oE3U8|2:58|Kings of Leon - Red Morning Light
ymztAAkKDvk|7:00|Kane - Rain Down On Me (Tiësto Remix)
lHpOgOX41gE|3:49|Tribalistas - Já Sei Namorar
mvHYT3dWncw|4:06|Goldfrapp - Train
Da7GZqXEfyU|3:15|Caesars - Jerk It Out
m5fOC_H-FA8|3:23|Babamania - Wanna Rock
28SnXnhFr5U|3:54|DJ Sensei - Musica Grande
sraR4zbuKNE|4:48|The Clones - Crazy Boys
YwOS7lqDprM|2:14|Café Tacvba - Eo
4Dr_4NxaHzE|3:35|caBas - Juancho
jHA-UChmpWg|4:26|Asian Dub Foundation - Rise To The Challenge`,
  f98: `E_ZLarXzN5o|1:25|FIFA 98 Original Score - Intro Theme
Bz4l9_bzfZM|2:02|Blur - Song 2
LZi4qE6Ll6E|6:13|The Crystal Method - Keep Hope Alive
WiYNXJZjxB4|6:00|The Crystal Method - More
8zSz4Mz5BNQ|5:51|The Crystal Method - Now Is the Time (iCloud Remix)
t6twhXA1Gyw|4:16|The Crystal Method - Busy Child
VCCZo2WcWcU|3:58|Electric Skychurch - Hugga Bear`,
  f99: `x8_orZ5HHdk|1:22|FIFA 99 Original Score - Intro Theme
8M2lytJ1iO4|3:57|Fatboy Slim - The Rockafeller Skank
ragrbOVnbv4|4:49|Lionrock - Rude Boy Rock
NvxTdtkcsxE|5:50|God Within - Raincry (Spiritual Thirst)
LpSjlsEoTz4|6:25|Gearwhore - Passion
a6RHIDAqOso|4:34|Dylan Rhymes - Naked and Ashamed
zm1tpVh-WjI|5:21|Danmass - Gotta Learn (Dub Pistols Sick Junkie Remix)`,
  f05: `0y3s38pZWY0|3:44|Air - Surfing on a Rocket
RyecZ3TKUG4|3:47|Brothers - Dieci Cento Mille
knlhM5A4CYw|3:41|Debi Nova - One Rhythm (Da Yard Riddim Mix)
gHwRfK1Dlwk|3:41|Emma Warren - She Wants You Back
EsSLPEZJjqY|5:24|Faithless - No Roots
jvnhTrY32B0|3:40|Ferry Corsten - Rock Your Body, Rock
XJv79zM33yo|3:18|Flogging Molly - To Youth (My Sweet Roisin Dubh)
w1RttxsaIBY|2:18|Franz Ferdinand - Tell Her Tonight
GiIlUwcgiSM|4:22|Future Funk Squad - Sorcerary
ObHImQh6ll0|3:32|Gusanito - Vive La Vida
Nayow2SHkqY|3:55|Head Automatica - Brooklyn is Burning
0LARljfQw6Y|3:24|Inverga + Num Kebra - Eu Perdi Voce
FlXBVqj4MJw|3:49|Ivete Sangalo - Sorte Grande
KBeS5Iaqgv0|3:37|INXS - What You Need (Coldcut Force Mix)
rDRavLdtt8k|3:54|Jose - A Necessidade
CQa5v6e2cwY|3:39|Los Amigos Invisibles - Esto Es Lo Que Hay (Reggaeton Remix)
bz7f_C_q8iE|5:42|Mala Rodriguez - Jugadoras, Jugadores
0bSPePihwJo|4:23|Manana - Miss Evening
qUUZoa2Gvbo|3:10|Marcelo D2 - Profissao MC
fROWMHW2Uds|4:40|Miss J - Follow Me
1-9toNwo-W4|2:38|Morrissey - Irish Blood, English Heart
zaH_dhypZvQ|3:28|Nachlader - An die Wand
c1GxjzHm5us|7:31|New Order - Blue Monday
axVa4Hona-s|4:47|Clorofila of Nortec Collective - Almada
fuLPJg2gwjQ|3:33|Oomph! - Augen Auf!
RwBPtav8kdw|1:37|Paul Oakenfold - EA SPORTS Football Theme
0AeeKv24xwk|3:43|Sandro Bit - Ciao Sono Io
FDmPcSWE0WU|4:21|Sarah McLachlan - World on Fire (Junkie XL Remix)
od7-fyGa9DQ|3:41|Scissor Sisters - Take Your Mama
UKlG351Lc_4|3:14|Seeed - Release
kkJ7XKxQTEA|4:08|Sneak Attack Tigers - The End of All Good
iGnYvcg0MVE|3:44|Sober - Cientos de Preguntas
1pKb1tDBYsI|4:45|Soul'd Out - 1,000,000 Monsters Attack
KdIxnhU5Ij0|3:00|The Sounds - Seven Days A Week
0W6QJwyr7V8|3:42|The Soundtrack of Our Lives - Karmageddon
MEIRNj0EmH0|3:36|The Streets - Fit But You Know It
vAPMFmaGStI|3:59|Wayne Marshall - Hot In The Club
x9bN5VuQ7QE|3:02|Zion y Lennox - Ahora`,
  f06: `TW20GovVC_Q|3:36|3D Voz - Fiesta
yADiDVIKwHQ|3:13|AK4711 - Rock
hXG4eGBeTrY|3:24|Athena - Tam Zamanı Şimdi
2R6S5CJWlco|3:41|Bloc Party - Helicopter
hQ4HiIDpvgs|2:25|Blues Brother Castro - Flirt
Eeg5rfjC-Kc|5:38|boTECOeletro - Coco Nutz Mass
zHFVXuxTnAg|4:09|Boy - Same Old Song
2bzEvQ2w7kQ|5:06|Carlinhos Brown & DJ Dero - Nabika
_GZlJGERbvE|3:41|Damian "Jr. Gong" Marley - Welcome To Jamrock
xJcJHrudxpQ|3:41|Dogs - London Bridge
YF6i1uHrhJ0|4:16|Doves - Black and White Town
KGgC9-hVgdc|3:47|Duels - Potential Futures
EtQ9l0oQmXE|4:10|Embrace - Ashes
tAZofyKSgaM|2:49|Hard-Fi - Gotta Reason
H9W9rc-P9UQ|3:39|Jamiroquai - Feels Just Like It Should
0cL6R_jS44Y|6:27|Kaos - Now and Forever
aSi6FcXEY2s|3:38|Kinky - Coqueta
3T5A6Hq6KNQ|4:00|K'Naan - Soobax
YUNtPBmQTR8|3:40|Kyo - Contact
Cj8JrQ9w5jY|3:28|LCD Soundsystem - Daft Punk Is Playing At My House
jn6pnwU1t6Y|4:16|Linea 77 - Inno All'Odio
QUcr94WqcH8|3:56|Mando Diao - God Knows
VR9blEwxj6s|4:00|maNga - Bir Kadın Çizeceksin
MAWpRwwMK1E|4:27|Marcelinho da Lua - Tranquilo
gAVyt0ltdDo|2:36|Nine Black Alps - Cosmopolitan
oHQL7BoeDbA|4:17|Oasis - Lyla
w5I7yr7nho0|1:37|Paul Oakenfold - Beautiful Goal
bL987EJbDa8|3:52|Röyksopp - Follow My Ruin
BIKZQnrjUSM|4:02|Selasee - Run
5ByjdgOdxko|2:45|SoShy - The Way I
u5kn0wGfA9k|3:58|Subsonica - Corpo A Corpo
s5SA6L722kI|3:24|Teddybears - Cobrastyle
1bF76k4F5Rw|3:25|The Departure - Be My Enemy
aeXWUp3coao|3:17|The Film - Can You Touch Me?
nVDbSIOIwVY|3:52|The Gift - 11.33
WZfrTo_eg4w|3:31|The Gipsys - La Discoteca
5yXRCxrT83k|2:31|The Rakes - Strasbourg
F8V8_sIFL9s|3:40|Vitalic - My Friend Dario
EykK3-cH_z8|5:05|Yerba Buena - Cityzen Citysoy`,
};
for (const [gid, list] of Object.entries(TRACK_UPDATES)) {
  PRESET_VIDS[gid] = list;
  delete PRESET[gid];
  delete YTL[gid];
}
