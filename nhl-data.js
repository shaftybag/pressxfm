/* NHL station song lists. One YouTube video per song: videoId|length|Artist - Song.
   Only songs with an official YouTube upload are included. */
const PRESET_VIDS = {
  h01: `lXgkuM2NhYI|3:29|David Bowie - Heroes
O_0UNehTZgU|3:56|Noise Therapy - Down
dH326mIm8e8|6:20|Gravity Kills - Guilty (Juno Reactor Remix)
Szdziw4tI9o|1:55|Richard Strauss - Also Sprach Zarathustra`,
  h02: `Pmd3UiNfNkA|4:11|Garbage - Push It
YUZqPz4hoKQ|7:10|Rinôçérôse - La Guitaristic House Organization`,
  h03: `W2xc-ZCZyjI|2:55|Collective Soul - Heavy
Eb68EwOEiiA|3:44|Templar - Here We Go (The Humble Brothers' Remix)`,
  h04: `YjEuMOYFa-A|3:10|Gob - I Hear You Calling
YbnZFlmhArM|3:53|Treble Charger - Brand New Low
3fgJk97VnE0|2:34|Barenaked Ladies - It's Only Me (The Wizard of Magicland)
cbM-_y8iH_U|3:39|Jet Set Satellite - Lies by the Thousands
CMX2lPum_pg|3:19|Sum 41 - Fat Lip
MTCufwwHi2k|3:39|Sum 41 - Makes No Difference
_GqwHJ7gqr8|2:41|The Tea Party - Temptation
smtko3Ga1oM|3:37|Gob - For the Moment
bmvZRuLvUcY|2:34|Gob - No Regrets
ho2r1PS8QRQ|3:25|Treble Charger - American Psycho`,
  h05: `XxxnSbOOxls|3:56|Default - Deny
Xsk1Y4ttLqc|3:18|Greenwheel - Strong
rWuBjhqyN-Q|3:12|Gob - Sick With You
o_18zv1mseA|3:39|Jimmy Eat World - Sweetness
aoZEtBQJN4c|3:42|Papa Roach - She Loves Me Not
t-K2EdbnK6s|3:17|Blindside - Pitiful
Pa7upq-xdQA|2:59|Celldweller - Stay With Me (Unlikely)
y5yw3yMfP5E|5:03|Celldweller - Switchback
b9-_ZmgPtb4|3:23|Default - Slow Me Down
vWgMcjyzyms|4:07|Dragpipe - Simple Minded
rQutyrH8Q1A|2:48|Gob - I've Been Up These Steps
s88r_q7oufE|4:19|Queens of the Stone Age - No One Knows
HTvu1Yr3Ohk|3:37|Trapt - Headstrong
c_qW9UvqTqg|2:55|Treble Charger - Hundred Million`,
  h06: `o_QboyF0HHg|3:29|Adema - Co-Dependent
4aqASk303HU|3:52|Alien Ant Farm - S.S. Recognize
Ajq4Ek-jChA|2:50|Bowling for Soup - Punk Rock 101
qgtkPKZ2OPk|4:02|Brand New - The Quiet Things That No One Ever Knows
mLa0-sQg1YM|4:20|Deftones - Minerva
ju7m9o6sz1A|4:01|Gob - Oh! Ellin
X0_dSEuV1DI|4:08|Jet - Get What You Need
0mfIo-gOlNM|3:28|The Ataris - Radio #2
433S3tuuB94|5:43|Avenged Sevenfold - Chapter Four
zNujFtvs6jo|3:50|Cinder - Soul Creation
an15jD_Preg|2:50|Dexter Freebish - Falling Down
iB2ZZ5zt6Fo|2:40|Dexter Freebish - Life of Saturdays
-mvoGIkPTRE|2:54|Jerk - Sucked In
wDd1Okv8LJ8|3:21|Less Than Jake - The Ghosts of Me and You
S2PqSViw3Ew|2:49|Vendetta Red - Shatterday`,
  h07: `zB6X1h6eGTc|4:22|Ash - Orpheus
nvC0reJ52Ps|3:21|Faith No More - From Out of Nowhere
Ijk4j-r7qPA|4:00|Franz Ferdinand - Take Me Out
lxKQwHRaKc0|3:22|Hazen Street - Fool the World
TEEu5PuXLP4|2:49|Letter Kills - Radio Up
ORfPmLVavgk|3:11|Lola Ray - Automatic Girl
_l3hOofojFw|3:40|Sugarcult - Memory
4XOlN4YiHbw|2:48|The Network - Roshambo
6eKlcnz3tzM|3:41|The Soundtrack of Our Lives - Karmageddon
UsNFDqbWzZQ|3:16|Burning Brides - Heart Full of Black
xDN5GmYcVwY|2:36|Dropkick Murphys - Time To Go
jMSyoE2p1Ag|3:27|Jersey - Saturday Night
9ulw0UXwoFs|3:10|Papa Roach - Not Listening
7jJjjXajr3E|2:25|The F-Ups - Lazy Generation`,
  h08: `kg5x8PhjY3I|3:34|American Head Charge - Loyalty
IHS3qJdxefY|4:10|Avenged Sevenfold - Bat Country
CfKtfyl1LxM|2:53|Beatsteaks - Atomic Love
l2UktJtKpFw|3:31|Billy Talent - Red Flag
beUL4Gw5Tpw|3:49|Bullet for My Valentine - 4 Words (To Choke Upon)
z35nXal3FyE|3:09|Fall Out Boy - Our Lawyer Made Us Change the Name of This Song So We Wouldn't Get Sued
_p9AiQ2MGK8|4:02|Institute - Bulletproof Skin
O2sJMOACR5g|3:27|Kaiser Chiefs - Saturday Night
x4OI91W2jFE|3:59|Mando Diao - Down in the Past
D9MFpXDqpZI|3:14|OK Go - Do What You Want
LaMAZ3862d4|2:44|Pennywise - Knocked Down`,
  h09: `qnVD7WuarSo|3:10|Anti-Flag - This Is the End (For You My Friend)
p1X53v84ixw|3:59|Bloodpit - Platitude
oP-WT3apPwA|3:33|Cute Is What We Aim For - There's a Class for This
kSV0h-uGN5Y|2:51|Gatsbys American Dream - Theatre
UcylQxaMgP8|2:41|Good Riddance - Darkest Days
gLKeKqzRXL8|2:41|Goodnight Nurse - My Only
_0mLpaPMHIw|4:08|Hurt - Unkind
QFYcWSctPoQ|3:55|Mashlin - The Shore
JRddJSD1rrQ|3:08|Mobile - Montreal Calling
pPf9WyWq0vo|1:57|NOFX - Wolves in Wolves' Clothing
cWQ3CGm0hIk|4:03|Pilot Speed - Barely Listening
gz3WB1xvAKs|3:22|Pistolita - Beni Accident
obZJS-xz3F0|3:23|Priestess - Talk to Her
hQSZgE-1G68|4:32|Protest the Hero - Divinity Within
JHaDI9X_Cs0|2:58|Quietdrive - Rise from the Ashes
1rjw3LUaCWY|2:12|The Hellacopters - Bring It on Home`,
  h10: `JsCPpQ_cHPQ|4:06|Airbourne - Stand Up for Rock 'N' Roll
fay9oXwT7TE|3:25|Anberlin - A Whisper and a Clamor
5RCy2GFbSZs|3:46|Bayside - The Walking Wounded
N6xoFhkthls|3:52|Datarock - Fa-Fa-Fa
LiKo5kaIdmU|3:57|Disco Ensemble - This is My Head Exploding
dRjBIhNsyJc|3:56|Dustin Kensrue - I Knew You Before
P4MiC67seUY|4:07|Enter Shikari - Sorry, You're Not a Winner
apjoQBt9h_M|3:59|Jupiter One - Turn Up the Radio
8c-WYxTrJY4|3:20|Luna Halo - Kings & Queens
JMQFVITI9C8|4:03|Manchester Orchestra - Wolves at Night
2JiAJPab9VQ|4:07|Mando Diao - The Wildfire (If It Was True)
aCyGvGEtOwc|3:19|Paramore - Misery Business
m0EQyeaCo9Y|4:08|PlayRadioPlay! - Compliment Each Other Like Colors
Kl41tzm-5M0|3:04|Pop Levi - Sugar Assault Me Now
ciJDA0tcQfs|3:29|Santigold - L.E.S. Artistes
zz_cgq44PMU|2:14|Scanners - Raw
3qgGhuukYyA|3:17|The Black Keys - Just Got to Be
zfpEkxh6TBM|4:06|The Mooney Suzuki - 99%
xYxc-gvaN38|3:38|The Ponys - Double Vision
oxoRPp6V55I|4:54|The Wolfmen - Jackie Says`,
  h11: `j2IyX5LXGyg|3:56|Airbourne - Runnin' Wild
aUMiMPGebzQ|4:10|Apocalyptica ft. Tomoyasu Hotei - Grace
HIRNdveLnJI|4:02|Avenged Sevenfold - Afterlife
IUgUaz2FS4A|3:22|Billy Talent ft. Anti-Flag - Turn Your Back
C9mo7rFWLbY|4:13|Black Tide - Warriors of Time
0n3cUPTKnl0|5:04|Bullet for My Valentine - Hearts Burst Into Fire
XpuDUTPJZL0|4:12|Coheed and Cambria - The Running Free
pTr4msY0O_w|2:15|Johnossi - Execution Song
2mQJMdncjEo|3:50|Millencolin - Done Is Done
FQoqzHlHmgY|3:12|Panic! at the Disco - Nine in the Afternoon
XejjBPTxsW0|3:25|Phantom Planet - Do the Panic
P5a1IuH5QDo|4:24|Protest the Hero - The Dissentience
tvGxzg7-GQo|3:48|Sons & Daughters - Gilt Complex
Z4i9NlnEBhc|2:26|The Elms - The Shake
G6wUPCqwWI8|2:27|The Kills - Cheap and Cheerful
mvfs3ZUeZ5E|3:57|August Frost - Strange Grace
AkFlRquCpK8|2:50|TV Heart Attack - Don't Walk Away
x6SW6y-MRQc|3:46|TV Heart Attack - Hypnotic Eyes
08FGuyrY4ow|2:08|TV Heart Attack - Jane Doe
ko7ENagz_YA|4:14|Young Dre the Truth - I Love L.A.`,
  h12: `5JNO5nJ0L0U|3:58|Alexisonfire - Young Cardinals
Fkn2UNn4oSE|3:37|Cancer Bats - Deathsmarch
btxNHhtBMhc|3:42|CKY - Hellions on Parade
QuDgJZrXaxM|7:16|DragonForce - Heroes of Our Time
AadRm0eWV-A|4:34|Eagles of Death Metal - Anything 'Cept The Truth
IA2dCNRG1Zk|3:24|Earl Greyhound - Oye Vaya
9IclmVdWNbI|3:12|Green Day - Know Your Enemy
rdEupVsL07E|4:11|Megadeth - Peace Sells
ip3ulhH0efw|4:16|MeTalkPretty - Wake Up!
Hdf3jFDQM4s|4:23|Ministry & Co-Conspirators - Keys to the City (Chicago Blackhawks theme)
u2cdc_-6HIc|3:05|MxPx - Kids in America
gUxH1zN0yOc|3:31|Nickelback - Burn It to the Ground
v0QPtZ-dMYc|3:28|Papa Roach - Into the Light
i3KVEsgxuME|2:40|Priestess - Raccoon Eyes
V33jK25RQrg|1:37|Rancid - The Bravest Kids
6yP1tcy9a10|4:13|Scorpions - Rock You Like a Hurricane
GHFntcPBdL8|3:08|Thousand Foot Krutch - Fire It Up`,
  h13: `ecrf9uoHSTc|4:07|2 Unlimited - Twilight Zone
Uths4S2enj0|3:45|Airbourne - Bottom of the Well
Xo3kp5BLF6Q|3:31|Black Box - Strike It Up
85bc4Y2MFqA|4:46|Black Rebel Motorcycle Club - Mama Taught Me Better
IHgFJEJgUrg|4:52|Bullet for My Valentine - Your Betrayal
xN82gSo85O4|4:54|Danko Jones - Full of Regret
y6120QOlsfU|3:52|Darude - Sandstorm
9BMv4kecwEQ|2:38|Dropkick Murphys - I'm Shipping Up to Boston (Live)
9jK-NcRmVcw|4:56|Europe - The Final Countdown
it78MWdrerE|3:34|Foxy Shazam - Unstoppable
Eq3QYXDyojE|2:26|Megadeth - Dialectic Chaos
AkFqg5wAuFk|5:16|Pantera - Walk
skdE0KAFCEA|2:14|Ramones - Blitzkrieg Bop
TLSpj7q6_mM|3:13|The Black Keys - Howlin' For You
X3hM9EpIDEE|3:04|The Bouncing Souls - ¡Olé!
6sjGBXckGB4|3:13|Gary Glitter - Rock and Roll Part 2
eoWtsVXPExs|3:15|Joe Satriani - Crowd Chant`,
  h14: `La-Pw6SWx8M|2:38|Against Me! - Occult Enemies
V30ohiQfi2Q|5:37|Anthrax - I’m Alive
Xb1KYLxPc3U|2:52|Beady Eye - Standing on the Edge of the Noise
s9aOtXrO1Ps|5:01|Billy Idol - Mony Mony
jxw6pnPfDc4|3:31|Black Tide - That Fire
fPjJnN_zPRU|4:08|Blackguard - Farewell (instrumental)
8sZrU_zKB6w|3:35|Bush - The Sound of Winter
HmxHBsnVonI|3:53|Death Letters - I Wish I could Steal a Sunset
VBIJxgYe3xw|3:59|Dropkick Murphys - Hang ‘em High
z9nkzaOPP6g|4:04|Electric Light Orchestra - Don’t Bring Me Down
coA75uoMF40|4:31|Judas Priest - You’ve Got Another Thing Comin’
edoTISlzq_Q|4:21|Manchester Orchestra - April Fool
txsWWSDgVMo|4:48|Middle Class Rut - Busy Being Born`,
  h15: `kka7HprIwJM|3:11|Anti-Flag - Broken Bones
kQgZ4hsCP7Q|3:14|Arkells - Whistleblower
4XUwKewzdNs|3:08|Band of Skulls - The Devil Takes Care of His Own
GtrwN-Cxor8|4:40|Bassnectar feat. Pennywise - Pennywise Tribute
wtbuSTM830w|3:15|Battleme - Shoot the Noise, Man
0_TGCXTMDPg|2:56|Classified - Run with Me
4rz4I69mQMo|3:10|Foxy Shazam - I Like It
oST77VRHXt0|3:27|The Gaslight Anthem - 45
r5MujSumsV0|3:25|Monster Truck - Seven Seas Blues
4TAXeUN6gd4|3:41|My Darkest Days - Save Yourself
08h0IVs4RKQ|3:22|The Heavy - What Makes a Good Man
XrBet1Rv32k|4:08|The Offspring - Days Go By
Y7NVxAMQn_I|4:09|Shinedown - Bully
P8-UukXUk1k|4:00|Thousand Foot Krutch - Light Up the Sky
L8tb7ffIsyg|5:31|Zombie Nation - Kernkraft 400 (Stadium Chant Mix)`,
  h16: `Pn0w7vciQCE|3:00|Airbourne - Live It Up
aKgy4NB4q5g|3:55|Biffy Clyro - Modern Magic Formula
mmtQwtcaqLM|4:08|Black Rebel Motorcycle Club - Let the Day Begin
f0EQlIzPowM|3:44|Black Veil Brides - In the End
slox9-f-nSA|2:50|Buckcherry - Gluttony
IE9YmOprijk|2:50|Bullet for My Valentine - Riot
A1NZcH2haIM|3:21|Dropkick Murphys - The Boys Are Back
KjH9GXG6Xn4|2:42|Hanni El Khatib - Family
XkhCXS12m4U|4:14|Heaven's Basement - Fire, Fire
NVOUTkFkMNU|2:57|New Politics - Harlem
naEoHpaPA70|3:32|Rise Against - Lanterns
NeBjhpw_Ee0|3:58|Soundgarden - Been Away Too Long
Nr0SqIAFohk|4:41|Wolfmother - Joker & the Thief
L8tb7ffIsyg|5:31|Zombie Nation - Kernkraft 400 (Sport Chant Mix)`,
  h17: `xadxu7tZJrg|3:11|Bear Hands - Giants
y1p9V7Xnp7o|3:56|Benny Benassi ft. Gary Go - Control
J4ZB-UlRkDc|4:24|Close Your Eyes - Chain Gang
vrZxt476ef4|4:12|Death from Above 1979 - Trainwreck 1979
D1dLU2ARuxI|2:49|Empires - How Good Does It Feel
0MlZMpSODHs|4:13|Every Time I Die - El Dorado
LkIWmsP3c_s|3:08|Fall Out Boy - My Songs Know What You Did in the Dark (Light Em Up)
tYty1uywvp0|3:36|Franc Wyte - What I'm Talking 'Bout
bRSYd3FHaJs|2:58|Holy Fever - Find Your Fame
gEABPD4wNCg|3:53|Madeon - The City
DDeV0sEjplI|3:07|Max Frost - White Lies
PeQQHiMQ-bE|3:17|Plague Vendor - Black Sap Scriptures
bgW-TpcUzXw|3:17|PUP - Lionheart
MU6_zoq2jrA|2:52|Red Sky Noise - She Don't Know
UCjsdA9eZHU|2:20|Summer of '69 - Come and Get It
7k1IGBzN3Zc|2:26|The Graveltones - Forget About the Trouble
uaYTfmXVLak|5:35|The Night Marchers - Fisting the Fanbase
zVIE-G_o2j4|3:59|No Wyld - Odyssey
JN1mkiXkwsA|2:42|Wolfmother - How Many Times
qQYpF2pCkLI|4:11|Young The Giant - My Body
WVayEETha0U|5:17|Heroes X Villains - TWERK
lSooYPG-5Rg|4:59|Porter Robinson - Sea of Voices
CEXIfJM1DCA|2:35|William Davies - Do What I Do`,
  h18: `TkkFjFt6KNw|4:57|FRENSHIP - Kids
X3r70uYHBD4|4:00|New Politics - West End Kids
y19yqIcDF18|3:52|NIHILS - Help Our Souls (Urban Contact Remix)
DxYyHHR0Q1c|3:04|Panic! at the Disco - Hallelujah
XZy5dQH0xZs|5:23|Seven Lions ft. Lynn Gunn - Lose Myself
BAPRv3Zts_w|4:13|Skrux - You & Me
pUjShvMM8Xk|3:57|Vinyl Theatre - Breaking Up My Bones
1eBsHoJ2tso|1:02|Fred Coury - Power Ride
eoWtsVXPExs|3:15|Joe Satriani - Crowd Chant
ZfYCPS-3Rtc|3:06|Locksley - The Whip
rSvlXHzJSRA|3:13|Monster Truck - Righteous Smoke
7LuSP4QaXiQ|4:17|Rev Theory - Hell Yeah ()
BXgMykZWaWE|5:12|Showtek feat. We Are Loud & Sony Wilson - Booyah
TLSpj7q6_mM|3:13|The Black Keys - Howlin' For You
sEXHeTcxQy4|3:49|The Fratellis - Chelsea Dagger`,
  h19: `er894vE-8Zk|4:12|Adventure Club vs DallasK - Crash 2.0
6kfKwfzaXUs|4:07|Air Traffic Controller - People Watching
A107BwLLGbE|4:11|Arkells - Round and Round
UL2lwF4ZTC0|3:17|Black Pistol Fire - Fleet Foot
0GSkvwCIuC4|3:33|Bob Bradley x Matt Sanchez x Steve Dymond x Giuseppe De Luca - In Your Head
DKZSfHl7nOI|3:29|Maestro Fresh Wes ft. JD Era & JRDN - Underestimated
Od6K7EbZkWg|2:47|Max Brodie - Head Turner
rSvlXHzJSRA|3:13|Monster Truck - Righteous Smoke (Calgary Flames goal song)
8uGMeS41ui0|3:04|Nothing But Thieves - Wake Up Call
9Gv0WdC4exs|2:59|Selves - Somebody's Gonna Get It
arG2PSaR6e4|4:06|SWMRS - Figuring It Out
iPAac-0IUKQ|3:49|The Chainsmokers & Tritonal ft. Emily Warren - Until You Were Gone
uSMN1ugJAos|3:41|The Sheepdogs - Feeling Good (Toronto Maple Leafs goal song)
jVC9GXHp68o|4:24|The Strumbellas - Young & Wild
Q--nWCmM-3g|3:33|Vicetone ft. Kat Nestel - No Way Out
CEXIfJM1DCA|2:35|William Davies - Do What I Do
WccfbPQNMbg|3:25|Andrew W.K. - Party Hard (Pittsburgh Penguins goal song)
GtrwN-Cxor8|4:40|Bassnectar ft. Pennywise - Pennywise Tribute (Anaheim Ducks goal song)
Ggn3HSnLpsU|1:31|Darkest Hour - Rock The Red (Washington Capitals goal song)
eoWtsVXPExs|3:15|Joe Satriani - Crowd Chant (goal song for New York Islanders and Minnesota Wild)
ZfYCPS-3Rtc|3:06|Locksley - The Whip (Columbus Blue Jackets goal song)
TLSpj7q6_mM|3:13|The Black Keys - Howlin' for You (Arizona Coyotes goal song)
sEXHeTcxQy4|3:49|The Fratellis - Chelsea Dagger (Chicago Blackhawks goal song)
L8tb7ffIsyg|5:31|Zombie Nation - Kernkraft 400 (Stadium Chant Remix) (Boston Bruins goal song)`,
  h20: `LSlVRkq61eo|3:51|Circa Waves - Fire That Burns
4aldkngvhH8|3:23|Don Diablo & Steve Aoki x Lush & Simon ft. BullySongs - What We Started
yfIC5hKRFAw|3:49|Future Islands - Day Glow Fire
FpeBOPsxg3A|2:37|Jay Watts - Watch Me Walk
rQDTG-caCOs|4:44|Johnossi - Air Is Free
p6PuTFmn_ds|3:39|KALEO - Hot Blood
fJ2dDyz6tSM|3:14|Kid Dean - Can't Stop Me Now
lsUyLdihndc|5:15|Mutemath - Hit Parade
X2zcG3bcuMI|4:41|Nothing but Thieves - Amsterdam
ZlLHSEvre6Y|3:50|Layton - Shock Me Wide Awake
zH28w77Nq1k|3:55|The Kooks - Be Who You Are
TUIF6_sgVWc|2:49|The North Panics - Haven't You Heard?
xvoKjjF6Yf0|3:40|The Orwells - They Put a Body in the Bayou
r1lST6mCdSA|3:29|The Score - Legend
Kvz1Hoyd5m4|3:19|Vision Vision - Ready for the Devil (No Mercy)
fDZo3wZWOV8|4:20|Wildling - Hummingbird
0GSkvwCIuC4|3:33|Bob Bradley, Matt Sanchez x Steve Dymond x Giuseppe De Luca - In Your Head
Od6K7EbZkWg|2:47|Max Brodie - Head Turner
TLSpj7q6_mM|3:13|The Black Keys - Howlin' for You
CEXIfJM1DCA|2:35|William Davies - Do What I Do
L8tb7ffIsyg|5:31|Zombie Nation - Kernkraft 400 (Stadium Chant Mix)`,
  h21: `AHCNrOSKZtA|3:06|Arkells - People’s Champ
syhBqULC99I|4:13|Bishop Briggs - White Flag
PtOb57oY4Sk|3:14|Don Diablo feat. James Newman - Head Up
Sk-U8ruIQyA|3:37|grandson - Blood // Water
86_vnQc1oBE|4:12|Greta Van Fleet - When the Curtain Falls
0I647GU3Jsc|3:10|Imagine Dragons - Natural
wIEa7DyY130|3:43|JVG - Tarkenee
uiVnT1gSXZg|4:41|King Tuff - Psycho Star
sOVFw38gbMM|3:16|Moon Taxi - Good as Gold
4fWIM3O08UA|3:23|Ohana Bam - All Roads Lead Home
IPXIgEAGe4U|3:17|Panic! at the Disco - High Hopes
Wdsl6fM7l-E|3:05|Parade Of Lights - I Want It All
l-Bka7yNyKA|3:12|Parquet Courts - Almost Had to Start a Fight/In and Out of Patience
_GGWt7EwzG8|3:35|Robert DeLong feat. K.Flay - Favorite Color Is Blue
WLmMimk31zE|2:48|SUR - Make It to Morning
vP1pvwolIbI|3:13|The Blancos - Know My Name
FsYB1bnQaS0|3:13|The Cool Quest - Goodlife
DS2B3fq2F5U|3:14|The Struts - Bulletproof Baby
RSUcfUZfT_k|3:39|Tom Morello feat. Gary Clark Jr. & Nico Stadi - Where It’s At Ain’t What It Is
UOUBW8bkjQ4|4:59|Twenty One Pilots - Jumpsuit
a_wILUjN0a8|3:51|Wallows - Pulling Leaves Off Trees
0GSkvwCIuC4|3:33|Bob Bradley, Matt Sanchez, Steve Dymond, Giuseppe De Luca - In Your Head
Od6K7EbZkWg|2:47|Max Brodie - Head Turner
CEXIfJM1DCA|2:35|William Davies - Do What I Do
nWmDJVQNR08|2:51|Phil Panton - I'll Give You Everything`,
  h22: `m4ZEy31t6Nw|2:09|Haviah Mighty - Champion
3daq4gxOuxg|3:36|Never Not Nothing feat. Bobby Gillespie - Me.TV
cVpFYb4X8jM|2:53|Evan Barlow - Fire
Vx60Fsu-w9M|3:44|Rival Sons - Do Your Worst
ImK1NHbrkxg|2:47|The Black Keys - Eagle Birds
CRCjMP8SGIw|3:18|Barns Courtney - Fun Never Ends
u-2LTXFjjGc|3:13|Hobo Johnson - Typical Story
WFzMJtsMbfw|3:29|PUP - Sibling Rivalry
ThrK0Re1lJs|3:10|Of Monsters and Men - Alligator
5WaJszYWmq8|2:45|Judah & the Lion - Alright (frick It!)
OEPjss_c8jM|3:12|Jagwar Twin - Long Time Coming
mXLRy1cNMWs|2:45|X Ambassadors - BOOM
6AnIj0cvz0E|3:09|K.Flay - Bad Vibes
oDk8KA7gxro|3:35|SWMRS - Lose Lose Lose
RxgOFdJYjXo|3:45|Motionless in White - Brand New Numb
yjazVd1yk9I|3:12|Catfish and the Bottlemen - Fluctuate
0nsJ8hnRkW4|4:08|Silversun Pickups - It Doesn't Matter Why
49otEq6yG0s|3:43|YONAKA - Rockstar
1OxOHtD0RDw|3:43|Fitz and The Tantrums - I Just Wanna Shine
0GSkvwCIuC4|3:33|Bob Bradley, Matt Sanchez, Steve Dymond, Giuseppe De Luca - In Your Head
Od6K7EbZkWg|2:47|Max Brodie - Head Turner
CEXIfJM1DCA|2:35|William Davies - Do What I Do
nWmDJVQNR08|2:51|Phil Panton - I'll Give You Everything`,
  h23: `DclXC3SDeF4|3:35|HOKO - Hellogoodbye
uURsMKMloM8|3:52|Royal Blood - Trouble's Coming
GGj7cckvJAo|2:53|YUNGBLUD - Strawberry Lipstick
0cazrTHGSFQ|3:14|Bishop Briggs - HIGHER
DlOyRPR0RRU|3:55|Pop Evil - Work
MMjoGhqWIsQ|2:58|Suzi Wu - Eat Them Apples
EKdPxXWm7Jg|2:53|The 1975 - People
PiahvL6WNw8|3:01|Joywave - Coming Apart
zBwxx-IWcAk|3:24|NOISY - Bring the Drums Back
0CcuwZtS38A|3:16|AWOLNATION - Battered, Black & Blue (Hole in My Heart)
I2yVE1N_PP8|3:00|THE HARA - Friends
jCspMLFb5rI|3:28|Broken Witt Rebels - Rich Get Richer
FxG-7AsbjeI|3:09|Oliver Tree - Let Me Down
WJaOYrE4M-s|3:02|Mealtime - Rain Like This
YNCopmqsw1Q|3:27|IDLES - Mr. Motivator
NIZ0EdG8yhc|3:50|MISSIO ft. Esoteric - VAGABOND
fAq8p57zswk|4:50|Cold War Kids - Ceiling Fan
Fj6-aSnZAFo|3:33|Black River Delta - Shakin'
eWawr5iX4xI|3:01|The Wrecks ft. TOMI - We All Get Lonely
MiDA5kE_hfs|3:31|Friday Pilots Club - Look Better in Gold
sQp2BgK4-Dg|3:10|DeathbyRomy - Release Yourself
7CdcqGjQvb4|3:04|Arkells - Years in the Making
ojURiL8HZrQ|3:47|Revive the Rose - Bar Down
0GSkvwCIuC4|3:33|Bob Bradley, Matt Sanchez, Steve Dymond, Giuseppe De Luca - In Your Head
Od6K7EbZkWg|2:47|Max Brodie - Head Turner
CEXIfJM1DCA|2:35|William Davies - Do What I Do
nWmDJVQNR08|2:51|Phil Panton - I'll Give You Everything`,
  h24: `iR0928u4MmI|2:47|Riivels - Ain't Seen Nothin' Yet
FoDNFsQGDjE|3:32|Royal Blood - Boilermaker
_3GubT-LscY|2:23|contradash - triple check
ZUxCynz-1vk|4:35|Angels & Airwaves - Euphoria
cpvUzchf6M0|2:35|POORSTACY - Children of The Dark
u5VyrdvBjeY|2:03|KennyHoopla & Travis Barker - ESTELLA//
FYI9cVpReJo|4:18|Modest Mouse - We Are Between
xp9FAgMfoE4|3:50|Orson Wilds - dec 19
CRL-G85T-qI|3:36|Chet Porter ft. Cherry Surf - Life's So Good
FiXVRdotCEk|3:40|Twenty One Pilots - Saturday
CSr5Izr92OI|3:29|Dropkick Murphys - Good as Gold
gx59hOw2HcA|2:47|Frank Carter & The Rattlesnakes ft. Joe Talbot - My Town
I3byJis039I|2:43|Imagine Dragons - Cutthroat
qik3ZuncNik|2:48|ROZES & ALLISTER X - Know My Name
VGkaWhgGjNU|1:53|DZ Deathrays ft. Ecca Vandal - Fear the Anchor
-S6Ds8lHzHY|3:11|Johnossi - Something = Nothing
s_rDA89xMzo|3:16|Airways - Slow
EXjno6SBgbI|2:59|Never Not Nothing - Maximum
4nB7AfmEy3U|2:18|Volbeat - Wait a Minute My Girl
gt3v7x5p4Fc|3:01|Arkells ft. K.Flay - You Can Get It
sNNp-UOOmlc|4:27|Arlie - karma
D6aUl0tNi3c|3:12|Bakers Eddy - Concertina
1P-XYVvRJpA|2:11|The Snuts - Don't Forget It (Punk)
WgOap8nTjn0|2:43|JAWNY - Take It Back
FQxzAuUgr5U|2:05|Shockley - Everybody Wants Me
7-aP9PfRWa8|2:04|347aidan & Kenny Beats - IDWK
sSue9Ccirkw|4:37|Dylan Fraser - Nightmare
kGaD_pU5mcg|2:59|MOD SUN - Betterman
Ak_zGEhRlzE|3:29|Machine Gun Kelly ft. Kellin Quinn - love race
mc2wJThHPXs|2:44|jxdn - ONE MINUTE
EFaZ43nW28c|3:19|Bartees Strange - Boomer
iBOLdI_AUEg|3:26|Grouplove - Scratch
H80R8AI6MsY|3:07|Alice Merton - Vertigo
cO5EdAj71UI|3:35|The Vaccines - Wanderlust
NfMegACVJQw|2:27|Surf Curse - Freaks
4QpHUfbNcHM|3:22|Skegss - Down to Ride
oZxSXpjt4Z4|3:35|The Record Company - Gotta Be Movin’
Elp9XeOqIjQ|4:19|My Morning Jacket - Complex
NV39h7GHDYs|3:36|Wolf Alice - Smile
A1tqnG1raZQ|2:08|Pink Laundry - Like It Like This
ptqhICHXPqY|3:37|Sea Girls - Why Won’t You Admit
2_fOUaZPYjg|4:10|POLICE CAR COLLECTIVE - MINE
WhWgB0vx-iE|3:14|The Strumbellas - Greatest Enemy`,
  h25: `GgyQufB1Yic|4:59|Muse - Kill or Be Killed
WMcV7MNbwX4|4:58|Highly Suspect - Natural Born Killer
lRSMLBG3GC0|3:07|Bishop Briggs - Revolution
9Cb872pCbMs|4:04|A Day to Remember - Miracle
bowj8NkSX4Q|3:19|Motionless in White ft. Caleb Shomo - Red, White & Boom
ALZOOQ_QYd8|2:31|Shinedown - No Sleep Tonight
dTavH6C1LME|3:20|Stick to Your Guns - A World to Win
a1rlf_WY07o|3:05|Frank Turner - Punches
84Y9PjfLZZE|2:55|Turnstile - WILD WRLD
hCMirUG6jxM|3:03|Kasabian - ROCKET FUEL
N8QyBoh2Hlc|2:13|PENGSHUi - IDKWYBT
CqsJxrj7WiQ|3:31|Holy Wars - BATTERY LIFE
hHiyNQNtDAA|3:31|Panic! at the Disco - Say It Louder
lCyyFYL7jZo|2:17|iann dior ft. Travis Barker - obvious
bk_qRMD8iBI|2:49|Real Friends - Tell Me You're Sorry
hXU7izcKIo8|2:56|MOD SUN - Rich Kids Ruin Everything
tfdj8s8a47M|2:36|Games We Play - St. Girlfriend
X3iWidBdQsU|2:22|Sueco - Loser
J4XJ5KfJT8Y|3:00|DE'WAYNE ft. POORSTACY - DIE OUT HERE
oLUM0JatHVY|3:14|YONAKA - I Want More
tvj4ugv5K2I|2:22|MISSIO - Say Something
ZVofTn99abE|2:45|Wage War - Manic
neRxHoVp39Y|3:31|Korn - Forgotten
76u8h0gjd-Y|4:31|Gojira - Our Time Is Now
Yl1EnTQiBS4|2:54|Nova Twins - Fire & Ice
HlIb9sXTEXo|3:45|Windwaker - Beautiful
9Y3mvMb7gpE|4:58|Ghost - Kaisarion
kXkwPcsjjFw|3:34|Chilli Jesson - Carolina Reaper
q5jteeVB4mk|2:27|lozeak - Word Vomit
ltKTHtMmDJQ|3:52|Coheed and Cambria - The Liars Club
8GZ9PKPlKrA|3:17|NOBRO - Better Each Day
OkaQOQp52CM|5:05|PUP - Totally Fine
UTHH798vfkE|2:58|The Amazons - Wait For Me
lSYei3rooRA|2:43|Surf Curse - TVI
l7nXDS24AqU|4:14|Matt Maeson - Blood Runs Red
0x9NVmRc2rI|2:20|Safari Youth - Animal
uqAp7DrKm78|3:33|Ten Tonnes - Go
IRQ5RZEhkdE|2:51|Sports Team - The Game
DTqqa9l86gE|3:04|The Snuts - Burn The Empire
gkrT-9dJtts|3:13|Death Lens - Swing For The Fences
eCSPem3DX00|3:20|The Mysterines - Hung Up
MFzq4_qCFUQ|2:57|YUNGBLUD & WILLOW - Memories`,
  h26: `UtfkrGRK8wA|3:11|100 gecs - Hollywood Baby
xv-70a6yXfM|4:19|Bring Me the Horizon - LosT
eQEY1gPeZgk|3:11|Sum 41 - Landmines
KAxunmRJ5QA|2:56|Olive Amun ft. SK8 - LA
lEPIsKOW86k|1:43|binki - Rocket Ship
Y3FNUvJYGpE|3:18|Nothing but Thieves - Welcome to the DCC
Wy6cdLDW7wY|4:03|Sub Focus ft. AR/CO - Vibration (One More Time)
71otV2O5zvs|3:28|The Scarlet Opera - Riot
z6cFJ0NW_os|3:42|Fall Out Boy - What a Time to Be Alive
edjlWz2RLTc|4:02|The Royston Club - 52
5QAi1XX2Zw8|3:25|The Revivalists - Don't Look Back
z87nhzCdYEU|3:46|Beck & Phoenix - Odyssey
0OKqK8Fr72k|2:36|The Chainsmokers & 347aidan - Up & Down
JehSWQpCxX8|2:47|poutyface - All Mine
FFAmuXFcZg8|2:42|FIDLAR - Move On
h9jRE-pjbFo|3:26|Stratejacket - Bad Start
oxj0UMgROv0|2:59|The Hives - Crash Into the Weekend
qgw02uhKPkM|2:14|GAYLE - everyone hates me
TcNHHQQzHDU|2:59|Towa Bird - Boomerang
KuaDmuB0tSU|2:54|The Thing - Dixie Queen
IF5EXCVog9c|1:52|Militarie Gun - Do It Faster
7Gw3St_w4MY|2:54|7evin7ins - Wake Up
4LllDXfine0|1:57|Tom The Mail Man - Direct Me
r53f4AviRZg|1:45|JELEEL! - THOR!
GNcqzbMkpk8|3:00|San Holo & midwxst - Out Of Options
i0YKc3LF8Ws|4:36|Kenny Mason - Back Home
6lMv9arUwmk|2:34|grandson - When the Bomb Goes
F9KcGcvLQVk|3:25|Paris Jackson - bandaid
waU2d1DY1NI|3:33|Another Sky - Psychopath
GrCoyLZSgVA|3:14|The Reytons - 15 Minutes in the Algorithm
Edd0LwxOy7s|3:32|YUNGBLUD - Lowlife
pFH6XoxePzA|2:42|The Band CAMINO - Last Man in the World
gaQJsry0PLg|2:59|The HELLP - California Dream Girl
MRmQLnKVTCk|2:31|nate sib - Why Can't You See
rIbmZSvyU_4|3:44|Pendulum - Colourfast
ST4tNzjkm8c|3:39|Generationals - Dirt Diamond
y6120QOlsfU|3:52|Darude - Sandstorm
aCeHAVMbVqM|4:00|DVBBS & Borgeous - TSUNAMI
Y2V6yjjPbX0|3:12|Fitz and The Tantrums - HandClap
wZv62ShoStY|4:14|Mr. C the Slide Man & DJ Casper - Cha-Cha Slide`,
  h27: `xzkuv0ixF3M|2:10|Blayne B. - RUSH
Um8OH2NFVUI|2:23|Safari Youth - Love It
ptiT3GmQzys|3:13|Green Day - One Eyed Bastard
MsFpFmjPCe4|3:28|Dead Poet Society - My Condition
1ahYmrwRHNA|2:15|Cage the Elephant - Metaverse
TGBwaqf_UbI|3:04|Vienna Vienna - Vienna (Everything's Fine)
aVUOaMUQoBY|3:06|TOWNS - Birthdays
4f7ci8S9HEk|3:22|Bleeker - Let's Go
wQ_xpKAjOS8|3:28|HARDY - ROCKSTAR
qIGr37p_LTo|2:23|Sophie Powers ft. Flyana Boss - Goals
MJO3Wfd80bo|2:53|Teezo Touchdown ft. Isaiah Rusk - Too Easy
53tgVlXBZVg|4:15|Twenty One Pilots - Overcompensate
pt7Bpy27d1M|4:16|Ren - Troubles
v08qmr8m_-w|4:09|Imagine Dragons - Eyes Closed
aye2CFuHr94|3:07|PVRIS x Tommy Genesis x Alice Longyu Gao - Burn the Witch
_HQrM5L9T1g|4:34|IDLES - Gift Horse
iqn4zVsv5zk|3:00|Kings of Leon - Nothing to Do
T4bME3bbO1Q|3:35|GUM & Ambrose Kenny-Smith - Ill Times
myGkkoK344M|3:33|Rival Sons - Sweet Life
CR2zQmFBwZE|4:18|The Black Keys ft. Beck & Juicy J - Paper Crown
DtOu9DAXqA4|2:45|Sugar Pit - Magic
xCaflmhOMSI|2:57|The Skinner Brothers ft. Nasty Jack - DO IT IN MY SLEEP
ATGSYnpfc4k|3:46|Dead Pony - Rainbows
etIJbTKcagY|3:55|jxdn - JUST LET GO
1C-k0Uc2w9w|3:52|lovelytheband - take me to the moon
p4SlLy94ZKg|6:15|Fat Dog - Running
qGJTCtZ7HWA|1:18|Winona Fighter - I'M IN THE MARKET TO PLEASE NO ONE
euj6vs_PIeA|3:00|WesGhost - SPINE
zpir0--j3RM|3:24|Alkaline Trio - Break
fwN-UBcjfmc|2:25|Livingston - Surprise!
BXMF_wh392M|3:04|ThxSoMch - When the Devil Speaks...
xqb3U3U9ok4|2:26|DAYTIME TV - So Sick
M1R7hcVwlQE|3:49|SPRINTS - Heavy
PhND4eVZSiw|3:44|BRKN LOVE - 20/20 Vision
gmcWcrehDH4|3:42|Cold Years - Choke
rikYxRFpiLU|2:24|instant crush - A CINEMATIC EXIT!
KfJRmk3Tcew|3:07|EVER - Don't Know How to Love
fLWPNJvun6U|2:36|Raue - Samba Samba
cD8qDl3x9Bo|4:06|Friko - Crashing Through
sQhESpyUaRY|2:25|Hockey Dad - Wreck & Ruin
QPPT_FrH5zw|3:33|Yannis & The Yaw ft. Tony Allen - Walk Through Fire
vct334H6m-w|3:28|Yard Act - We Make Hits
y6120QOlsfU|3:52|Darude - Sandstorm
aCeHAVMbVqM|4:00|DVBBS & Borgeous - Tsunami
Y2V6yjjPbX0|3:12|Fitz and The Tantrums - HandClap
I-hy4k_28dY|2:11|Kris Bowers - EA Sports WTP Theme`,
  h28: `VWhqExrSGUw|4:33|KALEO - Rock N Roller
j-2XHNACKd8|3:25|Cassyette - Go!
n0sIe98hDPI|2:45|Return to Dust - Disarray
9YICpjeGsbE|4:52|Disturbed - I Will Not Break
pcAyOdkEix4|3:12|Silverstein - Skin & Bones
o9RDMYz0CjI|3:14|The Band CAMINO - Infinity
HM7FwksDYxA|3:29|New Found Glory - 100%
kRNOAZdJUpM|2:43|Saint Blonde - Trendsetter
tOqUOZsvWBo|2:04|Unroyal - Bang
00GzIlGwfUY|2:10|Forrest Frank - NO L's
WdnaWpamxoo|4:16|The Amazons - Night After Night
v_u7NDCPZMA|2:23|Mudi Sama - Bad Life
kEOctaHwmbc|4:00|Spiritbox - Perfect Soul
qJzSJB6YNgg|2:37|Turnstile - DREAMING
MnKtScnMTs8|2:12|Winona Fighter - R U FAMOUS
EbxrfflmPRE|2:58|The Hives - Enough Is Enough
6Kjz89xYmS4|3:16|Wet Leg - catch these fists
350QCm7Bio0|2:58|Ecca Vandal - BLEED BUT NEVER DIE
AmKFxyZZQ-c|2:11|Teen Mortgage - Devil Ultrasonic Dream
96W58DiZfgY|2:17|Upchuck - Plastic
k11G7mmlz48|3:33|PUP - Paranoid
u_mZbGUJRC4|2:35|Scowl - B.A.B.E.
c5ifMh4eXpc|3:19|BEAUTY SCHOOL DROPOUT - ON YOUR LIPS
jbZFIE5A7TI|2:15|Jay-Way - Try It
8UwWdVBnOt8|3:55|REDD. - BAD DAYS.
SxRtzcPp-nk|3:15|The Lathums - Stellar Cast
XvBCKNYXzLI|3:13|Fat Dog - Peace Song
40UMyRrKrms|2:43|Evening Elephants - Dead or Alive
R352c2lThr8|4:05|Sports Team - Bonnie
QwkdUHUs0Qk|3:01|Phantogram - Feedback Invisible
Z8yOAVb8B_g|5:28|Car Seat Headrest - The Catastrophe (Good Luck With That, Man)
vjK0x2yfSQI|2:49|ALEXSUCKS - Worm in the Sun
nDuDfbG0pyU|3:13|Briston Maroney - Better Than You
j-kp21n44bc|3:06|Japandroids - D&T
fQGNgAf4-Ks|2:13|DUCKBOY - VCR Eject Button (it's time to grow the fuck up)
LQNw19HBSYs|3:13|TOWNS - TANTRUM
Hq2y9iAaHC4|3:30|little image - KILL THE GHOST
ecrf9uoHSTc|4:07|2 Unlimited - Twilight Zone
_ovdm2yX4MA|3:18|Avicii - Levels
T_DDaVpYiVY|3:38|Bob Sinclar, Cutee B., DollarMan, Big Ali & Makedah - Rock This Party (Everybody Dance Now)
KO4y3nkJXDA|3:38|Da Hool - Meet Her at the Loveparade
1eBsHoJ2tso|1:02|Fred Coury - Power Ride 22`,
  h29: `WccfbPQNMbg|3:25|Andrew W.K. - Party Hard
S73zDvMgGmI|3:34|Blasterjaxx & Timmy Trumpet - Narco
SSbBvKaM6sk|2:03|Blur - Song 2
5WPbqYoz9HA|4:17|Bush - Machinehead
EErSKhC0CZs|3:03|Daryl Hall & John Oates - You Make My Dreams (Come True)
exJlapzPnlc|4:45|Dimitri Vegas & Like Mike vs Ummet Ozcan - The Hum
WRc4lH6_bEU|4:03|DJ Khaled feat. T-Pain, Ludacris, Snoop Dogg & Rick Ross - All I Do Is Win
1eBsHoJ2tso|1:02|Fred Coury - POWER RIDE 22
eoWtsVXPExs|3:15|Joe Satriani - Crowd Chant
EFMD7Usflbg|4:02|KISS - Rock and Roll All Nite
ZfYCPS-3Rtc|3:06|Locksley - The Whip
IDTS7zoI5pw|3:26|MAKJ & Timmy Trumpet feat. Andrew W.K. - Party Till We Die
rSvlXHzJSRA|3:13|Monster Truck - Righteous Smoke
CmXWkMlKFkI|5:13|Mötley Crüe - Kickstart My Heart
gUxH1zN0yOc|3:31|Nickelback - Burn It to the Ground
Fjpbo1Fykgk|1:58|Öwnboss & Selva - Panthers Pulse
aIs7QtCsUAg|3:09|Panic! at the Disco - Vegas Lights
tHnA94-hTC8|4:13|Petey Pablo - Raise Up
i0vFid2tKbI|3:33|Pitbull feat. TJR - Don't Stop the Party
9Q_stXC5SFA|3:41|Planet Funk - Chase the Sun
YHW4LkOp2ss|3:42|Scooter - Maria (I Like It Loud)
CdqoNKCCt7A|4:23|Simple Minds - Don’t You (Forget About Me)
6yCIDkFI7ew|3:46|The Black Keys - Gold on the Ceiling
sEXHeTcxQy4|3:49|The Fratellis - Chelsea Dagger
0n-znIqAPGg|2:04|The Gaslight Anthem - Howl
DPVf01jXL7M|4:28|The Isley Brothers - Shout
Ji9NPW3mi8o|4:04|The Offspring - Coming for You
ckpLgZWddCc|2:57|The Phantoms - Gonna Celebrate
y2kzEvkGSII|1:15|The Urge - The Blues Have the Urge (Let's Go Blues)
DFuJkYx_7Ck|3:33|The Used - Pretty Handsome Awkward
yHtLF6IicNk|3:28|Tim McGraw - I Like It, I Love It
Nr0SqIAFohk|4:41|Wolfmother - Joker and the Thief
L8tb7ffIsyg|5:31|Zombie Nation - Kernkraft 400 (Stadium Chant Remix)`
};
const ABOUT = {"h01": {"y": "1998", "p": "PC, PlayStation, Nintendo 64", "c": ["Eric Lindros"], "n": ["Career mode added"], "m": "David Bowie's music in the intro, the series' first licensed song"}, "h02": {"y": "1999", "p": "PC, PlayStation, Game Boy Color", "c": ["Chris Pronger"], "n": ["Tournament mode added"], "m": ""}, "h03": {"y": "2000", "p": "PC, PlayStation, PlayStation 2", "c": ["Owen Nolan"], "n": ["First NHL on PlayStation 2"], "m": ""}, "h04": {"y": "2001", "p": "PC, PlayStation 2, Xbox, Game Boy Advance", "c": ["Mario Lemieux"], "n": ["First NHL on Xbox"], "m": ""}, "h05": {"y": "2002", "p": "PC, PlayStation 2, GameCube, Xbox", "c": ["Jarome Iginla"], "n": [], "m": ""}, "h06": {"y": "September 22, 2003", "p": "PC, PlayStation 2, GameCube, Xbox", "c": ["Joe Sakic"], "n": ["Cover changed from Dany Heatley to Joe Sakic"], "m": ""}, "h07": {"y": "September 14, 2004", "p": "PC, PlayStation 2, GameCube, Xbox", "c": ["Markus Näslund"], "n": [], "m": ""}, "h08": {"y": "2005", "p": "PC, PlayStation 2, GameCube, Xbox", "c": ["Vincent Lecavalier"], "n": [], "m": ""}, "h09": {"y": "2006", "p": "PC, PlayStation 2, Xbox, Xbox 360, PSP", "c": ["Alexander Ovechkin"], "n": ["Skill Stick controls debut", "First NHL on Xbox 360"], "m": ""}, "h10": {"y": "2007", "p": "PC, PlayStation 2, PlayStation 3, Xbox 360", "c": ["Eric Staal"], "n": ["Create-a-play and goalie control"], "m": ""}, "h11": {"y": "2008", "p": "PC, PlayStation 2, PlayStation 3, Xbox 360", "c": ["Dion Phaneuf"], "n": ["Be a Pro mode", "EA Sports Hockey League online"], "m": ""}, "h12": {"y": "2009", "p": "PlayStation 3, Xbox 360", "c": ["Patrick Kane"], "n": ["Board play physics", "Battle for the Cup playoff mode"], "m": ""}, "h13": {"y": "2010", "p": "PlayStation 3, Xbox 360", "c": ["Jonathan Toews"], "n": ["Real Hockey physics engine", "Hockey Ultimate Team debuts", "Canadian Hockey League teams"], "m": ""}, "h14": {"y": "2011", "p": "PlayStation 3, Xbox 360", "c": ["Steven Stamkos"], "n": ["Goalie collisions", "Winter Classic outdoor game"], "m": ""}, "h15": {"y": "2012", "p": "PlayStation 3, Xbox 360", "c": ["Claude Giroux"], "n": ["True Performance Skating", "GM Connected mode"], "m": ""}, "h16": {"y": "2013", "p": "PlayStation 3, Xbox 360", "c": ["Martin Brodeur"], "n": ["One-Touch Dekes", "Enforcer fighting engine", "NHL 94 Anniversary mode"], "m": ""}, "h17": {"y": "2014", "p": "PlayStation 4, Xbox One, PlayStation 3, Xbox 360", "c": ["Patrice Bergeron"], "n": ["First NHL on PS4 and Xbox One", "Ray Ferraro joins as ice-level analyst"], "m": "An original orchestral menu score replaced licensed songs"}, "h18": {"y": "2015", "p": "PlayStation 4, Xbox One", "c": ["Jonathan Toews"], "n": ["EASHL returns", "On-ice trainer"], "m": ""}, "h19": {"y": "2016", "p": "PlayStation 4, Xbox One", "c": ["Vladimir Tarasenko"], "n": ["Franchise mode with arena and budget control", "World Cup of Hockey teams"], "m": "EA Trax licensed music returned, with the NHL 15 score as an option"}, "h20": {"y": "2017", "p": "PlayStation 4, Xbox One", "c": ["Connor McDavid"], "n": ["Defensive Skill Stick", "NHL Threes arcade mode", "Expansion Draft for Vegas"], "m": ""}, "h21": {"y": "2018", "p": "PlayStation 4, Xbox One", "c": ["P. K. Subban"], "n": ["World of Chel and outdoor pond hockey"], "m": ""}, "h22": {"y": "2019", "p": "PlayStation 4, Xbox One", "c": ["Auston Matthews"], "n": ["Signature shots", "Ray Ferraro moves to full color commentary"], "m": ""}, "h23": {"y": "2020", "p": "PlayStation 4, Xbox One", "c": ["Alexander Ovechkin"], "n": ["Be a Pro rebuilt", "HUT Rush mode"], "m": ""}, "h24": {"y": "2021", "p": "PlayStation 4, Xbox One, PlayStation 5, Xbox Series X|S", "c": ["Auston Matthews"], "n": ["First NHL on the Frostbite engine", "Superstar X-Factors"], "m": ""}, "h25": {"y": "2022", "p": "PlayStation 4, Xbox One, PlayStation 5, Xbox Series X|S", "c": ["Trevor Zegras", "Sarah Nurse"], "n": ["First female cover athlete", "Women's players in Ultimate Team", "Cross-play"], "m": ""}, "h26": {"y": "2023", "p": "PlayStation 4, Xbox One, PlayStation 5, Xbox Series X|S", "c": ["Cale Makar"], "n": ["Exhaust Engine pressure system", "Cheryl Pounder joins commentary"], "m": ""}, "h27": {"y": "2024", "p": "PlayStation 5, Xbox Series X|S", "c": ["Quinn Hughes", "Jack Hughes"], "n": ["ICE-Q gameplay intelligence", "Deluxe cover shows all three Hughes brothers"], "m": ""}, "h28": {"y": "2025", "p": "PlayStation 5, Xbox Series X|S", "c": ["Matthew Tkachuk"], "n": ["Deluxe cover adds Brady and Keith Tkachuk"], "m": ""}, "h29": {"y": "September 11, 2026", "p": "PlayStation 5, Xbox Series X|S", "c": ["Macklin Celebrini"], "n": ["John Buccigross and Darren Pang take over commentary"], "m": ""}};
