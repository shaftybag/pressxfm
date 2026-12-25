/* Burnout station song lists. One YouTube video per song: videoId|length|Artist - Song.
   Only songs with an official YouTube upload are included. */
const PRESET_VIDS = {
  bo01: `g1hd4AA-puM|3:25|No Motiv - Independence Day
Y1q-duSxmyY|4:06|Amber Pacific - Always You (Good Times)
1XINgiwPTC0|3:16|The Ordinary Boys - Over the Counter Culture
HChT8GCKLlc|3:01|Funeral for a Friend - Rookie of the Year
45TEYZp213E|3:32|Chronic Future - Time and Time Again
haW_ruZ_Be8|3:45|Franz Ferdinand - This Fire
RFGo5cqcxP4|2:15|The Von Bondies - C'mon C'mon
bm51ihfi1p4|2:32|Ramones - I Wanna Be Sedated
IjxhKPFz38c|3:45|Autopilot Off - Make a Sound
zB6X1h6eGTc|4:23|Ash - Orpheus
SucBpQiwYZU|3:39|Yellowcard - Breathing
CUNV-RURq6I|2:48|Pennywise - Rise Up
w1knIxreHqY|2:22|Fall Out Boy - Reinventing the Wheel to Run Myself Over
7jJjjXajr3E|2:26|The F-Ups - Lazy Generation
_nGbct3-8bA|3:33|The Lot Six - Autobrats
zgYTWDsn2PM|2:59|Sahara Hotnights - Hot Night Crash
Arzy3Cr8ttA|3:23|Eighteen Visions - I Let Go
fOisvyGEpJw|3:32|Donots - Saccharine Smile
pHfJr9cdEL8|4:25|From First to Last - Populace in Two
_l3hOofojFw|3:41|Sugarcult - Memory
sZUQ7bhp8Yk|3:16|Finger Eleven - Stay in Shadow
30YyK_0GV7Y|3:31|New Found Glory - At Least I'm Known for Something
dhZTNgAs4Fc|3:26|My Chemical Romance - I'm Not Okay (I Promise)
OBdFWcRvDk0|3:56|Go Betty Go - C'mon
-PCT6rvNrX4|3:16|Moments in Grace - Broken Promises
KPcY55fRJYs|3:54|Midtown - Give It Up
zHGonyM6vGs|3:09|1208 - Fall Apart
YDodJuuSrr4|3:26|Motion City Soundtrack - My Favorite Accident
ZJwy9jTiyu4|3:44|Rise Against - Paper Wings
SvY_gP5Zvgo|2:02|The Bouncing Souls - Sing Along Forever
tkNYkeMufkE|3:21|The Matches - Audio Blood
H3c6GCCnPzg|3:12|Silent Drive - 4/16
h7hkGyw9AlM|2:57|The Explosion - Here I Am
KkN7vbNZkRA|2:24|The D4 - Come On!
VPgtYdsjYB0|3:39|The Mooney Suzuki - Shake That Bush Again
WGVov7D5Lvo|3:36|Mudmen - Animal
a3ueCEMf79U|2:41|The Futureheads - Decent Days and Nights
UsNFDqbWzZQ|3:16|Burning Brides - Heart Full of Black
JqtDJyWlRFQ|3:43|Atreyu - Right Side of the Bed
TEEu5PuXLP4|2:49|Letter Kills - Radio Up
cd4nSM9gMrw|3:27|Jimmy Eat World - Just Tonight...`,
  bo02: `7a9wJIhq2J8|3:36|Yellowcard - Lights and Sounds
NFeUko-lQHg|2:28|The Doors - Break On Through (To the Other Side) (BT vs. The Doors Remix)
el78rnEeRo8|2:45|The Outline - Shotgun
gF9CIQS9T_8|3:09|Apocalyptica - Life Burns!
N3vh62WvZqI|3:24|The All-American Rejects - Top of the World
TYlirm4mIAM|4:44|The Chemical Brothers - The Big Jump
reTOPtbXZIM|3:18|Pennywise - Stand Up
hB6MppY66Xw|4:08|Dogs - Tuned to a Different Station
W7l8Bf8s9gI|3:09|The Starting Line - The World
Cj8JrQ9w5jY|3:28|LCD Soundsystem - Daft Punk Is Playing at My House (Soulwax Shibuya Mix)
D9MFpXDqpZI|3:15|OK Go - Do What You Want
ia8l4z609rE|2:56|Tsar - Band-Girls-Money
0qisdneiTHE|6:40|Andy Hunter - Come On
iuLGWkjabfg|3:07|The Academy Is... - Almost Here
YzMyo9nyqtA|2:26|The Dead 60s - Riot Radio
rHa2PYjlYx8|2:31|Morningwood - Nu Rock
nO6H2he7LC4|6:38|Junkie XL - Today
qJIjmW9Uz1M|3:37|MxPx - Heard That Sound
on1Txcamcjs|2:22|Goldfinger - I Want
c0SrxSMHDmE|3:32|Bullet for My Valentine - Hand of Blood
C6MOKXm8x50|4:38|Fall Out Boy - Dance, Dance
nlTN4zF8eG4|3:38|Funeral for a Friend - All the Rage
-Ue193sAcrE|2:43|Maxïmo Park - Apply Some Pressure
j0vk7Q2IoDE|3:18|Infusion - Better World (Adam Freeland Mix)
O8vzbezVru4|3:42|The Bravery - An Honest Mistake (Superdiscount Remix)
q8e4WbhFu6A|3:36|Finch - Ink
YBPKr7d9RS0|3:49|Emanuel - The Hey Man!
a59N2laOirw|4:09|CKY - As the Tables Turn
l2UktJtKpFw|3:31|Billy Talent - Red Flag
2NTyyCwwDfY|3:19|Comeback Kid - Wake the Dead
2R6S5CJWlco|3:41|Bloc Party - Helicopter
ytA14Npv_rA|4:19|Asian Dub Foundation - Flyover
dM6elRs7F5k|3:58|Mindless Self Indulgence - Straight to Video (KMFDM Remix)
7bDg7n-chhU|4:10|Avenged Sevenfold - Beast and the Harlot
aSKSwTX1F_8|4:10|Timo Maas - First Day (General Midi Remix)
vK20cYuFmbM|3:26|We Are Scientists - The Great Escape
Z3ei8ZREI9k|2:47|Unwritten Law - F.I.G.H.T.
C-4stOzgemo|2:52|The Black Velvets - Fear and Loathing
HXhrl-KIG50|3:40|Thrice - Lullaby
gWQd7Ou5CX8|2:59|Nine Black Alps - Shot Down`,
  bo03: `7a9wJIhq2J8|3:36|Yellowcard - Lights and Sounds
el78rnEeRo8|2:45|The Outline - Shotgun
reTOPtbXZIM|3:18|Pennywise - Stand Up
hB6MppY66Xw|4:08|Dogs - Tuned to a Different Station
D9MFpXDqpZI|3:15|OK Go - Do What You Want
ia8l4z609rE|2:56|Tsar - Band-Girls-Money
iuLGWkjabfg|3:07|The Academy Is... - Almost Here
YzMyo9nyqtA|2:26|The Dead 60s - Riot Radio
rHa2PYjlYx8|2:31|Morningwood - Nu Rock
nO6H2he7LC4|6:38|Junkie XL - Today
qJIjmW9Uz1M|3:37|MxPx - Heard That Sound
on1Txcamcjs|2:22|Goldfinger - I Want
q8e4WbhFu6A|3:36|Finch - Ink
YBPKr7d9RS0|3:49|Emanuel - The Hey Man!
l2UktJtKpFw|3:31|Billy Talent - Red Flag
2NTyyCwwDfY|3:19|Comeback Kid - Wake the Dead
dM6elRs7F5k|3:58|Mindless Self Indulgence - Straight to Video (KMFDM Remix)
vK20cYuFmbM|3:26|We Are Scientists - The Great Escape
C-4stOzgemo|2:52|The Black Velvets - Fear and Loathing
gWQd7Ou5CX8|2:59|Nine Black Alps - Shot Down`,
  bo04: `SriWLxEGrY8|3:56|¡Forward, Russia! - Nine
Nco_kh8xJDs|3:28|Alice in Chains - Would?
GXMuGeuy41s|3:52|Army of Anyone - It Doesn't Seem to Matter
uXrxh3w4Fpo|4:05|Army of Me - Going Through Changes
Bg59q4puhmg|3:48|Avril Lavigne - Girlfriend
jujYM2AXWpE|2:31|Bromheads Jacket - Fight Music for the Fight
dhtJowheKjg|3:40|Dead Identities - Long Way Out
Imu3UdBy__4|5:01|Earl Greyhound - S.O.S.
o9mJ82x_l-E|4:23|Filter - Hey Man, Nice Shot (Big Mac Mix)
vKrVjRQkPq4|3:34|Hot Hot Heat - Give Up?
ZwI02OHtZTg|4:37|Jane's Addiction - Stop!
iPW9AbRMwFU|4:04|Killswitch Engage - My Curse
JpIsA7OniXc|8:30|LCD Soundsystem - Us v. Them
wlv8VO3_2xA|2:00|Lifetime - Haircuts and T-Shirts
M4Asvy0-DbQ|3:27|Make Good Your Escape - Beautiful Ruin
YxnSFaHyaxc|3:06|Maxeen - Block Out the World
qh9WuPzOjlI|3:40|N.E.R.D - Rock Star (Jason Nevins Remix)
y5rwy9I8EBQ|3:16|Saosin - Collapse
MujdBOavqzQ|3:27|Senses Fail - Calling All Cars
9q1Z9hDsSbE|4:08|Shadows Fall - Burning the Lives
jJH38M723aU|3:22|Shiny Toy Guns - Le Disko
mG03LwrJzP4|3:07|Skybombers - It Goes Off
aRWanbRhPs0|3:39|Sugarcult - Dead Living
e1C834n5VbI|4:06|The Confession - Through These Eyes
sEXHeTcxQy4|3:50|The Fratellis - Chelsea Dagger
zPAalhYYeFc|3:10|The Photo Atlas - Red, Orange, Yellow
cDozCmt76Og|3:07|The Styles - Glitter Hits (J.J. Puig Mix)
xRboHQswAvU|4:35|The Sword - Freya
Lp8p5OPtEe0|4:13|Trivium - Anthem (We are the Fire)
afHSWEkxFq0|3:08|Wired All Wrong - Lost Angeles`,
  bo05: `JpIsA7OniXc|8:30|LCD Soundsystem - Us v Them
ZwI02OHtZTg|4:37|Jane's Addiction - Stop!
iPW9AbRMwFU|4:04|Killswitch Engage - My Curse
4B2a6l6wM2k|3:07|Adam and the Ants - Stand and Deliver
Nco_kh8xJDs|3:28|Alice In Chains - Would?
Bg59q4puhmg|3:48|Avril Lavigne - Girlfriend
jujYM2AXWpE|2:31|Bromheads Jacket - Fight Music for the Fight
2PnOlP5RR7w|4:11|Depeche Mode - Route 66 (Beatmasters Mix)
uXrxh3w4Fpo|4:05|Army of Me - Going Through Changes
WkqPVMKsN20|4:54|Faith No More - Epic
M4Asvy0-DbQ|3:27|Make Good Your Escape - Beautiful Ruin
YxnSFaHyaxc|3:06|Maxeen - Block Out the World
qh9WuPzOjlI|3:40|N.E.R.D - Rock Star (Jason Nevins Mix)
y5rwy9I8EBQ|3:16|Saosin - Collapse
MujdBOavqzQ|3:27|Senses Fail - Calling All Cars
mG03LwrJzP4|3:07|Skybombers - It Goes Off
pBZs_Py-1_0|3:54|Soundgarden - Rusty Cage
aRWanbRhPs0|3:39|Sugarcult - Dead Living
MfH3yRVJh8Q|6:20|Swervedriver - Duel
cDozCmt76Og|3:07|The Styles - Glitter Hits (J.J. Puig Mix)
zPAalhYYeFc|3:10|The Photo Atlas - Red Orange Yellow
SRwrg0db_zY|4:34|Twisted Sister - I Wanna Rock
mrfOfppGkhk|3:04|Showing Off to Thieves - Everyone Has Their Secrets
Rbm6GXllBiw|6:49|Guns N' Roses - Paradise City
gy8HPSIFXEM|3:22|Seether - Fake It
UnXv0SrZCkU|3:43|The Pigeon Detectives - I'm Not Sorry
y-JEedXBbXI|3:18|Permanent ME - Until You Leave
AALwIHXkXFs|3:51|Operator - Nothing to Lose
HoP7KyZxNp4|3:47|Mexicolas - Come Clean
j8MEl49S8vI|3:12|Kerli - Creepshow
6hN3S5I-1W4|3:26|Jupiter One - Fire Away
bwDZf4F6Lu8|2:57|Jimmy Eat World - Electable (Give It Up)
a9voykGkFwg|2:57|Innerpartysystem - Heart of Fire
NQqGiHXs28I|3:45|Brain Failure feat. Dicky Barrett - Coming Down to Beijing
AkMZ6fV3T_0|3:42|Airbourne - Too Much, Too Young, Too Fast
bDZ_Vlw-VfU|3:08|Agent Blue - Snowhill`
};
const ABOUT = {"bo01": {"y": "September 7, 2004", "p": "PlayStation 2, Xbox", "c": [], "n": ["Takedowns: crash rivals for boost", "Crash mode junctions", "First Burnout with a licensed EA Trax soundtrack"], "m": null}, "bo02": {"y": "September 13, 2005", "p": "PlayStation 2, Xbox, Xbox 360", "c": [], "n": ["Traffic checking: ram same-direction cars", "Revenge rivals"], "m": null}, "bo03": {"y": "September 2005", "p": "PSP, Nintendo DS", "c": [], "n": ["Handheld best-of with tracks from earlier games"], "m": null}, "bo04": {"y": "March 6, 2007", "p": "PlayStation 2, PSP", "c": [], "n": ["Burnout chains return", "Last Burnout on PS2"], "m": null}, "bo05": {"y": "January 22, 2008", "p": "PlayStation 3, Xbox 360, PC", "c": [], "n": ["Open-world Paradise City", "Crash FM radio with DJ Atomika"], "m": null}};
