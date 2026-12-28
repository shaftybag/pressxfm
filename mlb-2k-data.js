/* MLB 2K station song lists. One YouTube video per song: videoId|length|Artist - Song.
   Only songs with an official YouTube upload are included. */
const PRESET_VIDS = {
  mk08: `DCqCwJC7HRg|4:04|Black Rebel Motorcycle Club - Need Some Air
zoY9qtHm6vs|2:51|Blitzen Trapper - Wild Mountain Nation
fjeHPLyFZvY|4:45|The Cars - Moving in Stereo
EHDcefQTrts|3:47|The Cool Kids - 88
l5Cqp3pnE98|4:58|The Cure - Never Enough
e1ABbQcjyz8|3:09|Dinosaur Jr. - Almost Ready
M1RlH97xTI4|3:48|The Flaming Lips - The W.A.N.D. (The Will Always Negates Defeat)
TbZ1SEy_wxk|4:15|The Hold Steady - Stuck Between Stations
fgJ5a6V_3tY|4:37|Kasabian - Reason Is Treason
0OSulJRG3oQ|3:56|LCD Soundsystem - Watch the Tapes
WiwWeFx-H1U|4:07|Modest Mouse - Dashboard
PhpuzW0Wc_M|3:51|Peter Bjorn and John - The Chills
3VvmNaeigk8|2:34|The Presidents of the United States of America - Cleveland Rocks
knU9gRUWCno|3:07|The Strokes - Someday`,
  mk09: `BDCYfJP8PwQ|3:41|Boys Like Girls - On Top of the World
0TlUqZ_8YMk|1:41|Cheap Trick - Hello There
pRWjLLpwnOM|3:29|Coheed and Cambria - A Favor House Atlantic
sDXfGE4syH0|4:03|Dirty Secrets - White Lies
9jK-NcRmVcw|4:57|Europe - The Final Countdown
yO0j4-ZzwnI|3:07|Hey Monday - Should've Tried Harder
E1fzJ_AYajA|3:47|Len - Steal My Sunshine
Ana6B2ip6kI|3:42|Lit - Lipstick and Bruises
RIZdjT1472Y|4:20|The Killers - Human
76o8XPfe7oU|4:28|Ted Nugent - Motor City Madhouse
XJMgveYdO-M|5:09|Judas Priest - You've Got Another Thing Comin'
Rqnw5IfbZOU|2:56|The Romantics - What I Like About You
H5RcMSL_TEw|4:11|Royal Temple - World Wide
Ug3d4KkHmI4|2:55|SR-71 - Right Now
5Qp8QEMnTpk|4:31|Loverboy - The Kid Is Hot Tonite`,
  mk12: `Szar_EpSOZc|3:35|Atmosphere - Just for Show
cSy5OwEAzeg|3:31|Explosions in the Sky - Trembling Hands
MsLyHEA7f3M|4:18|Grouplove - Colours
CsSfZ9RDaKc|2:03|JEFF the Brotherhood - Shredder
Oc6IELrzpCg|4:26|My Morning Jacket - Holdin' On to Black Metal
WSeNSzJ2-Jw|4:06|Skrillex - Scary Monsters and Nice Sprites
PbYghzgt9IU|3:16|The Joy Formidable - Austere
uQKjI6395iU|2:55|The Vaccines - If You Wanna`
};
const ABOUT = {"mk08": {"y": "March 4, 2008", "p": "PlayStation 2, PlayStation 3, Xbox 360, Wii, PSP, PC", "c": ["Jose Reyes"], "n": ["Fielding and pitching gesture controls", "Baseball card collection", "Minor league teams"], "m": null}, "mk09": {"y": "March 3, 2009", "p": "PlayStation 2, PlayStation 3, Xbox 360, Wii, PSP, PC", "c": ["Tim Lincecum"], "n": ["Revamped pitching", "Inside Edge scouting", "Last-at-bat presentation"], "m": null}, "mk12": {"y": "March 6, 2012", "p": "PlayStation 2, PlayStation 3, Xbox 360, Wii, PSP, Nintendo DS, PC", "c": ["Justin Verlander"], "n": ["Last game in the series", "Perfect game challenge", "Dynamic player ratings"], "m": null}};
