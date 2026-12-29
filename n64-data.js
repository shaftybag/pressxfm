/* N64 station song lists. One YouTube video per song: videoId|length|Artist - Song.
   No official uploads exist for this game, so these are fan uploads (owner-approved exception). */
const PRESET_VIDS = {
  sb01: `fcaHPSqi5zk|4:43|Kenta Nagata - Vacant Lives
BbAeaBCZPHo|1:54|Kenta Nagata - Work Your Body
uoxpDaMIZSM|3:22|Kenta Nagata - Dance!
PcS9CHt-Bm8|4:56|Kenta Nagata - This Is a Test
fA5vqdnKSig|4:22|Kenta Nagata - Golden Forest
Tlrj073x5D4|4:18|Kenta Nagata - Grasp Power!
KQSoqm8QiQo|2:47|Kenta Nagata - Blue Flame
R8s4yWaNQck|3:45|Kenta Nagata - Call Me
VrqbeEWFn54|1:56|Kenta Nagata - Half Pipe
3brHiYBxHa4|1:37|Kenta Nagata - db
O9ZVwX9ccEY|2:12|Kenta Nagata - Lost
3HhdsDOTzwI|2:07|Kenta Nagata - Give It to Me
wdxFwjwupi4|4:30|Kenta Nagata - Review
l5wZnoqBTpM|1:15|Kenta Nagata - Winner
oMVNL9DBC_g|3:50|Kenta Nagata - Vacant Lives 1080° (Remix)
2LGi0WuH90Y|2:17|Kenta Nagata - White Out`,
  cr03: `iGD3fWW5ooM|1:43|Cruis'n Exotica - Main Theme
0OYo5inNyGU|2:39|Cruis'n Exotica - Get Funky
u-ce0ctHcTY|2:14|Cruis'n Exotica - Mad World
YzP1fVkHt8U|2:32|Cruis'n Exotica - Funky Sea
C5zwl1GBanQ|2:21|Cruis'n Exotica - Rio Rider
tGimc92vn78|2:06|Cruis'n Exotica - Speed Loop
oPU4bxXaiN4|2:06|Cruis'n Exotica - Silk Piston
ZzY6VluoKU8|2:25|Cruis'n Exotica - Booty Shaker
4buCl7vqcGI|2:19|Cruis'n Exotica - Fierce Rave
5Ytf9tgFt84|2:04|Cruis'n Exotica - Caribbean
pDNehOn5xEI|2:07|Cruis'n Exotica - Exotica
1M7_c8rmBiw|2:34|Cruis'n Exotica - Atlantis
Gm3-PNMbdMk|2:01|Cruis'n Exotica - Tibet
-imkqUheTnk|0:47|Cruis'n Exotica - Results Screen`,
  cr01: `GA43aLcahvo|3:10|Cruis'n USA - Main Theme
7E7Pq0ybqO4|3:50|Cruis'n USA - House Special
tBGfXHaNeTc|3:22|Cruis'n USA - Tubular Surf
6YS6DJZgoNQ|3:23|Cruis'n USA - Roadkill Jam
_bupsb3ODIQ|3:12|Cruis'n USA - Hot Times
dcZ29wXLgEk|3:09|Cruis'n USA - Deadwood Ride
T7NHI7gBJUk|3:28|Cruis'n USA - Redline Shuffle
KCDhfq11ju0|3:07|Cruis'n USA - Track Theme
xk21vktGNHg|3:07|Cruis'n USA - After the Race
fbkpZDEl5WU|3:12|Cruis'n USA - Attract Mode`,
  cr02: `dU1D73q0PLw|2:11|Cruis'n World - Title Theme
i4XUlPYeldU|3:51|Cruis'n World - Cruis'n Shuffle
tKbuV69ZGTY|6:04|Cruis'n World - Euro House
TzI7knOoYYI|3:35|Cruis'n World - Asia Minor
EJCCTXPIaRM|3:34|Cruis'n World - Islander
6Zw-7oR0BHg|4:13|Cruis'n World - Grunge Factor
kgUDmUEsj20|2:03|Cruis'n World - Jungle Bump
CzseeFgG91c|1:33|Cruis'n World - Good Times
-fIirbTp-yw|2:01|Cruis'n World - Result Screen`,
  dk01: `vkhU0wV2XNk|1:09|David Wise - Title Theme
u6WekNPhu8Q|2:27|David Wise - Ancient Lake
gnjzyH5qZSU|2:48|David Wise - Fossil Canyon
oAn7AYXoRmU|2:23|David Wise - Jungle Falls
mm8Lxt0gyUU|3:13|David Wise - Hot Top Volcano
DKVRmlbRvss|3:34|David Wise - Whale Bay
8O0Coa_V15s|3:04|David Wise - Crescent Island
JeMyiHfz-xM|2:35|David Wise - Pirate Lagoon
06XY9B-Y94I|2:58|David Wise - Treasure Caves
hKQBlGo4F5E|3:20|David Wise - Everfrost Peak
m6d6yeuRx6s|2:52|David Wise - Walrus Cove
DJHjQv0hc9k|3:39|David Wise - Snowball Valley
7siNuZ_Cnzo|3:30|David Wise - Frosty Village
8IVb4AGE-M8|3:14|David Wise - Boulder Canyon
rGRmQEDLU6A|2:43|David Wise - Greenwood Village
7uvftYiJyAc|2:58|David Wise - Windmill Plains
NtDwbgPNAX8|1:27|David Wise - Haunted Woods
lc-AZL5T1vQ|1:53|David Wise - Spacedust Alley
Q8DGFuM9Z3A|2:22|David Wise - Darkmoon Caverns
17E2PiMw1Bw|2:39|David Wise - Spaceport Alpha
iFgbvWhgsS8|3:30|David Wise - Star City
qjSzq1fRwJk|2:34|David Wise - Wizpig Challenge`,
  d601: `npuuTBlEb1U|3:58|Grant Kirkhope - DK Rap
KZTmowJluXM|3:54|Grant Kirkhope - DK Isles
2_Jl3F2e4B0|4:21|Grant Kirkhope - Jungle Japes
gyp-AELnlzU|4:56|Grant Kirkhope - Angry Aztec
B3vBKW7nybU|4:28|Grant Kirkhope - Frantic Factory
YyThS40wOYA|5:57|Grant Kirkhope - Gloomy Galleon
4xlr9ko7B3s|5:35|Grant Kirkhope - Fungi Forest
T5d1WR70f34|4:24|Grant Kirkhope - Crystal Caves
BH7QwvrGAhQ|6:32|Grant Kirkhope - Creepy Castle
kTGvJ8GFzVM|5:07|Grant Kirkhope - Hideout Helm
WhfEyGU0HcA|6:47|Grant Kirkhope - King K. Rool
p0uz7g3ymmY|2:01|Grant Kirkhope - Cranky's Lab
1QYqk48sD8E|1:54|Grant Kirkhope - Funky's Store
F66VpejBS-I|2:21|Grant Kirkhope - Candy's Music Shop
FztV1YVe7l0|3:01|Grant Kirkhope - Snide's HQ
eiZc6VLC5FI|2:50|Grant Kirkhope - Troff 'n' Scoff`,
  ge01: `F7dXoNUPE74|2:36|GoldenEye 007 - Dam
_oMCy3IZAQE|2:14|GoldenEye 007 - Facility
TlY-C8ssPt8|2:44|GoldenEye 007 - Runway
U-dS5u37ofU|3:36|GoldenEye 007 - Surface
0P6ORMCpZDU|2:42|GoldenEye 007 - Bunker
ci2n2H_UMv4|2:25|GoldenEye 007 - Silo
aGH4gTnTsNQ|2:16|GoldenEye 007 - Frigate
8AKKG5MriCU|2:18|GoldenEye 007 - Statue
N04B2fTj7FA|2:17|GoldenEye 007 - Archives
75cXMLsuO8A|2:59|GoldenEye 007 - Streets
b0PZqy4ewk8|2:22|GoldenEye 007 - Depot
9P_gbZOcjj8|2:48|GoldenEye 007 - Train
Hi5AyJGBVYw|2:27|GoldenEye 007 - Control Center
vUO33-nrRhE|3:18|GoldenEye 007 - Caverns
x6hsdWGF0no|2:14|GoldenEye 007 - Cradle
bCgLK2KxI9I|2:53|GoldenEye 007 - Aztec
8rwJejNZeTQ|2:55|GoldenEye 007 - Egyptian
0iYxNxGa-pk|2:11|GoldenEye 007 - Credits`,
  mk01: `fVixUpu8V3U|1:00|Kenta Nagata - Title Screen
BvfwblyUX_w|1:05|Kenta Nagata - Select Screen
kAEbY1t7qnA|2:49|Kenta Nagata - Raceways & Wario Stadium
WGFAPl2uu28|2:07|Kenta Nagata - Koopa Troopa Beach
KE5v8hAlfO0|2:06|Kenta Nagata - Moo Moo Farm & Yoshi Valley
d89TbeknMjQ|3:12|Kenta Nagata - Choco Mountain
7gwdPCs9Q8w|3:00|Kenta Nagata - Toad's Turnpike
fW-hUbIQbo0|2:23|Kenta Nagata - Frappe Snowland & Sherbet Land
4CaB1p2ofeQ|2:51|Kenta Nagata - Bowser's Castle
xXc94g3Z2g8|1:51|Kenta Nagata - Banshee Boardwalk
BukCo9ebcSc|5:03|Kenta Nagata - Rainbow Road
PT0cc8Mj6L4|1:27|Kenta Nagata - DK's Jungle Parkway
KHKzR32XTx0|2:38|Kenta Nagata - Kalimari Desert
Ts_qMR-igOg|3:09|Kenta Nagata - Battle Arenas
JKmh_6lU0bw|1:13|Kenta Nagata - VS & Battle Results
TjrMW3F7lTY|1:19|Kenta Nagata - Award Ceremony
0f8ckObOZCY|2:47|Kenta Nagata - Staff Roll`,
  mp01: `DjqVUsqktrg|0:36|Mario Party - Theme
qjOh185dknQ|1:32|Mario Party - Playing the Game
kGKNcfFenT0|1:52|Mario Party - DK's Jungle Adventure
khbyLQO5M3Y|1:36|Mario Party - Peach's Birthday Cake
0QIOGFmCaLA|2:19|Mario Party - Yoshi's Tropical Island
EUgyr9YsDK4|1:48|Mario Party - Wario's Battle Canyon
8knXF6b9oes|1:26|Mario Party - Luigi's Engine Room
ooWrAWIbbIU|1:41|Mario Party - Mario's Rainbow Castle
2euhBccW4Ck|1:52|Mario Party - Bowser's Magma Mountain
MfVpTLF3PCA|2:16|Mario Party - Eternal Star
PV0b-cqcoYk|1:29|Mario Party - Mini-Game Stadium
BuTETRD2bRg|0:36|Mario Party - Mushroom Bank
4w2eE-lMYGE|1:38|Mario Party - Let's Go Lightly
i0LRFBkktdA|1:04|Mario Party - Faster Than All
8jxOGWugsks|1:05|Mario Party - Ending`,
  mp02: `0-OFVUKwLYQ|3:57|Mario Party 2 - Story Intro
gg3xJSiNFMY|0:44|Mario Party 2 - Let's Have Some Fun
CNgH3LxtKW8|2:37|Mario Party 2 - Pirate Land
l9cfpn81pyA|2:32|Mario Party 2 - Western Land
gyuzAHoRxFc|2:18|Mario Party 2 - Space Land
xfeWimMtDHM|2:42|Mario Party 2 - Mystery Land
fRZq6lX1Exk|1:53|Mario Party 2 - Horror Land
XKH3vyeOopM|2:13|Mario Party 2 - Bowser Land
UX8r-bkoYso|1:05|Mario Party 2 - Going Somewhere
g3oNkz3Ifx4|1:23|Mario Party 2 - This Way That
7XzwZokGwmg|1:30|Mario Party 2 - Ending`,
  mp03: `ahkW83k0RFU|2:25|Mario Party 3 - Intro and Title
5DbFwtbFtYM|1:40|Mario Party 3 - Chilly Waters
EdkonPnwOgc|2:00|Mario Party 3 - Deep Bloober Sea
OZzW68BrBkU|2:06|Mario Party 3 - Spiny Desert
niO-mGC_S0M|2:44|Mario Party 3 - Woody Woods
qTlwMmz8BBE|2:09|Mario Party 3 - Creepy Cavern
_cRyYCcpa0U|2:03|Mario Party 3 - Waluigi's Island
8tnG7FML1tc|1:52|Mario Party 3 - The Winner Is... Me (Backtrack)
lF8Jbd33FFY|1:03|Mario Party 3 - Game Guy Mini-Game
PUCW20wSPHE|2:15|Mario Party 3 - Ending`,
  mt01: `JovYzCAVUys|4:28|Motoi Sakuraba - Menu Theme
L2drtjwPXgo|1:54|Motoi Sakuraba - Status
FRa9cNjh4Ao|3:38|Motoi Sakuraba - Exhibition
Z6oP_hAbYA8|3:22|Motoi Sakuraba - Tournament
ql6bqF2JRXs|4:05|Motoi Sakuraba - Tournament Round 1
vXtfzmcOjZ4|4:30|Motoi Sakuraba - Tournament Round 2
v9IpIapeffE|3:56|Motoi Sakuraba - Game Point - Break Point
I-ueuA64chU|2:07|Motoi Sakuraba - Set Point - Match Point
PzThedWigPc|3:23|Motoi Sakuraba - Tie Break
FhhknfVzMzw|1:23|Motoi Sakuraba - Tournament Result
iA9lk0wuXrQ|3:18|Motoi Sakuraba - Special Game
eYrPu4mPNNs|3:04|Motoi Sakuraba - Ring Shot
jEm-bojcJfs|2:30|Motoi Sakuraba - Mario Brothers Court
v3eueI9Y-PE|2:49|Motoi Sakuraba - Baby Mario & Yoshi Court
zszLbB4HY_E|1:59|Motoi Sakuraba - Wario & Waluigi Court
c2WkCXivyj0|1:24|Motoi Sakuraba - Donkey Kong Court
2tRHhjGBe_Q|1:51|Motoi Sakuraba - Piranha Challenge
-ihWFaw2ASk|3:16|Motoi Sakuraba - Koopa Stage
hM56z3F4rKw|5:48|Motoi Sakuraba - Ending`,
  pd01: `h-cZWItNDw8|2:03|Perfect Dark - Main Theme
6kLZP5LpAf8|5:01|Perfect Dark - Carrington Institute
ZLDJhm4Arzk|5:12|Perfect Dark - dataDyne Central: Defection
wY_cClj8j0k|2:32|Perfect Dark - dataDyne Research: Investigation
8HQ8iDsyMG4|3:25|Perfect Dark - dataDyne Central: Extraction
JXGfzSbbogk|4:00|Perfect Dark - Carrington Villa: Hostage One
UV3RC2sDwQs|4:03|Perfect Dark - Chicago: Stealth
cRjNYKM_LOE|4:34|Perfect Dark - G5 Building: Reconnaissance
xKF1__kloY8|3:23|Perfect Dark - Area 51: Infiltration
2MeEnAYYqy0|4:39|Perfect Dark - Area 51: Rescue
CWwSI5XvHpg|3:59|Perfect Dark - Area 51: Escape
rytMNhrY3xo|4:38|Perfect Dark - Air Base: Espionage
Wfd50DzRcF0|6:14|Perfect Dark - Air Force One: Antiterrorism
ggfrFVKK1lw|3:33|Perfect Dark - Crash Site: Confrontation
xsB_2TgYSOE|4:06|Perfect Dark - Pelagic II: Exploration
EY5z3sMpqdg|7:17|Perfect Dark - Deep Sea: Nullify Threat
6d2RDid7BKQ|2:51|Perfect Dark - Carrington Institute: Defense
SZlyR4NaZqU|4:42|Perfect Dark - Skedar Ruins: Battle Shrine
PJXrHu5O-08|1:14|Perfect Dark - Combat Simulator`,
  sm01: `k_pd3LuP-NA|3:30|Koji Kondo - Title Theme
yc2MqXURmU0|0:45|Koji Kondo - File Select
HIA-F4FVTt4|2:34|Koji Kondo - Inside the Castle Walls
2TcTc4YmS9c|2:43|Koji Kondo - Bob-omb Battlefield
xcOF86ygtIU|2:48|Koji Kondo - Slider
QhO9ve9RBNU|3:06|Koji Kondo - Dire, Dire Docks
emeB83Q6P1I|3:14|Koji Kondo - Lethal Lava Land
6iZ_buAz55g|3:32|Koji Kondo - Snow Mountain
H2nQyWJriqE|3:05|Koji Kondo - Haunted House
Pzrfp297i_Y|1:00|Koji Kondo - Merry-Go-Round
o-FKcDO6gbM|5:16|Koji Kondo - Cave Dungeon
3hrmwFaHTaY|2:40|Koji Kondo - Koopa's Road
q2X1DYVSfRI|2:28|Koji Kondo - Koopa's Theme
SCrCmlrmHqg|2:57|Koji Kondo - Ultimate Koopa
gwUGwL8jfJE|1:13|Koji Kondo - Powerful Mario
X2mrmCvZMeg|1:07|Koji Kondo - Metallic Mario
pdFIERTa6ss|2:41|Koji Kondo - Piranha Plant's Lullaby
lSaECTvTslI|2:06|Koji Kondo - Course Clear
5r5IPvrxMGs|1:17|Koji Kondo - Ending Theme
wxASFSD0TXc|4:36|Koji Kondo - Staff Roll`,
  wr01: `rz9eYvuZOYg|1:55|Kazumi Totaka - Main Title
Rk6xc9nwaFg|1:51|Kazumi Totaka - Config
XiTnQQ2ExsI|1:19|Kazumi Totaka - Sunny Beach
Abs3iqVaedk|1:17|Kazumi Totaka - Sunset Bay
Hn4f8h12jmA|1:40|Kazumi Totaka - Drake Lake
ypVCh-_9-uE|1:50|Kazumi Totaka - Marine Fortress
WAWwr3ls5DA|1:23|Kazumi Totaka - Port Blue
HwjqDDE8xqQ|1:36|Kazumi Totaka - Twilight City
GzY6cvyvz-0|1:56|Kazumi Totaka - Glacier Coast (Cool Wave)
eYuXRsJVoJk|1:17|Kazumi Totaka - Southern Island
S3qbEGVIthI|1:52|Kazumi Totaka - Dolphin Park
hyqbCDSB26U|1:26|Kazumi Totaka - Milky Lake
9bKe0Rzasow|1:10|Kazumi Totaka - Port Pirates
7lEG-c6lv0k|1:23|Kazumi Totaka - Castle City
31wWeLmJFXc|0:41|Kazumi Totaka - Machine Select
Da7256QXC-8|1:04|Kazumi Totaka - Ending`,
  zo01: `F02PsjYUcsk|1:19|Koji Kondo - Title Theme
aQ6Fq-LfDZQ|1:53|Koji Kondo - Kokiri Forest
s3YA4-mDkPk|5:17|Koji Kondo - Hyrule Field
_svz2j0aJLo|1:17|Koji Kondo - Lost Woods
EPhfbtjqWM8|1:42|Koji Kondo - Zelda's Lullaby
ab5henUp2Ec|3:21|Koji Kondo - Kakariko Village
0hEYvdMoF2g|2:56|Koji Kondo - Gerudo Valley
0BDad24djOY|2:06|Koji Kondo - Lon Lon Ranch
Maw3A8zUJyM|1:29|Koji Kondo - Zora's Domain
UP61I8hY9NI|2:06|Koji Kondo - Goron City
n66LMxSH3ZM|2:39|Koji Kondo - Temple of Time
N3OZoErzJg0|1:39|Koji Kondo - Windmill Hut
PrUClx4a7Y0|1:43|Koji Kondo - Market
gNX2iHlGuQg|5:35|Koji Kondo - Great Fairy's Fountain
BOzKT8POnso|1:26|Koji Kondo - Inside the Deku Tree
Elzk-awn3QQ|3:22|Koji Kondo - Dodongo's Cavern
c_G7Haf1aOI|3:45|Koji Kondo - Forest Temple
rJZZnoi0GVk|3:31|Koji Kondo - Fire Temple
wzf3Z8ijLpc|5:23|Koji Kondo - Water Temple
B4JTOabD4jA|3:05|Koji Kondo - Shadow Temple
-3YdjIom9r4|4:53|Koji Kondo - Spirit Temple
KInZMgeD1ec|1:23|Koji Kondo - Ice Cavern
vlTD2N1NJno|3:16|Koji Kondo - Hyrule Castle Courtyard
UopEw5TNOSQ|2:13|Koji Kondo - Shop
enqMiaVLJKg|2:43|Koji Kondo - Boss Battle
4gTZ4eBNy9k|1:03|Koji Kondo - Sheik's Theme
wddkoGDZCoU|2:25|Koji Kondo - Ganondorf Battle
L4RnfipMibA|3:29|Koji Kondo - Inside Ganon's Castle`
};
const ABOUT = {"cr01": {"y": "1994 (arcade), December 1996 (N64)", "p": "Arcade, Nintendo 64", "c": [], "n": ["Coast-to-coast race from San Francisco to Washington, D.C.", "Midway arcade racer", "N64 launch-era port"], "m": null}, "cr02": {"y": "1996 (arcade), September 1998 (N64)", "p": "Arcade, Nintendo 64", "c": [], "n": ["Races across 14 countries", "Stunts added mid-race", "Championship mode on N64"], "m": null}, "cr03": {"y": "1999 (arcade), October 2000 (N64)", "p": "Arcade, Nintendo 64, Game Boy Color", "c": [], "n": ["Exotic locales including Tibet, Atlantis and Mars", "Last game in the original Cruis'n trilogy", "Kid-sized and novelty cars"], "m": null}, "wr01": {"y": "September 27, 1996 (Japan), November 1996 (US)", "p": "Nintendo 64", "c": [], "n": ["Realistic water physics", "Score by Kazumi Totaka", "Stunt mode"], "m": null}, "sm01": {"y": "June 23, 1996 (Japan), September 29, 1996 (US)", "p": "Nintendo 64", "c": [], "n": ["Mario's first 3D adventure", "120 Power Stars in Princess Peach's Castle", "N64 launch title"], "m": null}, "mk01": {"y": "December 14, 1996 (Japan), February 10, 1997 (US)", "p": "Nintendo 64", "c": [], "n": ["Four-player split screen", "First Mario Kart with 3D tracks", "Spiny Shell debut"], "m": null}, "ge01": {"y": "August 25, 1997", "p": "Nintendo 64", "c": [], "n": ["Rare's James Bond shooter", "Legendary four-player split-screen multiplayer", "Based on the 1995 film"], "m": null}, "zo01": {"y": "November 21, 1998 (Japan), November 23, 1998 (US)", "p": "Nintendo 64", "c": [], "n": ["Link's first 3D adventure", "Z-targeting combat", "Ocarina songs play a key role"], "m": null}, "dk01": {"y": "November 21, 1997 (Japan), November 24, 1997 (US)", "p": "Nintendo 64", "c": [], "n": ["Race karts, hovercraft and planes", "Adventure mode on Timber's Island", "Score by David Wise"], "m": null}, "d601": {"y": "November 22, 1999 (US)", "p": "Nintendo 64", "c": [], "n": ["Five playable Kongs", "Came bundled with the Expansion Pak", "Famous DK Rap intro"], "m": null}, "pd01": {"y": "May 22, 2000", "p": "Nintendo 64", "c": [], "n": ["Rare's spiritual successor to GoldenEye", "Joanna Dark vs. dataDyne", "Combat Simulator with bots"], "m": null}, "mt01": {"y": "July 21, 2000 (Japan), August 28, 2000 (US)", "p": "Nintendo 64", "c": [], "n": ["Waluigi's debut", "Developed by Camelot", "Ring Shot and Piranha Challenge modes"], "m": null}, "sb01": {"y": "February 28, 1998 (Japan), April 1, 1998 (US)", "p": "Nintendo 64", "c": [], "n": ["Real snowboard brands like Lamar and Tahoe", "Trick Attack and Half Pipe modes", "Music by Kenta Nagata"], "m": null}, "mp01": {"y": "December 18, 1998 (Japan), February 8, 1999 (US)", "p": "Nintendo 64", "c": [], "n": ["The first Mario Party", "Eight boards including Eternal Star", "Developed by Hudson Soft"], "m": null}, "mp02": {"y": "December 17, 1999 (Japan), January 24, 2000 (US)", "p": "Nintendo 64", "c": [], "n": ["Themed lands with costumes for each board", "Items introduced", "Mini-Game Coaster mode"], "m": null}, "mp03": {"y": "December 7, 2000 (Japan), May 7, 2001 (US)", "p": "Nintendo 64", "c": [], "n": ["Daisy and Waluigi join", "Duel boards", "Last Mario Party on N64"], "m": null}};
