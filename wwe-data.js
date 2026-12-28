/* WWE station song lists. One YouTube video per song: videoId|length|Artist - Song.
   Only songs with an official YouTube upload are included. */
const PRESET_VIDS = {
  ww08: `6Ads-val0fM|4:21|8Ball & MJG - Stand Up
CVISSTAw6TE|3:32|AM Conspiracy - Right on Time
wA-5A0yHWlI|3:15|AM Conspiracy - Welt
tr6kM9HKjRc|4:19|Chevelle - Well Enough Alone
FkbVHZB6TqY|4:33|Hellyeah - You Wouldn't Know
ZCyL5eEf4sY|4:35|Nobody Famous - Go Hard
pIViEbhzaK4|3:19|Nonpoint - Everybody Down
myxZ2CiFJkI|3:04|Project 86 - Evil (A Chorus of Resistance)
6n7kI3FS3ko|3:16|Puddle of Mudd - Famous
xx-xkXsMnuQ|3:47|Sevendust - Driven`,
  ww09: `wUyItfjxCaY|3:58|Bloodsimple - Dead Man Walking
FTGqFAeFGq4|4:01|Burn Halo - Save Me
ta-gZYNrj20|3:57|Disturbed - Perfect Insanity
vNV1VOlndrA|2:59|Egypt Central - Taking You Down
5lAL-OLqZcw|3:25|The Exies - Lay Your Money Down
rdiwSAub_OA|3:46|P.O.D. - Addicted
WUaKU7zC0A0|2:45|Steriogram - Get Up
vHQkNDMfCBM|3:34|SiX - Better Than Mine`,
  ww10: `z3O_wDIn3_Y|3:42|Lions - Start Movin'
Vw_6eUgpo30|3:57|Lynyrd Skynyrd - Still Unbroken
WzsfJ4_O34Y|3:37|The Parlor Mob - Hard Times
liW-kWFiXtQ|3:06|Sick Puppies - You're Going Down
EApnhO2OIrw|5:43|Trivium - Down From The Sky
5EARTcJ48H0|3:10|Adelitas Way - Invincible
uGcsIdGOuZY|3:17|Skillet - Hero`,
  ww15: `7FbxdXicJBU|4:00|Wiz Khalifa & John Cena - All Day
l72IZMfh1yw|3:42|B.o.B featuring Future - Ready
KDPW_g2AhAU|4:32|Rudimental featuring Emeli Sandé and Nas - Free
vKzwbsI7ISQ|3:46|Wiz Khalifa - We Dem Boyz
bpOR_HuHRNs|3:55|Flo Rida featuring Sia - Wild Ones
e-IWRmpefzE|4:33|Knife Party - Bonfire
FI6Lw1D3czg|4:20|Mystery Skulls - Ghost
nG1gRK5b_v0|3:03|Royal Blood - Come On Over
36HlEK2Ilgc|4:04|Wiz Khalifa & John Cena - Breaks`,
  ww19: `96CNMCBE3-s|4:01|Bullet for My Valentine - Skin
NlmezywdxPI|4:32|Eminem - Survival
6ub9su42mZo|3:13|Fall Out Boy - Champion
m46Z0-HXySo|7:11|Metallica - Spit Out the Bone
4j606jRUGxA|5:20|Migos - Work Hard
UceaB4D0jpo|4:02|Post Malone - rockstar
Ly5-hv5-iTU|2:29|Rancid - The 11th Hour
_AsPY1bQx70|4:07|Shinedown - DEVIL`,
  ww20: `3wHRiDoI8zI|3:43|Banks - Gimme
a43fOsqa_YQ|3:18|Barns Courtney - 99
4hoDwVy6IQ4|4:37|Bring Me The Horizon - Wonderful Life
cBQgcdi2eOs|3:38|Grandson - Stigmata
WrsFXgQk5UI|4:17|Lil Uzi Vert - XO Tour Llif3
QfenIwtoQzk|3:52|Motley Crue - The Dirt
e0UWT0dFSQE|3:57|Muse - The Dark Side
7PbZKEE6DwU|3:39|Poppy - METAL
JILfwu5AWIQ|3:04|The Black Keys - Lo/Hi
wpuHOkPeGJ8|1:43|Misfits - Hybrid Moments
-vll1wMqsa4|4:12|Watt - Burning Man`,
  ww22: `0OZRH1WnBY8|2:37|Bad Bunny - Booker T
GBRAnuT48qo|3:57|Bring Me The Horizon - Happy Song
oNr7rjPzNlo|2:34|KennyHoopla - Hollywood Sucks
RjjoHadLfhQ|2:54|Motorhead - Iron Fist
ZV9QQJxsyks|2:43|Poppy - Say Cheese
nm_sYSzkydY|3:54|Royal Blood - Typhoons
-uj9b9JCIJM|3:22|The Weeknd - Heartless
HYzzmGjsWoE|3:13|Turnstile - I Don't Wanna Be Blind
rbOTn4KQCAE|4:53|Wu-Tang Clan - Protect Ya Neck`,
  ww23: `TpohVYomw2o|5:25|Metallica - Sad But True
QZp2biJul1c|3:23|Doja Cat - Vegas
8DyziWtkfBw|4:38|Red Hot Chili Peppers - Can't Stop
eFEjDCMNqYs|3:39|Joyner Lucas - Ramen & OJ
uwtjL9UI4uQ|3:01|HARDY - JACK
awX198gz4xk|3:43|Bullet for My Valentine - No More Tears
-fwzoaNNpoI|3:19|Dei V - Dame Lu
TKRpYAFmnpU|3:51|Letdown. - Shipwreck
mRkUt9VnaR0|3:41|IDLES - Grounds
LYa_ReqRlcs|3:51|Post Malone - Take What You Want`,
  ww24: `IzPQ_jA00bk|3:26|Post Malone - Chemical
0RXchR_kXFI|4:07|Post Malone - Laugh It Off
EvFfp_f8koo|2:11|100 gecs - Hand Crushed By A Mallet
twSOw2wAf4Q|2:20|Colter Wall - Motorcycle
WizNXQGBMEk|4:18|Grimes - Genesis
IF5EXCVog9c|1:52|Militarie Gun - Do It Faster
clgT3-k0HAA|6:32|Pigs Pigs Pigs Pigs Pigs Pigs Pigs - Big Rig
1Ny1fjdLKew|2:36|Turnstile - Mystery
EjFN5iVKn6w|4:15|Tyler Childers - House Fire
HOOKIChuC1k|3:51|Yeat - Bëttr 0ff`,
  ww26: `5bpXxD00Uxk|2:19|Turnstile - Dull
kivUsDGWojU|3:07|Linkin Park - Two Faced
puPUvb3fGL8|2:33|Hanumankind - Reckless
eWAdpUyzCkI|3:41|JENNIE - ExtraL
TuWuoOX0yis|4:32|Transplants - Diamonds and Guns
lsV500W4BHU|3:08|Powerman 5000 - When Worlds Collide
pccffwLPRSw|2:33|Ecca Vandal - Cruising to Self Soothe
1lfb-280MhU|3:33|The Warning - Qué Más Quieres
WccfbPQNMbg|3:26|Andrew W.K. - Party Hard
xj4g2P1QBuw|4:00|The Paradox - Bender
jtYRHkssqDo|3:20|Gatecreeper - The Black Curtain
UD4jRK5j2Ow|4:39|Viagra Boys - Man Made of Meat
ttD3WObt9X0|3:17|Ho99o9 - Upside Down
5bcXMRRP9j8|2:59|The Mistakes - Heathens`
};
const ABOUT = {"ww08": {"y": "November 9, 2007", "p": "PlayStation 2, PlayStation 3, Xbox 360, Wii, PSP, Nintendo DS", "c": ["John Cena", "Batista", "Bobby Lashley"], "n": ["ECW added as a third brand", "Fighting styles for every wrestler", "24/7 mode"], "m": null}, "ww09": {"y": "November 9, 2008", "p": "PlayStation 2, PlayStation 3, Xbox 360, Wii, PSP, Nintendo DS", "c": ["Triple H", "Rey Mysterio", "John Cena"], "n": ["Road to WrestleMania story mode", "Create-a-Finisher", "Inferno match"], "m": null}, "ww10": {"y": "October 20, 2009", "p": "PlayStation 2, PlayStation 3, Xbox 360, Wii, PSP, Nintendo DS", "c": ["Randy Orton", "Triple H", "John Cena"], "n": ["Story Designer", "Superstar Threads", "Create-a-Video"], "m": null}, "ww15": {"y": "November 18, 2014", "p": "PlayStation 3, PlayStation 4, Xbox 360, Xbox One, PC", "c": ["John Cena"], "n": ["First WWE game on PS4 and Xbox One", "2K Showcase mode", "Soundtrack curated by John Cena"], "m": null}, "ww19": {"y": "October 9, 2018", "p": "PlayStation 4, Xbox One, PC", "c": ["AJ Styles"], "n": ["Towers mode", "Big Head mode", "Soundtrack picked by WWE Superstars"], "m": null}, "ww20": {"y": "October 22, 2019", "p": "PlayStation 4, Xbox One, PC", "c": ["Becky Lynch", "Roman Reigns"], "n": ["Women's Evolution 2K Showcase", "Last game from Yuke's", "Unlockable Originals pack"], "m": null}, "ww22": {"y": "March 11, 2022", "p": "PlayStation 4, PlayStation 5, Xbox One, Xbox Series X/S, PC", "c": ["Rey Mysterio"], "n": ["New gameplay engine after a year off", "MyGM mode returns", "MyFaction collection mode"], "m": null}, "ww23": {"y": "March 17, 2023", "p": "PlayStation 4, PlayStation 5, Xbox One, Xbox Series X/S, PC", "c": ["John Cena"], "n": ["WarGames match debut", "John Cena 2K Showcase", "Soundtrack curated by John Cena"], "m": null}, "ww24": {"y": "March 8, 2024", "p": "PlayStation 4, PlayStation 5, Xbox One, Xbox Series X/S, PC", "c": ["Cody Rhodes", "Bianca Belair"], "n": ["Ambulance, Casket and Gauntlet matches", "40 Years of WrestleMania Showcase", "Soundtrack curated by Post Malone"], "m": null}, "ww26": {"y": "2026", "p": "PlayStation 5, Xbox Series X/S, PC", "c": [], "n": ["Latest entry in the WWE 2K series"], "m": null}};
