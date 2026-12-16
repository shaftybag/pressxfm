/* Station song lists rebuilt from the official soundtracks, one upload per song.
   Loaded after data.js and before app.js; anything here replaces that station's old source. */
const TRACK_UPDATES = {
  f23v: `LHPytHxK5ls|3:11|AC Slater & Bleu Clair feat. Kate Wild - Green Light (Moksi Remix)
3cQEHLDi3Vo|2:36|Baby Tate - Pedi
808d7cJtp4Q|3:25|Bad Boy Timz feat. Olamide - Skelele
QS6ALQUYJrU|6:12|Bonobo feat. O'Flynn - Otomo
R9MWWQ-GiOI|1:58|Central Cee - Obsessed With You
jmLygpB-iGo|4:00|Chase & Status feat. Takura - Don't Be Scared
RYTrH8UPFLk|2:39|Curtis Richa & WayBetta - Work It Out
rVtT4xAJdmQ|2:54|Dapz On The Map - Give Thanks
JZQJuYNUDo8|3:33|Denzel Curry feat. slowthai - Zatoichi
JViedqGVJXM|3:53|Disclosure & RAYE - Waterfall
KnTsB5_6EbY|2:51|Doss - Look
j7kbcYZ74sw|2:58|Edd - Mama Used to Say
xhH3vKDrl3Q|4:52|Effy - Not Yours
sg4YIV0HKUE|2:48|Eunique - MAN NENNT MICH
Ay9lAERDl1w|3:24|Gardna, MC Spyda & Selecta J-Man - Disturb Them
GwQKydcF54I|3:35|Gorgon City & DRAMA - You've Done Enough
gPsDucW4wNA|2:44|Graham Lake feat. Avelino - Run Em Down
qZLNPhrMHe8|3:05|IDK & Denzel Curry - Dog Food
FtuqjPUztJ8|3:29|Jack Harlow - Nail Tech
iGAgluwUxFo|2:40|James BKS feat. The Big Hash - High Level
1SjoD-ajjk8|2:52|Koffee - Pull Up
wKhxaMfpOrY|2:43|Kojey Radical feat. Knucks - Payback
02WZ1PNZprs|3:43|Kungs & The Knocks - People
IPTBUTrz3Rw|3:07|LODATO & Janice Robinson - Dreamer
kQ1fgYW9E0s|2:10|Lous and The Yakuza - Kisé
0xmfxlI-wjI|2:27|Luude feat. Dear Sunday - Wanna Stay
6fSfyEvromw|4:06|LYAM feat. Wiki - The Reapers
pdyRtqMbSAs|3:05|Mall Grab feat. Novelist & D Double E - Times Change
vz-wWQFhliU|2:17|Manga Saint Hilare & Jelani Blackman - Maybe Not
BgkfofMMisE|2:36|Michael Calfan & Leo Stannard - Better
KA7nBWwX-oA|3:25|Monty & Visages feat. Strategy & PAV4N - Hardware
IuJWs6-yQEY|3:58|Nightmares On Wax feat. OSHUN - Breathe In
k_usNguEsDo|3:35|P Money x Whiney - Sorry I'm Not Sorry
clS8mBp9Ye4|2:42|Piers James - SHOWBIZ
wzuNIs6OsmU|2:30|Quevedo & Linton - Ahora Y Siempre
SW8D1-bnQSk|4:14|Regents, Cartridge & Strategy - Heritage
Scm3MXZkUbU|3:15|Remi Wolf - Quiet On Set
GI9puLJn1ZY|2:36|sadeyes feat. lil xtra & nothing,nowhere. - i'm not okay
cVg1DP5J4RE|3:12|seeyousoon - FIX YOUR FACE
R481ZippH2M|3:03|Seun Kuti & Black Thought - Kuku Kee Me (Remix)
GN3v_QZYFNU|3:12|Shenseea - Run Run
lMFaM1kxaks|3:02|Silvana Imam feat. Jaqe - Hela Vägen Upp
aGopN87fq4o|3:08|Smoke DZA & Girl Talk - Season
73FPiM9kt3M|2:49|Tassia Zappia - I'm Gon' Get You
FBr_NKdZHMI|4:23|Watch The Ride x Emz - READY4DEM
7FuxbVae8HA|3:39|Wh0 - Sunshine
mCx67dT3lu0|3:06|Young Franco feat. Jay Prince, Scrufizzer & Close Counters - Rollout
TlpRwTB2qZQ|4:09|yunè pinku - DC Rot
QcKM1zfEesM|2:51|Joy Club & TIEKS - Lifted
qezDI6uRHAU|3:10|Moksi feat. Diede - T.T.Y.N.
rQdME_SLlr8|3:01|Nas - 40-16 Building
bqcaQnQaiew|3:40|Ruckspin x Eliza Legzdina - Leader Of The Pack`,
  f24v: `l_MwNr5HzFU|2:52|ILLAMAN & Pitch 92 feat. PAV4N - Absolutely Tidy
1Qj08itoVmE|3:07|sam gellaitry - assumptions (jengi remix)
mhrgE4zXS_s|2:29|Shakes - Better Than I
9kIrc_DSXvA|3:27|DROELOE & IMANU - CATALYST
E_lZJGRXEuY|2:48|Killer Mike feat. El-P & thankugoodsir - Don't Let The Devil
2iNKpsQKv5w|3:25|Disrupta - Dreaming Of You
CD8MC9c1Ch4|3:01|Bianca Oblivion & Eliza Legzdina - EZ 4 Me
h4080z2gzTQ|4:28|Jords - FIST IN THE SKY
89CQyAx8qNQ|4:05|Run The Jewels feat. Baco Exu Do Blues - Fuera De La Vista
BNNS_nSDCTM|3:27|IMANU & Tudor - Haunt My Mind (Machinedrum Remix)
Qx8svyjLcmc|4:19|Charli Brix, Visages & DRS - I Can't Stay
ZXAOfe7L4qs|2:12|Souls Of Creation & Bobbie Johnson - I Go Get It
nVXlCRmiVCc|2:44|Higgo & mustbejohn - I Just Wanna Dance
whj8Jb20ecI|3:22|P Money & Whiney - Lowkey
VMUWZ_MPaKM|2:31|Skinny Local & Cartel Madras - MMM
TaHSrevto3U|2:30|Charlotte Devaney - My Way
ZRAQzHMFst0|4:43|Zakes Bantwini, Kasango, Bruno Be & Ralk - Osama
RXWSzDsiphE|3:44|SLUMBERJACK feat. The Kite String Tangle - Paradox
w-bBpHq0gRc|3:36|La Fine Equipe & Gaël Faye - Pemmican
E-Fu88COh1c|3:34|Gardna - R.A.V.E.A.S.A.P (Unglued Remix)
EXBOZH2_JkA|2:51|Hypho, Ternion Sound, Strategy & PAV4N - Relentless
uN_vzhkiBkk|2:27|Skrillex, Fred again.. & Flowdan - Rumble
dqIYEgKDk-w|3:47|Halogenix feat. Sparkz - Sekkle In
3Tu8JT57ITQ|3:08|Snakehips feat. Tkay Maidza - Show Me The Money
DEAFWZpUDlA|3:34|Fliptrix - So Clear
ZZlkCyOMFrk|3:03|Effy & Flowdan - Stone
A3_yK6kNvmU|3:44|Belters Only & Micky Modelle feat. Simone Denny - Superstar
FKIeJbsrSk0|2:08|Bree Runway - THAT GIRL
in6jIatxD0w|2:01|Jack Harlow - They Don't Love It
aR9zsKhK9gE|2:52|Kaleena Zanders & Shift K3Y - V I B R A T I O N
Ojscu1M8A6Y|4:00|salute - Wait For It
I2uV2JOl1cs|2:35|DRS, Duskee & Disrupta - Waiting To Go
DSRLDFg4G1o|2:36|Doktor feat. Serum & Agent Sasco - Why You Waiting
YsqVA4dygCw|2:29|Ashnikko - Worms
KrUW24ok-is|1:56|Kah-Lo - Get It
AQFTC6YKh-U|3:49|Channel Tres - 6am
zQK95K1Yyo8|2:58|Winston Surfshirt feat. Young Franco - Complicated
1kmEdf6QRN8|3:33|blackwave. & Lute - cracked screen
mIi8bZz0dao|2:07|POLICE CAR COLLECTIVE - EYELIDS
3EYbGFsorqg|2:55|Dumb Buoys Fishing Club feat. Joe Unknown & Merlin Wood - FORMULA
_uCG-REFSHw|3:04|Strategy & Footsie - Kwik Wontoo
PWKvp7O4WT4|4:13|Matata feat. Liam Bailey - Not Today
10zB_IMstnw|4:29|Smino feat. Doechii & Fatman Scoop - Pro Freak
3tiohQuBtFU|3:09|Jeshi feat. Obongjayar & Westside Boogie - Protein v2
d3w7pCq31pg|2:05|Freq Motif feat. Magugu - Tings My Way`,
  f21: `T393m6cKxos|4:01|Park Hye Jin - Like This
06CBdX0F_io|3:07|Zaia - SHADE
JyIt1Fls6cs|4:54|Trooko & Diogo Piçarra - No Es Mi Culpa
Nm0PM_rIf04|2:25|The Snuts - That's All It Is
6No2tsYMJmk|2:57|tha Supreme feat. Dani Faiv - no14
qLGwIHjhboA|3:59|Tame Impala - Is It True
6Jye54M6wpg|2:44|Still Woozy - Window
WL6mMhkkyL4|4:41|Steam Down feat. Afronaut Zu - Etcetera
nuYSarZXzrE|3:49|Royal Blood - Trouble's Coming
wHZ2nuvIGdA|4:08|Priya Ragu - Good Love 2.0
70An_OFvKrY|3:20|Peel - Citizen X
9-KHG6KVpD0|3:19|Oscar Lang - Apple Juice
eA9YO1doBIU|2:29|Oliver Malcolm - Switched Up
TO16QldVkOo|2:38|Nnena - Work It Out
M9lI5v0tAiw|3:48|Nia Wyn - Who Asked You
UBC4I8NyCgk|1:53|Naïka - Water
f3530w9FGE4|3:51|Mike Sabath - Good Energy
YD7bWWP6Hvs|4:24|La Vida Bohème - Manos Arriba
LSh2Ew81nKU|3:55|Madame Gandhi - Bad Habits
k5wC88XlB50|2:49|Louis The Child feat. EARTHGANG - Big Love
ISQHhNJkuhs|3:49|Larry Pink The Human - Might Delete Later
GZefdoETt9s|4:34|LA Priest - Beginning
QnqGxpf5eNg|3:07|Kawala - Ticket To Ride
1a999uVXvHs|3:03|Joesef - Does It Make You Feel Good?
8KaJnmD0u3c|2:28|ICEKIID - ErruDumEllaHvad
mRD0-GxqHVo|3:56|Glass Animals - Heat Waves
-UrvE5tBRqM|2:45|Fireboy DML - Scatter
xRuAxlpiPuM|3:28|Everything Is Recorded feat. Infinite Coles - Walk Alone
AmvCzver9-c|3:19|Dylan Fraser - Vipers
tixwDHy4U78|3:41|Dua Lipa - Love Is Religion (The Blessed Madonna Remix)
v0-ebDGWHbw|3:04|Domino Saints - Buya
71CBem5fafQ|4:59|De Lux - Cool Up
NnJCcBBR9_8|2:56|Chloë Black - Sacrifice
UE3sTF3oj6w|4:51|Celeste - Stop This Flame
YPvkdZgcDqo|3:22|Carlos Sadness & Bomba Estéreo - Aloha
pVr8MQ4x-8U|3:46|Buju Banton - Unity
qJlforz7BU8|3:02|Biig Piig - Don't Turn Around
YCpQyUcXQ4E|2:26|Leyma - Been A Minute
kIbjHtE4fd8|3:07|Anitta feat. Cardi B & Myke Towers - Me Gusta
V6AZhc7U2fs|2:08|Alfie Templeman - Wish I Was Younger
EVCyTpxIO4c|3:00|Aitch - MICE
JTEHO1W7Z2k|4:08|070 Shake - Morrow`,
  f22: `xVXWUOv9EIg|3:16|Area21 - Followers
HC7p5PjrC1E|3:04|ArrDee - Oliver Twist
oPYwOrz52R0|2:58|Baby Queen - You Shaped Hole
zAK3gGXckWU|3:23|Bakar - The Mission
mKEvy4FvVjo|2:41|Binki - Landline
8NHzQ2VRFbE|4:17|Bloodmoon - Disarm
UHe8mKml4nU|4:25|Caio Prado - Baobá
1LPKTkxLAKc|4:19|Casper Caan - Last Chance
neoFxF97cKQ|3:31|Che Lingo feat. Tamaraebi - Eyes On The Prize
du4kNAyjVCg|3:22|CHVRCHES - Good Girls
87U_l3AvyX0|3:01|Easy Life - Skeletons
4DPCHufDWJQ|4:21|Elderbrook & Bob Moses - Inner Light
qUX_jE2pzJk|3:30|Enny - I Want
zTdf33q-ok4|5:01|Feiertag feat. Msafiri Zawose - Trepidation
CKMLBzXI21w|3:37|Garden City Movement & Lola Marsh - Summer Night
eIdD-fq7BGE|3:26|girl in red - Apartment 402
UgzAH-NmrD4|3:16|Glass Animals - I Don't Wanna Talk (I Just Wanna Dance)
Ye7uV87oRc4|3:46|Greentea Peng - Free My People
bxUPQ1LmMNI|3:47|Harvey Causon - Tenfold
ZfapW_xfmYo|2:42|Hendrix Harris - The Hill
-7e-JISpOIM|3:44|Hope Tala - Mad
wQndBQRLnIg|3:57|Inhaler - Totally
RUcHxuRvT6A|3:45|Island - Do You Remember The Times
xLFCcnYSCyE|3:20|Joy Crookes - Feet Don't Fail Me Now
gC4t39f0URI|3:30|Jungle - Talk About It
0SJ76fOXaPg|2:33|Karol Conká & RDD - Subida
txd7-2AGI2E|7:11|Kero Kero Bonito - Well Rested
EUjHt1lBNko|3:57|Kojey Radical feat. Lex Amor - War Outside
JsdLE_fE1kM|4:24|KOKOKO! - Donne Moi
W63MHRst2w8|4:04|Little Simz - Fear No Man
QyTEZ6z81DY|3:04|Loyle Carner - Yesterday
EhQDjTztFU0|3:35|Luke Hemmings - Motion
8TldeFJpLKg|3:12|Moodoïd & Melody's Echo Chamber - Only One Man
Z5wcg8bvBGA|5:04|Morad - Seguimos
4IHIPeQ5ShY|2:45|Musti & Jelassi feat. Gabifuego - Fuego
c-8hD7N2AOE|3:44|My Morning Jacket - Love Love Love
o6Jg1jw9X7g|3:19|Pa Salieu feat. slowthai - Glidin'
qNS4dTMcDSU|5:11|Polo & Pan feat. Channel Tres - Tunnel
qArx4vMO_1o|4:36|Polyamory - Hallelujah
bNTnmOC5Fso|3:02|Public Order - Feels Like Summer
CVHvlNlbb7E|3:47|Sam Fender - Get You Down
G9Wg4mtcXmc|2:12|Seb - Seaside_Demo
ivKtQYnz7_c|2:51|Shango SK - High Way
RZZp9u1FAN4|3:33|Sir Was - Before The Morning Comes
t0RwGmzFCdA|3:35|Swedish House Mafia feat. Ty Dolla $ign & 070 Shake - Lifetime
Cjmks1LP6tg|3:13|Terry Presume - Act Up
b-mGA4V2LK0|3:57|The Chemical Brothers - The Darkness That You Fear
_JK8ogWbmXI|5:12|TSHA feat. Trio Da Kali - Demba
ba3RRvqbVyY|3:22|V.I.C - A Teen
RBW6ZKO78fk|2:28|Willow Kayne - Two Seater
tQ2ANR_vF2E|3:16|Yard Act - The Overload
ftSxzvEqn-8|2:05|Young Franco feat. Denzel Curry & Pell - Fallin' Apart`,
  f23: `sOjOHx3yqzs|3:06|Willow Kayne - White City
b3f_G9Rn8MA|3:38|The Knocks feat. TEED - Walking On Water
ijxJHawndsU|3:31|Badshah, J Balvin, Tainy - Voodoo
LcJIsrZ7xaw|4:08|Phoenix feat. Ezra Koenig - Tonight
XlBrAK9w9NA|3:57|Trueno & Victor Heredia - TIERRA ZANTA
msKEEQHUzCQ|2:56|Daniela Lalita - Tenía Razón
cNFAowShvls|2:48|Greentea Peng - Stuck in The Middle
xk90rpO_yl8|4:22|Yeah Yeah Yeahs - Spitting Off the Edge of the World
swrpcNjkeKY|2:50|Haich Ber Na - So Sick Of Me
8hVsjc_mDPE|2:50|Muddy Monk - Smthng
0C-QAAawjzc|3:58|Flume feat. Caroline Polachek - Sirens
5mkKnNCuJ98|2:19|ROSALÍA - SAOKO
yXcGr3BVhpc|3:35|Bru-C - Playground
6zB9P5vOnVo|4:00|George Fitzgerald - Passed Tense
1vFY1Vagpa8|3:35|FKA twigs feat. Shygirl - papi bones
BTMKxlt_CJI|3:42|Cassian & Hayden James - On Your Own
YfhXxLikc-k|4:22|Bad Bunny feat. Bomba Estéreo - Ojitos Lindos
L6LaI3m6Tq0|4:32|Tseba - Must Be Love
orOn1H68kGA|3:25|Disco Closure - MILKBLOOD
cF5fdA1Vn3M|3:31|Ibeyi & Pa Salieu - Made of Gold
K0hVPVr4IpE|3:07|Bakermat - Madan
m5Gs5GQWaMY|3:18|M.I.A. - SOHN
mFbaNLUaOC8|3:07|Labrinth - Lift Off
_K94T58rq18|3:55|Sampa The Great feat. Angélique Kidjo - Let Me Be Great
-MAtp_ibYzU|3:55|PONGO - Kuzola
asNMBkNaKlc|5:13|Alewya - Jagna
fXMInZXwAxg|3:26|Cryalot - Hurt Me
ytKp9w5tqNQ|2:42|James BKS feat. The Big Hash - High Level
HkX-CEjBoYA|3:26|Nathan Day - Hello Alien
oPJsF5ELSVs|2:35|Biig Piig - FUN
WnkhLEMsILQ|4:15|Chappaqua Wrestling - Full Round Table
OJR5PeHeYlA|2:56|ROLE MODEL - forever&more
e2yXrK3Fb6M|2:45|Nia Archives - Forbidden Feelingz
4bw_MGztSLQ|4:04|Phantoms feat. Big Wild - Firepit
xzRzECvsJV8|2:51|Pheelz feat. BNXN - Finesse
DJWLEF0QOKs|3:59|Stromae - Fils de joie
g00-_f0c4RQ|3:53|Crooked Colours - Feel It
ElJwYFg7NJo|3:21|Sea Girls - Falling Apart
Txr0WYzuH40|3:29|moa moa - Drive
ZPdf1LTUNEA|3:47|VENICE - Can't Sleep
QtRRGnLP1Wc|3:27|Harry Stone - Daydreaming
yoUVuNtoozI|3:27|Wings of Desire - Choose a Life
04xb2OwVKcw|3:58|Hak Baker - Bricks in the Wall
wS_qMhLiwIs|3:19|SOFY - Big Talk
rXjen82v1j4|4:10|ODESZA - Behind the Sun
Bp9-QfNHc-0|2:00|M.I.A. - Beep
iThFIUVfJLg|3:26|San Holo - All The Highs
IaNy35OirrI|4:01|Lane 8 feat. Arctic Lake - All I Want
n-mpaBxXKCw|3:16|Ark Woods - First Flight To Mars
kqQ-ZdKsHDw|2:32|Bianca Costa - Ounana
BTj0xIYKQt0|3:38|blackwave. feat. Abhi The Nomad - a-okay
MHvNapx5PFo|3:59|Danger Mouse & Black Thought feat. Michael Kiwanuka - Aquamarine
RmTeRzOtRsw|2:44|Niko B - Rips in Jeans
8PKJ9ISslyE|3:23|Rose Gray - Prettier Than You
AlgcqWf6evk|2:40|Young Fathers - Rice`,
  f16: `x0N9gIm1wQg|3:48|All Tvvins - Darkest Ocean
FX09Svd9pNY|3:49|April Towers - A Little Bit Of Fear
CilbB5CQ5jM|3:13|Atlas Genius - Stockholm
dmVAmlpbnD4|3:33|AURORA - Conqueror
ne7E5geBMWE|4:14|BaianaSystem - Playsom
xzMmep2KFYE|4:15|Baio - Sister Of Pearl
-LwyWm6HiT4|3:45|BANNERS - Shine A Light
wanL28-jK9g|3:30|Bastille - Hangin'
oTM3YPTYNo0|5:15|Beck - Dreams
bxWxXncl53U|2:56|Bomba Estéreo - Soy Yo
ySYvHHUb5qw|3:38|BØRNS - Fool
KwlMGgOVzj0|4:08|Coasts - Tonight
fB63ztKnGvo|4:00|Disclosure feat. Sam Smith - Omen
d8p4oQcftqo|5:30|Durante feat. Chuck Ellis - Slow Burn
TOUuWZ8-hBg|3:44|Everything Everything - Distant Past
l_EIE5f2t6M|4:12|Foals - Mountain At My Gates
jDNSQ7ccTGA|3:49|Gin Wigmore - New Rush
9EnSqnccMyY|2:57|Icona Pop - Emergency
_eaIurlPB7w|3:44|Jax Jones - Yeah Yeah Yeah
DI7k3GX8KIg|3:44|John Newman feat. Charlie Wilson - Tiring Game
0-7IHOXkiV8|3:35|Kaleo - Way Down We Go
QArZcQITuus|4:50|Kygo - ID
JNVXi3QpaMo|4:08|Louis The Child feat. K.Flay - It's Strange
5WXB-Awr6ow|5:43|Miami Horror - All It Ever Was
kGIgqwv7dxQ|4:13|No Wyld - Let Me Know
w1Qxxx2SQoo|3:34|Nothing But Thieves - Trip Switch
_-PgPZ3F9P4|4:03|Of Monsters And Men - Crystals
C_tnDY-_oxs|4:31|Parade Of Lights - Feeling Electric
lzYQRx8iBrg|4:23|RAC feat. Nate Henricks - Back Of The Car
PhmD9cuRcdU|3:58|Raury - Crystal Express
6xbX5hCk9FE|3:28|Seinabo Sey - Pretend
JMOlo590IAU|3:56|Skylar Grey feat. X Ambassadors - Cannonball
N6A7WiNXrz8|3:59|Slaptop - Walls
vxC3l7XZRfM|3:30|Speelburg - Lay It Right
4I_-QvrKwS0|4:04|Swim Deep - One Great Song And I Could Change The World
VuMY5TtUtE0|3:15|The Royal Concept - Smile
_Dbv6opHCKs|4:09|The Very Best feat. Jutty Taylor - Makes A King
hjbHvOolgKo|3:17|Tiggs Da Author - Run
OpD_74Vc3mA|4:22|Unknown Mortal Orchestra - Can't Keep Checking My Phone
Qp2OPHV--x4|3:42|X-Wife - Movin' Up
KCog-KpzwgY|4:01|Years & Years - Gold
TI53XETLwno|2:57|Zibra - Goodbye Mondays`,
  f17: `IUwM5d3qvUY|3:34|Balkan Beat Box - I Trusted U
iMct9474w7g|3:08|Barns Courtney - Hobo Rocket
WZ6xl6CKITE|4:29|Bayonne - Appeals
j_1x8DWamw0|3:47|Beaty Heart - Slide To The Side
Tj08Ni3tklw|4:25|Beck - Up All Night
oBoQ7TG5BMw|3:15|Bishop Briggs - Be Your Love
znDLdXzT2rQ|5:26|Bob Moses - Tearing Me Up (RAC Mix)
_2DkJjBiCWY|3:09|Capital Cities - Vowels
r0OUl79KiDw|3:03|Ceci Bastida feat. Aloe Blacc - Un Sueño
jWfzjFDaxVs|3:53|Compass: Mexican Institute of Sound + Toy Selectah - Explotar
HS0q76zkcKU|4:06|Catfish and the Bottlemen - Postpone
B2Dcgq9ri-c|3:44|Declan McKenna - Isombard
a-y0uLJjLxk|3:43|Digitalism - Shangri La
TWkSSk5uyqg|3:25|DMA's - Play It Out
vn-6fiVkAcA|3:45|Bastille - Send Them Off!
ntlpTad3PLM|3:44|Empire Of The Sun - High And Low
BRxQWpvqp8g|3:30|Formation - Pleasure
_ZdsmLgCVdU|3:54|Glass Animals - Youth
d3rBJw0HdEA|3:02|Grouplove - Don't Stop Making It Happen
NNimUS6uYCM|3:22|HUNTAR - Anyway
QqhvAM7vRlw|4:37|Jack Garratt - Surprise Yourself
N1i06Aog2MQ|5:19|Jagwar Ma - O B 1
Mz5iPSi3-mo|3:29|KAMAU feat. No Wyld - Jusfayu
QUl2NUJipu8|4:21|Kasabian - Comeback Kid
ZWyktWYW3ZM|3:51|Kygo feat. Kodaline - Raging
Sa_Hj3EObcY|4:04|Lemaitre feat. The Knocks - We Got U
NMvzY05i-q8|4:36|Lewis Del Mar - Painting (Masterpiece)
S5I74QeXnhQ|3:41|Lola Coca - Love Songs
H0qEQQ8s3ss|3:36|Lucius - Almighty Gosh
weaDc5refD8|5:27|LOYAL - Moving As One
sFDDXSbfrMg|3:23|NGOD - Blue
9wzcBCPLGv0|3:37|Oliver feat. Scott Mellis - Electrify
ZdwFGmEijKQ|4:39|Paper Route - Chariots
L_aaRh96OWE|3:48|Paul Kalkbrenner - (Let Me Hear You) Scream
WcS6MA9fu-I|3:33|Phantogram - Same Old Blues
HQnC1UHBvWA|3:38|Porter Robinson & Madeon - Shelter
5o1QrgjGMZQ|3:28|RAT BOY - Get Over It
0XgA5yLalnM|3:17|Rocco Hunt - Sto bene così
U9DZkj8Rq6g|3:27|Saint Motel - Move
09Ok1DY7shs|3:13|SAFIA - Bye Bye
MOqNV-PMq78|4:02|Skott - Porcelain
uoVMc7mzMxA|4:05|Society - Protocol
BGDXzhGQtZ4|3:05|Sofi Tukker - Johny
4rH7deXjQVE|3:04|Souls - Satisfied
yLWitmmt0JA|3:16|Spring King - Who Are You
Erj2XRd3MNU|3:21|ST feat. Marta Kot - Vera i Nadezhda (WIN)
U6IruOVspSY|3:33|Systema Solar - Rumbera
ihHMKli6bcM|6:00|Tourist - Run
RrJZJtY6u7o|3:51|Two Door Cinema Club - Are We Ready? (Wreck)
hbMk7_c6nAE|2:48|Zedd & Grey - Adrenaline
rqG47mETbwM|5:09|ZHU - Money`,
  f18: `i70WksXw3Eg|3:52|alt-J - Deadcrush
89w_BaoRAmc|3:15|Avelino feat. Stormzy & Skepta - Energy
UflLeJs5yjg|2:56|Bad Sounds - Wages (PHRESSSH Mix)
r4nmHYnLzns|3:55|Baloji - L'hiver indien
eF2hDcFIfqs|3:35|BØRNS - Faded Heart
na-EeYRVGTc|2:55|Karol Conká - Caxambu
n6ZFt5ma8Do|3:45|ChocQuibTown - Move
Pu5SNyN2nj4|5:33|Cut Copy - Standing In The Middle Of The Field
T9lGlbTMOXg|4:01|Django Django - Tic Tac Toe
5iIwl4jqVOw|3:17|Bomba Estéreo - Fuego
Ayir2cVQxRI|3:41|IDER - King Ruby
e4FApt6z55c|3:25|Kimbra - Top of The World
dYdkHkbPvak|3:17|Kovic - Drown
hix_xyn_BMI|3:17|Leo Justi - Deela Ding
xguIYNjYU1A|4:38|Lorde - Supercut
Jb3f6nlhk7g|3:18|Mondo Cozmo - 11 Acre
IG9uFC_Zd4E|3:36|Mondo Cozmo - Automatic
qO7a-Q1HY1I|3:27|Mura Masa feat. Tom Tripp - Helpline
ZUn64eKKQg0|4:32|ODESZA - La Ciudad
pEEaoII2_Cw|3:56|Off Bloom - Falcon Eye
5vOf4Lc11KY|3:49|Oliver feat. De La Soul - Heart Attack
vFqHyydPcKc|3:52|Outsider - Miol Mor Mara
-EVhFTw4igw|3:02|Perfume Genius - Slip Away
Jt505n9iRus|5:22|Phantoms - Throw It In The Fire
53hW7oxYVKI|4:07|Portugal. The Man - Live In The Moment
q_-Rr2Q9QlY|4:33|RAC feat. St. Lucia - Beautiful Game
y7HWRnSrNfE|3:58|Residente - Dagombas en Tamale
6LRN7qUmmYY|4:59|Rex Orange County - Never Enough
Lg0TFQhHtUg|3:02|Run The Jewels - Mean Demeanor
jdoR7E7b4Mo|3:53|Sir Sly - &Run
sLzuiGElcaA|5:39|Slowdive - Star Roving
5ZUQnr8p1V4|3:50|Sneakbo feat. Giggs - Active
grQDRC6aYFM|3:04|Sofi Tukker feat. NERVO, The Knocks & Alisa Ueno - Best Friend
RPS-Cq4uMFs|2:46|Superorganism - Something For Your M.I.N.D.
I9t4XTOwtEo|5:08|Systema Solar - Yo Voy Ganao
CZvP7PwUAwM|5:17|Tash Sultana - Jungle
r9asrM2_iAc|3:00|Témé Tan - Ça Va Pas La Tête?
5DikyYfYC58|3:17|The Amazons - Stay With Me
2O6duDDkhis|3:57|The National - The System Only Dreams In Total Darkness
6-oHBkikDBg|6:30|The War On Drugs - Holding On
PZCCey_22ws|4:10|The xx - Dangerous
VDvX1hzGZN4|3:14|Tom Grennan - Found What I've Been Looking For
Z8b2mekAWWI|3:39|Toothless - Sisyphus
t6kI2OinJck|4:10|Vessels feat. The Flaming Lips - Deflect the Light
xTjQHfP1KOo|4:07|Washed Out - Get Lost
efPWrIvzGgc|3:16|Weezer - Feels Like Summer`,
  f19: `dEsOTfcT3H8|2:30|Andreya Triana - Beautiful People
6DbbP698Bd0|3:26|Atomic Drum Assembly - Island Life
2TasEMbkFHY|2:38|Bakar - Big Dreams
OEb7Rh-yknQ|3:53|Bantu & Dr. Chaii - Jackie Chan
OA8aw07dpg0|3:59|Bas feat. J. Cole - Tribe
8TTCe9Abppk|3:20|BC Unidos feat. U.S. Girls & Ledinsky - Take It Easy
UlOxYLHBT7A|3:08|Bearson feat. Lemaitre & Josh Pan - It's Not This
Ah0Ys50CqO8|3:01|Billie Eilish - you should see me in a crown
xjt6tZmuoWM|4:23|Bob Moses - Heaven Only Knows
Eiht451O8fM|5:01|Broods - Peach
7gKgb_Hhmao|4:31|Bugzy Malone feat. JP Cooper - Ordinary People
ieL7BHjiyd8|4:59|Childish Gambino - Feels Like Summer
XQGwjhDANVA|4:24|Confidence Man - Out the Window
42XXZvrnHbM|4:43|Courtney Barnett - City Looks Pretty
7yuEXTAPljw|3:08|Crystal Fighters - Another Level
XTPZWG5eLf8|3:47|Death Cab for Cutie - Gold Rush
oeFq3Sta6bY|4:21|Easy Life - Pockets
fgt6luBwzz0|3:24|Ghali - Habibi
05mMkQo5K14|5:36|Gizmo Varillas - Losing You (Baio Remix)
40xG4bMr9F4|3:01|Gorillaz - Sorcererz
Y6SZavbldVI|2:35|Hans Zimmer feat. Vince Staples - Champions League Remix
F9piSuhGjFc|2:34|Husky Loops feat. MEI & Count Counsellor - Everytime I Run
57YOevCrFrQ|2:55|Jacob Banks - Love Ain't Enough
SetClFl10cQ|4:07|Jungle - Beat 54 (All Good Now)
J_lY8z2l_8E|3:28|Kojey Radical feat. Mahalia & Swindle - Water
dC0qfgJJ8mY|3:02|LADAMA - Porro Maracatu (Toy Selectah Remix)
FGzIAaR0V_s|3:07|Lao Ra - Pa'lante
jBnXPwvr0u4|4:01|Logic feat. Young Sinatra - Warm It Up
HhoATZ1Imtw|3:43|LSD - Genius
miC82O_a5GI|3:29|Mansionair - Violet City
L1u6DViEx48|3:03|No/Me - Consistent
eFxz-pyXT8E|3:21|NoMBe feat. Big Data - Drama
tiZxDEXwxUA|3:44|Ocean Wisdom - Tom & Jerry
02tN3Ts3Pw4|3:56|Octavian - Lightning
SlbVgjFvE3I|6:36|Peggy Gou - It Makes You Forget (Itgehane)
L12ORqw6R7A|4:32|Sam Fender - Play God
VPLBrVt3RW8|3:09|Stealth - Truth Is
APy3tpO7XJQ|4:02|Stereo Honey - Where No One Knows Your Name
GWPJs0tur-0|3:43|SUN SILVA - Blue Light
_a4wx5GsVXk|4:24|Tom Misch feat. Loyle Carner & Barney Artist - Good To Be Home
xIHzIofQ_IM|3:33|Tove Styrke - Sway
fPROPYav1dQ|3:27|Wovoka Gentle - 1000 Opera Singers Working In Starbucks
rixlQd0lbFc|3:31|Yolanda Be Cool feat. Kwanzaa Posse - Musika
6FDE09tjdFU|3:36|Young Fathers - Border Girl`,
  f20: `ZBBS4imv1qo|2:56|Major Lazer feat. J Balvin & El Alfa - Que Calor
2j3x0VYnehg|3:28|ROSALÍA & Ozuna - Yo x Ti, Tu x Mi
YmOFafc0Z6o|3:48|Another Sky - The Cracks
2x5Qpk3ZNYU|2:42|half•alive - Runaway
S6sHuJg3py8|3:19|JyellowL - Ozone
9pewGVdnjV8|3:17|Obongjayar - Frens
KWMtY5bSSeg|3:20|Suzi Wu - Highway
qLZAcn9MscE|4:09|APRE - Come Down
BEXlezLx30I|4:02|BJ The Chicago Kid - Feel The Vibe
weIwiyBWeWI|4:07|Buscabulla - Vámono
gdRiKko89Ds|2:25|Cautious Clay - Erase
qLmr3OLOqK0|4:02|Child of the Parish - Before the Moment's Gone
89h5hIt6H0g|3:33|Colouring - Oh My God!
DgeGTu9zkaA|3:48|Danay Suárez - La razón del equilibrio
51xOqgDUu9U|2:45|Dennis Lloyd - Wild West
ETxuFyAL1RU|2:27|Dominic Fike - Phone Numbers
ITg14gb3ofo|4:00|Everyone You Know - She Don't Dance
BNOtVSfdQEE|3:57|Fieh - Glu
VnxYrNRSxQM|3:54|Flume feat. Vera Blue - Rushing Back
h8xZje1jbI0|4:32|Foals - The Runner
e8vbkV7FX10|3:18|Friedberg - Go Wild
tP3YqHqDVVY|3:15|GoldLink feat. Maleek Berry & Bibi Bourelly - Zulu Screams
cjirvFpuLBM|5:49|Hot Chip - Positive
_Rkk5O0xW6M|4:28|Jai Paul - He
2eVlHXwLnAE|2:56|Janice - Hearts Will Bleed
Cd_msPNeItU|3:06|JB Scofield - Stretch It
6Ka7T9A6Nyo|2:41|Jevon - Lil Ze
pVLAe6A9bI8|3:57|Judah & the Lion - Why Did You Run
P8kOM7J1E_M|3:44|Kamakaze & Massappeals feat. Morgan Munroe - Last Night
7ogJwZYlcKI|2:00|Kojey Radical - Where Do I Begin
1GmuDka6pbk|4:45|Loyle Carner feat. Tom Misch - Angel
EBbKVc6KLkM|3:09|Masego - Big Girls
81FeO35TYqQ|4:11|Milky Chance - Fado
QNhhdmDWcJ0|3:21|MNDR - Save Me
ZO5yDOW0e0I|3:31|P Money feat. Giggs - Where & When
lMPz56NjENE|3:59|Pixx - Funsize
XdF2wXc3LuM|2:55|Sampa the Great - OMG
glhwnZeAQts|4:06|Skepta - Same Old Story
9TY_9BImp3Y|3:03|Sofi Tukker - Swing
SPb306rz4AM|3:43|The Knocks & Kah-Lo - Awa Ni
BZu7wgVPw8g|3:56|The S.L.P. feat. Little Simz - Favourites
9T51n3tvZ3M|2:56|Tierra Whack - Unemployed
hwCYZRSLRL0|3:49|Ttrruuces - I'm Alive`,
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
