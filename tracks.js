/* Station song lists rebuilt from the official soundtracks, one upload per song.
   Loaded after data.js and before app.js; anything here replaces that station's old source. */
const TRACK_UPDATES = {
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
