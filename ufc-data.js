/* UFC station song lists. One YouTube video per song: videoId|length|Artist - Song.
   Only songs with an official YouTube upload are included. */
const PRESET_VIDS = {
  uf01: `NqWCcZrnDbY|3:12|AFI - Wild
13oeVAfluGI|4:00|Akrobatik - Built To Last
bT8FEOJEFcI|5:25|Avenged Sevenfold - Shepherd of Fire
sRm7OS258DU|4:12|Band of Skulls - Asleep At The Wheel
1-hi5ISMacI|3:16|Beware Of Darkness - Be My Exorcist
QJJYpsA5tv8|3:49|Bring Me The Horizon - Can You Feel My Heart
iHO1bvSuAxU|3:37|Dog Blood - Shred or Die
f5EdZbRan8k|2:59|Emmure - E
7oxthocuQkM|3:03|Flosstradamus - Drop Top
w3viBe2Q0P8|3:06|Imagine Dragons - Radioactive
niZ2G9C17mo|3:16|J. Roddy Walston & The Business - Sweat Shock
kfoDXT7WeOY|3:32|Kid Ink - The Movement
cEaEdLQbAFM|5:55|Linkin Park - Guilty All The Same
xiMXaM5um6I|2:54|Miles Kane - Give Up
CB0gNT4-tIE|4:16|Rick Ross - No Games
VnTkH7ZvKKs|4:01|Royal Blood - Out Of The Black
4e-QVwqSw_Y|3:29|Run The Jewels - No Come Down
rc-Vqcud32I|5:54|ScHoolboy Q - Break The Bank
tsZjfgfUpWY|4:31|Spiderbait - Reach For The Sky
jbO9lk0WA4I|4:00|Tinie Tempah - 5 Minutes
IIvSXocE6YY|4:37|Trivium - Strife`,
  uf02: `ACHDrNdF9x0|4:03|Action Bronson - The Rising
pCVJlpTNosY|3:54|Battleme - Shake Shake
ZAID0lFtybM|4:13|Big Grams - Born To Shine
QHxZD6APWqg|3:52|Boots - I Run Roulette
GBRAnuT48qo|3:57|Bring Me The Horizon - Happy Song
5PTHFL63sTQ|5:20|Doomtree - Final Boss
tELfdleuK8o|4:09|Elliphant - Everybody
9CguIiClrps|4:02|HUNTR - Veins
BOvAMwvv6b8|5:21|N.A.S.A. - Meltdown
_RgA-zuQEro|3:42|RDGLDGRN - Runnin Away
0XboRkCEqKo|3:34|Run The Jewels - Rubble Kings Theme (Dynamite)
5ylzqrVbGCQ|3:41|Sun Drug - Wildman
anxUAy-YeCc|2:55|The Family Rain - What Are You Afraid Of
on2ufpuKy2o|4:17|Waka Flocka Flame - Workin`,
  uf04: `qCIuty3ymg0|3:27|Avelino - Higher Power
CpmXvwonYOA|2:26|BIA - COVER GIRL
IBqP85D0tn4|2:35|Cartel Madras - Goonda Gold
R-I25h_il4g|3:18|Dax - Faster
FuDGRSKUpIM|3:23|Denzel Curry - So.Incredible.pkg
9XvXF1LrWgA|3:31|Eminem - Godzilla
QzPRARG374I|3:06|Fabolous - B.O.M.B.S.
ekuwEd6iLU8|3:37|Glass Animals - Tokyo Drifting
FUi3NXtmSGI|2:30|Goon Des Garcons - PRESSURE
8K1un1IP0iI|2:54|HDBeenDope - Bands 2
e8CLsYzE5wk|3:34|J. Cole - MIDDLE CHILD
4yPZs81lK3w|2:27|Labrinth - Mount Everest
WzGSI8XYPHs|3:23|Phantogram - In A Spiral
44RU5qn0swc|3:59|Run The Jewels - Holy Calamafuck
L2t_OTidZTo|3:04|Run The Jewels - goonies vs. E.T.
Zm7Zya6Hl50|4:19|Stormzy - Audacity
9tea3g94PAs|2:35|THEY. - Red Light Green Light
51SD43kxyJc|3:36|Wale - Routine
kLl7s5vlrcM|2:58|Wiz Khalifa - Still Wiz
ULjc4lA4GGI|3:31|Yizzy - Only One
9NXlKiKigxo|3:59|Yo Gotti - More Ready Than Ever
PTCqN0nLWWg|3:07|Young T & Bugsey - Don't Rush`,
  uf05: `n1Nh0GDGE_4|3:27|7.95 - B.D.F.Q.
FgvrTHh_0Ck|3:06|Crosses - Big Youth
-qFbTUFdEiI|3:21|Busta Rhymes - Shoot For The Moon
vTBRoQj63A8|2:56|Charlieonnafriday - Undefeated
E7MsRGz9nXg|4:40|CHIKA - Prodigy
mVPYGmj6QgQ|3:21|Goon Des Garcons - 2Fast
8Efz3oUnIxk|3:44|Jay Rock - Still That Way
-RnuHQsMCXY|2:51|Kid Cudi - Porsche Topless
GJcksKcVu80|2:46|Killer Mike - Don't Let The Devil
eKrH8CunDJ0|3:37|NLE Choppa - Champions
nU0TG5OtqXY|3:12|Prof - Subpar
65gcu3ex_yg|1:59|Tkay Maidza - Silent Assassin
fQfkOnZplxk|1:48|Tobe Nwigwe - Round Here
sO6r8pXZKwg|2:49|Young Miko - Wiggy
i4XX29aPDdE|3:08|Youngs Teflon - Sharks 2`,
  uf06: `RijB8wnJCN0|3:35|Cypress Hill - Insane in the Brain
yPdHD1neCV8|4:08|Danger Mouse & Black Thought - Strangers
fGx6K90TmCI|3:39|DMX - X Gon' Give It To Ya
VDvr08sCPOc|3:49|Fort Minor - Remember the Name
_HQrM5L9T1g|4:35|IDLES - Gift Horse
OklSZmIx9-o|2:31|Joey Valence & Brae - Punk Tactics
VKzWLUQizz8|3:55|Justice - Genesis
Z-cEyiM9adE|6:45|Metallica - Wherever I May Roam
7ADgCeYJMN4|3:38|Onyx - Slam
lYHA_7vxrgc|3:10|P.O.D. - Boom
EtNZnhxWLHo|4:18|The Offspring - Self Esteem
-YnO8vCDCHU|3:43|Trick Daddy - Let's Go
nvg2dDGKgZI|4:05|Trick Trick - Welcome 2 Detroit
myDIeOjqQos|3:26|Bad Bunny - Eoo
3QwZjhHcLZk|2:12|BigXthaPlug - The Largest
SCd9ysSgmlk|2:57|Des Rocs - The King
09LTT0xwdfw|3:38|Disturbed - Down With the Sickness
aF18NehJxos|3:29|Finger Eleven - Paralyzer
P1nRboaLTzU|3:13|Jelly Roll - Need a Favor
NLZRYQMLDW4|4:46|Kendrick Lamar - DNA.
xbJxcFyaCpI|4:35|KRS-One - Step Into a World (Rapture's Delight)
Co63sm3lgKM|4:05|Mobb Deep - Put 'Em In Their Place
tMDFv5m18Pw|3:47|Ozzy Osbourne - Crazy Train
j0lSpNtjPM8|3:19|Papa Roach - Last Resort
UYwF-jdcVjY|3:53|Post Malone - Better Now
A90R1RGQ-Es|3:40|Roy Jones Jr. - Can't Be Touched
uTIi0oFmafM|3:27|Silly Goose - King of the Hill
ajmI1P3r1w4|4:43|Terror Squad - Lean Back
bncLxLrkW8A|4:30|Tobe Nwigwe - Fye Fye`
};
const ABOUT = {"uf01": {"y": "June 17, 2014", "p": "PlayStation 4, Xbox One", "c": ["Jon Jones", "Bruce Lee"], "n": ["First EA UFC game", "Bruce Lee as a playable fighter", "Career mode starting on The Ultimate Fighter"], "m": null}, "uf02": {"y": "March 15, 2016", "p": "PlayStation 4, Xbox One", "c": ["Ronda Rousey", "Conor McGregor"], "n": ["Ultimate Team mode", "Knockout physics system", "Women's divisions expanded"], "m": null}, "uf04": {"y": "August 14, 2020", "p": "PlayStation 4, Xbox One", "c": ["Israel Adesanya", "Jorge Masvidal"], "n": ["Backyard and Kumite venues", "Blitz Battles", "Reworked clinch and grappling"], "m": null}, "uf05": {"y": "October 27, 2023", "p": "PlayStation 5, Xbox Series X/S", "c": ["Israel Adesanya", "Alexander Volkanovski", "Valentina Shevchenko"], "n": ["Frostbite engine", "Realistic damage system", "Online Career mode"], "m": null}, "uf06": {"y": "2026", "p": "PlayStation 5, Xbox Series X/S", "c": ["Alex Pereira", "Max Holloway"], "n": ["Latest entry in the EA UFC series"], "m": null}};
