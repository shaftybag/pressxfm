/* Tony Hawk's Pro Skater station song lists. One YouTube video per song: videoId|length|Artist - Song.
   Only songs with an official YouTube upload are included. */
const PRESET_VIDS = {
  t01: `FV1YVZV-Wb8|2:25|Dead Kennedys - Police Truck
mEBjQ3tL_qA|3:31|The Ernies - Here & Now
bloqIck124s|3:31|Even Rude - Vilified [NTSC exclusive]
XvziPPpryv0|3:07|Goldfinger - Superman
LBQ2305fLeA|3:37|Primus - Jerry Was a Race Car Driver
3PAcdxCAGoQ|2:03|The Suicide Machines - New Girl
v07O8VhTzlQ|2:42|Unsane - Committed
Gz29l0ThdyQ|1:54|The Vandals - Euro-Barge [NTSC exclusive]
Dv6Hf2fXRbc|6:49|Grand Unified - Le Hot 99 [PAL exclusive]
u7fl_rVgsog|4:10|Aim ft. YZ - Ain't Got Time to Waste [PAL exclusive]
cS7lAbHozlw|6:20|Aquasky - Blue Thunder [PAL exclusive]`,
  t02: `Rm1nCYOZB-s|3:40|Rage Against the Machine - Guerrilla Radio
2s7paN4AHpE|2:05|Bad Religion - You
kl1hgXfX5-U|3:32|Anthrax and Public Enemy - Bring the Noise
lsV500W4BHU|3:08|Powerman 5000 - When Worlds Collide
dVd8WMUOjyY|3:48|Naughty by Nature - Pin the Tail on the Donkey
x7qwxiX94Bo|4:06|The High and Mighty ft. Mos Def & Mad Skillz - B-Boy Document '99
UUrqqq84q0s|2:30|Consumed - Heavy Metal Winner
jKdlDKXHEew|3:34|Dub Pistols - Cyclone
3FGODbWgslk|1:56|Swingin' Utters - Five Lessons Learned
qnWZsHXPK7A|3:47|Styles of Beyond - Subculture
aqh-pg-Py_I|2:43|Millencolin - No Cigar
0QiQhpHXrvc|3:50|Alley Life ft. Black Planet - Out With the Old
ImIpGwdvuqs|2:58|Lagwagon - May 16
UcJ-2ywFun4|3:31|Fu Manchu - Evil Eye
oVZN84cEPac|3:46|Fin.K.L. - Now
fcHR7vGqw9k|4:10|Fin.K.L. - Waiting For You`,
  t03: `skdE0KAFCEA|2:14|The Ramones - Blitzkrieg Bop
dOK_Yy97VTI|3:52|Red Hot Chili Peppers - Fight Like a Brave
3mbvWn1EY6g|2:45|Motörhead - Ace of Spades
0oB1HT7C9kI|2:59|Rollins Band - What's the Matter Man
qlUamW5nLaU|3:44|House of Pain - I'm a Swing It
g5xJBKVGTGs|3:53|Xzibit - Paparazzi
wYxOS26Y-KY|4:33|Ozomatli - Cut Chemist Suite
-NPLYBIwjjg|3:22|Alien Ant Farm - Wish
_b_zT6mdN3c|3:22|Redman - Let's Get Dirty
QmA405FpxqY|3:45|Del the Funky Homosapien - If You Must
vsFleLGbcEo|3:06|AFI - The Boy Who Destroyed the World
Az0lwtU0UN8|2:42|The Reverend Horton Heat - I Can't Surf
v0eQrvCNFL8|3:07|Adolescents - Amoeba
8dZ13EbrsKk|3:28|CKY - 96 Quite Bitter Beings
0c4XTO9IyC0|2:26|Zebrahead - Check
QnKOblhwhrk|1:59|Guttermouth - I'm Destroying the World
rSB1hWb-uv4|3:57|The Nextmen - Amongst the Madness`,
  t04: `CiJeSSzu9Bo|3:37|AC/DC - TNT*
merKjCcpxVY|2:33|Aesop Rock - Labor
Xssze9dU47I|1:53|Agent Orange - Bloodstains (Darkness Version)* (labelled as "Speed Kills" in game)
F_P87oWjqg4|3:13|Avail - Simple Song*
bJVGxlgVHhI|3:09|The Bouncing Souls - Manthem*
gy1DrKYnPz8|3:35|The Cult - Bad Fun
NQFRmDgBwcg|4:47|De La Soul - Oodles of O's
qWwbHygjHrM|3:34|Delinquent Habits - House of the Rising Drum*
4slsQZkcIG0|3:02|The Distillers - Seneca Falls*
JpEdD1-6zOo|3:50|Eyedea & Abilities - Big Shots
n2Uns3FX80k|1:54|The Faction - Skate and Destroy
89NjEeHku8o|4:09|Flogging Molly - Drunken Lullabies
y9lNbNGbo24|3:46|Gang Starr - Mass Appeal
_SekuJMJvgw|2:33|Goldfinger - Spokesman*
uS1yYI3Bl_g|4:12|Haiku d'Etat - Non Compos Mentis
XVV7TQ7eVuI|3:18|Hot Water Music - Freightliner
WxnN05vOuSM|4:51|Iron Maiden - The Number of the Beast
EpAqIE2-XxI|3:02|JFA - Beach Blanket Bongout (labelled as "Beach Blanket Bongload" in game)
Z_63ZZRLylE|3:31|Less Than Jake - All My Friends Are Metalheads (missing "Best" in title)
e_EK3uYTIN0|3:50|Lootpack - Whenimondamic*
gUV1_xXltxw|2:53|Lunchbox Avenue - Everything and Anything (PC Exclusive)
bI4xV6xb4MI|2:58|Lunchbox Avenue - Standing Still (PC Exclusive)
HqB_GwvVNm0|3:55|Nebula - Giant*
7vQeTyuejps|4:35|N.W.A - Express Yourself
jdvikkN4I_A|3:24|The Offspring - Blackball*
zrFOb_f7ubw|5:37|Public Enemy - By the Time I Get to Arizona*
xn_o3zEomeY|1:54|Rocket from the Crypt - Savoir Faire
Qx0huz6TiLo|2:49|Run-DMC - My Adidas*
K07Yq4zGTcI|3:32|Sex Pistols - Anarchy in the U.K.
CEtm75L0NAw|1:51|System of a Down - Shimmy*
IzX3WKJ-C_o|3:01|Toy Dolls - Dig That Groove Baby*
ZPoZ2_6mWao|2:16|US Bombs - Yer Country*
y6MkKe9fFj4|4:18|WSZ & CNE - Chcą ciągnąć od nas
kmXFLv26428|3:50|WSZ & CNE - J.A.K
1mcdqviAGZs|5:04|Fisz - 30 cm
8oWap4kNWkE|4:26|Mezo - Rejs czwarty
dwTeVsSBKDk|3:04|O.S.T.R. - Początek
G5Ck_mU0xC0|4:29|Sweet Noise - Wszystko
LETZBmeSnpY|4:11|Tede - 360 stopni`,
  t05: `r5uhs5BUP_0|3:03|Aceyalone - Rapps on Deck
PrTnMbIhFNo|2:49|Alkaline Trio - Armageddon
qcrjtQSNdzQ|2:44|Anacron - A Prototype
iPRkURH8pCk|2:40|Assorted Jelly Beans - Rebel Yell
YeZoWIPW7iY|2:25|Authority Zero - Everyday
pbk92npiF9s|1:42|Bad Religion - Big Bang
M2u34I_3bJY|4:02|Blind Iris - Drive
BnALU6B5Jj4|2:31|Bracket - 2RAK005
WRwUbSy7HnE|3:15|Busdriver - Imaginary Places
Tj3pjDxMcTA|2:56|Camarosmith - It's Alright
FBJghl_wmto|6:09|Cannibal Ox - Iron Galaxy
K3B3XPAGwXM|3:32|Clutch - Impetus
zRHD0fOk7v0|6:00|Dan the Automator feat. Kool Keith - A Better Tomorrow
J95WlLaeFmo|4:57|Deltron 3030 - Positive Contact
-7EXoSLrTWU|4:13|DJ Qbert - Cosmic Assassins
xDN5GmYcVwY|2:36|Dropkick Murphys - Time to Go
tQUzrZ2Ts_0|3:11|Entombed - To Ride, Shoot Straight and Speak the Truth
huqWJlT8Y4c|3:35|Five Horse Johnson - Mississippi King
4_R0uSGzCKw|1:36|Flamethrower - I Want It All
GQlZPz9uh8k|3:37|Fu Manchu - California Crossing
YKvGcFW57Vw|2:59|G.B.H. - Crush 'Em
OmsXYwrZxV8|4:31|High On Fire - Hung, Drawn and Quartered
B43QYho_iGs|2:38|Hot Water Music - Remedy
pPQhEn2sJpE|3:38|In Flames - Embody the Invisible
63dlJ8a2yOI|4:15|Jane's Addiction - Suffer Some*
VM__6mzyahA|4:44|Juggaknots - The Circle (Part I)
YietowKD0vo|4:03|Jurassic 5 feat. Percee P. & Big Daddy Kane - A Day at the Races
Tc6S2bNgCyg|4:14|KISS - God of Thunder (Live)
Gcj34XixuYg|3:53|KISS - Lick It Up (Live)
YT8woJin9Sc|4:19|KISS - Rock and Roll All Night (Live)
lpbWouusOSc|3:35|L.A. Symphony - King Kong
5m4-5WSkJDg|2:02|Mastodon - Crusher Destroyer
G2Nuko5Moek|4:01|Mr. Complex - Underground Up
lO30Hl1PB9Y|2:36|Mr. Dibbs - Skin Therapy
e5PnuIRnJW8|4:08|Nas - The World Is Yours
n-ksnfj7_a4|2:38|Nine Pound Hammer - Run Fat Boy Run
spLm306p1k0|3:10|NOFX - The Separation of Church and Skate
BjAU30imGdc|1:58|Orange Goblin - Your World Will Hate This
3eaj_lnN9q0|1:29|Paint It Black - Womb Envy
p4IUayilTf4|3:45|People Under the Stairs - The Next Step II
UC5XbyV4OFE|3:14|Queens of the Stone Age - You Think I Ain't Worth a Dollar, but I Feel Like a Millionaire
a7F2HfM9OYY|2:29|Quasimoto - Low Class Conspiracy
NkAe30aEG5c|5:13|Refused - New Noise
KPhul-LsPJE|2:47|Rise Against - Like the Angels
1eAMiuA1v6Q|2:03|Rubber City Rebels - (I Wanna) Pierce My Brain
P2RMLTbguTE|1:54|S.O.D. - Milk
BusS5HDKIsA|4:08|Solace - Indolence
IVD3KJvonBY|2:02|Smoke Blow - Circle of Fear
bnIhXVQ-424|3:33|Social Distortion - Mommy's Little Monster
on6DxBgfsDY|2:36|Stiff Little Fingers - Suspect Device
_dC48Y4Fk34|2:11|Sublime - Seed
m5SxGE9JDRU|2:06|Superjoint Ritual - It Takes No Guts
nsI-ZfKsqqA|3:29|Supernatural - Internationally Known
tBD5CTqHw94|3:49|The Addicts - Viva La Revolution
bjtwD_Sc570|2:19|The Browns - American Werewolf in Calgary
IvG3is7Bm1w|1:53|The Clash - White Riot
ddTWBJslPFA|2:46|The Explosion - No Revolution (original Flash Flash Flash version)
qJjN2Rjyqjg|3:07|The Hellacopters - (Gotta Get Some Action) Now!
HuVenfL6_y0|4:05|Transplants - California Babylon
Ppw0GXs4t4g|5:16|Unida - Black Woman`,
  t06: `wgGAc3y9uUI|2:06|25 ta Life - Over the Years
AaPxGsOKnRk|4:02|Aesop Rock - No Jumper Cables (DJ PaWI Remix)
gbEwHJX95QE|4:21|Atmosphere - Trying to Find a Balance
wt_0zxgXoUU|2:56|Audio Two - Top Billin'
H9CS6kPVx-I|4:30|Brand Nubian - Punks Jump Up to Get Beat Down
KTO_luCFnMU|3:29|Camaros - Cheesecake
MOwuLPakcjg|1:30|Das Oath - Awesome Rape (censored as R***)
-3YbedLa5I0|3:09|Dead Boys - Sonic Reducer
u6AkbDwhwls|3:26|Disturbed - Liberate
9mjp61YNyok|3:48|Diverse - Certified
ABIObWwWEMc|4:21|Faith No More - Midlife Crisis
UCENTf_LWYA|3:07|Frank Sinatra - That's Life
_WAC3pzLaxk|5:05|Grand Puba - I Like It
iVrfaZos0OY|4:02|Handsome Boy Modeling School - Holy Calamity
uaP6KgwbOvo|2:59|Jimmy Eat World - Pain
1WaV2x8GXj0|2:36|Johnny Cash - Ring of Fire
gtSFtvXgeRk|2:25|Joy Division - Warsaw
Nh2vPCRRRNA|4:48|Lamb of God - Black Label
rW2ia3G1td8|3:04|Less Than Jake - That's Why They Call It a Union
9H7XZAX7_fg|3:33|Libretto feat. Lifesavas - Volume
6o1okZNT3gU|4:01|Living Legends feat. Slug - Night Prowler
TU3NzBSlCr0|1:29|Melvins - Sweet Willy Rollbar
beWvPkYHaic|4:09|Metallica - Whiplash
AV4qTnYPDTY|2:55|Ministry - No W (named "No" in-game)
XY46IIEH1mE|3:55|Nebula - So It Goes
1ORZn0xKFhM|4:31|Pete Rock & CL Smooth - Soul Brother #1
CinJuVtdp3Y|3:42|Rancid - Fall Back Down
H3tdhMazGC8|4:04|Red Hot Chili Peppers - The Power of Equality
4NddP9REfCY|4:42|Steel Pulse - Born fe Rebel
2Hs6PxPocmQ|2:01|Suicide Machines - High Anxiety
fyMS4rOCKBs|2:31|The Casualties - Unknown Soldier
CUlh-VlmI7M|3:46|The D.O.C. - Whirlwind Pyramid
F6uW7q8mFOs|3:15|The Distillers - Beat Your Heart Out
NFeUko-lQHg|2:26|The Doors - Break on Through (To the Other Side)
h7hkGyw9AlM|2:57|The Explosion - Here I Am
H_4WxHOKv5Y|1:44|The Germs - Lexicon Devil
eqohFlBAHrs|4:11|The Hiss - Back on the Radio
WpaPhdciqe4|3:36|The Living End - End of the World
hx_ojsx8twQ|2:42|The Ramones - Rock n' Roll High School
mcCK99wHrk0|6:16|The Sugarhill Gang - Rapper's Delight
JO7TZGgBbOw|4:32|3 Inches of Blood - Deadly Sinners
Gnb9vljBLTg|5:27|Ultramagnetic MC's - Ego Trippin
JZwPcPy04AQ|4:44|Violent Femmes - Add It Up
a1lvU4fwIX0|2:50|Ween - It's Gonna Be a Long Night
ZKp1TjP__rg|2:25|X - Los Angeles
DYUXv8k66IE|1:40|Zeke - Long Train Runnin'`,
  t07: `09LRtOt979A|3:26|7 Seconds - We're Gonna Fight
wuYZnlCqx0M|3:28|Alkaline Trio - Wash Away (Beneath the Shadows)*
d-eV_EhLJqY|5:11|An Endless Sporadic - Sun of Pearl
YjuyS3zB_xw|2:12|Bad Religion - We're Only Gonna Die
wDUYCyajDcs|2:27|Black Flag - Rise Above~
ReqXJHK-9Fk|4:21|Bloc Party - Like Eating Glass (Tony Hawk Mix)
nhzGbHnolB0|3:54|Bobot Adrenaline - Penalty Box
uXQ11rD_Hwg|5:08|The Mohawks (Breakestra cover) - The Champ
sDwcHUeG6Nc|2:41|Circle Jerks - Wild in the Streets
R-rDQs5NOP4|3:27|Dead Kennedys - California Über Alles~
q2jdne6GVHQ|4:00|Death from Above 1979 - Little Girl
6E7NqfrBe14|1:21|Dropkick Murphys - Who Is Who*
_7JY4XC39fE|3:22|Emanuel - Search & Destroy~*
CP7pPIxjLRA|2:03|Fall Out Boy - Start Today*
WNiMHMWINH0|3:22|Fatlip - What's Up Fatlip?
1W7v0IGHjak|4:00|Felix Da Housecat - Everyone Is Someone in L.A.
rxeQHQQwiZ0|4:09|Frank Black - Los Angeles~
Dvcg59wahkE|2:49|From Autumn To Ashes - Let's Have a War*
EzJhjjuBVhw|1:52|Good Riddance - 30 Day Wonder
A1OqtIqzScI|4:42|Green Day - Holiday~
oBc-5wTSFWQ|4:47|High On Fire - Devilution
2vwSoylmLz4|1:47|Hot Snakes - Time to Escape*
iSGCiFNowcI|5:34|Lair of the Minotaur - Warlord
oq4Iv4Euuxg|2:49|Mastodon - Iron Tusk
-JRF7OzQDvU|3:29|Molemen ft. Slug, Aesop Rock and MF DOOM - Put Your Quarter Up
Ahq4blDfU5s|3:18|Mötley Crüe - Live Wire
uTbqGrwgOio|2:12|My Chemical Romance - Astro Zombies*
HDCOOReXXOE|3:34|Oingo Boingo - Who Do You Want to Be?~
fgnD5k0BdHY|4:33|Pest - Duke Kerb Crawler
GvjGipvKaF0|2:10|Pig Destroyer - Gravedancer
gZCh6wzZxuI|1:18|Prefuse 73 - The End of Biters - International (Incorrectly listed as "One Word Extinguisher" in-game)
gEYvfxtUxpg|3:43|Public Enemy ft. Ice Cube and Big Daddy Kane - Burn Hollywood Burn
jkLu-7kx9YQ|0:54|Rise Against - Fix Me*
v9AUMW9t4uA|3:40|Rob Sonic ft. Hangar 18 & Creature - Sniper Picnic
nw8ecaXeG2o|3:02|Saves the Day - Sonic Reducer~*
a4E0I4n9G58|5:44|Scissor Sisters - Filthy/Gorgeous
WNkrNUvfHvA|3:49|Senses Fail - Institutionalized*
gwj76ui045g|2:09|Sham 69 - Borstal Breakout
sHMSVRsBYd0|2:20|SNFU - Better Homes and Gardens
2h1Ans1--h8|3:42|Strike Anywhere - Question the Answer
mUrlDpulpgM|2:23|The Bled - House of Suffering*
89aKm-7WwLQ|3:20|The Bravery - Unconditional
CCfGXKu3hrM|2:21|The Casualties - Get Off My Back
LZ5l2bmjRjw|2:50|The Doors - Peace Frog
XunsVKC1JYg|4:08|The Faint - I Disappear
5yU7XUT3zI0|2:47|The God Awfuls - Watch It Fall
G0twif4Vdos|3:33|The Network - Teenagers from Mars
1G7DqamgaL0|2:02|The Riverboat Gamblers - Hey! Hey! Hey!
EPhyInSLtwo|1:35|The Thunderlords - I Like Dirt~
UbAjxltPmuI|4:37|Thrice - Image of the Invisible
BPn6Flj_xvo|4:08|Tommy Guerrero - Organism~
rYg5c_LrsRk|3:44|Venom - Black Metal`,
  t08: `Rx_BWbS305k|3:58|+44 - Lycanthrope
U8tWEhGNcls|1:35|Bad Religion - Social Suicide
Mc4urYv5b44|4:01|Black Mountain - Druganaut
nlkvn7LTDnw|4:01|Charizma & Peanut Butter Wolf - Devotion
oO6SGqecJ3A|4:11|Claus Grabke - Cause I Can (credited in-game as "Cause")
_fy98V2tQiY|2:32|Cryptic Slaughter - Lowlife
eiAIo0l1F9I|3:44|Damian Marley - Move
R_dXMrssU_o|2:38|Dead Milkmen - Punk Rock Girl
YMNrBHpsHZQ|2:00|Die Young (TX) - Anthem of the Prodigal Son
2rOWmXxdXic|3:18|FunkFace - Zoo York City
RkaUFB-EASI|2:50|Gnarls Barkley - Gone Daddy Gone (Violent Femmes cover)
dWYPtCCYDas|3:22|Gym Class Heroes - The Queen and I
sYyeGX2rgpI|4:18|Hieroglyphics - At the Helm
tlkGyDybdT4|3:53|The Hold Steady - Your Little Hoodrat Friend
gUaFD4JFU8c|3:03|Immortal - One by One
VRzRSCRZweY|3:35|Jaylib* - The Red
y25t6YqxDOw|2:31|Joy Division - Interzone
lk5iMgG-WJI|3:40|Kasabian - Club Foot
lezoqO0d4g4|3:07|Klaxons - Gravity's Rainbow
vQSI-rUUYqA|4:18|Kool & The Gang - Summer Madness (Project 8 Version)
voNt4Mh4BbM|3:05|Legitimate Business - 80 on 80
opl92VGFFRI|2:44|Liquid Liquid - Optimo
SWz8o1-vze0|6:59|Ministry - Stigmata (Remix)
jcD8CWIjctM|4:05|Monty Are I - In This Legacy
9hXLAt9BE6E|3:36|Nine Inch Nails - Getting Smaller
old-VkM6SjM|4:30|Primus - American Life
VAyhzKfZb7c|2:32|Ramones - I Wanna Live
TnRZhLRv6eM|4:52|Slayer - Angel of Death
6c4dQgc2rWI|1:00|Sonic Youth - Nic Fit
F3JwrwjvPaw|1:35|Supersuckers - Goodbye
E7zrsaFPULQ|2:50|The Channeling - The Frighteners
THPDXSgSqoM|2:16|The Cure - Plastic Passion
NjI--tarYLE|5:47|The Sword - Iron Swan
AeOgg-v7F-c|2:52|The Throwaways - You're Not the Only One
04Ly24qakrI|3:29|The Walkmen - This Job is Killing Me
1xUB_Vu-6D8|3:23|Thine Eyes Bleed - Without Warning
EA2LwSDbNGc|0:56|Thunderlords - Ice Cream Headache
g7MiWIUjY_U|4:24|Toots & the Maytals - Time Tough
s8xmNI7EYZE|1:58|Transplants - Pay Any Price
4_FN72rqQBw|3:53|Typical Cats - Any Day
tDOoKO6Xemo|4:24|Ugly Duckling - Smack
zNklEba7bHQ|3:13|Voltera - Do What Your Daddy Say
IRsc57nK8mg|3:02|Wolfmother - Woman
DUeaTx2qy8Q|2:04|Zeke - Kill the King
CAPtWy9TEWQ|2:02|Blackalicious - My Pen and Pad
w7CIaY51b-A|3:22|Danzig - I'm the One
XiiUDa3CM-o|2:08|Stay Gold Pony Boy - Communist Parties
lPNtx57PW_s|3:04|The Walkmen - Tenley Town`,
  t09: `1qm8YErb5d4|3:20|Airbourne - Girls in Black
q6kxxKtienQ|3:04|!!! - All My Heroes Are Weirdos
iDyH2tfADA4|4:00|Angels & Airwaves - Secret Crowds
iv5b1j8OH2Q|2:09|Anglo Jackson - Motorbike
2T9wSyXrxiA|3:03|At the Gates - Slaughter of the Soul
_xz2kr4ovZs|2:08|Bad Brains - Banned in DC
QlhOg3wif0c|3:16|Beastie Boys - Electric Worm
cZ5Cmf0QS3s|3:55|Blackalicious - Your Move
FY-ATnIMjrY|3:19|Bloc Party - Version 2.0
iTuQ7c1Uttg|4:24|Cymande - Fug
zyQ3_r4a3DE|2:47|Dag Nasty - Circles
IoJO6w5X2Q4|4:45|Deadbolt Zen - Everything Changes
lXLO0T2Eg6M|5:31|Divine Era - The Sound of Words
J7a2d-4XLdw|2:57|DJ JS-1 ft. L.I.F.E. Long & Immortal Technique - Audio Technician
fnqDxNdbci0|2:36|El-P - Up All Night
BZuJpgX_j9c|3:05|Folk Implosion - Natural One
SBjQ9tuuTJQ|4:30|Foo Fighters - The Pretender
EHhoXh_u8C4|3:12|Fu Manchu - We Must Obey
a4sFg2kcjEY|6:53|Funky 4 + 1 - Rappin' and Rocking the House
0bCeQNOClQw|3:42|Future Pigeon - Gift Tax
FAhzjsUIO0w|3:33|Gallows - Come Friendly Bombs
tl4BOG3SmCk|2:02|Gorilla Biscuits - Hold Your Ground
KY_BBaIuTC8|3:44|Jimmy Castor - It's Just Begun
_ClWTQPMHcA|3:51|Jurassic 5 - Radio
nKRmsIWXHnQ|4:05|Lyrics Born ft. KRS-One and Evidence - Pack Up (Remix)
8p92b9ZSIYc|4:10|Maylene and the Sons of Disaster - Memories of the Grove
iTwR9W55rTU|3:24|Motorcity Daredevils - Bear in the Air
rWvL9k7ccvE|2:22|Nation of Ulysses - You're My Miss Washington D.C.
J6EDW5WFb2M|3:03|Nirvana - Breed
_Mtm6GqpPW8|3:14|Oh No ft. J. Dilla and Roc C - Move Part 2
C0_sF1RKyCY|4:12|Paris - The Devil Made Me Do It (Poach a Pig Mix)
cby4vjy23xI|3:32|Percee P - Throwback Rap Attack (Madlib remix)
wir1eGk3bQ8|2:54|Pierce the Veil - I'd Rather Die than Be Famous
R_SqtCNhv44|4:05|Pig Destroyer - Loathsome
dYuQY4zKw70|2:28|The Reverend Horton Heat - Baddest of the Bad
26XzrCrC9mg|2:11|Revolution Mother - Come On
DelSAbM7QrM|5:25|Roots Manuva - Chin High
SrXfpAPyteg|6:15|Sayvinyl - That's Entertainment
HLNRfu7Qn6Y|3:32|Silversun Pickups - Well Thought Out Twinkles
HjNTu8jdukA|3:54|Slick Rick - Children's Story
Ro8shNTlzTY|3:58|The Smashing Pumpkins - Tarantula
9do72R6yyqo|2:33|Snapcase - Energy Dome
JREDLlioTrg|2:35|The Bled - Starving Artiste
lvmoVYGUQKQ|3:56|The Clash - Clash City Rockers
QKYREsz6AlQ|3:33|The Cramps - Garbage Man
b9vl9MbLmfM|3:23|The Icarus Line - Gets Paid
LokWq1KI22Q|2:38|The Kooks - See the World
W6y5hisXx7s|3:43|The Octopus Project - Music is Happiness
uWepTCBBnLo|6:18|The Rolling Stones - Sympathy for the Devil
iin88DxJlpo|3:23|The Sex Pistols - Holidays in the Sun
5VmORkY7390|4:46|Twilight 22 - Electric Kingdom
KKre2885_Cw|5:03|Voltera - It Beats for You`,
  t10: `kl1hgXfX5-U|3:32|Anthrax and Public Enemy - Bring the Noise
XvziPPpryv0|3:07|Goldfinger - Superman
lsV500W4BHU|3:08|Powerman 5000 - When Worlds Collide
UUrqqq84q0s|2:30|Consumed - Heavy Metal Winner
ImIpGwdvuqs|2:58|Lagwagon - May 16
aqh-pg-Py_I|2:43|Millencolin - No Cigar
2s7paN4AHpE|2:05|Bad Religion - You
9EjS757ufhs|3:24|Pigeon John - The Bomb
_8GHVbWLqy8|2:44|Lateef the Truthspeaker - We the People
xxaW--_LHCs|3:47|Pegasuses-XL - Marathon Mansion!
mt1MSA3D-78|3:13|Apex Manor - Teenage Blood
MCaQEMcSaQE|2:52|Telekinesis - Please Ask for Help
7Y5xg6Cb8BA|4:05|El-P ft. Trent Reznor - Flyentology (Cassettes Won't Listen Remix)
TAfSx4lpMBY|3:33|Middle Class Rut - USA
EFqjDXy9s5A|8:36|Metallica - All Nightmare Long`,
  t11: `bTN1JLGKt6c|3:34|Anti-Flag - Stars and Stripes
ul_SvctiuXY|3:19|Atmosphere - Southsiders
6uiRWq9ppyA|2:50|Black Pistol Fire - Hipster Shakes
3TP0iJSzLxU|2:06|Bully - Milkman
74TP8QhupLU|4:33|Cloud Nothings - I'm Not Part of Me
ELRvdyMwVQw|3:37|Cold Cave - A Little Death to Laugh
GRZQADagRNc|3:20|Connie Price and the Keystones - International Hustler
hFQu1-2Jqb8|3:01|Crass Mammoth - All 149
C1g_7x2jCwU|3:10|Deaf Poets - Degenerate Mind
R4ZJ65oxyQQ|2:50|Death - Keep On Knocking
rJz0rq1gVLk|4:02|Death from Above 1979 - Virgins
StwuaqgDYeo|3:19|Deer Mother - When the Wolves Come Out
nhp4y3SX5Pc|4:30|Doomtree - Mini Brute
f3_AOJVrXc8|2:41|Fake P - Rorschach
3M-ZdxlDgz0|3:07|Family Force 5 - Raised by Wolves
ELuSUekYZIg|3:40|Four Year Strong - Go Down in History
yuOjVjDwDLI|2:52|Harlan - Moment to Myself
1jvqZyXXvkM|3:21|Hundred Visions - Our Ritual
ykbQgClAutc|4:05|Hungry Hands - Highline
lAo389WHcJo|3:23|Icon for Hire - Cynics & Critics
EzZ4zqTabvE|3:52|Killer Be Killed - Wings of Feather and Wax
NdMeiRlOz1o|3:31|New Politics - Everywhere I Go (Kings & Queens)
PeQQHiMQ-bE|3:17|Plague Vendor - Black Sap Scriptures
xlcywgEMuGI|3:56|Ratatat - Cream on Chrome
ere2Mstl8ww|3:48|Royal Blood - Little Monster
tcpI2DVruY0|2:15|The Schizophonics - Rat Trap
pVY0G-uJCBo|3:46|State Champs - Secrets
KkLwWYiYn_E|3:12|Temples - Shelter Song
AwAdhvvGFlo|3:21|The Orwells - Who Needs You
3Psg5hdbMJg|3:20|The Sheds - Bad Things are Bad
UQ13nr6urIo|3:59|Yogi and Skrillex feat. Pusha T, Money Good and Troll Face - Burial`,
  t12: `O3pyCGnZzYA|3:55|A Tribe Called Quest - Can I Kick It?
0qGPKq5of_g|3:20|A. Swayze & The Ghosts - Connect to Consume
uYjx009AjkM|2:34|Alex Lahey - Misery Guts
HI_Mjna1Q5c|2:16|All Talk - Let's Do It
VXTexJTgEHw|2:16|American Nightmare - Life Support
624W0tv-w-A|4:58|The Ataris - All Souls' Day
WvA-EHXabJY|2:31|Backchat - Step It Up
sucSnEIWf2g|3:11|Baker Boy - In Control
vB254q7o0lg|3:31|Black Prez ft. Kid Something - The Struggle
N6JbwiVl-8g|4:08|Billy Talent - Afraid of Heights
xei6JI4BAOA|2:14|CHAII - South
fbuavydpW6I|2:59|Charlie Brown Jr. - Confisco
rSyOf1vuhK8|2:40|Cherry Kola - Something to Say
52_TWSLhzcU|2:59|Chick Norris - Made Me Do
t4vllkEzQJ0|2:41|Craig Craig ft. Icy Black - Stomp
01pr_x4Mvfc|3:19|Crush Effect ft. Karra - Coming Through
vLelyVoB4v4|2:11|Destroy Boys - Duck Eat Duck World
zxzfPbBgknk|3:40|DZ Deathrays - IN-TO-IT
ztlZq_qqu-4|3:32|FIDLAR - West Coast
U5oI8aoPhJs|3:20|JunkBunny - Sedona
y8yvtX9GzHA|3:01|Less Than Jake - Bomb Drop
wSdT-SArM2Q|3:33|Machine Gun Kelly - Bloody Valentine
Mxfy_0R2uzc|3:54|Merkules ft. Hopsin & Tech N9ne - Bass
zODdo01DfR8|3:45|MxPx - Let's Ride
7kecW5p0b5I|3:57|Pkew Pkew Pkew - Mid 20's Skaterboader
3o9bMn7XWIQ|3:09|Rough Francis - Deathwire
Ng_KBDfDlz4|2:39|Screaming Females - Let Me In
MQOG5BkY2Bc|2:51|Skepta - Shutdown
xH8ochBhV_E|2:34|Spilt Milk - Run It up Pt. II
7ojj0bgSfp8|2:55|Strung Out - Firecracker
XINAJ7jgg6Y|2:35|Sublime - Same in the End
13hKf-piOVY|2:11|The Super Best Frens Club - Like This
jAl1TbbChLs|4:00|Token - Flamingo
1H4KIe8nyYg|2:26|Tyrone Briggs - Lose Control
sctfLwN-r5o|3:11|Viagra Boys - Slow Learner
WBcveX82KAk|3:20|Zebrahead - All My Friends Are Nobodies
3PAcdxCAGoQ|2:03|The Suicide Machines - New Girl
Gz29l0ThdyQ|1:54|The Vandals - Euro-Barge
FV1YVZV-Wb8|2:25|Dead Kennedys - Police Truck
mEBjQ3tL_qA|3:31|The Ernies - Here & Now
bloqIck124s|3:31|Even Rude - Vilified
XvziPPpryv0|3:07|Goldfinger - Superman
LBQ2305fLeA|3:37|Primus - Jerry Was a Race Car Driver
Rm1nCYOZB-s|3:40|Rage Against the Machine - Guerrilla Radio
2s7paN4AHpE|2:05|Bad Religion - You
YhpAcD8HI2g|3:32|Anthrax & Public Enemy - Bring the Noise
lsV500W4BHU|3:08|Powerman 5000 - When Worlds Collide
dVd8WMUOjyY|3:48|Naughty by Nature - Pin the Tail on the Donkey
UUrqqq84q0s|2:30|Consumed - Heavy Metal Winner
jKdlDKXHEew|3:34|Dub Pistols - Cyclone
3FGODbWgslk|1:56|Swingin' Utters - Five Lessons Learned
qnWZsHXPK7A|3:47|Styles of Beyond - Subculture
aqh-pg-Py_I|2:43|Millencolin - No Cigar
ImIpGwdvuqs|2:58|Lagwagon - May 16
UcJ-2ywFun4|3:31|Fu Manchu - Evil Eye`,
  t13: `UtfkrGRK8wA|3:11|100 gecs - Hollywood Baby
_2wCsKesh8I|2:00|Agent Orange - Everything Turns Grey
zTuD8k3JvxQ|2:33|Alice In Chains - Them Bones
q657rEkgfKs|3:18|Andrew Hulshult - At Doom's Gate [Digital Deluxe Version Exclusive]
B3qJMjV-Oog|2:30|Bad Brains - House of Suffering
vc2f7_XR4dM|4:23|Cold Cave - Siren Song
lOQ39wnHEbU|2:32|Common Perry - Better Off
XqtGB3QBkUI|3:20|De La Soul ft. MF DOOM - Rock Co.Kane Flow
yK8HfzDlOD4|3:27|Denzel Curry - Ultimate
32M7MCfTXlQ|3:29|DRAIN - Living Proof
mtQGaEpw5K0|2:43|Dwynell Roland, P.O.S & Yata - Duck Fat
7BgQEyKeQmE|1:42|End It - New Wage Slavery
KE24jLBnZeo|5:37|Finishing Move - Into the Void [Digital Deluxe Version Exclusive]
GAVDOdSl5c4|3:23|Finishing Move - Pursuit of Demons [Digital Deluxe Version Exclusive]
adOL_Ac3hKQ|1:36|Fireworks - God Approved Insurance Plan
abxGaMCDhmU|5:00|Fontaines D.C. - Boys in the Better Land
bhYP_aPvZTE|3:27|Gang of Four - Damaged Goods
fqs-MIyq5UY|2:17|H2O - Faster Than the World
_HQrM5L9T1g|4:34|IDLES - Gift Horse
9qbRHY1l0vc|6:10|Iron Maiden - 2 Minutes to Midnight
sYsdvQSpabs|1:31|Jeff Rosenstock - HEAD
oNr7rjPzNlo|2:34|KennyHoopla x Travis Barker - hollywood sucks//
YQX2CsMCB9M|4:49|King Gizzard & the Lizard Wizard - Gila Monster
oeUkKeo43GU|3:56|Kittie - Charlotte
Ex3XuJavaBI|4:37|KRS-One - Outta Here
Gl83mI69nX4|4:45|Lupe Fiasco - Kick, Push
sh3M8nZsOdE|3:28|Marcelo D2 - Vai Vendo
fv_QcNplLxM|3:46|Mastodon - Precious Stones
VHw4mO0VChc|2:13|Memo PST - I Used to Be a Pretty Boy
zZMg9ryeWOw|4:18|Mick Gordon - Rip & Tear [Digital Deluxe Version Exclusive]
_nJNBDmm07Q|3:59|Mick Gordon - The Only Thing They Fear is You [Digital Deluxe Version Exclusive]
-NcrG2PnDBM|2:49|Murs & 9th Wonder - L.A.
a5DN0teDMkI|1:52|Osees - A Foul Form
PeQQHiMQ-bE|3:17|Plague Vendor - Black Sap Scriptures
_DFypFVnSS0|2:26|Run The Jewels - yankee and the brave (ep.4)
_L2vJEb6lVE|4:44|ScHoolboy Q ft. Kendrick Lamar - Collard Greens
qVBdQDaKzGw|3:10|Seven Hours After Violet - Alive
iin88DxJlpo|3:23|Sex Pistols - Holidays in the Sun
LN7U2hONu6g|2:28|Speed of Light - Kill the Vibe
t_n4_PxA54Q|2:52|Starcrawler - Roadkill
t0fn0Q0DB0E|2:10|Steve Lacy - C U Girl
BvDCRYL1PCc|2:06|Strawberry Fuzz - East of the 405
E8Eza3O9hQw|2:51|T.C.M.F - Result
MquJgE5e3OA|4:41|The Cult - New York City
viw1tORJOKM|1:49|The Dead Milkmen - Dean's Dream
wyVblgewt-U|3:36|The Saint Cecilia - Roller
jxn0SnVawEQ|2:27|Tony Hawk & Punk Rock Karaoke - In the City
M9_REuJnDgc|3:11|Toy Dolls - She Goes to Finos
NBMi-KYUl8c|3:08|Turnstile - Real Thing
efNjp44FKnQ|3:22|Twenty One Children - Looney Bin
sicjRY75iOY|2:44|Urethane - Dog Years
mb6Jc4juSF8|3:03|Vince Staples - Norf Norf
uDKh61eMMuE|2:38|Wavves - King of the Beach
eLoQK1amN0Y|2:26|X-Ray Spex - Identity
v0eQrvCNFL8|3:07|Adolescents - Amoeba
vsFleLGbcEo|3:06|AFI - The Boy Who Destroyed the World
8dZ13EbrsKk|3:28|CKY - 96 Quite Bitter Beings
3WwjClqPzxg|3:53|Del Tha Funkee Homosapien - If You Must
y9lNbNGbo24|3:46|Gang Starr - Mass Appeal
EpAqIE2-XxI|3:02|JFA - Beach Blanket Bongout
3mbvWn1EY6g|2:45|Motörhead - Ace of Spades
Qx0huz6TiLo|2:49|Run-DMC - My Adidas
n2Uns3FX80k|1:54|The Faction - Skate & Destroy`
};
const ABOUT = {"t01":{"y":"1999","p":"","c":[],"n":["11 songs with an official YouTube upload"],"m":""},"t02":{"y":"2000","p":"","c":[],"n":["16 songs with an official YouTube upload"],"m":""},"t03":{"y":"2001","p":"","c":[],"n":["17 songs with an official YouTube upload"],"m":""},"t04":{"y":"2002","p":"","c":[],"n":["39 songs with an official YouTube upload"],"m":""},"t05":{"y":"2003","p":"","c":[],"n":["60 songs with an official YouTube upload"],"m":""},"t06":{"y":"2004","p":"","c":[],"n":["46 songs with an official YouTube upload"],"m":""},"t07":{"y":"2005","p":"","c":[],"n":["52 songs with an official YouTube upload"],"m":""},"t08":{"y":"2006","p":"","c":[],"n":["48 songs with an official YouTube upload"],"m":""},"t09":{"y":"2007","p":"","c":[],"n":["52 songs with an official YouTube upload"],"m":""},"t10":{"y":"2012","p":"","c":[],"n":["15 songs with an official YouTube upload"],"m":""},"t11":{"y":"2015","p":"","c":[],"n":["31 songs with an official YouTube upload"],"m":""},"t12":{"y":"2020","p":"","c":[],"n":["55 songs with an official YouTube upload"],"m":""},"t13":{"y":"2025","p":"","c":[],"n":["63 songs with an official YouTube upload"],"m":""}};
