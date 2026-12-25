/* Need for Speed station song lists. One YouTube video per song: videoId|length|Artist - Song.
   Only songs with an official YouTube upload are included. */
const PRESET_VIDS = {
  nf01: `Ixqm8zeMD6w|4:12|Bush - The People That We Love
LqM5p4v1UqY|4:03|Course of Nature - Wall of Shame
7wseztfT7eE|3:55|Pulse Ultra - Build Your Cages
o_dzB1EX_2I|5:09|Rush - One Little Victory
XDD-yGgKARw|3:08|The Buzzhorn - Ordinary
_RDt_j6rEX0|4:51|Hot Action Cop - Fever for the Flava (Instrumental)`,
  nf02: `3Im7IyG-oB4|3:14|Overseer - Doomsday
H6BEkPzstJQ|3:46|The Crystal Method - Born Too Slow
-EPRhDvaUnA|1:42|Rancid - Out of Control
UYyc6UNFzfk|3:03|Rob Zombie - Two-Lane Blacktop
vMCbJB4yNXo|2:56|Static-X - The Only
RpWaE6vW8tc|3:18|Element Eighty - Broken Promises
Qeb5qYViQn0|3:54|Asian Dub Foundation - Fortress Europe
jUupslLglD0|2:52|Hotwire - Invisible
5Dhed_jjNDs|3:18|Story of the Year - And the Hero Will Drown
wwh_ijA22lg|3:54|Junkie XL - Action Radius
-ghsHeq6xkg|3:44|Fuel - Quarter
-mvoGIkPTRE|2:54|Jerk - Sucked In
FOoEYMqXFWQ|4:09|Fluke - Snapshot
KQNh8ZplfGI|3:41|lostprophets - Ride
MwZmPJFNVbw|4:33|Overseer - Supermoves
5sOvh42YwRs|2:26|Blindside - Swallow
yxFdz3y8ehY|5:35|Lil Jon & the Eastside Boyz - Get Low
ndEvdwIPTU4|4:05|Dilated Peoples - Who's Who
b7zSNfutTjs|4:10|Nate Dogg - Keep It Coming
XvzD7D4VcSc|4:04|T.I. - 24's
MlIEW0Umdn8|3:31|The Ernies - Here and Now
lsgPzHqxu_4|3:27|Fabolous - Young'n (Holla Back)`,
  nf03: `-6hxH80TCp8|6:23|Snoop Dogg feat. The Doors - Riders On The Storm (Fredwreck Remix)
JEYFrz4bzLI|3:58|Chingy - I Do
YDgM61Bq4r8|4:11|Sly Boogy - That'z My Name
DrssWiqsp8w|3:45|Xzibit - LAX
ajmI1P3r1w4|4:43|Terror Squad - Lean Back
bMjA7p2-Ol8|9:34|Fluke - Switch / Twitch
wVZ49e0ZSVQ|7:25|Christopher Lawrence - Rush Hour
E0uUivv0OEE|6:35|Felix da Housecat - Rocket Ride (Soulwax Remix)
nxy2SIEeoao|5:39|Sin - Hard EBM
m2QFg-8TEMg|3:29|FREELAND - Mind Killer (Jagz Kooner Remix)
j9u2DtCJde8|6:58|Paul Van Dyk - Nothing But You (Cirrus Remix)
dhldbymXK-8|2:52|Rise Against - Give It All
aEjKrjFS3Z4|2:39|Killradio - Scavenger
iebxx_IhQ3k|2:17|The Bronx - Notice of Eviction
AV4qTnYPDTY|2:55|Ministry - No W
69e8oa85F3g|4:01|Queens Of The Stone Age - In My Head
8c9O2MXnJCY|2:40|Mudvayne - Determined
y2vUPKlBYEY|2:30|Septembre - I Am Weightless
IfiL_xC1ekE|2:32|Helmet - Crashing Foreign Cars
Qe9vdnNQAhc|3:38|Cirrus - Back On A Mission
WZF8G7ssoUk|3:27|SpiderBait - Black Betty
Qf0zr3UuXDI|3:17|Skindred - Nobody
amvTGhbnZ9g|2:24|Snapcase - Skeptic
e_tbEMT0mFI|3:09|Soulwax - Any Minute Now
3Sfsq6VG5O0|8:46|Tiësto - Breda 8pm (DJ Montana Edit)
83qedWTCi7I|3:12|No Warning - Breeding Insanity
ktpr-HxGJ0E|3:42|My Chemical Romance - Thank You For The Venom
sz0y6N0R30w|3:13|Hot Water Music - The End Of The Line`,
  nf04: `9ILhcFEx_tk|7:16|Dieselboy + Kaos - Barrier Break
msaF5LZ5BWs|3:55|Mastodon - Blood and Thunder
TYgxM_suaUw|6:35|Avenged Sevenfold - Blinded In Chains
_0BY6gnCeIU|5:58|Evol Intent, Mayhem & Thinktank - Broken Sword
-daTpfB-7K4|3:25|Disturbed - Decadence
TWhQ9ZjBZWE|4:39|Ils - Feed The Addiction
H9W9rc-P9UQ|3:39|Jamiroquai - Feels Just Like It Should (Timo Maas Remix)
c0SrxSMHDmE|3:32|Bullet For My Valentine - Hand of Blood
bj7VCaNMQIY|4:36|Suni Clay - In A Hood Near You
M_s95No5E-s|4:04|Styles of Beyond - Nine Thou (Superstars Remix)
BvURkiywtL8|3:53|Celldweller - One Good Reason (Instrumental)
IswCPP69vcI|4:12|Juvenile - Sets Go Up
kRrOq4NipQQ|3:48|Celldweller featuring Styles of Beyond - Shapeshifter
LCZiMb_DIjs|3:33|Lupe Fiasco - Tilted
dlxg6ljNWgg|3:22|Hyper - We Control
mqxREXdK28Y|5:39|Stratus - You Must Follow (Evol Intent VIP)
1mXcIXi64B8|3:57|The Prodigy - You'll Be Under My Wheels
ereeQj8064Q|2:14|Paul Linford - Bet'r Ride
7n6VUVUBr-s|1:33|Paul Linford - Busted
sl41X3t5-To|7:30|Paul Linford - Don't Like It Do Ya
BKqIpIEGzLQ|3:22|Paul Linford - Feels Good Donit
B5OGxym3lXU|4:20|Paul Linford - Kick It Up a Notch
VV065hnUOm8|2:51|Paul Linford - Kiss Yer _ss Goodbye
9B-ZrT96NQA|1:17|Paul Linford - Layin' Low
jJBYrtrVJpo|3:04|Paul Linford - Lucky Break
ciU02dFM5sY|1:20|Paul Linford - My, My, Missy
Bhy13WY_uqU|3:18|Paul Linford - Not Sure 'bout This T
rWD5Pe6Bxuk|2:27|Paul Linford - Stakes Are Higher
h1lfRqMSL4M|3:25|Paul Linford - Take That Dawg
7n6DACiWUoc|3:32|Paul Linford - This Doesn't Look Good
dLG0QMpWj60|1:27|Paul Linford - Ya Think`,
  nf05: `5hKFQKJOXjQ|3:37|Ekstrak - Hard Drivers
g6ugm8ejQA4|3:09|Part 2 feat. Fallacy - One of Dem Days (Remix)
gOaVkgtgSe8|3:07|Spank Rock - What It Look Like
gKsqtfs9nO8|3:45|Tigarah - Girl Fight (Mr. D Hyphy Remix)
jF27U4gHAGk|5:08|Sway - Hype Boys
hQwpB-VFVdo|3:58|Roots Manuva - No Love
tvJk-AzhkSI|3:30|Lady Sovereign - Love Me or Hate Me
iZMC4EIv_VY|4:55|Grandmaster Flash And The Furious Five - Scorpio
JceIgGv7n2E|3:22|Dynamite MC - After Party
-AjsPvo8QPQ|3:38|Dynamite MC - Bounce
lw86wjWPc1M|3:16|Priestess - I Am The Night, Colour Me Black
Nr0SqIAFohk|4:41|Wolfmother - Joker And The Thief
8oWq9-6Wwiw|4:07|Valient Thorr - Heatseeker
2IfSDMhLPqo|2:49|The Vacation - I'm No Good
4wBalenQKyM|2:09|The Bronx - Around The Horn
I-Yp8x-jWXE|2:39|Metro Riots - Thee Small Faces
l5w2HnlIW74|3:47|Every Move A Picture - Signs of Life
9S-HOU6IehU|2:33|Kyuss - Hurricane
xLvQJILre6U|3:19|Ladytron - Sugar (Jagz Kooner Remix)
7YcZ00OPtsQ|4:59|Yonderboi - People Always Talk About The Weather (Junkie XL Remix)
gN03islsXrk|4:00|Ladytron - Fighting In Built Up Areas
quAQqXX-7m0|5:26|Gary Numan/Tubeway Army - Are Friends Electric
iYD8qV7C1nw|4:44|Goldfrapp - Ride A White Horse (Serge Santiago Remix)
WMZdkEUYKxk|3:40|Tomas Andersson - Washing Up (Tiga Remix)
KeNsRztM8hg|4:36|The Presets - Steamworks
KohUNqx_G8Y|4:38|Vitalic - My Friend Dario
Nye9FwjdZsE|4:29|Melody - Feel The Rush (Junkie XL Remix)
Mt2wb3Jtmyw|3:26|Ekstrak - Belt
40T-UFG9Eho|4:17|Ekstrak - Limited Slip`,
  nf06: `QzdefT9nNOM|3:55|Peaches - Boys Wanna Be Her (Tommie Sunshine's Brooklyn Fire Retouch)
3ZKq2ptu7qw|3:22|Chromeo - Fancy Footwork (Guns 'n' Bombs Remix)
aKM8txMizdI|3:12|Yelle - À cause des garçons (Riot in Belgium Remix)
7smfqoTv_Zc|2:55|CSS - Odio, Odio, Odio, Sorry C
2k0ZERuCZOA|3:35|We Are Wolves - Fight and Kiss
s52WIWWxwVo|3:57|Neon Plastix - On Fire
ZNq13pRn4KE|4:40|The Toxic Avenger - Escape (The Bloody Beetroots Remix)
vScsbzV8768|4:24|UNKLE feat. Josh Homme - Restless
5rDZw7OVxW0|4:55|Plan B - No Good (Chase & Status & Beni G Remix)
iXaOGti3u0w|4:54|Datarock - I Used to Dance With My Daddy (Karma Harvest Remix)
GELhFB-f8hQ|3:02|Wiley - Bow E3
K0ialfY5xkE|2:47|Airbourne - Blackjack
Fi_GN1pHCVc|4:05|Avenged Sevenfold - Almost Easy (Chris Lord-Alge Mix)
41IgEHWlRz8|3:05|Clutch - Power Player
f7c45rE3VjI|3:46|Year Long Disaster - Leda Atomica
ogE4qbkwYVI|3:45|Bloc Party - Prayer ('Does It Offend You, Yeah?' Remix)
lx_CowfnQJY|3:37|Digitalism - Pogo
JgbXerDGpQc|4:23|The Rapture - The Sound
el3zJ_yAKB4|3:06|Dúné - A Blast Beat
Pmcgc9M5WLw|3:24|The Horrors - Draw Japan
kZwS4e5xMp8|2:45|Yeah, Yeah, Yeahs - Kiss, Kiss
5UAfeb0zLWQ|2:46|The Faint - Dropkick The Punks
c18iVOUpecI|4:37|TV On The Radio - Wolf Like Me
HbiXEqRwU2s|2:43|Junkie XL - Decalomania
haA8JtAZrX8|3:35|Junkie XL - Dampener Rod
Fen79GBCPbQ|4:25|Junkie XL - Choke
cj8V4Y3hSkU|3:06|Junkie XL - Idle Lever
9kQdT_JuE0s|3:34|Junkie XL - Halogen Blindness
wlFxtjJgxhE|3:20|Junkie XL - In the Trunk
mNmrCS5G6T4|2:59|Junkie XL - Clevis
jMXZKqozwe4|3:05|Junkie XL - Bezel
qHELCSzw1z4|3:27|Junkie XL - 327 V8
0hQpwebnqrM|3:04|Junkie XL - Castellated Nut`,
  nf07: `3WHQTJe537w|6:27|Pendulum - 9,000 Miles
6600_Gu5IlM|2:38|James Copperthwaite (APM Music) - Avenger
WZhinVDm9yM|3:04|Supergrass - Bad Blood
Qo27BYdgq20|4:01|Tricky - Coalition
Uc7EAzS7sT8|3:30|Tyga - Diamond Life
z5QVFVPYMgQ|3:23|The Pinker Tones - Electrotumbao
RFljGZ0QZvI|5:18|The Whip - Fire
VKzWLUQizz8|3:55|Justice - Genesis
9yaEwcmrR4Q|4:18|Ladytron - Ghosts
1qm8YErb5d4|3:20|Airbourne - Girls in Black
aonQYVrbegI|5:46|Underworld - Glam Bucket
Q4GDBJv6aic|3:30|Qba Libre & M1 - God Damn
_AGcNCmBSdI|4:44|Pendulum - Granite
INbtbooYmaQ|5:38|Puscifer - Indigo Children (JLE Dub Remix)
ie3QUMEO3Qg|3:45|The Fashion - Like Knives
GW78mUld59k|5:49|Amon Tobin - Mighty Micro People
dR3ccmWmLhk|3:32|Puscifer - Momma Sed (Tandemonium Mix)
UR0UkTiKxmc|3:13|Mindless Self Indulgence - Never Wanted to Dance (Electro Hurtz Mix)
HAAKHYFmOYo|3:56|Splitting Adam - On My Own
ellMbIAMaVI|4:23|Bonobo - Scuba (Amon Tobin Remix)
yWH6ee-BrQQ|6:48|Recoil - Shunt
ukXhVcJCrXA|4:30|The Qemists - Stompbox
yUCTlqExGyo|5:16|Nine Inch Nails - The Mark Has Been Made
bwX_zWjaFtE|7:28|Pendulum - The Tempest
sWQdI7L4mqQ|3:39|Nine Inch Nails - The Warning (Stefan Goodchild feat. Doudou N'Diaye Rose)
uKPd8o87E2o|3:48|Innerpartysystem - This Empty Love (Instrumental)
cwILFatGxDw|2:37|Underworld - To Heal
Mw6vCaEtCqw|7:13|Recoil - Vertigen (Instrumental)
ebppvoBlK_E|6:24|Recoil - Want
nyaR6ZvChgI|2:06|Paul Haslinger - A Winner's Game
G55880J3EMY|1:11|Paul Haslinger - Black Sun Memories
QKj3cnP1hPs|1:32|Paul Haslinger - Buying Time
jMuFZaVzv8E|1:51|Paul Haslinger - Endemic Speed
OVDZxAS-3fk|1:56|Paul Haslinger - Friction
pOrYvbr7IX0|2:04|Paul Haslinger - In the Blink of an Eye
ACICG--90dY|3:46|Paul Haslinger - Man & Machine
ZX2evTiAxEA|2:01|Paul Haslinger - Motion Blur
0MTOE209WFk|2:38|Paul Haslinger - No Line of Sight
wJ5xUZ9Fo8s|1:51|Paul Haslinger - Power Up!
Ysjxrw2H2CI|2:14|Paul Haslinger - Slow Burn
ZYArM_XwEGs|2:37|Paul Haslinger - The Setup
QSrCM_8QANM|2:27|Paul Haslinger - The Streets of Gold
BS36pSCxEps|1:23|Paul Haslinger - Torsion Field
7gmIrG0KtTg|1:56|Paul Haslinger - Treacherous Terrain
uquUN7LUBB4|2:38|Paul Haslinger - Zero Sum`,
  nf08: `9-Qr5_LXlhY|5:29|Spoon, Harris, & Obernik - Baditude
pb-EwykPTv8|3:08|deadmau5 - Ghosts 'n' Stuff (Instrumental Mix)
eKr0zczQoXU|3:46|Gallows - I Dread the Night
8nTvzsnHnpk|4:12|Fort Knox Five feat. Asheru - Insight (The Nextmen Remix)
-ZwjM_Rfy0o|3:58|Buraka Som Sistema feat. Pongolove - Kalemba (Wegue-Weguea)
UgSOnHbaXTM|4:36|The Qemists feat. Mike Patton - Lost Weekend
CiY8-LYkCEk|4:38|Kanye West - Paranoid (Part 2a)
3COkD1OgfuU|4:25|The Prodigy - Run with the Wolves
TYFE7KMgHA8|3:35|The King Blues - The Streets are Ours
XjJKVfZf_9o|3:25|Rootbeer - Under Control
C_MhebfzmR0|4:14|N.A.S.A. feat. Spank Rock, M.I.A, Santigold, and Nick Zinner - Whachadoin?`,
  nf09: `PgDaXQ1M1pE|4:58|Alex Metric - What Now
gDKI-J0omR4|2:34|Bloody Beetroots feat. Cool Kids - Awesome
p3daEah_7ik|3:05|Crookers feat. Wiley and Thomas Jules - Business Man
B71ampVtDn4|6:17|Crystal Method feat. LMFAO - Sine Language
RirhbzAjmKE|2:59|Danko Jones - Code Of The Road
Ci40ae8BlcE|3:00|Dizzee Rascal and Armand Van Helden - Bonkers
IA2dCNRG1Zk|3:25|Earl Greyhound - Oye Vaya
GDqEfMsdKdE|2:19|Hollywood Holt - Can’t Stop
Ql_vHgXjxGQ|3:01|k-os - FUN!
LiGFNk1NGeQ|3:41|Lady Sovereign - I Got You Dancing
558F1EaxH8c|3:35|Major Lazer feat. Mr.Lex & Santigold - Hold The Line
WgBeu3FVi60|2:53|Matt & Kim - Daylight (Troublemaker Remix)
9yabQWoMT-s|2:23|Pint Shot Riot - Not Thinking Straight
M47jwR-720g|3:44|Placebo - Breathe Under Water
NCop3uaktG0|3:05|Rise Against - Kotov Syndrome
kv23DaCGzNI|4:19|Rye Rye - Hardcore Girls
qtRW4DvVTsQ|3:36|Street Sweeper Social Club - Fight! Smash! Win!
wINERQ-eMC0|2:50|Taking Back Sunday - Lonely Lonely
7bbbebREseE|5:16|The Enemy UK - No Time For Tears
BNWPzRTNc2o|4:23|The Gay Blades - O Shot (Dmerit Remix)`,
  nf10: `7r4PVHV5_rE|2:34|Bad Religion - The Resist Stance
gnMT61qgBzI|4:56|Benny Benassi, Garry Go - Cinema (feat. Garry Go - Radio Edit)
6SddQird0EI|3:46|Black Rebel Motorcycle Club - Conscience Killer
gDndZn0YPdI|6:47|Deadmau5, Sofi - Sofi Needs A Ladder
AjMvb_qbcB0|4:19|Does It Offend You, Yeah? - All The Same
QAOz6cLV1FA|3:08|Greenskeepers - Live Like You Wanna Live
ZnQsx48uiWQ|5:48|Hadouken! - Bombshock
yyCgEVpRU80|3:08|Killa Kela - Get A Rise
umS0sw8_D30|3:20|Klaxons - Twin Flames
TjRaGDpUXKQ|3:22|Lazee ft. Dead By April - Stronger
NJEzXttes8I|3:44|Lemonade - Big Weekend
u_EvdV8ey9c|4:35|Lupe Fiasco, Matthew Santos - Shining Down (feat. Matthew Santos)
NLaNf6qVUCo|3:56|Maximum Balloon, Theophilus London - Groove Me
IeMvUlxXyz8|9:06|M.I.A. - Born Free
II0uqBUewD0|3:05|New Politics - Yeah Yeah Yeah
q9I01iNFcL4|5:05|Pendulum - Watercolour
P9-GIgNieFk|4:50|Pint Shot Riot - Nothing From You (Redanka Remix - Radio Edit)
0jLweF06tT8|4:09|Plan B, Pendulum - Stay Too Long (Pendulum Remix)
m9yCLc6qWds|3:26|Teddybears - Devil's Music (feat. ADL)
nllcAEOo8MA|3:13|Travie McCoy - Superbad (11:34)
Izg46rXP5jg|5:12|We Have Band - Divisive (Tom Starr Remix)
JW0yynlDmqQ|4:42|White Lies - Bigger Than Us
DKzyAkB4aq0|3:30|Weezer - Ruling Me
ew_c5ewoVQk|3:27|La Roux - I'm Not Your Toy (Nero Remix)
QSrCM_8QANM|2:27|Paul Haslinger - The Streets of Gold
6dV7ilwFVFM|2:15|Paul Haslinger - The Miami Drift
HbiXEqRwU2s|2:43|Junkie XL - Decalomania
E6-KdTIi_Ek|3:41|Tinie Tempah - Frisky! (feat. Labrinth)
ov2F1tYMjD4|3:57|Hadouken! - Turn The Lights Out
21emydStuiQ|3:24|!!! - The Hammer
8pUL9GfZ4A4|3:37|Junkie XL - Wanlong Mellow (MIDI)
XjJKVfZf_9o|3:25|Rootbeer - Under Control (MIDI)
haA8JtAZrX8|3:35|Junkie XL - Dampener Rod (MIDI)`,
  nf11: `9bcqCrxoo9s|2:41|Jimmy Eat World - Action Needs an Audience
JHiqGqoIGII|4:19|Rise Against - Help Is On The Way
mTdAooxldjI|5:25|Escape the Fate - Issues
abW6ZQuqBP4|3:25|Hollywood Undead - Levitate
NfzwM4pdyxU|3:19|Biffy Clyro - Mountains
L69lQB8zBJw|3:28|Stone Temple Pilots - Take a Load Off
8UnR58CdToA|3:47|Switchfoot - The Sound (John M. Perkins Blues)
mJwKr3BA0io|3:13|Anberlin - We Owe This to Ourselves`,
  nf12: `ev3IJKYkptQ|4:03|Black Pistol Fire - Trigger on my Fire
iW1UUekcb8s|4:05|Black Rebel Motorcycle Club - Beat the Devil’s Tattoo
5A5Xl9hPowA|4:57|Canned Heat - On The Road Again
xoXsmEpiuxo|2:56|Donovan - Riki Tiki Tavi
PQ04KEo0vps|9:39|Endless Boogie - Empty Eye
OFIWstcaoLc|3:42|Gary Clark Jr. - Don’t Owe You A Thang
B7o7RXpIxLs|4:51|Girls Against Boys - Bulletproof Cupid
kUCJLxdROu0|3:34|Girlschool - C'mon Let's Go
gLYMlx3k5-E|3:19|Handsome Furs - Damage
-TTPGAy5H_E|3:24|Lykke Li - Get Some
lAihDAJX8Ow|3:31|Mastodon - Curl of The Burl
7J5Vree-pEU|2:48|MonstrO - Solar
Gyl5zSPPtmQ|4:38|Red Fang - Prehistoric Dog
j4OobD4aP5Y|3:05|Reverend Horton Heat - Big Red Rocket of Love
zbCsY-qeWyA|2:35|Rival Sons - Save Me
XpKsswAVM88|3:04|The Black Angels - Better Off Alone
a_426RiwST8|3:16|The Black Keys - Lonely Boy
M7QSkI6My1g|4:38|The Dead Weather - Treat Me Like Your Mother
drYyFYVsIgA|5:22|The London Souls - The Sound
wXdk_XCEoCo|5:28|Unkle feat. Nick Cave - Money and Run
2H0_TEj2xLM|2:54|Big Omeezy - The Nightlife
K0RO40CxIJM|5:20|Love Makers - All Together
NjwN3B617tg|5:41|Nu:Tone - Shine In
_55cIFRflpg|6:43|The Magnet Men - Arms Length
NlZ6-1Zsh-Q|3:13|The Postelles - Sound the Alarms
gSnR26HIlwg|2:59|The Unknown - Ready, Aim, Fire
7Q3B287yblM|2:20|The Vandelles - Bomb the Surf
FYTPzczRYbM|3:37|Tim Myers - Life's a Party
6Fz_Ya7OuI0|5:29|Torqux & Twist - 2012
rniHRtk7yuo|3:40|Trial Kennedy - Best of Tomorrow
PKN-NJ2_E_o|3:48|USS - Anti-Venom
JFR7M9WyWZo|3:09|Wolfmen - Better Days
e0Z6k8rIH4s|4:00|Black Rebel Motorcycle Club - War Machine
EBAzlNJonO8|4:06|Fever Ray - If I Had A Heart
jJBYrtrVJpo|3:04|Paul Linford - Lucky Break
Rs3v147f4Uo|3:54|The Night Marchers - Tropical Depression
85bc4Y2MFqA|4:47|Black Rebel Motorcycle Club - Mama Taught Me Better
d3Poiq6BamQ|2:06|Brian Tyler - The Journey Continues
gbfTJ5yH184|4:47|Brian Tyler - Need for Speed: The Run
izL-yaTkvI4|2:58|Brian Tyler - Apex
dDliMzm40ik|3:06|Brian Tyler - Rapid Formation
1sofocrmnj0|1:28|Brian Tyler - Front End
FsiRbUb9SDk|2:14|Brian Tyler - The Limit
MfOB4dSKJfo|3:48|Brian Tyler - Insane Face
2xKurUXCz00|3:14|Brian Tyler - Sicker Than You
eOkaYMDYR5M|2:59|Brian Tyler - Crusher
oex_IYHBE04|3:04|Brian Tyler - Overunder
i9GN8TQMet8|2:49|Brian Tyler - Palms of Sweat
eieGvpo8at8|2:59|Brian Tyler - Knife Edge
naeT-ltACXM|1:45|Brian Tyler - Into the Warehouse
rvIhQ8p7l3g|10:23|Brian Tyler - Fail
AIAjoQ7aVkA|1:35|Brian Tyler - Scrappy Rubber
-3TknhRLKNE|1:23|Brian Tyler - Gas Station Dust
AIVeXWa-5i0|1:48|Brian Tyler - Win
w-mJ7byH_1Y|3:09|Brian Tyler - Crossover`,
  nf13: `iH-fc2TjGoI|4:58|RuN RIOT - A Light Goes Off (RuN RIOT Mix)
TYwUrEreThM|3:16|Mutemath - Allies
iyAtyXwea2Q|8:19|Above & Beyond - Anjunabeach
LsHoZNoSh0s|3:14|The Vaccines - Bad Mood
tvy59whS150|3:25|Riverboat Gamblers - Blue Ghosts
Ci40ae8BlcE|3:00|Dizzee Rascal - Bonkers
EzCKrwOme2U|4:34|Muse - Butterflies and Hurricanes
cZURqBzVVa4|4:32|Strange Talk - Cast Away
BtVRElvkcXE|5:31|Deadmau5 featuring Wolfgang Gartner - Channel 42
w3DuOBo2_Ig|3:38|Dispatch - Circles Around The Sun
Pb55ep-DrSo|3:43|Foreign Beggars featuring Noisia - Contact
NvdB88D83HA|3:26|Flux Pavilion featuring Sway - Double Edge
bn9L21J1iGc|5:01|Silent Code - East Star
nlNg_ZgihC0|4:26|Bassnectar - Empathy
oABEGc8Dus0|4:01|Rudimental featuring John Newman - Feel The Love
Xu3FTEmN-eg|3:44|The Chemical Brothers - Galvanize
a9BCFWr53WU|4:05|Beware of Darkness - Howl
uInIBq7udlc|2:59|Heaven's Basement - I Am Electric
UxxajLWwzqY|3:00|Icona Pop featuring Charli XCX - I Love It
-NWypO7QwUE|2:50|The Joy Formidable - Little Blimp
OLNM9i-MmdE|2:45|Lower than Atlantis - Love Someone Else
6e-nb9rCz64|5:41|Silent Code - Night Train
ky0ip-f_kp0|2:36|Asherel - Shake The Dust
z-6YEu6G19k|4:59|Silent Code - Spell Bound
sVhi8Qzy9as|2:27|Green Day - Stop When The Red Lights Flash
S06uFtIfXXY|3:36|Crosses - Telepathy
bkCq9rym7c0|2:30|Cease & Desist - The Chase
1f0VLmFFO3I|4:31|Madeon featuring Zak Waters - The City
DOMsBy7Xdjk|2:56|DJ Fresh featuring Dizzee Rascal - The Power
Q-mv6Fmv9oQ|3:47|We Are The Ocean - The Road (Run For Miles)
EzP5KsYSGD0|3:39|X Ambassadors - Unconsolable
96TmqFpk-_0|4:13|Poliça - Violent Games
fBK8OSJBTO0|5:33|Calvin Harris (KillSonik Remix) - We'll Be Coming Back
y5vr_Vhoumc|4:24|Dead Sara - Weatherman
Jtb10ZwbReY|8:35|The Who (Cato Remix) - Won't Get Fooled Again
tOM2DK-RLLU|4:05|Nero - Won't You (Be There)
FB-DWX4LB0k|3:39|Band of Skulls - You're Not Pretty But You Got It Goin' On
EqGs36oPpLQ|4:01|Last Dinosaurs - Zoom`,
  nf14: `F90Cw4l-8NY|3:53|Bastille - Pompeii (Kat Krazy Remix)
OI1gWFbwisY|5:44|Cole Plante feat. Perry Farrell - Here We Go Now
wI_EsFNxBWQ|4:36|Congorock And Nom De Strip - Minerals
G5lIg-b4jvk|3:08|Destroid - Put It Down
cblCg4AzMAE|3:48|Feed Me - Rat Trap
SRupdVVAPwY|3:54|Fenech-Soler - Magnetic
vN8k7Zt-nnw|4:27|Flux Pavilion - Steve French feat. Steve Aoki
T2mwlAqimaA|4:37|Garmiani - Rumble
gTuL-pgpSKo|4:11|Gary Numan - I Am Dust
z7Sf891yNZE|3:26|Haezer - Troublemaker feat. Tumi
qgRr0CLFhaw|3:11|I Am Legion - Make Those Move
69LiGi9UL7M|3:58|K.Flay feat. Danny Brown - Hail Mary
88tUS0tZ4gg|4:24|Knife Party - EDM Death Machine
ScNNfyq3d_w|4:51|Linkin Park - Castle of Glass (M. Shinoda Remix)
Vois0RMtPHE|6:28|Madeon - Technicolor (Club Extended)
6fDHjCNfF24|5:37|Manufactured Superstars - Angry Panda
3FSBIh9iUzk|3:09|Mystery Skulls - Paralyzed
Pp8eRnDbWww|3:09|RDGLDGRN - Double Dutch
UEt2MUwqRLs|2:37|The Naked and Famous - Bright Lights
OJxr1wb65Qw|4:14|The Qemists - No More
re5N4ywJguc|3:40|X Ambassadors - Love Songs Drug Songs
CEE5mb46qV4|3:41|X Ambassadors - Shining`,
  nf15: `nnAy1906EHg|4:20|Aero Chord featuring Anna Yvette - Break Them
BrCKvKXvN2c|4:15|Aero Chord - Surface
F5MMV5qULV0|4:06|Alison Wonderland featuring Wayne Coyne - U Don't Know
hzdIoghbFzg|3:17|Avicii - Pure Grinding
v_V13kbY4yI|3:41|Battle Tapes - Valkyrie
ecIvEiEVx8Y|4:31|Botnek & 3LAU - Vikings
D6Py8lSmokU|3:50|The Bots - Won
LO2RPDZkY88|3:40|The Chemical Brothers featuring Q-Tip - Go
CQ2ZSGIqJs8|3:56|Clement Marfo & The Frontline - Get Rowdy
ONnrMra7StQ|4:31|Dimension - Move Faster
Lqy3l63px9U|4:19|Django Django - Shake and Tremble
MCJJ5aR5vwA|4:06|Doomtree - Gray Duck
nsqy-z8HQ-o|4:19|Drenge - We Can Do What We Want
AlpNCNei_rQ|5:20|Fehrplay - Pyara (Live Edit)
9P35uYdfNQY|2:57|Flosstradamus featuring Run the Jewels and Sizzy Rocket - Don't Trip
L9ndQ5_4_Os|4:18|Genetikk - Wunsch dir was
KGrpJWGl6tg|4:14|The Glitch Mob featuring Mark Johns - Better Hide, Better Run
CRt7vZj4WXM|3:50|Going Quantum - Raw
66l4PaW0Zo4|5:02|GoMad! & Monster featuring Matt Rose - Under Control
sCES_ssF1Zg|3:01|Got Some featuring Wiley - Vibe Out
l3_dedjucgM|3:40|HEALTH - New Coke
xw110Qt2JsE|3:21|Hook N Sling featuring Far East Movement - Break Yourself
1DCVFaUcv9s|3:15|Hudson Mohawke - Brand New World
VkTJC4A_TtM|4:31|iSHi featuring Pusha T - Push It
jEOsNtHw5k8|8:22|Joywave - Destruction (KOPSS Remix)
ZidihZ70_98|3:44|June Miller featuring Virus Syndicate - Stormtrooper
vJX5A0E8w-k|3:41|Junior Prom - Stand!
kbNIF2RPG_c|3:48|Kill the Noise - Lose Ya Love
NA6NL2-8S_I|4:54|Krakota - Ice Hands
xy6BZCyCV0g|3:25|Louis Berry - 25 Reasons
ZtKQet0vavI|3:58|Lynx - Clap Track
mxpNqvunfPg|5:03|Lynx - Into the Light
SA_uTf9wCG0|4:14|Major Lazer featuring Travi$ Scott, 2 Chainz, Pusha T, & Mad Cobra - Night Riders
xBKbye46zQ0|2:40|Michael Woods featuring Sam Obernik - Get Around (Roni Size Remix)
t9NK7ue27xo|4:35|Modestep - Machines
P5LVaGvat7A|5:00|Muzzy - Insignia
qFDP9egTwfM|3:56|Netsky featuring Digital Farm Animals - Rio
Ulbt3tASoxw|4:01|No Wyld - Odyssey
mszV8N3ACyk|3:44|Phace - Imbalanced
xB_nKpEkILs|3:42|The Prodigy - Nasty (Spor Remix)
LoI2C6pW9AQ|4:29|Raury - Devil's Whisper
wRMXTvsCBwQ|3:13|Refused - Elektra
tv2iQ8TYcvo|5:35|Reso - Callisto
3GIN0lKRpIU|5:04|Reso - Move It
rHDs9YdjigM|3:08|RiFF RAFF - Kokayne (Video Games Clean Edit)
x0E39ug6t70|4:31|Rogue - Rattlesnake
HLm4ikwKw6Q|3:52|Royalston - Blight Mamba
odBpBp3j1tI|2:33|Run the Jewels - Blockbuster Night Part 1
RkspLFw-j_k|4:34|Silversun Pickups - Connection
YsJB9mynuXI|4:09|Speaker of the House - Modern Slang
1f9WyB0VXYA|3:00|The Strypes - Get Into It
n3Eg9YcdEws|4:20|Trentemøller - Silver Surfer, Ghost Rider Go!!!
GCPeS7xF1lA|2:51|Tropkillaz - Make the Crowd (NFS VIP Remix)
jrWIqrGhfwI|3:48|Vaults - Lifespan (Spor Remix)
tnb1duhPoFU|3:20|Wolfgang Gartner featuring Wiley & Trina - Turn Up
50X6FMYTq9k|3:58|Zeds Dead featuring Perry Ferrell - Blink`,
  nf16: `rQ4Cd2bI-z4|3:13|Action Bronson - The Choreographer
9r4WD60uM18|3:44|Barns Courtney - Kicks
kX61g8z-JQc|3:31|Bite the Buffalo - Enemies
S0Q4gqBUs7c|4:04|Bonobo - Kerala
05hP1s107kA|3:36|Chase & Status and Blossoms - This Moment
AhWIzmxPBTc|3:24|DJ Shadow & Nas - Systematic
ABYnHjc08wI|3:38|Duckwrth - MICHUUL.
ilhfJuiBtpw|2:25|Goodbye June - Liberty Mother
RD5zipqjV28|2:37|Gorillaz - Ascension feat. Vince Staples
VP07wp5Sgpo|2:37|Ho99o9 - City Rejects
165h3-z_Qj0|4:34|Jacob Banks - Unholy War
kmKyh5_X4Hk|4:00|K.Flay - Black Wave
TEBUmPz1_CQ|3:33|Kontra K - Power
5_rHGIQnMQg|2:46|Lil’ Kleine - Kleine Jongen
4-SFDJDCKN4|3:03|Local Natives - Dark Days (Sofi Tukker Remix)
Jb3f6nlhk7g|3:18|Mondo Cozmo - 11 Acre
dcGVrSeJ9co|4:33|Nothing but Thieves - I Was Just A Kid
SXuBTrAi7d0|2:38|Ohana Bam - Rebels
nWLyo_TSql0|2:30|Otherkin - Bad Advice
KlBGZ-Iof_s|4:19|P.O.S - Gravedigger
3lw6MZBmY-U|5:00|Queens of the Stone Age - The Way You Used To Do
lMSHTnkVJVs|4:27|Rae Sremmurd - Perplexing Pegasus
PeJhe9bXbXA|3:00|Rat Boy - Boiling Point
ZSznpyG9CHY|4:02|Royal Blood - Lights Out
jOjwtXIxymc|3:57|Salmo - Daytona
m0uxavVdhco|4:05|SOHN - Hard Liquor
p22NNScefVg|5:58|Spoon - Pink Up
V4Vem0z7GAY|3:05|Stormzy - Return of the Rucksack
ZNZWAex4-0Q|3:39|SUR - Lean Back
rXVca38W43U|4:02|Syd Arthur - Evolution
0F8mZGa1WVA|2:54|Ten Tonnes - Silver Heat
SEBkSFvxNOM|3:50|The Amazons - In My Mind
eibx4Cdd2Q8|2:51|Tom Morello feat. Leikeli47 - Roadrunner
KRUwKBYESKI|3:22|Tom Walker - Play Dead (Avelino x Raf Riley Remix)
FXMFMhKZTFQ|2:40|Warbly Jets - Fast Change
IQ_SrPpXb3E|4:02|X Ambassadors - The Devil You Know
HC6QJsxRypQ|4:03|Kaleo - No Good
oiou34YOiXg|4:00|Welshly Arms - Love In A Minor Key
nO5HIJ7Wlkg|2:57|Gizzle - Unstoppable`,
  nf17: `J3-e9tBTHcI|2:54|2 Chainz, Kendrick Lamar - Momma I Hit A Lick
w7F-aikw14I|3:31|Alvaro Diaz - Pro
Neo4re7oLWY|3:59|Anna Lunoe - 303
Fhbq9NLlfAo|2:49|Bear Grillz ft. Bok Nero - Don't Stop Get It
A5u-r7xW8Rk|3:56|BJ The Chicago Kid ft. Offset - Worryin’ Bout Me
doLKt8Hl51U|2:32|Blac Youngsta - So What
IG7DaRYjalc|2:05|BlocBoy JB - Mercedes
0DlXWC_Uy48|3:03|BlumBros x MAKJ - LS6
ZxE-XHSetac|4:04|Bomba Estéreo ft. Systema Solar - Carnavalera
k2O-KPGBiQo|3:22|Bomby, Apache - Con Mucho Son
0W-a11Tdk7Y|6:11|Bonobo - Linked
Fb7UvgXx2pA|2:43|Bumbasee - Tooth And Nail (ONEDUO Remix)
XogujO9Cuko|3:18|Burna Boy - Collateral Damage
k28OOAlDYWw|3:12|Chase & Status ft. Kabaka Pyramid - Murder Music
yKr1--TeqXw|4:24|Danay Suárez - Viaje en Dub
-XGkcAL5vOc|2:48|DeeWunn and Leo Justi - Back It Up, Drop It
h6Wy3gwb8_s|3:25|Denzel Curry ft. Rick Ross - BIRDZ
BVrG-qCdcTE|4:10|Diplo - Bubble Up
PHHCcvHI6pk|3:16|Eve, Konshens - Reload (feat. Konshens)
VZiVePJCpZI|3:32|French Montana ft. Post Malone & Cardi B - Writing on the Wall
BmeoCITXOiE|3:40|Gente de Zona ft. El Micha - Hazle Completo El Cuento
klMd3v2OLtI|3:30|Gente de Zona ft. Zion & Lennox - Poquito A Poco
2T9b47ZtwQU|2:55|Gloria Groove - Coisa Boa
OsCuXc177Jc|5:01|Impish - Hive
jLS_Oz_ZffA|2:47|INNA - Tu Manera
g9wFQTzRfog|3:26|Jaden - GOKU
JjBKfAnUo3o|3:13|KANDY & Nonsens - Like This
jaurCpREvFI|5:15|Kings Of The Rollers - Guitar Track
aWotrzyK5GA|2:38|Lil Baby & Future - Out The Mud
HszhH5_jKC0|3:15|Maejor, Yashua & Jeon - Nirvana
EhxL8h8c7Uw|2:32|Melii ft. Odalys - Copy
oIvU-AHrkh4|4:18|MNKYBSNSS - Frágil
N6K7yaSi0Uc|5:03|MNKYBSNSS - Otro Lugar
nE3b_HRNStM|2:30|Mustard ft. Quavo, 21 Savage, YG & Meek Mill - 100 Bands
NjzR9qkZDFA|2:48|Noma$ - Pay Day
NXOwfCOpGDU|1:54|NVDES - Rock And Roll
-QO1W_JdAmg|3:12|Party Favor & Good Times Ahead - Work It Out
O8_LW71sfE0|3:01|Play-N-Skillz - Pegadito
dJteENC6jWc|2:39|Radamiz ft. History & Tedy Andreas - Save the Youth
t0jXM_QMqTM|3:16|Sa-Roc - Goddess Gang
o-aH1qXU67I|6:56|The Cinematic Orchestra, Roots Manuva - A Caged Bird/Imitations of Life
LuPBr5sYCz0|3:18|Toro y Moi - Fading
7hJb9MxI2NY|3:52|Toro y Moi - Ordinary Pleasure
fq90tDgQibs|3:36|TroyBoi - Say Yeah
A9G3WPq2744|3:28|Tycho - Easy
-koJBUPXGxw|2:51|Valentino Khan x Kayzo - Novocaine
MFv4YkMe_CU|2:01|Pedro Bromfman - Racing For Glory
PUTal0ogljI|1:44|Pedro Bromfman - The League
IH_-XI-xZpo|1:51|Pedro Bromfman - Our Team
8h0Z2SXW1pI|1:08|Pedro Bromfman - Prologue
TLCbanfjC4s|3:45|Pedro Bromfman - We're Family
XCWTlg6Sw4s|3:58|Pedro Bromfman - Impounded
fXqBQIxx8dc|2:05|Pedro Bromfman - Night Pursuit
7lWOiulLel4|2:30|Pedro Bromfman - Brothers
9Vy0c0lA10E|1:34|Pedro Bromfman - Latinos
0QFM7NPOiAU|2:51|Pedro Bromfman - Chop Shop Mission
0af0FeC61js|1:10|Pedro Bromfman - Getting Noticed
jlD0Iz7ZcG0|2:08|Pedro Bromfman - Cargo Mission
fBduZLrLe-U|3:12|Pedro Bromfman - Cop Trouble
WkQlwYvEXkQ|2:04|Pedro Bromfman - Night Cops
PU7me668aZ8|2:35|Pedro Bromfman - Poke The Bear
LSlx5gwKKx8|1:35|Pedro Bromfman - Fallout
rM3_yGj4Q_M|1:08|Pedro Bromfman - Day Pursuit
0vrZ5hKS5yo|1:49|Pedro Bromfman - Mercer's Warehouse
Um7cBz0X9Ts|2:05|Pedro Bromfman - Mission Upload
c0HdYBRgsWQ|2:17|Pedro Bromfman - Underground`,
  nf18: `Govg_XmORLE|4:09|Bicep - Apricots
5cMXDnhfZcM|4:11|Big Hass, Taffyraps, Little G Fresh, Rann, Medusa TN, Nayomi & Big Moe - Arab Femcee Cypher
LqrJx-nljxE|3:15|Slikback - Ascension
pN-TLYBDkWc|3:00|SCH - Autobahn
Dh7C0Sxc8Jg|3:55|KOKOKO! - Azo Toke
rbwpUHvJJcY|2:52|Shirin David, Kitty Kat - Be a Hoe/Break a Hoe
Dh1pJqEXdsg|2:29|Maxo Kream ft. Tyler The Creator - Big Persona
-M69YXscVME|2:26|Alina Pash - Воїн
V8zF6jT-ZxA|3:44|Strategy - Carbon Footprint
aQNPlCcsop8|3:38|clipping. - Check the Lock
9V3HzyuOvlU|5:55|UMEK - Cryptic Speech
77z60qxdF44|3:22|Tropkillaz, Rincon Sapiência, Clau - Dame Mais
F0uvt97Xn20|3:22|Mura Masa, slowthai - Deal Wiv It
LXskFH37czc|2:46|Alison Wonderland - Eyes Closed
Fa1lqbUnlAo|2:54|ICYTWAT - Eyez on Em
7afNM7hvShY|3:22|Lil Eazzyy - Forever Been Steppin’
7Adfd3q6-JQ|4:12|Buku - Front To Back
pdhZEQdkdSU|2:19|Terror Jr - Fun
tXJ2-PgeLVg|3:28|KALUSH feat. alyona alyona - Гори (Gory)
cjz5kr7JI5Q|3:40|Grebz - Несправедливо
GcckmYkVOMI|2:27|poutyface - HEY NEIGHBOR!
SPNK2mq_zJo|3:31|Rozzma - Hout
b26JabVrZMk|4:04|Anna Lunoe - Ice Cream (feat. Nakamura Minami)
BpreyqrnMjE|3:32|Lous and The Yakuza, Sfera Ebbasta - Je ne sais pas
itGZyRq_nAw|3:19|Balming Tiger - Kolo Kolo (ft. Omega Sapien, bj wnjn) (prod. Unsinkable)
BfIeUjwEtKE|6:13|Pépe - Life Signs - Roll Mix
CmmTz3W-JO0|2:55|Tokischa, ROSALÍA - Linda
fuKngrmKkO4|3:37|Cristale - Militant
ZZHL9PvsY6Y|3:00|Ecko Bazz - Mmaso
JSmZLko5YqM|3:01|Rico Nasty ft. Flo Milli - Money
nEIPedZCEFE|2:05|JP THE WAVY - Neo Gal Wop
w7yG1P2Nq_w|3:37|Tommy Cash - Racked
sFbkSuEGl0U|2:33|Steff da Campo, SMACK - Renegade
5Mt2kBQhaaU|3:05|Oki ft. Gedz - SIRI
7qY9STJ3f-s|2:35|Botany - She Will Be
a0DJDF0uSek|2:45|Playboi Carti - Slay3r
3-6iAyHES3c|2:42|Shygirl - SLIME
W5Pjb17yWzc|1:53|Thoto - SPAZZ OUT
yVahuWUNZXQ|3:00|Brodinski ft. Peewee Longway - Split
RCFbCng0ySg|3:12|Smooky MarGielaa - Stay 100
yPdHD1neCV8|4:08|Danger Mouse & Black Thought - Strangers (feat. A$AP Rocky and Run The Jewels)
uIV5qnnvL7E|2:17|JMK$ - Sxuthside
-Gz_AFG8XO4|2:31|IDK & Kaytranada - Taco
-9Wy1t4R2DE|2:50|ODZ, Ivory, Slowface - TAPPAT DET HELT
nc1MTT7-MvA|3:55|The Synaptik - Tared
rLiuvNvgv7Q|6:19|Space 92 - The Door
tFJ1oZQxaoM|2:36|A$AP Ant, A$AP Rocky - The God Hour
oYvPPOiBUjU|2:00|Kelvin Krash & COUCOU CHLOE - Thief in the Night
hKsOpky27-I|2:46|Kasien, Kelvin Krash - Time
OSdUDEHL4sQ|2:40|Charli XCX - Trophy
kGTgzbVD5UU|2:21|Payday, Danny Brown - Vampire
LzQFwBlniDg|3:15|Princess Nokia - Versace Hottie
QE6-_HZz6C8|2:23|Kidd Kenn - Vroom Vroom
OsqTAw89lF4|2:53|MILKBLOOD, PVRIS - Wicked
hkoK719z35w|3:13|Amir Obe - Wish You Well
rKE0C-t0eQQ|3:33|Diplo ft. Lil Yachty & Santigold - Worry No More
37Yjm2neatM|2:43|Tohji, Loota, Brodinski - Yodaka`
};
const ABOUT = {"nf01": {"y": "October 1, 2002", "p": "PlayStation 2, Xbox, GameCube, PC", "c": [], "n": ["Cop chases return from Hot Pursuit", "Licensed rock soundtrack alongside an original score"], "m": null}, "nf02": {"y": "November 17, 2003", "p": "PlayStation 2, Xbox, GameCube, PC, Game Boy Advance", "c": [], "n": ["Night-time street racing and car tuning", "Drift and drag race modes"], "m": null}, "nf03": {"y": "November 9, 2004", "p": "PlayStation 2, Xbox, GameCube, PC, PSP, Nintendo DS, Game Boy Advance", "c": [], "n": ["Free-roam city of Bayview", "Snoop Dogg and The Doors' 'Riders on the Storm' remix"], "m": null}, "nf04": {"y": "November 15, 2005", "p": "PlayStation 2, Xbox, Xbox 360, GameCube, PC, PSP, Nintendo DS", "c": [], "n": ["Beat the Blacklist of 15 rivals", "Police pursuits with heat levels"], "m": null}, "nf05": {"y": "October 31, 2006", "p": "Xbox 360, PlayStation 3, Wii, PlayStation 2, Xbox, GameCube, PC", "c": [], "n": ["Canyon duels", "Recruit crew members to help in races"], "m": null}, "nf06": {"y": "November 14, 2007", "p": "Xbox 360, PlayStation 3, Wii, PlayStation 2, PC, PSP, Nintendo DS", "c": [], "n": ["Legal track-day racing events", "Car damage that affects handling"], "m": null}, "nf07": {"y": "November 18, 2008", "p": "Xbox 360, PlayStation 3, Wii, PlayStation 2, PC, PSP, Nintendo DS", "c": [], "n": ["Undercover cop story with live-action scenes"], "m": null}, "nf08": {"y": "September 15, 2009", "p": "Xbox 360, PlayStation 3, PC, PSP", "c": [], "n": ["Simulation racing by Slightly Mad Studios", "Detailed cockpit view"], "m": null}, "nf09": {"y": "November 3, 2009", "p": "Wii, Nintendo DS", "c": [], "n": ["Arcade racing made for Wii and DS"], "m": null}, "nf10": {"y": "November 16, 2010", "p": "Xbox 360, PlayStation 3, PC, Wii", "c": [], "n": ["Made by Burnout studio Criterion", "Autolog friend challenges"], "m": null}, "nf11": {"y": "March 29, 2011", "p": "Xbox 360, PlayStation 3, PC", "c": [], "n": ["Helmet camera view"], "m": null}, "nf12": {"y": "November 15, 2011", "p": "Xbox 360, PlayStation 3, PC, Wii, Nintendo 3DS", "c": [], "n": ["Race across America from San Francisco to New York"], "m": null}, "nf13": {"y": "October 30, 2012", "p": "Xbox 360, PlayStation 3, PC, PS Vita, Wii U", "c": [], "n": ["Open-world Fairhaven by Criterion"], "m": null}, "nf14": {"y": "November 15, 2013", "p": "PlayStation 4, Xbox One, PlayStation 3, Xbox 360, PC", "c": [], "n": ["Play as a racer or a cop", "AllDrive seamless online play"], "m": null}, "nf15": {"y": "November 3, 2015", "p": "PlayStation 4, Xbox One, PC", "c": [], "n": ["Series reboot with a live-action story"], "m": null}, "nf16": {"y": "November 10, 2017", "p": "PlayStation 4, Xbox One, PC", "c": [], "n": ["Heist-style story in Fortune Valley"], "m": null}, "nf17": {"y": "November 8, 2019", "p": "PlayStation 4, Xbox One, PC", "c": [], "n": ["Day and night racing in Palm City"], "m": null}, "nf18": {"y": "December 2, 2022", "p": "PlayStation 5, Xbox Series X|S, PC", "c": [], "n": ["Graffiti-style driving effects", "Lakeshore City"], "m": null}};
