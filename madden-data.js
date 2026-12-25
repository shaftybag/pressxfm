/* Madden station song lists. One YouTube video per song: videoId|length|Artist - Song.
   Only songs with an official YouTube upload are included. */
const PRESET_VIDS = {
  m02: `8Ir-zFC9nFE|4:07|Mos Def - Mathematics
AYhX3ew9-wA|3:52|Reflection Eternal - Down For The Count`,
  m03: `WccfbPQNMbg|3:26|Andrew W.K. - Party Hard
870-_Fa5bgo|3:01|Bon Jovi - Everyday
VaYuKEwCla0|4:14|Nappy Roots ft. Marcos Curiel of P.O.D. - Awnaw (Rock Remix)
desJKYvdq9A|2:54|Good Charlotte - The Anthem
zepNxIAB8OE|3:48|Quarashi - Mr. Jinx
2UagQIC3ags|4:17|Audiovent - Energy
3BxfpbyV-uc|3:16|OK Go - Get Over It
TIUbd2VKO_s|3:19|Epidemic - Walk Away
hAiSvH7pDsU|4:04|Seether - Fine Again
_wDg8aCyI7A|2:17|Thrice - In Years To Come
dUBBWWwmToU|3:03|Thrice - Ultra Blue`,
  m04: `4kMZ23T9VHE|3:09|Blink-182 - Action (Feeling This)
t72MSLmHpJE|3:21|Thrice - All That's Left
iCRUwOGbUFA|2:49|Killer Mike - Akshon (Yeah!)
JNM2tV3PA_8|3:36|Alien Ant Farm - These Days
ySfwW_xSRU4|4:46|Joe Budden - Pump It Up
5fwGZohSJ9g|3:30|AFI - The Leaving Song, Pt. 2
ryIjCkw3Jfg|4:04|Bone Crusher - Never Scared (Madden Mix)
nrjaIOdQzjc|2:45|SOiL - Pride
uCDFUTLtJcM|4:04|Nappy Roots - Roun' The Globe
1IsBbK1PhtE|3:14|Adema - Unstable
tuK6n2Lkza0|3:35|Jet - Are You Gonna Be My Girl
kbjlNrEkBN4|3:00|AM Radio - Taken For a Ride
B56QbGq29fY|4:15|Bubba Sparxxx - Back In The Mud
k4t5qqdP7As|3:33|Yellowcard - Way Away
oDxqD3DkkW0|4:06|The Federation - Mayhem
433S3tuuB94|5:43|Avenged Sevenfold - Chapter Four
zacphYtrxaE|3:28|Outkast - Church
w4GyiE-pGGA|3:06|Serafin - Day by Day
1sAfBQApARw|3:02|Gob - Give Up The Grudge
o-MTzKaebZ0|3:23|Ünloco - Crashing`,
  m05: `kqkGY9jsBOw|2:55|Green Day - American Idiot
c_UOL1-weMc|3:19|Hoobastank - Same Direction
gRgWRYWpTN8|4:25|Z-Trip feat. Soup of J5 - Listen to the DJ
q1fC2EFSAqQ|3:34|Earshot - Wait
bBPpBuiC1FQ|4:56|Jazze Pha - Da Heavy Hittas
hD8Bpe6glTY|3:09|New Found Glory - This Disaster
9tiEyBrp4t8|4:33|Wylde Bunch - Last Day of School
8eYHvrgPqQ0|4:34|Alter Bridge - Open Your Eyes
5nGAa6L2aJk|4:36|Yung Wun - Yung Wun Anthem
OP3Yhs8q7oM|3:46|Chevelle - The Clincher
sYbkKR-Cr2c|3:19|JR Ewing - Time to Get Dirty
KPcY55fRJYs|3:54|Midtown - Give It Up
X9jhwR07yk4|3:58|Franz Ferdinand - Take Me Out
w9rbpybXfa8|4:30|Ozomatli - Saturday Night
j36rADQ3RiU|3:24|Hazen Street - Fool the World
zkLEdC-Jn28|2:03|The Hives - Two-Timing Touch and Broken Bones
VhgnFP3cojE|3:37|Strata - Piece by Piece
nvC0reJ52Ps|3:22|Faith No More - From out of Nowhere
vTABPqiYJC4|3:07|The Mooney Suzuki - Alive and Amplified`,
  m06: `k5jHqvPsZhU|4:11|Bump J - Move Around
CEYM-W6x86w|3:24|The All-American Rejects - Night Drive
IHS3qJdxefY|4:11|Avenged Sevenfold - Bat Country
P_5Z4XN2e5Q|3:16|Memphis Bleek - Like That
z0zLiLmzFO0|3:43|Bullet for My Valentine - 4 Words (To Choke Upon)
Q8Lkz9_cfuA|3:44|Papoose - Born to Win
_wcQP2tGzu0|3:32|Disturbed - Ten Thousand Fists
abdAMwgMWPo|3:11|REV RUN - Mind on the Road
C6MOKXm8x50|4:38|Fall Out Boy - Dance, Dance
q8e4WbhFu6A|3:36|Finch - Ink
8EiYm8aOmtY|3:20|Slim Thug - Get It Started
UpZuVRp4U5o|3:47|Funeral for a Friend - Streetcar
fTaOlBWcl48|3:18|Foo Fighters - No Way Back
3c2eZk1vBQc|3:43|Tech N9ne - The Beast
oEyI_gtkGRo|2:35|Hot Hot Heat - Pickin' It Up
gAVyt0ltdDo|2:36|Nine Black Alps - Cosmopolitan
acIU7yxzJ70|3:09|30 Seconds to Mars - Attack
DHCAb0t4Jw8|3:52|Afu-Ra - Rumble
H8bNHRVwzyA|3:14|Arctic Monkeys - From the Ritz to the Rubble
n0H3RlaQVrM|4:24|Coheed and Cambria - Welcome Home
wAOo02LYy3U|3:30|Dirty - Git Cha Handz Off Me
pGhwBFYtn1s|4:46|Green Day - Wake Me Up When September Ends
msaF5LZ5BWs|3:55|Mastodon - Blood and Thunder
2Ad05i8lZrs|3:43|Paul Wall ft. Mike Jones - They Don't Know
i1y5nqWSrZE|3:25|Shinedown - Heroes
xSJDFBcFLj8|4:40|Trapt - Disconnected (Out of Touch)`,
  m07: `pz7xq3Y1FUU|2:47|30 Seconds to Mars - Battle of One
vEVabFtMNow|3:07|AFI - Summer Shudder
A8oYCJsqRHY|4:01|Al Fatz - Came Down
qnVD7WuarSo|3:11|Anti-Flag - This Is the End (For You My Friend)
GhKA6a9KDpM|3:32|Atreyu - Ex's and Oh's
4m2q5Fw8gwI|4:13|Audioslave - Revelations
RGkRARNk7lA|4:21|Bishop Lamont feat. Chevy Jones - The Best
hxcVORJ4SB8|3:50|Cartel - Say Anything (Else)
TBqoHfeRNaE|3:19|Damone - Out Here All Night
wZZDwmjm7BU|3:43|Dashboard Confessional - Reason to Believe
-AjsPvo8QPQ|3:38|Dynamite MC - Bounce
oQfcwXcidf4|2:53|Glasses Malone - Right Now
vjLPp1Ajg1Q|3:39|Haley Hunt feat. Goose & Reason - Won't Stop Runnin'
0HbvPpex13I|2:51|Hit the Lights - Until We Get Caught
_dyL9I5otoc|3:04|Keane - Is It Any Wonder?
fqxrG1zh6uY|3:29|Less Than Jake - Still Life Franchise
QXz099uwnt8|3:27|Lupe Fiasco feat. Jonah Matranga - The Instrumental
yFdLSM8zVVI|4:06|Matchbook Romance - Monsters
5D5yZoCV2Sw|3:02|Rise Against - Drones
YlhJET7N9sQ|3:25|Riverboat Gamblers - On Again Off Again
zjh4GOu1HnE|2:51|Saves the Day - Head for the Hills
51puZi9K3ms|3:32|Rozmj Rock - Backyard Betty
IXIxpXgVCaA|3:42|Sparta - Taking Back Control
Iw6jmW3p4iM|3:40|Taking Back Sunday - Spin
DzKlpOkl9yA|3:30|The Crash Motive (credited as Omnisoul) - Not Giving Up
JccPRQ8TZic|3:22|The Panic Channel - Teahouse of the Spirits
zhHk8zvhNgI|2:36|The Pink Spiders - Easy Way Out
_AdvI0I5e0I|3:49|The Rapture - Whoo! Alright - Yeah... Uh Huh
tfEb3AGi38A|3:30|The Red Jumpsuit Apparatus - In Fate's Hands
xx17gVtdptE|4:36|The Sleeping - Don't Hold Back
pDGOzzFuJMU|3:20|Trae - Real Talk
ExlaQBvEXOw|4:16|Underoath - You're Ever So Inviting
IRsc57nK8mg|3:02|Wolfmother - Woman`,
  m08: `2nX6qGeyaGM|4:00|Ozzy Osbourne - I Don't Wanna Stop
XX_AQEv2B8M|3:26|Timbaland feat. Justin Timberlake - Release
PEz2d49XTk0|3:14|Sum 41 - Underclass Hero
VNz55fc0jy4|3:34|Operator - Soul Crusher
q71DFK5tiHU|3:49|Zion I & The Grouch - Hit'em
BgVfjXA_QY0|3:48|Queens Of The Stone Age - 3's & 7's
FkbVHZB6TqY|4:33|HELLYEAH - You Wouldn't Know
NcMeVP--usM|2:37|Swizz Beatz - It's Me Snitches
j2IyX5LXGyg|3:56|Airbourne - Runnin' Wild
i9FV3OJC4hE|4:34|Brother Ali - Whatcha Got
SJXVr_07qcc|4:55|Enter Shikari - OK, Time for Plan B
rCmbJ7JLRRM|3:02|MIMS - Cop It
1M02bAWDFkI|2:53|The Hives - Tick Tick Boom
lqhJZvjV99c|3:33|Pharoahe Monch feat. Showtyme - Desire
Imu3UdBy__4|5:01|Earl Greyhound - S.O.S.
Rv2OyI0nXEE|3:49|The Bravery - Believe
KaYuniBsdIc|3:20|Team Shadetek feat. 77Klash & Jahdan - Brooklyn Anthem
HiT6vGYrfIM|3:39|From Autumn To Ashes - Daylight Slaving
ipwylin5QWM|3:01|Yellowcard - Fighting
Q4tXlevaqHA|3:06|Daddy Yankee - Impacto
Tt2ZXyMYzYM|3:19|Jupiter One - Countdown
eI91SafuOjE|3:36|O-Solo - Monsta
Qr02r_urjDs|3:39|Atreyu - Becoming the Bull
nkARbDMEMEQ|3:40|Shadows Fall - Redemption
aT3n137efbw|2:35|Datarock - The New Song
Loe5t7Z_3UM|2:57|The Used - The Ripper
Q7smZfjRoG0|5:05|Kinto Sol - Los Que Luchamos
9y1-_IQwbc8|4:18|Maná - Relax
XFCD_vv8pY0|2:52|Molotov - Blame Me`,
  m09: `JsCPpQ_cHPQ|4:06|Airbourne - Stand Up for Rock ‘N' Roll
YYxzRYMrcVc|4:32|Busta Rhymes feat. Linkin Park - We Made It
rxujAPhxlo0|5:00|Disturbed - Inside the Fire
P2VF_xla2QM|3:45|Franz Ferdinand - Lucid Dreams
ahS1Fa_axMk|4:34|From First to Last - Worlds Away
QwzxOPB-VbE|5:10|Gym Class Heroes - I'm Home
qgkx8qPUOy0|5:32|Hollywood Undead - Undead
h5abM01BmYA|3:01|In Flames - The Mirror's Truth
lSmmM5NdW88|4:19|Innerpartysystem - Don't Stop
p-gzWLU259A|4:16|Izza Kizza - Millionaire
0TfXtcvmkiw|3:19|K'NAAN - ABC's
JB8eJV4U8Qc|4:09|Kardinal Offishall feat. Lindo P - Burnt
tLsyiPMtYl8|2:38|Kidz in the Hall - Blackout
dqaux8ZMt-Q|2:48|KOVAS - Wax On, Wax Off
UR0UkTiKxmc|3:13|Mindless Self Indulgence - Never Wanted to Dance
7LuSP4QaXiQ|4:17|Rev Theory - Hell Yeah
0QXNtLaOnSE|3:50|Shinedown - Devour
9t7RzL7sO00|3:56|The All-American Rejects - Real World (Demo Version)
ie3QUMEO3Qg|3:45|The Fashion - Like Knives
xA32ofgzBho|4:29|The Offspring - Hammerhead
edcrC6PABk8|5:49|Trivium - Into the Mouth of Hell We March
OhffeHXwnIc|3:29|Tyga - Diamond Life
sVPooKsLxII|3:30|Underoath - Desperate Times, Desperate Measures
q_-bpx5y5Bs|2:54|Young Dre The Truth feat. Good Charlotte - Workin'
nxAehXZPI2U|3:26|Fulanito - Let's Do This
eYvhWXFSpMo|3:47|Motel - Uno, Dos, Tres
srXKi6hf0jA|1:45|PXNDX - ¡Ah Pero Como Vendo Cassettes!
ftG2KAQV3rE|3:02|Señor Flavio - El Apagón`,
  m10: `oTjxw9UI-fA|5:31|2Pac ft. George Clinton - Can't C Me
oVH3YEiCmEA|3:53|Airbourne - Heads Are Gonna Roll
zTuD8k3JvxQ|2:34|Alice In Chains - Them Bones
uF7Pr90t3cs|3:26|B.o.B - Created a Monster
aC0EQzPfc90|3:24|Bang Camaro - Revolution
z5rRZdiu1UE|3:04|Beastie Boys - Sabotage
0qanF-91aJo|2:52|Black Sabbath - Paranoid
S2Bou8d9qMk|3:53|Cypress Hill - Get ‘Em Up
jBfygUiS50g|3:56|Helmet - Unsung
Xg9aQvjMS60|5:00|Iron Maiden - Aces High
kO_EdmtR5Ck|6:08|Judas Priest - Painkiller
B6JmRVW6wQo|4:26|Kid Rock - I Am the Bullgod
SGK00Q7xx-s|4:17|Korn - Blind
RTSbcPeV5yA|3:39|Mastodon - Divinations
dKSJN3WWR3E|5:19|Nas feat. P. Diddy - Hate Me Now
J6EDW5WFb2M|3:04|Nirvana - Breed
AkFqg5wAuFk|5:16|Pantera - Walk
LXCrkY5WNA0|4:27|Public Enemy - Shut Em Down
n6cBRx2Ie6A|3:28|Rage Against the Machine - Guerrilla Radio
ntetOp3tL1w|2:59|Set Your Goals - Gaia Bleeds (Make Way for Man)
6fVE8kSM43I|3:35|Slipknot - Duality
5vBGOrI6yBk|3:31|System of a Down - Sugar
7sgHYC4i1rQ|3:47|The Vanity Plan - Before I Die
0c3VklbHiYw|3:35|Young Dre the Truth - Cheah Beah
LvqEsipETzg|3:37|Royce Da 5'9 - Can't Nobody Stop Me`,
  m11: `v2AC41dglnM|4:53|AC/DC - Thunderstruck
ElFDlShmOng|4:03|Archie Eversole - We Ready
SSbBvKaM6sk|2:03|Blur - Song 2
Ly0BarJmmmg|4:17|Bush - Machinehead
o1tj2zJ2Wvg|4:40|Guns N' Roses - Welcome to the Jungle
u0n4eMGXAyk|3:54|Kevin Rudolf ft. Lil Wayne - Let It Rock
Ff9efKdyz84|2:39|KISS - Rock and Roll All Nite
tMDFv5m18Pw|3:47|Ozzy Osbourne - Crazy Train
GRqpOhkdhTM|3:34|Ozzy Osbourne - Let Me Hear You Scream
1M02bAWDFkI|2:53|The Hives - Tick Tick Boom
gO17hN-YvBc|3:39|Todd Rundgren - Bang the Drum
GiVqMsrOfzc|3:15|Ying Yang Twins ft. Homebwoi - Halftime
nSSbXR2CfwQ|3:04|Gary Glitter - Rock and Roll (Part 2)
-tJYN-eG1zk|2:15|Queen - We Will Rock You
eoWtsVXPExs|3:15|Joe Satriani - Crowd Chant
48apI4bpnSo|3:28|Zombie Nation - Kernkraft 400`,
  m12: `c7tOAGY59uQ|4:25|Lil Wayne ft. Cory Gunz - 6 Foot 7 Foot
jWpxWnDYwbI|3:48|Theophilus London - All Around the World
NR3xVQy8ccM|3:43|Rise Against - Architects
P800UWoE9xs|3:28|A Tribe Called Quest - Award Tour
xFEaDIKkdug|3:23|Five Finger Death Punch - Back for More
jcDWh0YOtJQ|5:26|Snoop Dogg feat. T-Pain - Boom
PbdRBLabJWU|4:46|Foo Fighters - Bridge Burning
tlnMVb2XVVk|4:03|Chipmunk feat. Chris Brown - Champion
2ddd70PMxTE|5:52|Grouplove - Colours
rZSh9zKeI-s|3:43|Korn vs. Skrillex - Get Up!
ZsRFgaUxN1g|3:04|Yelawolf - Get the F--- Up
oK9NBuvHBS8|4:15|Common feat. Nas - Ghetto Dreams
Tu5mD9Pvrls|3:47|Asher Roth feat. Akon - Last Man Standing
WdgLMslbDuY|5:21|Beastie Boys - Make Some Noise
nKyRBCW-Rcg|3:17|Chiddy Bang feat. Icona Pop - Mind Your Manners
4r14WflT_As|5:24|Alberta Cross - Money for the Weekend
QzvGKas5RsU|3:56|Tinie Tempah - Pass Out
tmgNFka7Ixw|3:53|Classified - That Ain't Classy
1ut9spXrkDw|4:05|Pete Rock & CL Smooth - They Reminisce Over You (T.R.O.Y)
QpR4p41F8G4|2:10|Zack Hemsey - Mind Heist
gO17hN-YvBc|3:39|Todd Rundgren - Bang the Drum
tMDFv5m18Pw|3:47|Ozzy Osbourne - Crazy Train
eoWtsVXPExs|3:15|Joe Satriani - Crowd Chant
48apI4bpnSo|3:28|Zombie Nation - Kernkraft 400
Ly0BarJmmmg|4:17|Bush - Machinehead
E9eLz4DrwF8|4:18|Styx - Renegade
Ff9efKdyz84|2:39|KISS - Rock N Roll All Nite
DPVf01jXL7M|4:28|The Isley Brothers - Shout (Buffalo Bills Version)
SSbBvKaM6sk|2:03|Blur - Song 2
-tJYN-eG1zk|2:15|Queen - We Will Rock You
mx6qOodbWLk|0:41|Lee Ofman - Miami Dolphins No. 1
iKdjw-dCUy4|1:35|Slovak Radio Symphony Orchestra - Star Spangled Banner`,
  m13: `SSbBvKaM6sk|2:03|Blur - Song 2
Ly0BarJmmmg|4:17|Bush - Machinehead
eoWtsVXPExs|3:15|Joe Satriani - Crowd Chant
Ff9efKdyz84|2:39|KISS - Rock and Roll All Nite
9hMw9AavXqU|4:21|Mogwai - Auto Rock
tMDFv5m18Pw|3:47|Ozzy Osbourne - Crazy Train
E9eLz4DrwF8|4:18|Styx - Renegade
gO17hN-YvBc|3:39|Todd Rundgren - Bang the Drum
48apI4bpnSo|3:28|Zombie Nation - Kernkraft 400`,
  m25a: `gO17hN-YvBc|3:39|Todd Rundgren - Bang the Drum
4m48GqaOz90|3:30|Black Eyed Peas - Boom Boom Pow
tMDFv5m18Pw|3:47|Ozzy Osbourne - Crazy Train
48apI4bpnSo|3:28|Zombie Nation - Kernkraft 400
eoWtsVXPExs|3:15|Joe Satriani - Crowd Chant
Ly0BarJmmmg|4:17|Bush - Machinehead
E9eLz4DrwF8|4:18|Styx - Renegade
Ff9efKdyz84|2:39|KISS - Rock and Roll All Nite
o1tj2zJ2Wvg|4:40|Guns N' Roses - Welcome to the Jungle
0J2QdDbelmY|3:59|The White Stripes - Seven Nation Army
SSbBvKaM6sk|2:03|Blur - Song 2
v2AC41dglnM|4:53|AC/DC - Thunderstruck
-tJYN-eG1zk|2:15|Queen - We Will Rock You (cover)`,
  m15: `v2AC41dglnM|4:53|AC/DC - Thunderstruck
TeVaa35Al7U|2:56|Aloe Blacc - Can You Do This
E8b4xYbEugo|4:45|Big Data feat. Joywave - Dangerous
YAvpXDhFPkQ|2:41|Black Pistol Fire - Dimestore Heartthrob
o1tj2zJ2Wvg|4:40|Guns N' Roses - Welcome to the Jungle
eoWtsVXPExs|3:15|Joe Satriani - Crowd Chant
yaIJIZCc5zs|2:51|Mark Petrie - Puma Punku
2nXwMQbRLas|3:43|NEEDTOBREATHE - Feet, Don't Fail Me Now
-tJYN-eG1zk|2:15|Queen - We Will Rock You
mSaLmBxzUaE|3:25|Rise Against - A Beautiful Indifference
nG1gRK5b_v0|3:03|Royal Blood - Come on Over
4m48GqaOz90|3:30|The Black Eyed Peas - Boom Boom Pow
xedqAS4qVe4|3:32|The Orwells - Let It Burn
RZM6L6SUSBc|3:12|The Strypes - Hard to Say No
0J2QdDbelmY|3:59|The White Stripes - Seven Nation Army
4QDECwqKE0g|4:09|Travie McCoy feat. Brendon Urie - Keep On Keeping On
48apI4bpnSo|3:28|Zombie Nation - Kernkraft 400`,
  m16: `5VfRYBzvxS8|4:04|A Thousand Horses - Travelin' Man
T3v-0NRdPYE|3:37|Big Data ft. Dragonette - Get Some Freedom
E_tVrYzuhF8|3:18|Blackberry Smoke - Holding All the Roses
Bg77h0ePeHQ|3:04|Brooke Candy - Rubber Band Stacks
BQCI7kwV5w8|3:41|Don Broco - Automatic
xBbxV5VyYt0|4:08|Fashawn ft. Nas and Aloe Blacc - Something to Believe In
FeUs9_qLlIg|2:34|GOH vs. Sugarstarr ft. Method Man & Redman - I Used to Be
nKTJU21Aa3M|4:25|Hermitude ft. Young Tapz - Through the Roof
NunkwIrjewU|3:24|James Bay - Collide
LkEOTA1iy6c|3:43|Jimi Charles Moody - House of Moody
I5exsScaHWo|3:42|John Newman - Come and Get It
jEOsNtHw5k8|8:22|Joywave - Destruction
ZunGRmSxLhE|2:54|King Los - Ghetto Boy
_PgqvRGhkEQ|3:55|Lee Brice - Sirens
RN6bZCDOdMo|4:48|LunchMoney Lewis - Ain't Too Cool
LAltQQVgeHw|3:50|Modestep & Teddy Killerz - Make You Mine
V9dIVtoxIyo|2:58|NF - Intro
IglKhUZnYRQ|4:16|No Wyld - Odyssey
Jdc-pf2fPbI|2:54|Nothing But Thieves - Ban All the Music
XV7C-AwMws8|2:58|Rag'n'Bone Man - Wolves
9SgEZf5ivm0|4:08|Robert DeLong - Better Days
3l6dLTid2O8|4:04|Sigma ft. Labrinth - Higher
o-HoYpkXIKA|2:55|The Cadillac Three - I'm Rockin'
KEI4qSrkPAs|3:39|The Weeknd - Can't Feel My Face
I5canBXoCyU|3:17|Twenty One Pilots - Heavydirtysoul
_NAvQ-_1eyA|3:21|Viv and the Revival - Flash
iHBRzMV8i90|3:09|X Ambassadors - Superpower
-OZoUrvR6xY|3:25|Xilent ft. Diamond Eyes - Animation
uXM9JqZsGjU|3:46|Yelawolf - Fiddle Me This
-MxH2MprR9w|3:13|Youngblood Hawke - Knock Me Down`,
  m17: `fB_W7wzk3Xw|5:01|2 Chainz ft. Lil Wayne - Bounce
fY3SK1_yT88|3:43|3OH!3 - Hear Me Now
npcGql9Ir6Y|4:14|Aesop Rock - Rings
_Mcienp6cKo|3:02|American Authors - Right Here, Right Now
-OqrcUvrbRY|2:55|Anderson .Paak - Come Down
nmLGavnYzmY|3:53|Banks and Steelz - Giant
-NtnMvzWW0g|3:23|Bear Hands - Winner's Circle
h5jz8xdpR0M|3:36|Bishop Briggs - River
U8iEFZzNTnA|2:48|Blake Shelton - Straight Outta Cold Beer
W7Ko8TQBN7s|4:30|Brantley Gilbert - It's About to Get Dirty
kEj_GINkUZ4|3:51|Cale Dodds - Acting Our Age
LQYZFca0eLU|3:25|DOROTHY - Missile
yLeSMAagGmQ|3:15|Fashawn - California
pLieCdRHS6o|3:38|Fitz and The Tantrums - Roll Up
kBpOGccLcLA|3:32|Flo Rida - Who's With Me
NL_rAbcFH7c|4:43|Flosstradamus, FKi 1st & graves ft. Post Malone & Key! - Came Up
MbYuEEU5e50|3:46|Flume ft. Vic Mensa - Lose It
a1I5IJm8vKo|3:41|Goodbye June - Oh No
COKNuCTiGMI|3:41|High Valley - Young Forever
LXrP66ot0zs|5:00|Jason Aldean - Lights Come On
shSKvEp3HFo|4:02|KALEO - Glass House
yRnik2QVkCI|1:55|KAMAU - Jambo
0phgyX7YC9w|2:51|Leikeli47 - Girl Gang
i-YykLXxTzk|3:26|Logic ft. Pusha T - Wrist
UC8ggIGCASE|3:26|Mayhem and Antiserum feat. Mac Turnup - Breaking In (Bro Safari Remix)
ZPgtqTcAzFY|4:07|Ohana Bam - Blow Your Mind
V47wcq1E40U|3:32|Outasight feat. Cook Classics - Do Something Crazy (Good Vibes Only)
tkClJp0jSgA|3:29|Rae Sremmurd feat. Lil Jon - Set the Roof
GIjrhs-0u4U|3:01|ROMES - Believe
Yg_YBso7P30|2:36|Snow Tha Product - Not Tonight
Nw-FGgfh5zA|3:07|St. Paul - Healing
xTwOjzf3IhU|2:52|Steve Aoki ft. Rich the Kid & ILOVEMAKONNEN - How Else
3dT9-wfGy-k|3:30|The Heavy - Turn Up
f5jCKFAb2gc|3:36|The Knocks ft. Wyclef Jean - Kiss the Sky
uQeAGWF6kjs|3:55|The Qemists - New Design
ZAJDs9WPJy0|3:59|The Shelters - Rebel Heart
w9ftRBwb5ns|4:23|Wolfmother - Victorious
w-DKxIm667A|2:31|Yellow Claw and Flux Pavilion ft. Naaz - Catch Me
n1CLmap_CVU|3:19|YG ft. Drake and Kamaiyah - Why You Always Hatin'?
wRICyWsnU18|3:41|Young The Giant - Jungle Youth
ElFDlShmOng|4:03|Archie Eversole - We Ready
lDK9QqIzhwk|4:09|Bon Jovi - Livin' on a Prayer
LYZ6gXWZfZM|4:07|Calvin Harris feat. Ne-Yo - Let's Go
WRc4lH6_bEU|4:03|DJ Khaled ft. T-Pain, Ludacris, Snoop Dogg & Rick Ross - All I Do Is Win
uo35R9zQsAI|3:17|Flo Rida - My House
6HhzIn8I4ak|6:24|Kid Cudi feat. MGMT and Ratatat - Pursuit of Happiness (Steve Aoki remix)
simG3OVm0Zs|3:49|Steve Aoki and Laidback Luke - Turbulence
pJXOZWFnBfo|2:24|Vinai feat. Harrison - The Wave
48apI4bpnSo|3:28|Zombie Nation - Kernkraft 400`,
  m18: `vbqCyrUQrlo|6:37|Action Bronson - Let Me Breathe
9tZfHPAklSE|3:10|Aloe Blacc - King Is Born
hkoK719z35w|3:13|Amir Obè - WISH YOU WELL
IyWmSnuS850|3:37|A$AP Mob ft. A$AP Rocky, Playboi Carti, Quavo, Lil Uzi Vert & Frank Ocean - RAF
x6Vf-IhQRiQ|3:05|Belly - Man Listen
W-KJAvxdEZs|4:55|Big Boi ft. Killer Mike & Jeezy - Kill Jill
uI7obr7suNg|4:53|Big Sean ft Migos - Sacrifices
5f_JiibvQAM|4:32|Calvin Harris ft. Future & Khalid - Rollin
V33h38kRITM|3:01|Chaz French - Squad
a2RGj0HdPro|3:31|Cuz Lightyear - Luke C Walker
hMsali_fAm8|3:24|Dillon Francis ft. G-Eazy - Say Less
1jCwaxc2y2Y|3:17|French Montana feat. Pharrell Williams - Bring Dem Things
tPJXjGEHsfw|3:46|GoldLink - Kokamoe Freestyle
gOsM-DYAEhY|3:40|Imagine Dragons - Whatever It Takes
tsO01Nl5TO4|3:45|J Hus - Common Sense
qN5_yNclC90|4:05|Joey Bada$$ - Temptation
sYwESVusT_I|4:49|Joyner Lucas ft. Mystikal - FYM
NLZRYQMLDW4|4:46|Kendrick Lamar - DNA
sUpu7618KrM|2:43|Logic - Everybody
V0fCTKM9exk|6:31|Meek Mill - Glow Up
W61sBZIl5uo|4:20|Mike WiLL Made-It - Bars Of Soap Feat Swae Lee
knN_ageqdf0|4:28|Rick Ross ft. Future, Jeezy & Yo Gotti - Dead Presidents
6EjYSQGMgW4|3:11|Snoop Dogg ft. October London - Go On
qUwtCo4Ah7g|3:19|Spencer Ludwig - Got Me Like
Ud8qE5W6oYI|3:04|Steve Aoki ft. Lil Uzi Vert - Been Ballin
dFOErVWlsxg|3:59|Stormzy - Big For Your Boots
GWOlOSsLS_8|3:02|Travis Scott - A Man
rKjlUCdfSXQ|3:50|Vic Mensa ft. Pusha T - OMG
A9RLCKYf070|2:59|Vince Staples - Party People
rKtiyQ-hTiA|3:41|Zoey Dollaz ft. A Boogie Wit Da Hoodie - It's Ok
WccfbPQNMbg|3:26|Andrew W.K. - Party Hard
GoJOVN2ycXQ|3:29|Axwell and Ingrosso - Dream Bigger
mzVni3RJHPw|4:45|Buku - Ready 4
tRwJ-Yx2u6A|4:55|Martin Garrix ft. Dimitri Vegas and Like Mike - Tremor
_PQyHWqMuFw|3:49|Jewel and Sparks - Grande Opera
ZPgtqTcAzFY|4:07|Ohana Bam - Blow Your Mind
KEbhUcbdet8|4:04|Steve Aoki - Supernova
FM7MFYoylVs|4:08|The Chainsmokers & Coldplay - Something Just Like This
u7iL_4UhqSk|3:04|Ummet Ozcan - Showdown`,
  m19: `7PmUtmfTmbg|3:57|Anderson .Paak - Bubblin
eQsAT0vIRaE|3:06|A$AP Rocky feat. BlocBoy JB - Bad Company
k2bCFhLBCHs|3:21|Berner feat. Pusha T, Conway & Fresh - Loose Lips
ZMjXsk79cOs|3:07|Blackway - Bourbon Street
uLUinh2q2Kg|3:49|Cardi B - Money Bag
vB-2uKEbZaA|3:22|Creek Boyz - Boss Right Now
-fL6hd9rc1Y|3:46|Denzel Curry - Sumo
MZ924VGx5n0|4:28|Flatbush ZOMBiES - Headstone
vXqUw2zguSI|3:20|Innanet James - Bag
SubOCo5aQuQ|3:36|Jay Rock - WIN
CS6xgltypbQ|2:45|Kamaiyah feat. ScHoolboy Q - Addicted to Ballin'
jy7yrpU_maM|4:08|Lil Baby feat. Gunna & Lil Uzi Vert - Life Goes On
S3v5kJ1g7jE|3:13|Lil Skies - Welcome to the Rodeo
hYc95vB-nT4|4:56|Migos - Supastars
AndPtNpXbgQ|2:41|Nick Grant - All In Stride
QY5x18v9SeU|3:33|N.O.R.E. feat. Fat Joe - Don't Know
zkcANvTUnrA|2:53|Pell - Hear Me
0SeZHOqSsZA|2:20|P-Lo - samesquad
Cdp-HHSaj8Q|3:27|Post Malone feat. Nicki Minaj - Ball For Me
L7-0ugujS2U|3:58|Pusha T - If You Know You Know
2Fvllf37K_0|3:17|Skizzy Mars - American Dream
GFM5nABCGHY|2:31|Slim Jxmmi feat. Rae Sremmurd - Brxnks Truck
0DwxMi9oiYE|3:23|T.I. - Laugh at Em
byvE-sQLwFs|4:37|Tee Grizzley feat. Lil Yachty - Light
scLYjsvrUMk|4:00|YG feat. 2 Chainz, Big Sean & Nicki Minaj - Big Bank
cxQa8xNheLQ|4:25|Young M.A. - Car Confessions
JwAnH6PLimo|4:18|Young Thug feat. Nicki Minaj - Anybody
EErSKhC0CZs|3:04|Hall & Oates - You Make My Dreams
Jwgf3wmiA04|3:12|One Direction - Drag Me Down
d-G9BJY4zX0|3:56|Ruthie Collins - Finally Here
6q5Zn_ZkehM|3:11|The Lumineers - Nobody Knows
ja04u8NSgr4|4:36|Anderson East - This Too Shall Last
czHPi-M5OA8|3:16|Wiz Khalifa ft. Lil Skies - Fr Fr
45mcu_DPEIw|1:46|Stefflon Don - Finesse
IfrrN4cUCt0|3:29|Duckwrth - Fall Back
heqMtBJxfVg|5:54|Logic ft. John Lindahl and Wale - 100 Miles and Running
0A956y1Ns_c|2:47|Mustard ft. Travis Scott and YG - Dangerous World
zUt6PGTbJ-c|2:33|Moneybagg Yo ft. Future - Okay
sly_FrASLPg|2:04|PNV Jay - Runnin Man
vGtfSaGYJQA|3:16|Lil Wayne ft. Swizz Beatz - Uproar
Kzq-d_d9uzY|3:17|2 Chainz - Hot Wings
bWBg_g43WB8|2:49|Anderson .Paak - Who R U?
ecrf9uoHSTc|4:07|2 Unlimited - Twilight Zone
XvA5desJAp8|3:26|Arius - Rise
LYZ6gXWZfZM|4:07|Calvin Harris feat. Ne-Yo - Let's Go
aJg4OJxp-co|3:02|Greta Van Fleet - Highway Tune
zIh5AHxh-Ok|4:25|LMFAO - Party Rock Anthem
IPYTxAHeR_o|3:08|Martin Garrix - Animals
pz4Gd_u98ok|3:25|Pitbull - Don't Stop the Party
exo0xdKqm0o|2:52|Toby Green - Beyond Mars`,
  m20: `QYgxJtNs6b0|1:54|Beau Young Prince - Move the Chains
186tdr8R8EE|2:08|Denzel Curry ft. Tate Kobang - Shawshank
r1roIynYGF4|2:45|Don Toliver ft. Wiz Khalifa - Back Up
7l8oRPz2jZY|3:14|DJ Shadow ft. De La Soul - Rocket Fuel
T9Ve_PUFeiQ|3:22|Eearz - Photo Reel
OH9y7H1BXbk|2:43|Grip - 100YD Dash
SLF-8IGqKzc|3:16|Hit-Boy ft. Saweetie - No L's
Pw90OreHb-8|1:57|IDK - 24
-pjdwVHKspw|2:39|Jay Critch - I'm a Star
n-9gwLYOMYk|1:41|Jay Park - 20/20
8vTzF_TrSsw|3:03|Lil Skies - Magic
yIMq-Ab__W0|2:09|Oliver Tree - All Bets Are Off
8VrxnGsNBsE|2:58|P-Lo - Going Big
0APoXGD3mMI|3:56|Reuben Vincent - No Problems
oIYgNhz2ty8|3:06|Rico Nasty - Time Flies
GnAgThgZBNw|2:26|Sage the Gemini - Big Numbers
b6rlq-UL0OU|3:05|Snoop Dogg - Madden 20
gZCbk3QPhcQ|2:41|Stro ft. Dave East - Lace Up
oHQvliBkonA|2:05|THEY. x Dillon Francis - Til I Die
59wrP1zND64|2:53|Token - No Game
UnyLfqpyi94|3:33|AJR - Burn the House Down
ElFDlShmOng|4:03|Archie Eversole - We Ready
WRc4lH6_bEU|4:03|DJ Khaled ft. T-Pain, Ludacris, Snoop Dogg & Rick Ross - All I Do Is Win
gOsM-DYAEhY|3:40|Imagine Dragons - Whatever It Takes
dcbTC-qa65Q|2:52|The Bloody Beetroots + Jet - My Name is Thunder
fGqdIPer-ms|5:28|Migos - Walk It Talk It
IPXIgEAGe4U|3:17|Panic! at the Disco - High Hopes
HqdO8bAPSeo|2:43|Phat Talk - Touchdown
pz4Gd_u98ok|3:25|Pitbull - Don't Stop the Party
dT2owtxkU8k|3:58|Shawn Mendes - There's Nothing Holdin' Me Back
FM7MFYoylVs|4:08|The Chainsmokers & Coldplay - Something Just Like This`,
  m21: `B7pTcCvBibo|2:58|Anderson .Paak feat. Rick Ross - CUT EM IN
Ba0c5wpTcHg|2:31|Big K.R.I.T. - Kickoff
rBUoznzRHMM|2:35|Blacc Zacc - Flag on Da Play
UzuSsQWkJHg|2:07|blackbear - lil bit
LpiueWPwGtw|2:41|Childish Major ft. Jace - Kick It
NCFSbipfFVM|3:00|EarthGang - Powered Up
uvKZLNR7kBw|2:46|HDBeenDope - Top
cP3Zwj3gh2I|3:06|Jack Harlow - Automatic
1qNAdB_lw1Q|3:15|Jucee Froot - Champion
So8UobRmELc|3:00|Lute ft. Blakk Soul - Get It and Go
7hzw2j_aFXE|2:27|NEZ, Duckwrth & Saint Bodhi - Work
vJgmX5Zw6rM|6:01|Party Favor & JAHMED - ACTUP
rYjugrUKP3s|3:47|Smino, Monte Booker & The Drums - Backstage Pass
AeiQMz2PPRI|2:17|Stunna Girl - Rotation (Game Mix)
6QAwoa3IbtA|3:27|Terrell Hines - On Fire
_YjN1ajKvZM|1:56|TOKYO'S REVENGE - IRRESPONSIBLE
9ZZEiDyzy04|2:49|YUNGBLUD & Denzel Curry - Lemonade
hWH_XyNooeY|2:30|Jufu - Just Do It
lPFlbPN8zJs|2:43|Blackway - Heavyweight
vbqCyrUQrlo|6:37|Action Bronson - Let Me Breathe
ElFDlShmOng|4:03|Archie Eversole - We Ready
QYgxJtNs6b0|1:54|Beau Young Prince - Move The Chains
oHQvliBkonA|2:05|Dillon Francis x THEY. - Till I Die
DPIv7awI-1A|5:04|Jhay Cortez, Anuel AA, J Balvin - Medusa
KlJd_bI7DVo|4:00|Joyner Lucas - Will
NLZRYQMLDW4|4:46|Kendrick Lamar - DNA.
HqdO8bAPSeo|2:43|Phat Talk - Touchdown
L7-0ugujS2U|3:58|Pusha T - If You Know You Know
tkClJp0jSgA|3:29|Rae Sremmurd ft. Lil Jon - Set the Roof
UlrzPfpK6b4|3:33|RDGLDGRN - Danger (Essa Mina)
eQLPYKiH_B8|2:50|SAINt JHN - 5 Thousand Singles
-RBJK52y1ag|2:36|TroyBoi - Casper`,
  m22: `kzJfI70hmCg|3:03|Belly with Shenseea - How I'm Feelin
QPXONMNbgSU|1:12|Morray - Mime
O1OdJQbH_NE|0:58|Swae Lee ft. Jack Harlow - Ball Is Life
7IVm0_xWZKQ|1:00|Moneybagg Yo ft. Tripstar - Blitz
3tF7CVRsdsc|2:23|Tierra Whack - 8
Sl5Y5XXdMRc|1:06|YSB Tril - Count Me In
l2y-s-S5N_4|0:59|BRS Kash - Oh No (Madden Version)
lCub7NfVBvg|1:01|42 Dugg - Down Ready Set
GhqajQSJxhg|1:10|J.I.D - Ambassel
5BtWBZnZtHk|1:55|Sally Sossa - Number One
ZFORoIO0dhA|2:59|Tank and The Bangas - Back in a Minute
mfcajB7UL3E|2:30|Leikeli47 - Chitty Bang
3j2MHlTEyxg|3:20|Killer Mike - YES!
9HS2No8b51A|2:22|Hit-Boy ft. Big Sean & Fivio Foreign - SALUTE (Alternate Version)
I_nLMcsxSzY|2:11|Kidd Kenn - Get Lit
cWsUApx2XFQ|2:51|Kuttem Reese - Industry Music
NSWYkhStVyE|3:06|Moe - Top Floor
zAjEQewYA1k|3:17|24kGoldn - The Top
fAVRn69oOIY|4:08|Ace Hood - Popovitch
IIuAxOINs_Q|7:01|AG Club ft. Sam Truth - UGUDBRU
cq0rMsEN8TY|3:24|Aluna, Princess Nokia & Jada Kingdom - Get Paid
dzSZtHdMDzk|3:56|Aminé ft. Young Thug - Compensating
KAd2gvW3a28|2:42|Angie Rose - Angels (Selah)
TYEFapFThNw|2:46|BabyJake - Do I Fit in Your Shoes?
MIYO7pt1cIc|2:27|Beanz & JetsonMade - Crackin
sgeNaf1kWyk|2:18|Beam - Anxiety
8N1oeGEmlcI|2:58|Blxst ft. Drakeo the Ruler - Don't Forget
ulHWUkSdWDU|3:34|BROCKHAMPTON - COUNT ON ME
h81_XRvVxQc|2:34|Burna Boy - Kilometre
xTRoP1nWKgI|2:09|Charm La'Donna - Palm Trees
7O8Efo9g4_g|3:16|CHIKA - HICKORY DICKORY
1GsmiUluqcI|2:22|Coi Leray - No More Parties
eTOAcJ-K2-Q|1:41|Coi Leray - Okay Yeah!
-WgKNoE7h1k|2:56|Curly J - No Drill
7EYkZuee-ug|3:44|DDG & OG Parker ft. Tyla Yaweh - Hakuna Matata
NmTLRxJk3CM|1:55|Deetranada - HIGHS AND lows!
v5k8CI04Ip4|2:45|Denzel Curry - The Game
nZ48lVJS7JE|2:47|DJ Khaled ft. Megan Thee Stallion, Post Malone, Lil Baby & DaBaby - I Did It
7EUVJaKJtBY|3:21|Drake - What's Next
HtWgRfBVwBQ|4:22|EARTHGANG - LVL Up
l0U7SxXHkPY|5:36|Future ft. Drake - Life Is Good
9HS2No8b51A|2:22|Hit-Boy ft. Big Sean & Fivio Foreign - SALUTE (Standard Version)
EkjvBpNXRcM|2:17|Ian Kelly - Soul of a Man
cAu0my1dV_k|2:28|IDK - 2 Cents
ZLX-GY0dJgc|3:39|J. Cole ft. Lil Baby - p r i d e . i s . t h e . d e v i l
eFEjDCMNqYs|3:39|Joyner Lucas & Lil Baby - Ramen & OJ
FlP8yEPSOZM|3:00|King Green ft. Hyro The Hero - World Out, Pt II
1H6xw0B3phU|2:36|Moneybagg Yo - Time Today
fReBarq6sLs|2:50|Mr Jukes & Barney Artist - Blowin Steam (Open Up Your Mind)
d-8HY8mPdxo|2:16|Myles Parrish - Most Wanted
71KXjYPQRDQ|1:55|Omerettà the Great - Who Harder
audV9E64R7g|2:05|P-Lo - Going Off
Z04PEg2QwNY|4:03|Protoje ft. Koffee - Switch It Up
A2mJSG0L9U0|4:16|Rod Wave ft. Lil Baby - Rags2Riches 2
-cvxTpDBeVU|6:43|Russ ft. Black Thought & Benny the Butcher - Momentum
LNR4WHaGQQw|5:55|Saba - Rich Don't Stop
oun79zHPCpg|2:17|Swoope - No Grease
PY4B3XuLIR8|3:02|Tank and the Bangas ft. Jaime Woods, Orleans Big and Anjelika 'Jelly' Joseph - Self Care
lzQrePOo_xc|2:51|Tierra Whack - Peppers and Onions
rl37-VhdLhM|3:30|Tobe Nwigwe ft. Big K.R.I.T. - BOZOS
cVfCuVZBkFQ|1:46|Ty Dolla $ign - Status
Q8d3hzB9iSQ|2:28|Young M.A. - Successful`,
  m23: `bTVwYg0Tcu4|2:43|Charmaine - Logic (Lucky Charm Freestyle)
-TcC3Gf7Jko|3:53|King Green - Cold
Rmsj9-3SQHA|2:48|Lord Afrixana - Touchdown
WHVSy7jZ6uI|3:15|Kwesi Arthur ft. Vic Mensa - Winning
1ZGg79LLutk|2:33|Erica Banks - The Best (TUA Remix)
vu8ISen1Ld0|2:27|Cordae ft. Lil Wayne - Sinister
cBstDK8Dag4|3:14|Malachiii - Hold Me
CgkIGmMrLBc|1:37|Risqkae ft. Rti$ - The Intro
szaiIPewEZQ|2:58|Nas - Meet Joe Black
2IvTrFFJg48|2:38|Cam Wallace - ENERGY!
dIYAaDiC0ow|2:05|Simon Said. & Jazzfeezy ft. Steve Samson - You Gotta Choose
6zxnoT3XBu0|1:45|Nigo ft. Tyler, the Creator - Come On, Let's Go
gHpTLKsx7yg|2:43|Bas - Run It Up
ov5RktihISs|2:58|Benny the Butcher - Remember Me
011OL95eLIc|2:59|Blackway ft. Aeph & Koko - Impossible
2D1-quT9E-s|2:48|Boslen - LEVELS
AcsTPSRM5-U|3:03|Grizzle ft. BRE-Z - One Shot
JqA-QIqhTiM|2:31|Marqus Clae - Are You Ready
mE3TuxZkUHk|1:48|Symba - Put Me in the Game
pvMM_iCkfW4|2:06|Malachiii - How to Be a Star
2z8piOggNsw|5:01|Robert Glasper ft. Killer Mike, BJ The Chicago Kid & Big K.R.I.T. - Black Superhero
0aQ9Q0hRTwY|3:13|Doechii - Crazy
6Or6STx6UFU|2:58|Coast Contra - 505
M7pIBmoSDM4|2:47|EARTHGANG - GHETTO GODS
OrNyZ7X87sE|3:00|Joey Bada$$ - THE REV3NGE
KVl5Uu5s4Hw|2:27|Pap Chanel - No Biggie
H_yb4XnQHcw|2:40|Ty Dolla $ign ft. Wiz Khalifa - Champions
7jxq8B3o08I|3:27|Aha Gazelle - Tear It Down
7o0ZdG8X5N0|2:47|Dreamville with Bas ft. A$AP Ferg - Lifestyle
WFjqq0iZfh0|1:49|OnCue - Any Given Sunday
VEZWw_c2cn0|2:19|Cypress Hill - Hit Em'
XmlFG4hYnBQ|2:19|IMRSQD - Run It Up
htZXR4MQffM|2:33|Pusha T ft. Lil Uzi Vert & Don Toliver - Scrape It Off
9LMd4E149h4|2:51|Snoop Dogg ft. Nas - Conflicted
xYLyUpoomO8|2:41|Trev Rich & Wallis Lane - Whole Team
As9fDo3bWyw|2:53|Big K.R.I.T. - EXTRA CREDIT
XEV4x7xEprw|3:16|Kendrick Lamar - N95
-JR21t2oJfQ|1:47|Symba - Go Get It
ytFMGuEGjJc|3:42|Killer Mike - Get Some Money
Pcj0xmEQA7U|2:47|Money Man, Babyface Man & Key Glock ft. BLEU - No Limit
C7riiDNIv4A|2:51|Cordae & Hit-Boy - Checkmate`,
  m24: `ykLeMYFcp1Q|2:19|Amir Obè - VIP 2
mOpf3pIb2pY|3:08|AntsLive - Number One Candidate
qbsJb5PxU-c|2:24|ARDN - MAN DOWN
1tVVbr2obzE|3:22|Armani White - GOATED.
fmF9y36lPnM|2:23|Armani White ft. A$AP Ferg - SILVER TOOTH.
lAiCChSTL90|2:51|Belly - World Changed
Zfa6BYYLYAg|2:55|BIA - MILLIONS
dk5WkjTAzmk|2:06|Blackway - Go Getta
tmYZA80D2ms|2:15|Blackway - Talk About It
E7MsRGz9nXg|4:40|CHIKA - Prodigy
DDC1TLd5Q7Y|3:54|Darren Waller ft. Terron Armstead, Melvin Ingram & DJ Chark - Sweep
MM6FZHPm0ME|3:00|Doechii - Pacer
M8Y7sJ5vB6g|2:14|EST Gee - STAY FOCUSED
aornmql1xbk|2:32|GOON DES GARCONS ft. Duke Deuce - WHO DO IT BETTER?
48h66laWThw|1:59|IDK - Pit Stop
5Z_uRnyxH5o|1:54|Jack Harlow - They Don't Love It
VnkYIL5omZk|2:10|Jae Zole - Glory
8Efz3oUnIxk|3:44|Jay Rock ft. BongoByTheWay - Still That Way
WSCLKMCrECQ|2:28|Justin Credible, C5 - Unique
IK0Y6YlCBs4|4:30|KAMAUU - the vibe
E5-Bpk0U93E|3:35|Kimbra & Sahtyre - RNTBCK
L7SrJ1b0bBs|3:01|Kvng Moses x Jazzfeezy ft. CxMEESEN - Keep Playin'
Bbiimg8Q9is|3:08|Lecrae, Andy Mineo - Good Lord
yeZlR7v7XFU|3:27|LG Malique - Winning
kTH7hJRTkH0|2:15|Marqus Clae - Kendrick, Clae & Cole
7eMHx4QbFhY|1:51|Marshmello, Polo G & Southside - Grown Man
buWpYzzuJW0|2:39|Mike Dimes ft. Joey Bada$$ - HATCHBACK
JsIoJ9cxrYs|4:26|NF - SUFFICE
8NVhj-7JQtg|2:08|Piers James - Boop
7tnLdqH90po|2:53|Ray-Ray McCloud ft. Darren Waller & Terron Armstead - Step
i-N1TpXnglM|2:08|RDGLDGRN ft. Madalen Duke - Heads Are Gonna Roll
ic75m38X7AU|4:12|Rob49 ft. Lebra Jolie, Melvin Ingram, Darren Waller, Terron Armstead & Derrick Milano - No Problems
2gyc7MdUjMQ|3:46|Rob49 ft. Ray-Ray McCloud, Jay Rock, Melvin Ingram & J300 - Primetime
09dXoLgOPVI|3:06|SAINt JHN & London On Da Track - Stadiums
LQPTW3i5qc4|2:40|Terron Armstead ft. Ray-Ray McCloud & Melvin Ingram - Cold Now
N_CRt0opNXw|2:26|Terron Armstead ft. That Mexican OT & Derrick Milano - Him
ki1nrR4M8Tc|1:44|Tobe Nwigwe - BRAVO
9ly_opPi-f4|1:49|Toosii - Go Go Go
vPcj6RvYodg|4:03|Wiz Khalifa - Hype Me Up
tCxeqH5ux3A|1:40|Young Devyn - WYM
LkUO_MJDt2Y|1:40|Zai1k x yvngxchris - cruise ctrl
GvROAqH-f6Q|3:28|Joyner Lucas - What's That?
tvTRZJ-4EyI|3:04|Kendrick Lamar - HUMBLE.
Mr_uHJPUlO8|4:33|Red Hot Chili Peppers - Give It Away
L8tb7ffIsyg|5:32|Zombie Nation - Kernkraft 400 (Sport Chant Stadium Remix)`,
  m25b: `_pK89AgEi_c|2:19|AG Club - Barry
-m_dDgtP2sg|2:52|Armani White - ICONIC
AWJHNDODLsc|2:48|Big Sean - Precision
IbZuJgVw59c|4:16|Camila Cabello ft. Lil Nas X - HE KNOWS
EBAytwLZXeM|3:29|Cheap Cuts ft. Pigeon John - In a Million
sEpkF6N9P5I|2:10|Connor Price ft. Tommy Royale - Overnight
rCYwcAcy80Q|3:07|Denzel Curry & Armani White - WISHLIST
HMnP57ANS7g|2:29|DJ Bliss & BIA - 808
tJkPh2vluFQ|3:22|Doechii & JT - Alter Ego
DereKyOPpUs|2:53|Doja Cat - OKLOSER
22tVWwmTie8|4:57|Eminem - Houdini
Al2q6c-Zg6s|2:24|GloRilla - Yeah Glo!
lI90Zoo2r3I|2:07|LaRussell & Hit-Boy - LUXURY
mLg1QJxl_xM|3:13|Lil Nas X - LIGHT AGAIN!
MUe7PCJ9FE8|2:12|Little Simz - TORCH
g-WhSCQsDyo|2:47|LL Cool J - Runnit Back
lYC_lN9wBhw|2:12|Logic ft. T Man the Wizard - Mission Control
iZ6OKNmvcOQ|2:58|Marqus Clae - Look at Me Go
lkg8zNeWMbI|2:35|MAX & Duckwrth - SAY LESS
7oXWVluTp44|3:13|Nasaan ft. Royce Da 5'9 - GOATED
7vjO6LqsxCY|3:17|Nezi Momodu - Forever Reign
OHz2VSOmnD8|3:11|Omni ! ft. BimboByNature - MISSY
0uEOW50gmKk|2:46|Piers James, Woodie Smalls & Tino GEE - EYES ON THE PRIZE
Clke5hhBJuY|2:42|Quavo & Lenny Kravitz - FLY
Q-Xv04TOre0|2:16|RDGLDGRN - Feel It Right Now
TmQ5a8K9fj8|3:02|Rapsody - Back in My Bag
0gG1UFrnGsE|2:48|ScHoolboy Q - Yeern 101
BvljmqGQ4iw|2:52|Sheneea ft. Coi Leray - Flava
JUPLv48_exc|2:41|Snoop Dogg ft. Dr. Dre & Alus - Outta Da Blue
TUittDidzE8|2:18|The Whales, MadeinTYO & Tkay Maidza - Hunned Rocks
bUX8MDNQda4|2:36|Tommy Richman - MILLION DOLLAR BABY
-VjAeaGu5x4|4:29|Vince Staples - Étouffée
5qm8PH4xAss|4:08|50 Cent - In Da Club
WccfbPQNMbg|3:26|Andrew W.K. - Party Hard
YyQdv6ZqBCU|3:00|Arkells ft. K.Flay - You Can Get It
v6HBZC9pZHQ|4:20|Baby Keem & Kendrick Lamar - Family Ties
cxfkniOYI04|2:01|BossMan Dlow - Get In With Me
GSoQDaXh144|3:23|Busta Rhymes - Put Your Hands Where My Eyes Could See
s-6H8udEpiw|3:56|Dead Poet Society - Running In Circles
s0PZYWA4LoM|4:36|Drake - 0 to 100 / The Catch Up
O9f-Nnu9SGo|3:41|Dirty Heads ft. Common Kings - Heavy Water
ThlhSnRk21E|3:43|DMX - Ruff Ryders' Anthem
LkIWmsP3c_s|3:08|Fall Out Boy - My Songs Know What You Did in the Dark (Light Em Up)
bWgWAFF8ZC0|2:49|Fangclub - Out of My Head
Nj0abQMR9F8|2:09|Flo Milli - Tell Me What You Want
kqkGY9jsBOw|2:55|Green Day - American Idiot
Iq8h3GEe22o|2:20|Jack Harlow - Lovin On Me
emg78D2hz3A|2:20|Key Glock & Young Dolph - Let's Go (Remix)
ZuCnKQZ7_AE|3:06|Lola Brooke ft. Latto & Yung Miami - Don't Play With It (Remix)
s9FCCiEs84k|3:01|DJ Mustard ft. Roddy Ricch - Ballin'
sbWr515vhkw|4:46|Nothing More - TURN IT UP LIKE (Stand in the Fire)
eQrJS8IjKxo|3:01|Offset & Travis Scott - SAY MY GRACE
lYHA_7vxrgc|3:10|P.O.D. - Boom
s88r_q7oufE|4:19|Queens of the Stone Age - No One Knows
n-IyyiVi_7c|3:04|Rat Park - Poor Thing!
XPlPeAFkG_0|2:34|RDGLDGRN - Bounce
bSdtvfBQd6c|4:19|Royal Blood - Out of the Black
rwGNuC1359w|3:14|Skindred - Gimme That Boom
z7B8clYDhP0|2:39|Sueco - Tidal Wave
1M02bAWDFkI|2:53|The Hives - Tick Tick Boom
VuX_zwX3jPg|3:20|T.I. feat. Jay-Z - Bring 'Em Out
UVtTc4zqbxQ|3:07|Travis Scott - THANK GOD
7u9u8BS6JWc|3:04|Tucker Wetmore - What Would You Do?
D6yaJur9JUE|3:13|Turnstile - HOLIDAY
I5canBXoCyU|3:17|Twenty One Pilots - Heavydirtysoul
9wQq4MYMzw4|2:31|Unroyal - Bright Side
8bRf-EX6kkg|4:31|Chris Stapleton - White Horse
1gROP6xuRnk|3:15|Jelly Roll - Winning Streak
iDYf4GNIgSc|3:20|Shaboozey - Good News`,
  m26: `0jlmXK8bd14|3:37|6ix ft. FELIX!, Joey Valence & Brae, Buddy, KYLE, & Blu - Raw
Ng604kpjhXg|2:34|24kGoldn - Get Loud
NX_qdF5cAkE|2:53|311 - Down
qPapvbDrrRU|2:41|Ace Hood - Shed
J0iUejwVPC0|2:45|Aitch - BOUNCE
QTRfIJw2dVU|2:42|Alex Warren - You Can't Stop This
UBtfcphWKBY|3:36|Alex Warren ft. Jelly Roll - Bloodline
mmZMtRQ9t7w|4:22|Aminé - 13MOS
4GHN1Mu6VG0|3:50|Apollo 440 - Stop the Rock
c-_bz5ZxwdQ|2:24|Armani White - team. (Game Anthem)
w5RbIIon4Mg|2:16|AZ Chike - Game Time
-Ec4N0RJ1fE|2:58|Bailey Zimmerman - New to Country
ElX4rFAmcu8|3:04|Barney Fletcher - Masterpiece
2ZWLoqL1VdY|2:44|Bas & The Hics ft. Domani - Mine
z5rRZdiu1UE|3:04|Beastie Boys - Sabotage
Zc4r7GGXAvw|2:51|BIA - WE ON GO
iAD4On-Kl6o|1:46|BIA ft. Key Glock - DADE
SSbBvKaM6sk|2:03|Blur - Song 2
Ly0BarJmmmg|4:17|Bush - Machinehead
EQzvQO2LcA4|5:00|Busta Rhymes - Woo-Hah!! Got You All in Check
xaPNR-_Cfn0|3:32|Chappell Roan - HOT TO GO!
RijB8wnJCN0|3:35|Cypress Hill - Insane in the Brain
thIVtEOtlWM|4:02|DMX - Party Up (Up in Here)
IGg9AE5naMA|3:15|Dorothy - MUD
s0PZYWA4LoM|4:36|Drake - 0 to 100 / The Catch Up
BiP0FpY88E4|3:19|Electric Callboy - Elevator Operator
7iTsbnr8e_8|4:16|F.L.Y. (Fast Life Yungstaz) & Easton - Swag Surfin'
CcCw1ggftuQ|3:27|Flo Rida ft. Kesha - Right Round
SBjQ9tuuTJQ|4:31|Foo Fighters - The Pretender
X9jhwR07yk4|3:58|Franz Ferdinand - Take Me Out
sgL9Lpl93-Q|2:58|Gashi ft. Wiz Khalifa - Better
JRbhEJQWjDk|2:57|Gavin Adcock - Outside Dog
iRonrwBRKNA|3:00|Gavin Adcock - Tall Tales
NUTGr5t3MoY|3:15|Green Day - Basket Case
MbJ72KO5khs|3:14|Hanumankind & Kalmi - Run It Up
wQ_xpKAjOS8|3:28|HARDY - ROCKSTAR
xEYqvgF-XnE|3:11|JID ft. Ciara & EARTHGANG - Sk8
y6xagublYVw|2:35|Jozzy - Dogg 'Em
XJMgveYdO-M|5:09|Judas Priest - You've Got Another Thing Comin'
U8F5G5wR1mk|3:41|Kendrick Lamar ft. Lefty Gunplay - tv off
qb0fGEbuwGw|2:20|Key Glock - Blue Devil
49SV30zixqQ|3:34|King Green - How to See the World
jRGrNDV2mKc|4:27|Korn - Freak on a Leash
_Q-oS_SFyQo|4:33|Lil Jon ft. E-40 & Sean P - Snap Yo Fingers
VQ0UPCY5XZY|3:51|Lil Nas X - HOTBOX
UhbixyxgsiU|2:25|Lil Uzi Vert - Just Wanna Rock
RYnFIRc0k6E|4:03|Limp Bizkit - Rollin' (Air Raid Vehicle)
iCEGrHGmb1o|4:10|Limp Bizkit - Making Love to Morgan Wallen
SRXH9AbT280|3:21|Linkin Park - The Emptiness Machine
qjnIkLjKAso|2:55|Lizzo - Happy 2 Be
JzsCK7wjF_k|3:34|Luke Combs - Back in the Saddle
yMDoj8VVzh8|5:12|Mammoth - Don't Back Down
D8qkLpc08es|3:21|MC5 ft. Tom Morello - Heavy Lifting
vfpgpf6QVnI|4:12|Megadeth - Symphony of Destruction
3kXVa3zZwcY|3:53|Metronomy ft. Lynks, Spider, Master Peace, & Taliable - Typical (Martin Wave Remix)
f706e8nnNSI|2:20|MILKBLOOD & IDK - BAGPIPE BILLY
TezkxCtj6b0|3:13|Nardo Wick ft. Future & Southside - Back to Back
WPF1X58IOFA|3:11|Nas & DJ Premier - Define My Name
qh9WuPzOjlI|3:40|N.E.R.D. - Rock Star
SZR4IpnlHqU|2:54|NGHTMRE, A$AP Ferg & Bekon - Torch
9OV_bepBzgY|2:44|ONEFOUR ft. The Kid LAROI & Imogen Heap - Distant Strangers
n6cBRx2Ie6A|3:28|Rage Against the Machine - Guerrilla Radio
aQSqhXwdu_c|2:53|RDGLDGRN ft. Little Stranger - Stay With Me
l-O5IHVhWj0|4:39|Run-DMC - It's Tricky
0NLDbLsC56g|3:07|Shaboozey ft. Myles Smith - Blink Twice
CScIXCl_u7U|3:14|Shinedown - Dead Don't Die
PsNB5ni_CVU|2:30|The Anti Group - Get Outta My Way
LsHC8Hwnh30|3:45|The Killers - Mr. Brightside
d-fs4TBzY3U|3:13|The Warning - S!CK
VuX_zwX3jPg|3:20|T.I. - Bring Em Out
2NnSF3XnvXM|2:48|TOBi - He's So Good
U-l4ya3ejko|3:14|Travis Scott ft. Playboi Carti - FE!N
QZfH7cFp3Ys|4:25|Twenty One Pilots - The Contract
kemivUKb4f4|4:02|Weezer - Buddy Holly
Nr0SqIAFohk|4:41|Wolfmother - Joker and the Thief
PRWockrwEXU|3:14|Young Thug ft. Gunna - Hot
BY0tvZw4EsE|2:29|Zerb & Wiz Khalifa ft. Ty Dolla $ign - Location
yxFdz3y8ehY|5:35|Lil Jon & The East Side Boyz ft. Ying Yang Twins - Get Low
B_HSa1dEL9s|5:10|Metallica - For Whom the Bell Tolls
Mr_uHJPUlO8|4:33|Red Hot Chili Peppers - Give It Away
0J2QdDbelmY|3:59|The White Stripes - Seven Nation Army
L8tb7ffIsyg|5:32|Zombie Nation - Kernkraft 400 (Sport Chant Stadium Remix)`,
  m27: `homLgGPcTgc|2:49|Alex Warren - WON'T GO BACK AGAIN
rO5IKXvv4kY|2:29|Armani White - SAY IT TO ME.
dqvfdVDkplo|4:18|BNYX®, Quavo - HunchO STEP!
ZEct6U6TjGI|3:04|Bruvvy - HOLIDAY
LmK978jFxMk|3:36|Danger Mouse, Black Thought, and Rag'n'Bone Man - UP
SIR7J1LPEkI|2:51|daydreamers - Beautiful Agony
aT-hj0UL_IQ|3:05|Dee Mula - Made It Out Alive
Crh3LD-IaS0|1:34|Diplo, Project Pat - Trippy Mane
JOzQhKJ2ULI|1:50|Diplo, Project Pat, Juicy J - Flashlight
W3_c4-4OMbM|3:53|DJ Shadow, Mos Def - Six Days (Remix)
2aKg2CtDGes|2:02|Don Toliver - Gemstone
sf6eRmInk1s|4:01|Ella Langley - Dandelion
u9rdzKwhxhI|3:03|French Montana & Max B - Ever Since U Left Me (I Went Deaf)
egw2eIkm1zo|3:00|Gnarls Barkley - Line Dance
yh29M9EYFmc|3:17|GRiZ x Levity - Pop Off
oIEX4oEDnsQ|3:15|Hiruy Tirfe ft. DJ Aktive, Keith Phelps & Khemist - Ben Franklin Remix
QZ3YgSmmjHU|3:38|Hit-Boy & The Alchemist - Business Merger
gaelJ-xrgaA|2:52|In Color - Headlights
ncch3tZSCT8|2:46|Isaiah Rashad - M.O.M
L2Ac9oYLrwQ|3:35|Lamb of God - Into Oblivion
wz11MaOpwbo|3:41|Leon Thomas - Just How You Are
NiLJXwtIKhY|2:57|Luke Combs - My Kinda Saturday Night
BZTL6UUSACk|6:20|Marcus King, The Marcus King Band - Red Door
oQC97J_20d4|2:53|Nas, DJ Premier - GiT Ready
mt0D56Ci430|3:29|RDGLDGRN, The Movement ft. Vanela - GIMME SOME LOVE
r_TvbkwN4I4|4:03|Return to Dust - Bored
dldeuta74BM|2:58|Sampa The Great ft. Mwanjè - Can't Hold Us
AUxxF1n9ba4|3:11|Sons of Legion - Out The Cage
6sBnKLUPwbw|4:04|Super Sometimes - Afterthought
FVz7T_nZAIw|3:01|T.I. - LET ‘EM KNOW
AkhX0m7SrLs|4:38|The Red Clay Strays - People Hatin'
1VhXNoVB9_w|3:04|Voices of Fire (ft. PHARRELL WILLIAMS) - THE ONE
xrZX47RbeJs|9:07|YUNGBLUD - Hello Heaven, Hello
mjfT2joaJxs|4:05|311 - Beautiful Disaster
xbgw-n3FogQ|2:42|Alibi Music - Run It All
mlptLMfGuwA|3:08|Any Given Sin - Like You
KDMvN45sjo4|3:57|Audioslave - Cochise
_ovdm2yX4MA|3:19|Avicii - Levels
Cr8K88UcO0s|4:51|Bad Bunny - Tití Me Preguntó
exjL4NqdatI|2:44|Bruvvy - DEVOUR
4FFK5Oh10os|3:53|DMX - What's My Name?
pccffwLPRSw|2:33|Ecca Vandal - CRUISING TO SELF SOOTHE
7iTsbnr8e_8|4:16|F.L.Y. (Fast Life Yungstaz), Easton - Swag Surfin'
l0i6jBM15Bg|6:28|Fatboy Slim - Right Here, Right Now
desJKYvdq9A|2:54|Good Charlotte - The Anthem
jBfygUiS50g|3:56|Helmet - Unsung
5QbMOtl_SRo|3:55|House of Protection - Pulling Teeth
PXzuDXZwZtI|3:30|Incubus - Pardon Me
Oj2c0xhAl0E|3:47|Kelly Clarkson - Get Up (A Cowboys Anthem)
YZucdBahsmI|2:39|Lil Wayne - Green & Yellow
sc5iTNVEOAg|3:12|Lit - My Own Worst Enemy
2zNSgSzhBfM|7:04|Macklemore & Ryan Lewis (ft. Ray Dalton) - Can't Hold Us
B_HSa1dEL9s|5:10|Metallica - For Whom The Bell Tolls
CmXWkMlKFkI|5:13|Mötley Crüe - Kickstart My Heart
PMavhk16FJU|2:49|Motörhead - Ace of Spades
hgdw3BsUfFE|4:34|Naughty By Nature - Hip Hop Hooray
wqUvcSi_3RI|3:46|Nipsey Hussle (ft. YG) - Last Time That I Checc'd
vOUSJSu2o84|4:51|Ozzy Osbourne - Crazy Train – 2002 Version
aCyGvGEtOwc|3:20|Paramore - Misery Business
HGPzJs1WK88|3:16|Quicksand - Fazer
phOW-CZJWT0|5:12|Rob Base & DJ EZ Rock - It Takes Two
U_vBDWZUUHc|4:22|Rocket - Take Your Aim
fXJc2NYwHjw|3:35|Souls of Mischief - 93 ‘Til Infinity
V5UOC0C0x8Q|4:21|Stone Temple Pilots - Plush
E9eLz4DrwF8|4:18|Styx - Renegade
a0zEkiQ5biI|2:47|Superdrag - Sucked Out
VuX_zwX3jPg|3:20|T.I. - Bring Em Out
LsHC8Hwnh30|3:45|The Killers - Mr. Brightside
xj4g2P1QBuw|4:00|The Paradox, Travis Barker - Bender
0J2QdDbelmY|3:59|The White Stripes - Seven Nation Army
_NzLs-xSss0|8:32|The Who - Won't Get Fooled Again
-YnO8vCDCHU|3:43|Trick Daddy (ft. Twista & Lil' Jon) - Let's Go
tX226Db63ZE|4:32|Trivium - Pull Harder on the Strings of Your Martyr
RaFZXbnLjoA|4:03|Underoath - Writing on the Walls
1plPyJdXKIY|3:59|Warren G ft. Nate Dogg - Regulate
E0E0ynyIUsg|4:15|White Zombie - More Human Than Human
UePtoxDhJSw|3:52|Wiz Khalifa - Black and Yellow
L8tb7ffIsyg|5:32|Zombie Nation - Kernkraft 400 (Sport Chant Stadium Anthem)`
};
const ABOUT = {"m02": {"y": "August 19, 2001", "p": "PlayStation 2, Xbox, GameCube, PC, PlayStation, Nintendo 64, Game Boy Advance, Game Boy Color", "c": ["Daunte Culpepper"], "n": ["First Madden on Xbox and GameCube", "Madden's first in-game soundtrack beyond a single theme song"], "m": "The game used the instrumental versions of these songs. Its theme songs by Pharoahe Monch and Swamburger were made for the game and have no official upload."}, "m03": {"y": "August 12, 2002", "p": "PC, PlayStation, PlayStation 2, GameCube, Xbox, Game Boy Advance", "c": ["Marshall Faulk"], "n": ["First Madden with online play (PS2)", "Mini-Camp drills debut"], "m": ""}, "m04": {"y": "August 11, 2003", "p": "PC, PlayStation, PlayStation 2, GameCube, Xbox, Game Boy Advance", "c": ["Michael Vick"], "n": ["Playmaker control: adjust routes and plays with the right stick", "Owner Mode added to Franchise"], "m": ""}, "m05": {"y": "August 10, 2004", "p": "PC, PlayStation, PlayStation 2, GameCube, Xbox, Game Boy Advance, Nintendo DS", "c": ["Ray Lewis"], "n": ["Hit Stick debuts for big defensive hits", "Defensive Playmaker controls"], "m": ""}, "m06": {"y": "August 9, 2005", "p": "PC, PlayStation 2, GameCube, Xbox, Xbox 360, PSP, Game Boy Advance, Nintendo DS", "c": ["Donovan McNabb"], "n": ["Superstar Mode: play one player's whole career", "QB Vision Control"], "m": ""}, "m07": {"y": "August 22, 2006", "p": "PC, PlayStation 2, PlayStation 3, GameCube, Xbox, Xbox 360, Wii, PSP, Game Boy Advance, Nintendo DS", "c": ["Shaun Alexander"], "n": ["Lead Blocker Control", "Highlight Stick for running backs", "First Madden on PS3 and Wii"], "m": ""}, "m08": {"y": "August 14, 2007", "p": "PC, PlayStation 2, PlayStation 3, GameCube, Xbox, Xbox 360, Wii, PSP, Nintendo DS", "c": ["Vince Young"], "n": ["Weapons: star players get special abilities"], "m": ""}, "m09": {"y": "August 12, 2008", "p": "PlayStation 2, PlayStation 3, Xbox, Xbox 360, Wii, PSP, Nintendo DS", "c": ["Brett Favre"], "n": ["First online leagues (up to 32 players)", "Madden IQ sets the difficulty to your skill"], "m": ""}, "m10": {"y": "August 14, 2009", "p": "PlayStation 2, PlayStation 3, Xbox 360, Wii, PSP, iOS", "c": ["Troy Polamalu", "Larry Fitzgerald"], "n": ["First Madden with two cover athletes", "Pro-Tak gang tackling"], "m": ""}, "m11": {"y": "August 10, 2010", "p": "PlayStation 2, PlayStation 3, Xbox 360, Wii, PSP, iOS", "c": ["Drew Brees"], "n": ["GameFlow play-calling", "Online Team Play (3-on-3)"], "m": ""}, "m12": {"y": "August 30, 2011", "p": "PlayStation 2, PlayStation 3, Xbox 360, Wii, PSP, iOS, Android", "c": ["Peyton Hillis"], "n": ["Dynamic Player Performance", "Rebuilt Franchise with custom draft classes"], "m": ""}, "m13": {"y": "August 28, 2012", "p": "PlayStation 3, Xbox 360, Wii, Wii U, PS Vita, iOS", "c": ["Calvin Johnson"], "n": ["Infinity physics engine", "Connected Careers mode", "Jim Nantz and Phil Simms on commentary"], "m": ""}, "m25a": {"y": "August 27, 2013", "p": "PlayStation 3, Xbox 360, PlayStation 4, Xbox One, iOS, Android", "c": ["Barry Sanders (PS3/Xbox 360)", "Adrian Peterson (PS4/Xbox One)"], "n": ["25th anniversary edition", "Launch title for PS4 and Xbox One"], "m": ""}, "m15": {"y": "August 26, 2014", "p": "PlayStation 3, Xbox 360, PlayStation 4, Xbox One", "c": ["Richard Sherman"], "n": ["New defensive camera and tackling", "Rebuilt pre-game and halftime shows"], "m": ""}, "m16": {"y": "August 25, 2015", "p": "PlayStation 3, Xbox 360, PlayStation 4, Xbox One", "c": ["Odell Beckham Jr."], "n": ["Draft Champions mode", "New catching controls"], "m": ""}, "m17": {"y": "August 23, 2016", "p": "PlayStation 3, Xbox 360, PlayStation 4, Xbox One", "c": ["Rob Gronkowski"], "n": ["Ground Game upgrade", "Redesigned Franchise mode"], "m": ""}, "m18": {"y": "August 22, 2017", "p": "PlayStation 4, Xbox One", "c": ["Tom Brady"], "n": ["First Madden on the Frostbite engine", "Longshot story mode"], "m": ""}, "m19": {"y": "August 10, 2018", "p": "PC, PlayStation 4, Xbox One", "c": ["Antonio Brown"], "n": ["Real Player Motion animation", "Longshot: Homecoming", "Madden returns to PC"], "m": ""}, "m20": {"y": "August 2, 2019", "p": "PC, PlayStation 4, Xbox One", "c": ["Patrick Mahomes"], "n": ["X-Factor and Superstar abilities", "Face of the Franchise career mode"], "m": ""}, "m21": {"y": "August 28, 2020", "p": "PC, PlayStation 4, Xbox One, PlayStation 5, Xbox Series X|S, Stadia", "c": ["Lamar Jackson"], "n": ["The Yard backyard-football mode", "First Madden on PS5 and Xbox Series X|S"], "m": ""}, "m22": {"y": "August 20, 2021", "p": "PC, PlayStation 4, Xbox One, PlayStation 5, Xbox Series X|S, Stadia", "c": ["Tom Brady", "Patrick Mahomes"], "n": ["Dynamic Gameday: home-field advantage and momentum"], "m": ""}, "m23": {"y": "August 19, 2022", "p": "PC, PlayStation 4, Xbox One, PlayStation 5, Xbox Series X|S", "c": ["John Madden"], "n": ["Tribute to John Madden", "FieldSENSE gameplay system"], "m": ""}, "m24": {"y": "August 18, 2023", "p": "PC, PlayStation 4, Xbox One, PlayStation 5, Xbox Series X|S", "c": ["Josh Allen"], "n": ["SAPIEN skeleton tech for player models", "Cross-play"], "m": ""}, "m25b": {"y": "August 16, 2024", "p": "PC, PlayStation 4, Xbox One, PlayStation 5, Xbox Series X|S", "c": ["Christian McCaffrey"], "n": ["BOOM Tech physics tackling", "New commentary teams"], "m": ""}, "m26": {"y": "August 14, 2025", "p": "PC, PlayStation 5, Xbox Series X|S, Nintendo Switch 2", "c": ["Saquon Barkley"], "n": ["First Madden on Nintendo Switch 2", "Long snapper becomes its own position"], "m": ""}, "m27": {"y": "August 13, 2026 (consoles/PC); August 4, 2026 (Apple devices)", "p": "PC, PlayStation 5, Xbox Series X|S, Nintendo Switch 2", "c": ["Caleb Williams"], "n": [], "m": ""}};
