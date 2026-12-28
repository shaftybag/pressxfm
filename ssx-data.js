/* SSX station song lists. One YouTube video per song: videoId|length|Artist - Song.
   Only songs with an official YouTube upload are included. */
const PRESET_VIDS = {
  sx01: `l-O5IHVhWj0|4:39|Run-DMC - It's Tricky
60OR68EfvS8|9:38|Hybrid - Finished Symphony
83HA9rdBAb8|6:41|Plump DJs - Push
qZ1oCOL8mB4|4:34|Space Raiders - Song for Dot`,
  sx03: `tVZU1i4YTDc|4:15|Alpine Stars - Snow Patrol
mZe4HT9hCC8|6:39|Andy Hunter - Go
QXMUY4deXs0|3:38|Audio Bullys - We Don't Care
S12iI1p8lpE|2:53|Basement Jaxx - Do Your Thing
1vSvr2q5B0k|3:59|Black Eyed Peas - Labor Day (It's A Holiday)
w869Avr_fXI|3:09|The Caesars - Jerk It Out
4QKi8DorEpM|5:33|The Chemical Brothers - Leave Home
RHa4YB2geLw|6:34|Deepsky - Ride
Rc5fUgyLG_w|4:02|Fatboy Slim - Don't Let The Man Get You Down
5VddYVY5FU8|3:54|Finger Eleven - Good Times
VWAy6z4aBMI|2:22|Ima Robot - A is For Action
oA8EkkuWFr8|3:55|k-os - Freeze
yIkuf6dwHBw|3:19|MxPx - Play It Loud
A2fiRlGlptM|4:21|N.E.R.D. - Rockstar
-JJAXwAaA2w|3:11|Placebo - The Bitter End
sPG6OQy2iwI|3:59|Röyksopp - Poor Leno
kVXgQ-wApb4|3:25|Swollen Members - All Night
hFOBLt2knmk|3:22|Swollen Members - Deep End (Utah Saints Remix)
g8U4b2d5A1k|2:59|The Faint - Glass Danse (Paul Oakenfold Remix)
s6VbqCzfF3Y|3:24|The X-Ecutioners - Like This
6u5x1dBpxuM|3:24|Thrice - Stare at the Sun
k4t5qqdP7As|3:33|Yellowcard - Way Away`,
  sx05: `IHS3qJdxefY|4:11|Avenged Sevenfold - Bat Country
l2UktJtKpFw|3:31|Billy Talent - Red Flag
8SoWKLd8EMY|4:37|Blackalicious - Rhythm Sticks
vdkmhquF60o|3:14|Bloc Party - Banquet
MjF2svpYT4w|4:12|Bonobo - Pick Up
JsQhTxckK8E|4:45|Bonobo - Flutter
nIIw0QfLBWc|3:32|Chali 2na featuring Beenie Man - International
6Wnl9PpnTXI|3:17|Death from Above 1979 - Romantic Rights
sHNBxd4LnDs|4:43|Def Leppard - Let It Go
P_vIQ8-gF3A|3:19|Dio - Stand Up And Shout
C2RT1OomwNw|4:39|Diplo - Big Lost
pJgJWTB46zs|3:56|Diplo featuring P.E.A.C.E. - Indian Thick Jawns
tyHOs51cqrI|3:27|Diva International - Nothing to Do
MkgjK1gOBj8|5:34|DJ Spooky and Dave Lombardo featuring Chuck D - B-Side Wins Again
kXi4TkTLBHE|1:28|Fu Manchu - I Can't Hear You
4wSDfdK_0IM|2:39|Goldfinger - My Everything
oEyI_gtkGRo|2:35|Hot Hot Heat - Pickin' It Up
86URGgqONvA|3:52|Iron Maiden - Run To The Hills
6rPCm4hHLek|3:44|Jurassic 5 - Red Hot
Cj8JrQ9w5jY|3:28|LCD Soundsystem - Daft Punk Is Playing At My House
vwR4sbwtCac|2:00|Louis XIV - God Killed The Queen
-Ue193sAcrE|2:43|Maxïmo Park - Apply Some Pressure
rHa2PYjlYx8|2:31|Morningwood - Nu Rock
MlzTET_8SQg|5:18|Motörhead - Overkill
gWQd7Ou5CX8|2:59|Nine Black Alps - Shot Down
dTAAsCNK7RA|3:06|OK Go - Here It Goes Again
7PlRunDgLEc|3:49|Paul Wall featuring Big Pokey - Sittin' Sidewayz
itaWpT4jPSQ|2:42|Pennywise - Competition Song
8KEOSmNUZxk|1:55|Queens of the Stone Age - Medication
la9JgaY6AOg|4:15|Scorpions - Dynamite
3FlgwPJz03U|2:45|Sweatshop Union - Come Back
XunsVKC1JYg|4:09|The Faint - I Disappear
Y2ezZpo2rxQ|2:21|The Hives - No Pun Intended
tpKIng7RtNo|2:52|We Are Scientists - Lousy Reputation`,
  sx12: `LwvI7Y3xE7U|4:29|Camo & Krooked - Breezeblock
fG0Xb3AgTWE|3:30|Dels - Capsize
xymjDyGIvQ4|3:36|Digitalism - Blitz
X5jpk1F4huw|4:43|Felguk - Plastic Smile
3Q9rewnLFYw|2:28|Flux Pavilion - I Can't Stop
Bv5okx42-9g|3:23|Foster the People - Houdini
gLYMlx3k5-E|3:19|Handsome Furs - Damage
T7buRn8hoh4|3:39|Hyper - Accelerate
Fb98tL0kmkc|4:24|Lateef the Truthspeaker - Oakland
TChi7JHq4Rw|5:56|Nero - Scorpions
SAO-lzl3vVQ|3:53|Noisia - Machine Gun
wgfyJ5P8SeY|7:24|Pretty Lights - Hot Like Dimes
l-O5IHVhWj0|4:39|Run-DMC - It's Tricky
Nw-YjVp_ibQ|3:55|Skrillex - Scatta
My1e9x8iWQ0|3:53|The Big Pink - Stay Gold
xEHHKxaX_6Y|2:08|The Hives - 1000 Answers
WdO85Qf4Poc|3:53|The Naked and Famous - Young Blood
ukXhVcJCrXA|4:30|The Qemists - Stompbox
2WRuDAasz-8|3:25|Theophilus London - I Stand Alone
Wxu02vp_Vm0|2:48|Two Door Cinema Club - Something Good Can Work
MCivYv4HqiI|3:47|Wretch 32 - Traktor
VHa7SVZsU9g|4:28|Zion I - Drop It on the 1`
};
const ABOUT = {"sx01": {"y": "November 5, 2001", "p": "PlayStation 2, Xbox, GameCube, Game Boy Advance", "c": [], "n": ["Uber Tricks", "Celebrity voice cast", "Run-DMC's It's Tricky as the theme"], "m": null}, "sx03": {"y": "October 20, 2003", "p": "PlayStation 2, Xbox, GameCube, Game Boy Advance", "c": [], "n": ["One giant open mountain", "Radio Big with DJ Atomika", "Three peaks to conquer"], "m": null}, "sx05": {"y": "October 11, 2005", "p": "PlayStation 2, Xbox, GameCube, PSP", "c": [], "n": ["Skiing added alongside snowboarding", "Hand-drawn art style", "Create-a-rider tour mode"], "m": null}, "sx12": {"y": "February 28, 2012", "p": "PlayStation 3, Xbox 360", "c": [], "n": ["Deadly Descents", "Real mountain data from NASA", "Run-DMC's It's Tricky remixed by Pretty Lights"], "m": null}};
