/* Fight Night station song lists. One YouTube video per song: videoId|length|Artist - Song.
   Only songs with an official YouTube upload are included. */
const PRESET_VIDS = {
  fn01: `ChNBMA-soXA|4:56|P. Diddy ft. The Notorious B.I.G. & Busta Rhymes - Victory
Rb_ddX0aqsY|3:55|I-20 ft. Chingy, Lil Fate & Tity Boi - Fighting in the Club
AWQ53F9RaDU|2:59|David Banner ft Static - Crank it Up
xy8zmWlYphw|4:32|Federation ft. E-40 - Hyphy
sYbkKR-Cr2c|3:18|Jr Ewing - Time to Get Dirty
G6-t16lzOb0|4:16|Lil Scrappy feat. Lil Jon - Head Bussa
TatmBrl8Y28|3:40|Cee-Lo ft. Timbaland - I'll Be Around
yeO3x6C1wH0|4:48|M.O.P. - Fire`,
  fn02: `0xpbPUWeUWw|3:28|Czar-Nok - G.A.M.E.
OYc1xt3J2fg|6:37|Geto Boys - Yes Yes Y'all
sIvYQdFoldc|3:42|Jae-P - Ni de aquí ni de allá
_kjcX2RywPU|3:38|Pitbull - Back Up
ajO6Cqhybbg|4:57|Yung Wun ft. David Banner - Walk It, Talk It`,
  fn03: `d-YYAYfYUjA|3:50|Dilated Peoples - Back Again
YfeVDi6xrDY|3:54|Slic One - Crook Dancin'
N0Zyb_VcXfg|2:36|Roc 'C' - Don't Stop
bP7c6H1CuyE|3:06|Young Roscoe - Itz Nothin
-DnFYoGSzqI|4:57|L.T.D.A. - Knock Em Down
9_XbzwWztrQ|3:36|Sean Biggs feat. Akon & Topic - Never Gonna Get It
_bhWcXf6jKA|2:58|Consequence - Night Night
umuxNtrv0Uw|4:28|Atmosphere - The Arrival
3gbE08yfjW8|4:22|Dipset - The Best Out
1F5Sm4lamkI|4:03|Obie Trice - Wanna Know`,
  fn04: `8UEaDaNMTgI|4:09|Bloc Party - Mercury
7Y5xg6Cb8BA|4:05|El-P ft. Trent Reznor - Flyentology (Cassettes Won't Listen Remix)
H3UIHZshNQ0|3:53|Jay Electronica - Exhibit A (Transformations)
zmZnIuzgRy8|4:02|Mos Def - Life in Marvelous Times
YPgeFp_GtzY|3:34|Pint Shot Riot - Punches, Kicks, Trenches & Swords
FRxYNTH-5Go|3:37|Roots Manuva - Again & Again (Matt Helder's Remix)
oor91i1c0-A|4:09|RZA ft. Inspectah Deck - You Can't Stop Me Now
m9dJOjDitb8|3:43|The Young Punx ft. Count Bass D - Ready for the Fight
0c3VklbHiYw|3:35|Young Dre the Truth ft. Snoop Dogg - Cheah Beah (Fight Night Remix)
oyNTUKRVcpw|4:22|N.A.S.A. ft. Method Man, E-40, DJ Swamp - N.A.S.A. Music
VLhZ52vVK-I|3:36|B.o.B ft. Young Dre the Truth - Haterz Everywhere (Fight Night Remix)
dnBDtqjniUs|4:05|Times Neue Roman - ROQ ROQ
UbqZsSYUreU|3:34|Aceyalone ft. Treasure Davis - Can't Hold Back
Tg9cN2A7-cA|3:46|Santigold ft. Project Pat - Shove It (Three 6 Mafia Remix)
d5_Wp9-1nDo|3:24|Bliss n Eso ft. Paris Wells - Field of Dreams`,
  fn05: `pAb1_rUkMpw|1:40|Mary Costa - The Star Spangled Banner
Pqj119D9kDg|4:05|Aloe Blacc - I Need a Dollar
ryNdFjCSQdQ|3:36|Atmosphere - The Loser Wins
ziDKeFA8Q78|5:27|Black Milk - Round of Applause
Ivj0-Y3eln0|2:31|Chiddy Bang - Old Ways
xTHUGRHIoII|3:09|Lyrics Born - I’m the Best (Funky Fresh in the Flesh)
vTNYIl57_XU|3:33|Murs and 9th Wonder feat. Sick Jacken and Uncle Chucc - The Problem Is…
V3nbTB2KHuM|3:45|Shad - Keep Shining
r-8hNmuZ-80|3:44|The Black Keys - Sinister Kid
0HUKOW99QmM|2:31|Tinie Tempah - Intro
1QPJ-OTK5AU|4:09|Thunderball feat. Mustafa Akbar - Make Your Move
Y12uDi2fTBA|2:23|Konrad OldMoney - Quixotic
KWt0cBKLGTU|2:19|Konrad OldMoney - Sesquapedalian
Hv796k0Yioo|2:16|Konrad OldMoney - Stentorian
DM95YoIc3Wc|4:15|Plan B - What You Gonna Do?
4EJNmOh3CXU|2:24|Adam Drake & Terry Devine-King - The Beast`
};
const ABOUT = {"fn01": {"y": "April 5, 2004", "p": "PlayStation 2, Xbox", "c": ["Roy Jones Jr."], "n": ["Total Punch Control with the right stick", "Replaced EA's Knockout Kings series"], "m": ""}, "fn02": {"y": "February 28, 2005", "p": "PlayStation 2, Xbox, GameCube", "c": ["Bernard Hopkins"], "n": ["Haymaker punches", "Cut man between rounds"], "m": ""}, "fn03": {"y": "February 20, 2006", "p": "PlayStation 2, Xbox, Xbox 360, PSP, PlayStation 3", "c": ["Jermain Taylor"], "n": ["Impact Punches", "No HUD option for a TV-broadcast look"], "m": ""}, "fn04": {"y": "June 25, 2009", "p": "PlayStation 3, Xbox 360", "c": ["Muhammad Ali", "Manny Pacquiao"], "n": ["Physics-based punch collisions", "Legacy career mode"], "m": ""}, "fn05": {"y": "March 1, 2011", "p": "PlayStation 3, Xbox 360, iOS", "c": [], "n": ["Champion Mode story campaign", "Full Spectrum Punch Control", "First EA Sports game rated M"], "m": ""}};
