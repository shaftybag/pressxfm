/* MLB The Show station song lists. One YouTube video per song: videoId|length|Artist - Song.
   Only songs with an official YouTube upload are included. */
const PRESET_VIDS = {
  s01: `uXrxh3w4Fpo|4:05|Army of Me - Going Through Changes
kwVImf9yioc|3:16|City Sleeps - Prototype
d-YYAYfYUjA|3:50|Dilated Peoples - Back Again
tAZofyKSgaM|2:49|Hard-Fi - Gotta Reason
SY-c-_sZ8LI|3:41|Motion City Soundtrack - Everything Is Alright
MdpaIU-b95U|3:02|Moving Units - Going For Adds
kk8FPQJukZI|3:23|Scratch Track - Hands Together
X8DXS47ZG8o|3:32|Story of the Year - We Don't Care Anymore
TWnP8FkwfQQ|4:08|The Black Keys - 10 AM Automatic
OdAJf4gQcDQ|4:02|VHS or BETA - Night on Fire`,
  s02: `0PS3Q1eyNcI|3:59|A Static Lullaby - Hang 'Em High
zPAalhYYeFc|3:10|The Photo Atlas - Red, Orange, Yellow
Nr0SqIAFohk|4:41|Wolfmother - Joker & the Thief
3df8CooYnSs|3:59|My Chemical Romance - This Is How I Disappear
xlEjzoyYGis|3:37|Maxeen - Loud as War
eCV2h1uHx3o|3:23|Fall Out Boy - The Carpal Tunnel of Love
vn_z0koP0eM|4:04|Alexisonfire - This Could Be Anywhere in the World
hJzln8bu9k8|4:21|Chevelle - Antisaint
wohkRkE276Q|3:24|Early Man - Feeding Frenzy
vMlsdN0yTs0|3:36|Embassy - Gravity
ud6aGIf5W1Q|3:53|Halifax - Nightmare
47r7njFASG0|2:33|Jet - Put Your Money Where Your Mouth Is
F2noo8RjSEM|3:06|Wylde Bunch - Yeah Yeah (Stomp the Bleachers)
atDFhfma7dc|2:55|The Checks - What You Heard
AUW_9G5OYH8|3:17|Test Your Reflex - Black Hearts
9o4CA36CdJA|2:36|Switchfoot - Oh! Gravity
BcoPKWzLjrE|3:47|Ratatat - Loud Pipes
GXX84q4hl1Y|2:56|Earl Greyhound - All Better Now`,
  s03: `P800UWoE9xs|3:28|A Tribe Called Quest - Award Tour
xDHL-qX61CQ|3:14|The Blood Arm - Suspicious Character
SHkQUqmbeNU|3:57|Franz Ferdinand - The Fallen (Ruined by Justice)
_p_6wB9ibYg|2:53|Hot Hot Heat - My Best Fiend
r3iYmgDJ4FE|7:35|No More Kings - Sweep the Leg (Remix)
P92tZ5ae720|3:51|Queens of the Stone Age - In the Fade
skdE0KAFCEA|2:14|Ramones - Blitzkrieg Bop
yFMVvSAeVO4|4:00|Thin Lizzy - Jailbreak
BsrqKE1iqqo|3:40|War - Low Rider
gf7ze6vcS_8|4:31|ZZ Top - I'm Bad, I'm Nationwide`,
  s04: `hIOXdiyjnRo|3:23|Darker My Love - Two Ways Out
T79yr2xMO5M|2:28|Eagles of Death Metal - Wannabe in L.A.
GuUZq8_7EZo|5:05|Hockey - Work
r-rgIPIkCl4|3:18|Kaiser Chiefs - Never Miss a Beat
ZNnmfR_2Ey0|5:35|Night Horse - Shine on Me
w4tdqBuCxlE|3:34|Spoon - Don't You Evah
zoWcCaSF1Ok|2:54|The Blue Van - Man Up
6xelOXDPqOU|4:49|The Budos Band - Budos Rising
5BPG7xA0zaU|3:47|The Parlor Mob - Everything You're Breathing For
TPpy3jFnsaM|5:47|The Stills - Rooibos
Fl4Oms4qcoE|3:45|TV On The Radio - Golden Age
HsXtgsOwwvY|3:21|Valencia - Safe to Say
zTU6CWJdzRw|5:12|Zodiac Death Valley - Methadone Mambo`,
  s05: `TBJ8MxGEdN0|3:18|Band of Skulls - I Know What I Am
CJ6AH09uwWU|6:35|Baroness - Swollen and Halo
dIItEigwW8w|4:53|The Grouch & Eligh ft. Gift of Gab & Pigeon John - All In
-DihiGbi87s|4:33|Night Horse - Come Down Halo
diEYhZ2CrbA|2:17|Scarlet Symphony - Your Blood Is Mine
RuxJ9H1kNbY|4:46|Silversun Pickups - It's Nice to Know You Work Alone
4VphUzYNQKA|2:54|The Budos Band - The Proposition
QwookcxyfUU|3:37|The Heavy - How You Like Me Now (Beats Mix)
9hFsvD_osRs|4:03|The New Regime - Haunt My Mind
UzQ42tuI5w0|6:24|The Soundtrack of Our Lives - Babel On
QmjvnU4VKaA|2:16|We Are Scientists - Rules Don't Stop
yIS0sYa3pgU|4:52|Zodiac Death Valley - Look Alive`,
  s06: `mjfT2joaJxs|4:05|311 - Beautiful Disaster
gzkAQ_TkXPQ|4:18|Big Pun - 100%
x0pSo58K5aY|3:23|Cults - Go Outside
JAFyvePcR_o|3:11|Edgar Winter Group - Free Ride
pyj3nwXIfn0|4:28|Funeral Party - NYC Moves to the Sound of LA
nFPukJ-3hYo|5:00|J. Cole - Blow Up
h9ZGN_eAEbA|4:02|Manchester Orchestra - I've Got Friends
cB7IAXrCkO8|3:52|MGMT - Congratulations (Erol Alkan Remix)
ScC_pi3PJ9k|4:07|Passion Pit - Little Secrets
ceIh7gbO0Gs|2:12|The Rassle - Wild Ones
kPtNXv1Sdcs|3:20|The Scissors - Let's Go
zmgpKBapGxQ|3:13|The Temper Trap - Fader (Adam Freeland Remix)`,
  s07: `9boD5WIUGTw|4:10|Atmosphere - She's Enough
jqTt-KcF4kE|4:15|Hooray for Earth - No Love
nZpfCmwT9B4|2:58|JEFF the Brotherhood - U Got the Look
Gxu248aD6PY|4:18|Justice - New Lands
6yCIDkFI7ew|3:46|The Black Keys - Gold on the Ceiling
Fx0YhAIX9IA|5:50|The Chain Gang of 1974 - Devil Is a Lady
XbLIctllDjw|2:50|The Futureheads - Struck Dumb
5vu2skzZZns|5:36|The Mars Volta - Zed and Two Naughts
ondMyp63Als|3:14|The Parlor Mob - Into the Sun
4kkB16j3KYA|3:38|The Sheepdogs - Learn My Lesson`,
  s08: `fY_UGLuV968|3:18|A Good Fight - Rips Like a Motor
dqeOGrxZJnM|3:29|Anberlin - Someone Anyone
CRUVMg6yvCs|3:15|Big Boi ft. Kelly Rowland - Mama Told Me
CuNSn1z6ric|3:25|Blink-182 - Heart’s All Gone
oDuif301F-8|3:44|Bombay Bicycle Club - Shuffle
7xf_Wqf79y8|3:46|Dispatch - Not Messin’
e08lOBTqJz4|3:07|Imagine Dragons - Radioactive
uy-Vl9TRs9A|3:56|Soundgarden - Non-State Actor
wTJPTLGWw-c|4:05|The Mowgli’s - Slowly, Slowly
1DWiB7ZuLvI|4:09|The Rolling Stones - Doom and Gloom
XGOdJwEdNJs|3:20|The Royal Concept - World on Fire
ZXqgZvwWorw|3:26|Youngblood Hawke - Rootless
kaIZWjItReI|3:39|ZZ Top - I Gotsta Get Paid`,
  s09: `6wFCFLaKiYo|3:28|Aloe Blacc - Can You Do This
sRm7OS258DU|4:12|Band of Skulls - Asleep at the Wheel
E8b4xYbEugo|4:45|Big Data feat. Joywave - Dangerous
yXN0h7CjRwA|2:37|Black Joe Lewis - The Hipster
k46EbKSkLUI|3:38|Black Rebel Motorcycle Club - Rival
uhBewKu80Mg|4:33|Broken Bells - Holding on for Life
bnUhA3TOv_k|3:59|Flume feat. T.Shirt - On Top
p4wTRbW0aos|6:44|Jake Bugg - Slumville Sunrise
H4b4oj6-1bI|4:19|Link Wray - Fire and Brimstone
oWh-WvYnDg0|4:03|MC Breed - Ain't No Future in Yo' Frontin
5THw4SZCXEE|2:53|Nick Waterhouse - This Is a Game
Q5_47eLxb8o|3:48|Sir Sly - Gold
PtMWwAJlcQU|3:38|The Pack A.D. - Creepin' Jenny`,
  s10: `TMvtCD8DXKo|3:04|Until The Ribbon Breaks - A Taste of Silver
FGcZtMQ9Uj0|4:07|Conway - Attack
Aw90St_8ek0|3:42|Interpol - Everything Is Wrong
c0lmPbw9lLI|3:41|Lack of Afro feat. Jack Tyson-Charles - Freedom
5S21AIWMLbw|5:59|Porter Robinson - Fresh Static Snow
iK9mt6M-5b4|3:11|Bass Drum of Death - Left for Dead
mc3TsjqKcX8|6:25|Zodiac Death Valley - Love the Lie
NOPfmfRVWmk|3:11|Spoon - Rent I Pay
bvAkfiIeodo|2:39|Harry Fraud feat. Sharks - Skye Right`,
  s11: `zm-rb8k1HkU|2:47|Benjamin Booker - Violent Shiver
djbFQKzkiRg|3:51|Big Grams - Fell in the Sun
SnRTXhpVmmE|3:16|The Dead Weather - I Feel Love (Every Million Miles)
YK5CIWpSjNI|2:02|Eagles of Death Metal - Got a Woman
nsiN0W15w0U|4:07|Jidenna ft. Kendrick Lamar - Classic Man (Remix)
SJyWhdYZfUg|2:58|Little Hurricane - Bad Business
-RCHv93qI4A|5:05|Sam Roberts Band - We're All in This Together
j2olslakDA0|3:03|Stick Figure - Burial Ground
ARhk9K_mviE|4:29|The Struts - Could Have Been Me
z71df68qLp0|2:49|Wolf Alice - Moaning Lisa Smile`,
  s12: `ft4c4J73RBY|3:05|Barns Courtney - Hands
1b9n0Amr9RI|2:47|Run The Jewels - Talk to Me
RIbLVC3C-5g|3:38|Spoon - Shotgun
s_a1hPwXiWw|4:03|Car Seat Headrest - Fill in the Blank
p8uMY2qBKXQ|3:30|Beware Of Darkness - Hieroglyphics
28T5N7Z-02c|3:33|CRX - Broken Bones
FpeBOPsxg3A|2:37|Jay Watts - Watch Me Walk
tfnWQ8ywoMQ|2:45|Ty Segall - Buick MacKane
gBWPU_bBT_A|2:32|Chavez - The Bully Boys
XGgw2bhxznQ|2:50|Black Joe Lewis & The Honeybears - PTP
KwV5LfxFMxU|3:33|The Wanton Bishops - Sleep with the Lights On`,
  s13: `WRCA_Fo0rWA|4:24|Beck - Colors
deR2povTDbY|3:58|Big Gigantic feat. Griz - C'mon
Dg3lXoCo7HU|3:44|Chris Stapleton - Midnight Train to Memphis
3s5e1grcboc|2:28|Earl Juke - I Got Music
1lfBC6S9qVM|3:55|Greta Van Fleet - Safari Song
iZz5OOOIXZE|3:27|JD McPherson - Under the Spell of City Lights
3FmwMHeO3ug|7:21|Marcus Marr - High Times
zf692Kjy8J8|3:09|Meyhem Lauren & DJ Muggs feat. Action Bronson & B Real - Tension
pLuQ0MGLBXU|3:06|Mura Masa ft. Bonzai - What If I Go?
qls3OGpOfwY|4:00|NF - Destiny
CTyRUel1xFY|3:11|Nipsey Hussle feat. CeeLo Green - Loaded Bases
is9LG2q3ZeI|3:18|NoMBe - Signs
Exa0CzlCb3Y|6:31|Queens of the Stone Age - The Evil Has Landed
gR55hOiEWsE|3:01|SHREDDERS ft. Mike Mictlan - Style Boys
8DwXzUFE_uY|6:14|Truckfighters - Hawkshaw
dA8iUEm7pCo|3:47|Wax Tailor ft. Lee Fields - The Road Is Ruff (Benji Blow Remix)
2qMW4_bLgf4|4:11|White Reaper - Little Silver Cross`,
  s14: `rTLMfR6LfN4|3:00|Aloe Blacc - Come to Play
1juta3XxVK4|3:13|Big Boi - Doin' It
fBc08yzdB4c|3:27|Cage the Elephant & Beck - Night Running
XMnOjvmKWLI|4:42|Classified - Damn Right
9kkTDvL5I3w|3:12|Cook Classics ft. Outasight - The Real Thing
dF16_JRFC08|2:21|Frank Carter & The Rattlesnakes - Crowbar
86_vnQc1oBE|4:12|Greta Van Fleet - When the Curtain Falls
_zS5WSuyp0U|3:47|High Tatras (formally Zodiac Death Valley) - Thundaclap a Scrappa
cKDq5dc4wO8|5:23|Interpol - The Rover (DJ Dodger Stadium Remix)
ERX2ngERZfY|4:13|Logic - The Return
Hn7WDtF3nKA|2:48|Marshmello x Roddy Ricch - Project Dreams
VINnS6FKM54|3:05|Migos - Is You Ready
-nWhesaIDBg|4:13|Mike WiLL Made-It, Crime Mob & Slim Jxmmi - We Can Hit
idBTPAXlJSU|2:35|Tobe Nwigwe ft. F.A.T. - PEEP GAME
7_7Yi7cCHx4|3:01|TOKiMONSTA feat. Anderson .Paak & KRNE - Put It Down
I8ijb4Zee5E|3:57|Vic Mensa ft. G-Eazy & Marshmello - Reverse
ZwHc33rqAao|4:30|Wale ft. J. Cole - My Boy (Freestyle)
PrRXQhbUESo|3:59|Young The Giant - Tightrope`,
  s15: `U_6NKIUGLXo|2:18|2 Chainz & Skooly - Virgil Discount
PXTmNLRfkGM|3:06|Foals - Black Bull
NtEaDP-8caI|3:20|Green Day - Graffitia
kqot8uyJ3LI|4:05|Grouplove - Deleter
qkxEKumTj08|2:47|GTA feat. Vince Staples - Little Bit of This
bSRkdqo2u2Y|1:36|IDK - 42 Hundred Choices
GByTR0pBYWE|2:22|Jack Harlow - GHOST
xAdDHY2_6Os|4:26|KALEO - Break My Baby
OVuFJ8chel0|3:02|Kap G - The Bomb
U1vGosMScjM|4:02|Oliver Tree - Cash Machine
uqFthfMTzeU|3:44|Paulo Londra ft. A Boogie wit da Hoodie - Party
FaMSKy85vIM|2:55|PNV Jay feat. SimxSantana - Zoom Zoom
s29fcv5E52Y|3:21|Saint Motel - A Good Song Never Dies
9tea3g94PAs|2:34|THEY. - Red Light Green Light`,
  s16: `4pQnuV2MttI|3:33|116 feat. Lacrae & Funky - La Fiesta
J7_xjyffZpU|4:32|Abstract Rude feat. Slug & Brother Ali - The Solution
54LEywabkl4|3:16|AC/DC - Shot in the Dark
-yzrfP4FhL4|2:26|Big K.R.I.T. - Pick Up the Pace
SsThLsILjTs|2:41|Dillon Francis, BabyJake - You Do You
gfbJCzaEdps|4:16|Foo Fighters - Making a Fire
BHcA-2PWjxI|3:20|Foreign Air - Life Goes On
yC_2tlsnpMw|3:31|Future Islands - For Sure
aNGA90mUJds|3:20|Gorillaz feat. Beck - The Valley of the Pagans
Rb9JCbcnaQ0|2:19|IDK - Santa Monica Blvd
Ww9VlmXKYgs|3:55|Juvenile - Ha
kyjc9Df2yRg|2:49|Michael Brun feat. Barbatuques - Destemperado
7ADgCeYJMN4|3:38|Onyx - Slam
ytFzsNGCdes|2:40|Ozuna - El Oso Del Dinero
v41fZV2619Q|2:56|Phil Augusta Jackson - Get It
aUBDpvBIZo0|3:10|Relaye - Long Time Coming
rA1hBL_-oZc|2:44|Royal Blood - Oblivion¹
fRgkxFYB788|2:53|Run the Jewels feat. Royal Blood - The Ground Below (Royal Jewels Mix)²
tEkGB6u3sYk|3:15|Songhoy Blues - Worry
8yTtE-B7NpM|5:08|The Avalanches feat. Denzel Curry, Tricky & Sampa The Great - Take Care In Your Dreaming
2jna3dWEnzo|3:58|The Strokes - Brooklyn Bridge to Chorus
nlfj3TMuU_s|2:58|Travis Barker & Wiz Khalifa - Drums Drums Drums`,
  s17: `s_rDA89xMzo|3:16|Airways - Slow
K7fT9nRy52I|3:30|Arkells & Cold War Kids - Past Life
blInrVXurCw|3:25|Band of Horses - Lights
em9XKx4ObP8|1:22|Big Boi & Sleepy Brown ft. Killer Mike - lower case (no cap)
DZQL3EsZztw|4:14|Common ft. Black Thought & Seun Kuti - When We Move
9VYj6CFnO08|2:37|Cordae ft. Lil Wayne - Sinister
RrDFBVTIEKQ|2:19|Cozz - Higher Power
78gxz5TqVI0|4:04|Dorothy - Top of the World
FUHhgC45HcY|3:34|Dune Rats - UP
dTZK8bwrBJk|4:48|Eddie Vedder - Invincible
5Pc7TJZUx8o|3:33|James BKS ft. Q-Tip, Idris Elba & Little Simz - New Breed
W7lGlowBj54|3:19|Kavinsky ft. Cautious Clay - Renegade
W7VqRqoek7E|3:20|Kevvo - R Sport
jTVYy10-Rvs|3:04|Keys N Krates ft. Haviah Mighty - Pull Up
72jk9dWNobA|4:02|Mount Westmore - Big Subwoofer
CYZrfxA1AZw|4:46|Nana ft. Kent Jamz - Real Real
Scihe3i1vio|3:40|Rich Brian - New Tooth
lAsE7sPwP2U|3:44|Robert Finley - Make Me Feel Alright
qL9KuUiBPpg|2:57|Spoon - Feels Alright
MJEA9NLVTX4|3:22|The Record Company - How High
DGW3mqaLXIs|3:04|Tom Morello ft. Barns Courtney - Human
vzWds5gWS6c|3:45|Viagra Boys - Ain't Nice
zQK95K1Yyo8|2:57|Winston Surfshirt ft. Young Franco - Complicated`,
  s18: `ZCYANIMB2Ho|3:03|30 Seconds to Mars - Stuck¹
reZSyyC1VN0|3:20|Abhi the Nomad - Jungle
WXWFNZzjBAc|4:19|Ab-Soul - Hollandaise
ID9pAvTFAX8|2:31|Ari Lennox - GOAT
UYyeMoWwsw0|2:30|Ari Lennox - Night Drive
z87nhzCdYEU|3:46|Beck & Phoenix - Odyssey¹
GRJvcLhCHAQ|1:51|Big K.R.I.T. - So Cool
7iJPpGaKo7E|3:18|Big K.R.I.T. & Girl Talk - Fly the Coop
tiawTp5C49I|4:28|Blasterjaxx & Timmy Trumpet - Narco
vzKL1JqMa3I|3:12|The Blue Stones - Don't Miss
AQFTC6YKh-U|3:49|Channel Tres - 6am
eadlsXIVf1w|3:35|Cory Wong ft. Chromeo - J.A.M. (Just a Minute)¹
iCMmz70WYvE|2:48|The Crystal Method ft. VAAAL & Koda - Watch Me Now
KxoL9qc6BiY|2:24|Da'Mont & Cyoung - See It Through
ES9CqKPkdeU|3:31|Doechii ft. SZA - Persuasive
2TN-kDEKxF0|3:53|Eric B. & Rakim - I Ain't No Joke
c9zteYU7jSU|2:53|Genesis Owusu - Get Inspired
kcS41aanOdk|2:37|Goldlink ft. Flo Milli - Raindrops
a4YoRazp2Uo|2:53|Juice WRLD - The Light
yaWesK-nWts|5:05|KAYTRANADA ft. Anderson .Paak - GLOWED UP
I70TOsw7qDs|2:13|Lil Den - Kraken
_GC2wFTCAGY|3:30|Mac Miller - Blue World
VyXcH4AasGo|3:48|MEEKZ - Take Losses
_u-7rWKnVVo|3:31|Metallica - Lux Æterna
UKiNpmkkVq0|4:02|NLE Choppa - Champions
4bh3Wdlh95g|2:47|Oddisee - Try Again
scynOLiGEW8|2:40|Omni ! - NERD
bTa2f0213Xw|2:51|Oxlade ft. Mayorkun - Bad Boy
CirAX9ywccU|4:15|Phish - Birds of a Feather
FxTCTAnTP6Q|4:07|Phoenix ft. Ezra Koenig - Tonight
wjrqDJcYA3M|4:27|Phonte - Sweet You
lvlOBN-eQVA|2:43|Poppy - Shapes
6EWh8oZ1tHc|2:49|Preme - Pause Play
8IM684GBNnE|4:00|Pretty Sick - Human Condition
MrAFdBy-F-c|3:27|Queens of the Stone Age - Paper Machete¹
oFXqyJT934M|4:29|R-Mean ft. Method Man & Kabaka Pyramid - Circus¹
keYOX0Fp_BQ|3:22|Ravyn Lenae - Sticky
4YBKPMURW_k|2:42|redveil - Weight
kGTOwUQx5Dw|3:13|Rexx Life Raj - Kimbo Slice
21xNk2eD77o|3:34|Rosalía & Rauw Alejandro - Vampiros¹
PBzuQUdQHeg|2:31|Saba - Stop That
g8gf3E9VtEU|6:30|Smino ft. J. Cole - 90 Proof
aoAUUbqtSww|2:54|TALK - Wasteland
f26L0CWzysg|3:53|Tasha The Amazon - Forever Ting
wIE5wwvicew|4:27|Thin Lizzy - The Boys Are Back in Town
DKVB_CtU8XQ|3:50|Toots and the Maytals - Pressure Drop¹
Q6TLWqn82J4|4:22|A Tribe Called Quest - Scenario
n73Ockpb9jI|3:18|White Reaper - Pink Slip
BQ4elgTISOc|2:29|Wiz Khalifa, Big K.R.I.T. & Girl Talk - No Singles`,
  s19: `FjWbuMs28nU|3:46|2 Chainz - Threat 2 Society
JFiM1mMUUdk|1:55|Aaron May - Cream
ZTRJbVSVHjQ|2:41|Alfie Templeman ft. Nile Rodgers - Just a Dance
PTY6Kv0nPr8|6:23|Al Green - How Can You Mend a Broken Heart
E604eZ81_YQ|3:06|Ari Lennox - Pressure
uslaqYlXAbo|3:23|A Tribe Called Quest - Find a Way
TuDoSX6pXWM|5:51|Babyface ft. Ella Mai - Keeps on Fallin’
7iJPpGaKo7E|3:18|Big K.R.I.T. ft. Girl Talk - Fly the Coop
Yiwkdprm94U|4:37|Big K.R.I.T. ft. CeeLo Green & Sleepy Brown - Get Up 2 Come Down
L00vxsytKn4|4:02|Big K.R.I.T. - Rhode Clean
3xIPQMoITys|4:34|Black Pumas - Gemini Sun
iV7yWoYlDvg|4:02|Brittany Howard - What Now
WvAqy1i2hEA|3:43|Camp Lo - Luchini AKA This Is It
f6VZiC2nVXc|2:24|CARRTOONS ft. Nigel Hall - Groceries
zxQo_4ZZvxs|3:22|Charles Bradley & The Menahan Street Band - The World (Is Going Up in Flames)
KJR_298JWtE|2:56|Citizen - Hyper Trophy
j1VVY2sEdC0|3:31|Eladio Carrion ft. Bad Bunny - Coco Chanel
WQVSDCp0n3E|3:05|Eladio Carrion ft. Milo j - La Canción Feliz del Disco
sTfHzp8WP24|3:46|Feid - CHORRITO PA LAS ANIMAS
YFZAqPhuPMU|3:07|Fiddlehead - Fifteen to Infinity
OzJhlJdYvwA|2:45|Flowdan, Lil Baby, Skrillex - Pepper
bydRAkLKxgE|3:40|Free Nationals ft. Anderson .Paak & T.Nava - Gidget
1mMyUEqOB6I|4:50|Gary Clark Jr. - MAKTUB
A3ZZj5y6Qt4|3:23|IDLES ft. LCD Soundsystem - Dancer
ldNZaUBbFHg|2:28|indie tribe ft. nobigdyl., Jon Keith, Mogli the Iceburg - ACT
b0c9A74BmcU|5:31|Jay Electronica - Exhibit C
O1Qh7j1yD8Y|3:01|Jenevieve - Baby Powder
UPqDWj-RxV8|2:48|Joey Valence & Brae - HOOLIGANG
eQMaLcweWq0|2:14|Karol G - BICHOTAG
fiWLlpUYtzs|1:58|Katori Walker - Uncomfortable
0Z2h4i6N-YY|4:20|Kula Shaker - Natural Magick
F5u4tztHPb4|3:47|Little Brother - Say It Again
Ck9_Fx5DSz4|3:04|Lovejoy - Normal People Things
5cyeUdgWaFM|2:58|Makua Rothman - The One and Only
CUosSQZSw5c|2:57|Marlena Shaw - California Soul
R1yMBSEMozk|3:21|Momma - Sunday
SLSbWDVI_pw|4:16|Naughty by Nature - Feel Me Flow
f5PgWv_vi4I|3:05|Phoenix - All Eyes on Me
wjrqDJcYA3M|4:27|Phonte - Sweet You
h4Xb1d3i3z8|2:53|Play-N-Skillz ft. Gente de Zona, Dale Putiti - Somos Latinos
fT6eKp_vmTI|2:57|Priya Ragu - One Way Ticket
0JeughwzfR0|3:27|Rauw Alejandro, Lyanno & Brray - LOKERA
durC3B8-FZ8|2:45|REASON ft. Ab-Soul - Flick It Up
-k-jCsU4jPE|4:29|Roosevelt - Feels Right
QGNR-gv0sRI|5:03|Stevie Wonder - Do I Do
faK9ml3y950|3:13|Yung Gravy, bbno$, Freddie Dredd, BABY GRAVY - Nightmare on Peachtree St.
iiAwZbIqlTs|2:22|ZEV - Parachute
DUQS5Sq8NnA|4:27|ZZ Top - Just Got Paid`,
  s20: `dUJIcbmN6Uk|3:52|Ab-Soul & Zacari - Do Better
bg82FqrCjcs|2:45|Bad Bunny - Pero Ya No
wD9UdaXcV5g|3:25|Bilmuri - The End
5mF99MS2Ypo|2:58|Black Thought - State Prisoner
lXVZyRV_bOg|4:28|Blu & Exile - Dancing In the Rain
kh3fxKfz-Ek|3:00|Blvck Svm - tarragonbutter
f6VZiC2nVXc|2:24|CARRTOONS ft. Nigel Hall - Groceries
_NqjrJayW38|2:47|COIN - Take It or Leave It
KWeaHv_EdlE|2:37|Cordae ft. Lil Wayne - Back On the Road
bqps9oKETdA|2:48|De La Soul - The Magic Number
fDA-cTPv6kU|2:56|Dune Rats - Be Like You
zY9g6QJATR4|2:33|Gamalier - El Dueño de la Aldea
0raiEnH2BOk|3:37|GLU - Boogie Man
Om58xSj9bcc|2:54|JD McPherson - Sunshine Getaway
gjXTjR9_Omc|3:48|Kal Banx, Smino & Buddy - HOP OUT CHO FEELINS
Z-48u_uWMHY|6:55|Kendrick Lamar - Alright
Ek7UvQPCQnE|4:36|Kendrick Lamar - reincarnated
tL2UhSbd6jc|1:47|Kenny Beats - Hold My Head
FJOGT1axUV4|3:27|Leon Bridges - Bad Bad News
EK5NNr-G1Zw|2:35|Liza - Give In
Gl83mI69nX4|4:45|Lupe Fiasco - Kick, Push
OEqxItw0j0c|1:20|Malik B. & Mr. Green - Dolla Bill
aD9KtVc6svw|2:42|Marvin Gaye - Come Get to This
WoFt3_m76eg|6:31|Maze ft. Frankie Beverly - We Are One
K1hLoT_0czA|2:08|Oh He Dead - Is It My Love
WqljXK1Sm2Y|2:33|Pa Salieu - Allergy
_nXyJjZCYXo|3:08|PawPaw Rod - Cherry Tree
_diWNh8reGY|4:04|RÜFÜS DU SOL - Levitating
VEro4qn5RcE|3:45|Scowl - Fantasy
k05k4C1krVQ|3:12|SiR & Anderson .Paak - POETRY IN MOTION
JQVE3E_HIwQ|2:29|Smino - mister misfit but aint missed a fit in months
Bq8tAdgP2HU|2:55|SnakeHips & EARTHGANG - Glimmer
wSU6y7VXOXo|2:36|Spiritual Cramp - Talkin' On The Internet
5G6XMDvpidk|3:00|The Dip - Slow Sipper
w28W4Nh9tJM|3:14|The Isley Brothers - Work To Do
EGNLkCZN1jA|4:01|The Teskey Brothers - Oceans of Emotions
swDGbfVmWQw|4:23|Trombone Shorty - Shortyville
v0E0eQ_hH7k|2:19|Vince Staples - ARE YOU WITH THAT?
jv4jMhZAQ84|1:26|Wale ft. T-Minus - Mission Statement
A1-VBOsArt4|3:09|Wilderwater & Zach Berkman - Keys to the Kingdom`,
  s21: `G8OCGoDmnAI|3:50|Aaron Frazer - Bad News
6MdYYOtgwM8|3:03|Aaron Frazer - If I Got It (Your Love Brought It)
i2qWV1agXPs|2:17|Angelo Mota - all good
PGJ43zaam_0|2:53|Bad Bunny - BOOKER T
VCIUxZa3Q8o|2:40|Becky G, YEONJUN & Myke Towers - Make It Count
F1_aOX0acbY|2:30|Beele, Westcol & Ovy On the Drums - La Plena - W Sound 05
YVRLIh5xPeA|3:32|Been Stellar - Always On My Mind
7BGJiLM082Y|3:14|Benni Ola feat. Barny Fletcher - 360
U8QhB8_0t2g|2:46|Benson Boone - Mystical Magical
7kyHvPNbugk|2:54|BigXthaPlug feat. Bailey Zimmerman - All the Way
hYcuYTYjrxo|2:34|Blvck Svm - hyogo
6nNlS6fCeck|3:34|Bomba Estéreo & Carlos Vives - La Samaria
TsrKloxhfaw|4:02|Buju Banton - Champion
DHUZjJAx8_U|2:53|Dave East - Handsome
lglHz31PgC8|3:41|Dear Silas - Baptized In Collard Greens
VqDyTvMwpFg|4:18|De La Soul feat. Q-Tip & Yummy Bingham - Day in the Sun (Gettin' Wit U)
gPp2KBV9zXk|3:39|Dojo Cuts - Rome
ETxuFyAL1RU|2:27|Dominic Fike & Kenny Beats - Phone Numbers
84hCFW7od-M|2:51|Driveways - Lights on Long Island
JOkxt4Hf8bw|4:19|Durand Jones & The Indications - Morning in America
O_Nrb2B8bDM|3:06|Earl Hondo & Frsh Waters - back outside
hnB5F_06QSo|3:19|Eladio Carrion - Ohtani
PLPFlZt4jRI|3:58|Elevator Jay - Ain't Nothin' Finer
DT0RBSpDiKo|3:46|Geese - 100 Horses
AQqL3ViB5nI|3:20|Hajaj - High No More
WASUYeMWln8|2:51|Jean Dawson - White Lighter
EQ8SJU_O-DQ|3:40|Jesse Roper - Does Anybody Know
60XI2nji_y8|4:08|Malted Milk - To Build Something
IOBKUFdBemI|3:16|Marcus King - Honky Tonk Hell
JzTPr1ACZJw|3:39|Mobb Deep feat. Raekwon & Ghostface Killah - Clear Black Nights
jg4mZak7wzQ|2:13|Myke Towers & benny blanco - DEGENERE
bz6FEuN9qHM|2:39|Nas & DJ Premier - My Life Is Real
nuXEyRWhBGI|3:40|Ottis Kane - Morning Sun
DYjhEJC3F70|4:05|OutKast - Wheelz of Steel
M34OelgSlKI|3:36|Rakim - When I B on tha Mic
NC4wwAtyBA8|4:49|Rauw Alejandro - Tú Con Él
U_vBDWZUUHc|4:21|Rocket - Take Your Aim
VOo88GrP8cg|2:49|Russ - Too Much
Y53bJDEHSWM|4:04|Sharon Jones & The Dap-Kings - How Long Do I Have to Wait for You?
5pypwByp3D0|4:17|Soulwax - The False Economy
WuEJfwhHiC8|3:03|Teddy Swims - Apple Juice
lW3B6ZiCFRw|3:06|The Afghan Whigs - House of I
Vu9qK_M2QSY|3:50|The Next Movement - In the Air
NeCqhZ36ueQ|3:13|The Scratch - Pull Like a Dog
lBFZNVxG86o|4:08|The Tesky Brothers - Pain and Misery
OoXK9LHnhxI|4:37|Tommy Olivencia y su Orquesta & Chamaco Ramirez - Planté Bandera
mYsnLD9lNjw|2:19|Will Hill - En Vogue`
};
const ABOUT = {"s01": {"y": "February 28, 2006", "p": "PlayStation 2, PSP", "c": ["David Ortiz"], "n": ["Sony's San Diego Studio takes over from 989 Sports", "Road to the Show career mode debuts"], "m": ""}, "s02": {"y": "February 27, 2007", "p": "PlayStation 2, PlayStation 3, PSP", "c": ["David Wright"], "n": ["First on PS3"], "m": ""}, "s03": {"y": "March 4, 2008", "p": "PlayStation 2, PlayStation 3, PSP", "c": ["Ryan Howard"], "n": [], "m": ""}, "s04": {"y": "March 3, 2009", "p": "PlayStation 2, PlayStation 3, PSP", "c": ["Dustin Pedroia"], "n": [], "m": ""}, "s05": {"y": "March 2, 2010", "p": "PlayStation 2, PlayStation 3, PSP", "c": ["Joe Mauer"], "n": ["Play as a catcher in Road to the Show"], "m": ""}, "s06": {"y": "March 8, 2011", "p": "PlayStation 2, PlayStation 3, PSP", "c": [], "n": ["Analog pitching and hitting controls", "PlayStation Move support"], "m": ""}, "s07": {"y": "March 6, 2012", "p": "PlayStation 3, PS Vita", "c": ["Adrián González"], "n": ["First on PS Vita, with cross-save to PS3", "Diamond Dynasty card mode debuts"], "m": ""}, "s08": {"y": "March 5, 2013", "p": "PlayStation 3, PS Vita", "c": ["Andrew McCutchen"], "n": ["Beginner Mode"], "m": ""}, "s09": {"y": "April 1, 2014", "p": "PlayStation 3, PS Vita, PlayStation 4", "c": ["Miguel Cabrera"], "n": ["First on PS4 (May 6, 2014)", "Season saves carry over to next year"], "m": ""}, "s10": {"y": "March 31, 2015", "p": "PlayStation 3, PS Vita, PlayStation 4", "c": ["Yasiel Puig"], "n": ["Directional hitting", "Licensed equipment"], "m": ""}, "s11": {"y": "March 29, 2016", "p": "PlayStation 3, PlayStation 4", "c": ["Josh Donaldson"], "n": ["Conquest mode in Diamond Dynasty", "Battle Royale draft mode"], "m": ""}, "s12": {"y": "March 28, 2017", "p": "PlayStation 4", "c": ["Ken Griffey Jr."], "n": ["Retro Mode", "Living franchise legends"], "m": ""}, "s13": {"y": "March 27, 2018", "p": "PlayStation 4", "c": ["Aaron Judge"], "n": ["Road to the Show archetypes"], "m": ""}, "s14": {"y": "March 26, 2019", "p": "PlayStation 4", "c": ["Bryce Harper"], "n": ["March to October mode", "Moments mode"], "m": ""}, "s15": {"y": "March 17, 2020", "p": "PlayStation 4", "c": ["Javier Báez"], "n": ["Custom leagues for any number of teams"], "m": ""}, "s16": {"y": "April 20, 2021", "p": "PlayStation 4, PlayStation 5, Xbox One, Xbox Series X|S", "c": ["Fernando Tatís Jr."], "n": ["First on Xbox", "Stadium Creator on PS5 and Xbox Series X|S"], "m": ""}, "s17": {"y": "April 5, 2022", "p": "PlayStation 4, PlayStation 5, Xbox One, Xbox Series X|S, Nintendo Switch", "c": ["Shohei Ohtani"], "n": ["First on Nintendo Switch", "Co-op online play"], "m": ""}, "s18": {"y": "March 28, 2023", "p": "PlayStation 4, PlayStation 5, Xbox One, Xbox Series X|S, Nintendo Switch", "c": ["Jazz Chisholm Jr."], "n": ["Storylines: The Negro Leagues"], "m": ""}, "s19": {"y": "March 19, 2024", "p": "PlayStation 4, PlayStation 5, Xbox One, Xbox Series X|S, Nintendo Switch", "c": ["Vladimir Guerrero Jr."], "n": ["Women in Road to the Show, starting with Toni Stone"], "m": ""}, "s20": {"y": "March 18, 2025", "p": "PlayStation 5, Xbox Series X|S, Nintendo Switch", "c": ["Paul Skenes", "Elly De La Cruz", "Gunnar Henderson"], "n": ["Road to the Show starts in high school"], "m": ""}, "s21": {"y": "March 17, 2026", "p": "PlayStation 5, Xbox Series X|S, Nintendo Switch", "c": ["Aaron Judge"], "n": [], "m": ""}};
