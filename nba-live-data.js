/* NBA Live station song lists. One YouTube video per song: videoId|length|Artist - Song.
   Only songs with an official YouTube upload are included. */
const PRESET_VIDS = {
  l01: `GrmGQeX8naA|6:12|Parliament - Mothership Connection (Star Child)
Rz1Xn1vzOM4|4:33|Naughty By Nature - Hip Hop Hooray
SOHDAuHHhws|4:44|Rahzel - All I Know
-3C6PRr3Rks|4:37|Run-D.M.C. - Don't Stop`,
  l02: `x-NFNTIrRak|3:59|Bootsy Collins - Do the Freak (NBA Live 2001 Mix)
6tlleraRtkc|4:24|Bootsy Collins ft. Brixx - I'm Busy (Off yhe Hook)`,
  l03: `qwe1nxvzJXA|2:44|Moka Only - Crunch (Instrumental)
QPIVTRD_iKU|4:01|Swollen Members - Lady Venom (Instrumental)
kn1hf2CKzWM|3:39|Swollen Members - Deep End (Instrumental)
G2CnXelWBfo|5:12|The Crystal Method - The Winner`,
  l04: `T5WND4daNuM|4:03|Brandy feat. Fat Joe - Full Moon (Precision Mix)
BrvSbVNbMlo|4:02|Brian Rich - Whoa Now (NBA Livestyle Mix)
iwIC4gxr91w|4:15|Hot Karl - Blao (NBA Livestyle Mix)
mpx6CHDz9Kg|4:17|Joe Budden - Drop Drop (NBA Livestyle Mix)
4eeOiGUWQjw|1:59|Just Blaze Feat. Freeway - Let's Go
vfdOUAGxFZ8|4:50|No Good - Ballin' Boy (NBA Livestyle Mix)`,
  l05: `I83hW-pRe6w|3:36|Black Eyed Peas - Hands Up
iO476kD-k0g|3:39|Chingy - Right Thurr (NBA Live Mix)
sMolQcKA0Lo|3:47|Dilated Peoples - Love and War
v5LASJm1HdY|3:42|Freeway - Flipside (NBA Live Mix)
EAgfrE28gpc|4:25|Outkast - GhettoMusick
MMfrRna0AaY|4:04|Sean Paul - Top of the Game`,
  l06: `ORouB87PwPA|2:45|The D.O.C. - Mind Blowin'
GBtdtxosUbw|3:41|Dirtbag - Here We Go
higSCFvmJYg|2:44|Don Yute - Dem Gals (NBA Live 2005 Mix)
whzFUz8OZL4|3:34|Murphy Lee feat. Jazze Pha & Jody Breeze - It's in Da Game
-MZs3I5U5c0|4:02|Pete Rock feat. Kardinal Offishall - Warzone (NBA Live 2005 Mix)
5aNWNXQIld4|3:19|Brand New Heavies - Jump 'N Move
Q4qEpWqhEY4|2:35|Wylde Bunch - Our Lyfe`,
  l07: `H_p8yr6_-sY|3:06|Bishop Lamont feat. Chevy Jones - We Got Next
KcOF8V4lcHI|4:28|Black Eyed Peas ft. Justin Timberlake & Timbaland - My Style
4HdGdBtmZiI|3:11|Chali 2na feat. Anthony Hamilton - Don't Stop
VDvr08sCPOc|3:48|Fort Minor ft. Styles of Beyond - Remember the Name
3I7DpjBDYsg|3:23|Jae Millz - Streetz Melting
Vfe6l5wCfiE|4:54|Jurassic 5 - In the House
LCZiMb_DIjs|3:33|Lupe Fiasco - Tilted
VNJ96imMskk|3:40|M.I.A. - Bucky Done
nTUGVPeQuEk|3:14|Q-Tip feat. Busta Rhymes - For the Nasty
f9q8s2klGYQ|3:10|Stat Quo - Like Dat
2Cacjem-hsk|3:16|Tego Calderon - Mil Cosas`,
  l08: `3NWOPOowCEg|3:29|Braza - Son do Braza
cpVruBgt2yg|3:13|Raptile - Neva Eva
9NPVrEpGanY|4:28|Redrama - I Don't Know What to Tell You
5zZCiovE3aY|3:44|Bossman - Hand Clap
-N4jf6rtyuw|3:01|Gnarls Barkley - Crazy
2GZwbKnjRyE|4:23|Sergio Mendes & Black Eyed Peas - Mas Que Nada
E2ClAqAYXnA|3:26|Pigeon John - Higher?!
cXYJcxCqr-M|4:36|The Coup - My Favorite Mutiny
4jblgJ1WWkU|3:02|Ghislain Poirier - Mic Diplomat
B2DlKf8_8Ck|3:19|Mark Ronson feat. Alex Greenwald - Just
F6I5x0U_XgE|3:24|Robert Randolph & the Family Band - Thrill of It
gz3SnnLmhPU|4:26|dead prez Presents M-1 - Til We Get There
Gl83mI69nX4|4:45|Lupe Fiasco - Kick, Push
kUw9Ej5VLnM|4:10|Jurassic 5 feat. Dave Matthews - Work It Out
UA5fGY7my5o|3:38|Army of the Pharaohs - Gorillas
L2YrRU3ziAs|3:28|Talib Kweli - Listen
-NcrG2PnDBM|2:49|Murs & 9th Wonder - L.A.`,
  l09: `EHDcefQTrts|3:47|The Cool Kids - 88
0rUxoVDo1Uo|4:55|Stephen Marley - Hey Baby
lV3kFKaSiTI|4:10|Dub Pistols feat. Terry Hall & T.K. Lawrence - Running From the Thoughts
IhUmko2z_ds|2:55|Joss Stone - Tell Me 'Bout It
sWUV71G5W8g|3:11|Eve - Tambourine
vngbxwRPIOw|4:05|Mark Ronson feat. Tiggers & Ol' Dirty Bastard - Toxic
G8cOI0Cw-SA|3:15|The Dey - Get the Feeling
N6xoFhkthls|3:52|Datarock - Fa-Fa-Fa
JpIsA7OniXc|8:30|LCD Soundsystem - Us v Them
_OwHWm1yTGo|4:08|DJ Jazzy Jeff feat. CL Smooth - All I Know
QiACa18suRg|3:52|DJ Vadim feat. Emo and Syrus - Fear Feats
iLy-1utLtDQ|3:14|Kid Beyond - Mothership
U5rLz5AZBIA|3:32|Timbaland feat. Keri Hilson - The Way I Are
RtKi9hupO6A|2:20|UnkleJam - Love Ya
t7M1GfN_QzI|4:02|Kevin Michael featuring Wyclef Jean - It Don't Make Any Difference
yJjGMdLDZ_A|2:52|KRS-One & Marley Marl - Hip Hop Lives
RdIHfyR6lm4|4:03|Mr. J. Medeiros - Silent Earth (Ohmega Watts Remix)
VozRFGg7rpk|3:38|Tony Parker - Gametime (PAL Only)`,
  l10: `VrDfSZ_6f4U|3:07|Kid Cudi - Day 'N' Nite
tR0WMdIqxus|3:42|Public Enemy vs. Benny Benassi - Bring the Noise (Pumpkin Remix)
PqX1SkYpNJQ|3:28|N.E.R.D. - Spaz
0059r2faSSM|3:41|The Whip - Blackout
aL7vedz8MxY|4:03|Flipsyde - Champion
Reb3g_IrSH0|3:43|Young Dre the Truth feat. Good Charlotte - Save the Music
AyGZcNsQIJk|3:14|Janelle Monáe ft. The Skunks - Violet Stars Happy Hunting!
9yaEwcmrR4Q|4:18|Ladytron feat. Werdplay & Various - Ghosts (BLESTeNATION Remix)
dRsVZ0c-j_s|2:20|Beck - Walls
MkemEAkr4b0|5:43|Bobby Evans - Freak-A-Zoid Robots (RMXXOLOGY THEME)
zrFI2gJSuwA|3:44|Madcon - Beggin'
U2mdThG4QN0|3:58|Enur feat. Natasja - Calabria 2008
-oF3F1qIDwQ|3:34|Busta Rhymes - Don’t Touch Me (Throw Da Water on 'Em)
a422R4h2bPM|4:48|Damian "Jr. Gong" Marley & Stephen Marley - The Mission
i2wPVO92_xc|3:34|Chromeo - Tenderoni (MSTRKRFT Remix)
UGmO9uLy2OU|3:24|Elephant Man feat. Rihanna - Throw Your Hands Up
muq50a286I8|3:43|Wax Tailor feat. Marina Quaisse & A.S.M. - Positively Inclined
XNyAcCWulks|4:27|Hot Chip - Out at the Pictures
3_IZ5iOfyuM|3:18|Braille feat. Rob Swift - The IV (Not the Roman Numeral for "4")
fKfMN-5_cW4|5:32|Curumin - Caixa Preta
t7RJNSEO8XU|4:25|Chasm feat. Diafrix - Let the Beat Go
Vj03-wiyQkU|5:32|Young MC - Bust a Move (Don Rimini Ravekid RMX)`,
  l11: `OmpLqYONLKY|3:32|88 Keys feat. Colin Munroe - Wake Up Call
WvdlZssxaU0|3:30|B.o.B. - Champion
s63qZVj8ev0|3:41|David Banner & GQ - S.P.I.T.
4lcH4_rX0yA|3:18|Laza - Crank It Out (titled as "Crank it Up")
WgBeu3FVi60|2:53|Matt and Kim ft. De La Soul - Daylight (Troublemaker Remix)
FKfaK3EEf20|3:16|Mick Boogie ft. Kidz In The Hall, Donnis & Daytona - Class of Our Own
t_Z8X_bgEpw|2:26|Mos Def ft. Talib Kweli - History
Pka_X2S5sY0|3:32|Murs feat. Kurupt & Jay Rock - We Ballin'
QOd4xsYdeb8|3:10|Snoop Dogg - Lodi Dodi (LIVE 10)
QQpI8rJYq3g|3:48|Wale feat. Jazmine Sullivan - World Tour
TbFVnaehc30|2:49|Xzibit feat. BJ the Chicago Kid & Poo Bear - Fanatic`,
  l12: `76FjrLjhJ-o|3:59|Ace Hood feat. Anthony Hamilton - The Come Up
pJoL5c91_9s|2:45|Action Bronson - Strictly 4 My Jeeps
GMw65FwtlOI|3:50|Angel Haze - Echelon (It's My Way)
IgtHFpKfodA|4:25|Big Sean - Fire
qmYyqpl8s-U|2:09|Bishop Nehru - Elder Blossoms
uazlmLPfBFY|3:42|Bishop Nehru - Mobb Dizzle
xockkXWWz4I|4:33|Casey Veggies - Young Winners
LAwZQpLUDgM|4:15|Chuckie feat. Lupe Fiasco, Too $hort and Snow Tha Product - Makin' Papers
Tb9wDASXjGI|2:16|Danny Brown feat. Scrufizzer - Dubstep
Do1xw0hMdcs|4:16|Dillon Francis feat. Totally Enormous Extinct Dinosaurs - Without You
vuuUKFYpBpU|3:52|Diplo feat. Boaz van de Beatz, Mike Posner & RiFF RAFF - Crown
nv76KvFV748|4:15|Diplo feat. Faustix & Imanos and Kai - Revolution
zDMi7oAMqKU|2:52|Dizzy Wright - BTT
d-0kQi7YYR0|3:44|Flosstradamus & DJ Sliink - Crowd Ctrl 2.0
NDEYtWcW1YQ|3:45|IAMSU! - Goin' Up
uBml2xDDADU|3:07|Kat Dahlia - Clocks
otahFQnWrNY|3:08|Keys N Krates - I Just Can't Deny
Gw7eiYrnNK8|3:16|Kid Ink - Money and the Power
awlS5PPl8hk|2:46|Logic - Ballin
-jL7O3SA5Cs|2:17|Lorde - Million Dollar Bills
JC5GcTLb0b0|3:20|Major Lazer - Jah No Partial (Heroes x Villains Remix)
fD-zj34mS9I|3:02|Nipsey Hussle ft. Dom Kennedy - Real N*gga Moves (Freeway)
DawrlSwHUiM|2:43|Pusha T - Numbers on the Boards
jUfrXglib7s|3:05|Run The Jewels - DDFH
rEMsjeq43_U|3:42|ScHoolboy Q - Man of the Year
lyLaLcg2BNI|3:47|Skaters - Band Breaker
XbVrrGAEmBA|3:19|Sleigh Bells - Bitter Rivals
CljnDj1IQRw|3:32|Stalley - Samson
X4MSlFq8bNI|6:55|Travis Scott feat. T.I. and 2 Chainz - Upper Echelon
r7B8KYfD7qs|4:36|Vic Mensa - Yung Net Save Peso
ngRW90HCWJI|4:04|Wax Wreckaz - High Grade Riddim`,
  l13: `tkUpy5MI7RQ|1:57|Chuck Inglish feat. Action Bronson - Gametime
LZrDuvF3Ed4|2:21|Daytona - Walk Around (Prod. By Harry Fraud)
nwkdSrnxAiA|4:59|Flatbush Zombies feat. Bodega Bamz - My Team Supreme 2.0
a0ul-BghOAs|3:50|Phantogram - Black Out Days
iH2OdsAGs0A|3:14|A-Trak x Milo & Otis feat. Rich Kidz - Out the Speakers
66bpPG7Ifs0|3:22|Bas - Charles de Gaulle to JFK
nIEENoi2xNk|3:18|Bishop Nehru - You Stressin' (Prod. by Disclosure)
tl_Dq8d6KNY|1:59|813 - Thank You
CbChHPQhXtM|5:53|Brooke Candy - Opulence
91UPuWQ_6nA|3:09|Deluka - Black Magic
DmcNkGytYuY|2:58|Fashawn - Letter F
O5HMohB1GWM|3:09|G-Eazy - Complete
KDa6b6lBlNM|3:34|Gent & Jawns - Fireball
tOOPrBWIwBQ|4:55|Jeezy - Me Ok
MqyCoAgiGnI|4:27|Jeremih feat. YG - Don’t Tell Em
zzO4zqWQLvY|4:08|K CAMP feat. Kwony Ca$h - Money Baby
lopNEThvm3A|4:50|Raz Fresco feat. ChillxWill - Freshest Ever
fF0GRb2rJao|3:44|Rustie feat. D Double E - Up Down
f2vvpG0M61Q|3:40|Smif N Wessun feat. Junior Kelly - Born and Raised
SKqu2kH6cPw|3:52|TeeFLii feat. 2 Chainz - 24 Hours
RbA1Dr10juI|2:38|Tuki Carter - Yeah`,
  l14: `PN-ydYSorgQ|3:57|Casey Veggies ft. Ty Dolla $ign - Wonderful
-CpIqAYOcs4|2:50|CZARFACE ft. Large Professor - World Premier
WM6GaIVabu4|3:12|Fashawn ft. Busta Rhymes - Out the Trunk
AdqBhq6uzLU|3:51|Hoodboi ft. Lido - Palm Reader
uWKHQ5ufV2c|3:46|Hudson Mohawke - Scud Books
CSaazRamno4|3:22|Illa J ft. Moka only & Ivan Ave - All Good Pt. 2
BjLBB-TMa84|3:31|Jamie xx ft. Young Thug & Popcaan - I Know There's Gonna Be (Good Times)
nsiN0W15w0U|4:07|Jidenna ft. Kendrick Lamar - Classic Man (Remix)
fvv7RTbBB-U|3:57|Kill the Noise & Madsonik ft. twoton - Spitfire Riddim
D2Nn339oQOo|3:50|King Los ft. Ty Dolla $ign - Can't Fade Us
7snn_BBZ-xU|2:39|Nick Catchdubs ft. IAMSU! & Jay Ant - Bizness
j8CZ22kK-H0|3:26|Oddisee - Want Something Done
kP-mpVVTXHI|2:12|OverDoz. - Manifesto
dOD9f7wM8W0|4:22|Phony Ppl - Why iii Love the Moon
nwlvDRQvq5w|3:59|R. City - Broadway
B0f5CK-Kljg|3:59|Shash'U - Sunset
4dxaT1nMV5M|3:36|Tommie Sunshine & The Partysquad - Alright (Jesse Slayter Remix)
3qNaoLgHU94|7:42|Travis Scott ft. Future & 2 Chainz - 3500
PkaTnmL3KWs|2:37|Vince Staples - Loca
W447xVntL98|3:51|Your Old Droog - 42 (FORTY DEUCE)`,
  l15: `ob2Fzh6qI38|3:58|2 Chainz feat. Travis Scott - 4 AM
oKXG8vmDrfU|3:40|Aminé feat. Kehlani - Heebiejeebies
lwk5OUII9Vc|4:02|Ayo & Teo - Rolex
cqFs89sCRRg|3:36|Dave East feat. A$AP Ferg - Paper Chasin
j6nJ8QfsLRc|4:06|Ezri - 1/1
1dONxX9rifs|2:56|Gorillaz feat. Pusha T and Mavis Staples - Let Me Out
tHFQo1bRCCE|4:20|Joey Bada$$ feat. Kirk Knight, Nyck Caution & Meechy Darko of Flatbush Zombies - Ring the Alarm
dzY6doznXQM|2:35|Kamaiyah - How Does It Feel
OxKWZfoLwFc|3:47|Kap G - Rings
NLZRYQMLDW4|4:46|Kendrick Lamar - DNA.
sn8YmP48rk0|3:16|Khary - Find Me
F5KgsubkMCA|4:02|Kid Cudi feat. Pharrell Williams - Surfin’
3KHOUnukAR8|3:44|Kyle feat. Cousin Stizz - Want Me Bad
WrsFXgQk5UI|4:16|Lil Uzi Vert - XO TOUR Llif3
BKywT1BQW_M|3:41|Machine Gun Kelly feat. Quavo & Ty Dolla $ign - Trap Paris
Z9doCz9P6Pw|2:46|Mura Masa feat. Desiigner - All Around the World
qz_E3uidr_w|3:03|NAV - NAV
pjtn_P4yU90|3:36|Nick Grant feat. WatchtheDuck - Get Up
REmZhFKmOmo|3:58|Playboi Carti feat. Lil Uzi Vert - wokeuplikethis*
2svrlzRpIPk|3:26|PnB Rock feat. A Boogie wit da Hoodie - Stand Back
E7dvwyjNvek|4:31|Rapsody feat. Anderson .Paak - OooWee
hUjMc-B9OqE|3:14|Rick Ross - Summer Seventeen
w4mkbmMbp7Q|4:01|Russ - I'm Here
0fcbJzKmTm0|4:34|Stefflon Don - Real Ting
_f7fbT3ldL8|3:14|THEY. - U-RITE
eCrozCINP5s|2:42|Tunji Ige - Pounds
oeigKHNdYTo|3:01|Year Of The Ox - Jet Lag
db0A0Jt2Al4|3:15|Yellow Claw - City On Lockdown (Instrumental Mix)`,
  l16: `P0SRStCAceU|3:34|24hrs feat. Lil Pump - Lie Detector
27f6gQ5-G_g|2:56|A Boogie wit da Hoodie feat. Kap G - MIA
1aSjLWoFCKE|3:29|Black Milk - Could It Be*
hTLrY2tJkcc|2:28|Famous Dex - JAPAN*
9L-pHRITk0g|3:16|Flipp Dinero - Leave Me Alone
vUTI4bPdlgE|4:41|J. Cole - ATM*
BQZ8CbKIbew|2:45|Jay Critch - Thousand Ways
lkdd8_LLlIw|2:51|Maxo Kream - Bussdown
vHZgnlZho50|3:56|Migos - Notice Me
QM9xgHibvzM|4:16|Nipsey Hussle feat. YG - Last Time That I Checc'd
kym2egUrrX8|4:55|Phresher feat. Philthy Rich & Derez Deshon - Teamwork
hTz68eOL-ng|2:30|Rico Nasty - Countin' Up
rAAdQQhEc2I|4:27|ScHoolboy Q, 2 Chainz & Saudi - X
gacq5j_Z5Rw|3:36|Shakka - Heart the Weekend
TRZcizdHLGQ|4:22|Tee Grizzley feat. Lil Yachty - 2 Vaults
2mtR7WsHJZ0|3:06|Thutmose - Ride With Me
AweZThT6CM8|3:22|Trouble & Mike WiLL Made-It feat. The Weeknd - Come Thru
XbW3vsLxNgA|4:26|Big Sean & Metro Boomin - Go Legend
wE-If_fBlhE|3:09|Logic - 44 More
h7BzKuelPno|2:48|Swizz Beatz ft. Kendrick Lamar, Jadakiss & Styles P - Something Dirty/Pic Got Us`
};
const ABOUT = {"l01": {"y": "October 31, 1999", "p": "PC, PlayStation, Nintendo 64", "c": ["Tim Duncan"], "n": ["Michael Jordan playable", "Legend All-Star teams"], "m": ""}, "l02": {"y": "October 16, 2000", "p": "PC, PlayStation, PlayStation 2", "c": ["Kevin Garnett"], "n": ["First NBA Live on PlayStation 2"], "m": ""}, "l03": {"y": "October 29, 2001", "p": "PlayStation, PlayStation 2, Xbox", "c": ["Steve Francis"], "n": ["First on Xbox"], "m": ""}, "l04": {"y": "October 8, 2002", "p": "PC, PlayStation, PlayStation 2, Xbox, GameCube", "c": ["Jason Kidd"], "n": ["Freestyle control for dribble moves"], "m": "Shipped with a separate soundtrack CD that went platinum"}, "l05": {"y": "October 14, 2003", "p": "PC, PlayStation 2, Xbox, GameCube", "c": ["Vince Carter"], "n": [], "m": ""}, "l06": {"y": "September 28, 2004", "p": "PC, PlayStation 2, Xbox, GameCube", "c": ["Carmelo Anthony"], "n": ["All-Star Weekend with the Slam Dunk Contest", "Freestyle Air"], "m": ""}, "l07": {"y": "September 26, 2005", "p": "PC, PlayStation 2, Xbox, GameCube, PSP, Xbox 360", "c": ["Dwyane Wade"], "n": ["Freestyle Superstars player types", "First NBA Live on Xbox 360"], "m": ""}, "l08": {"y": "September 25, 2006", "p": "PC, PlayStation 2, Xbox, Xbox 360, PSP", "c": ["Tracy McGrady"], "n": [], "m": ""}, "l09": {"y": "October 1, 2007", "p": "PC, PlayStation 2, PlayStation 3, Xbox 360, Wii, PSP", "c": ["Gilbert Arenas"], "n": ["Hot spots shooting zones", "FIBA international teams"], "m": ""}, "l10": {"y": "October 7, 2008", "p": "PlayStation 2, PlayStation 3, Xbox 360, Wii, PSP", "c": ["Tony Parker"], "n": ["Dynamic DNA: daily updates to player tendencies"], "m": ""}, "l11": {"y": "October 6, 2009", "p": "PlayStation 3, Xbox 360, PSP, iOS", "c": ["Dwight Howard"], "n": [], "m": ""}, "l12": {"y": "November 19, 2013", "p": "PlayStation 4, Xbox One", "c": ["Kyrie Irving"], "n": ["The series returns after a three-year break", "Launch title for PS4 and Xbox One"], "m": ""}, "l13": {"y": "October 28, 2014", "p": "PlayStation 4, Xbox One", "c": ["Damian Lillard"], "n": ["Rising Star career mode"], "m": ""}, "l14": {"y": "September 29, 2015", "p": "PlayStation 4, Xbox One", "c": ["Russell Westbrook"], "n": ["LIVE Pro-Am", "Face scanning via the companion app"], "m": ""}, "l15": {"y": "September 15, 2017", "p": "PlayStation 4, Xbox One", "c": ["James Harden"], "n": ["The One career mode", "WNBA players added"], "m": ""}, "l16": {"y": "September 7, 2018", "p": "PlayStation 4, Xbox One", "c": ["Joel Embiid"], "n": ["Expanded The One", "Create female players"], "m": ""}};
