/* DIRT station song lists. One YouTube video per song: videoId|length|Artist - Song.
   Only songs with an official YouTube upload are included. */
const PRESET_VIDS = {
  dt02: `NfzwM4pdyxU|3:19|Biffy Clyro - Mountains
zO1_cpIIzXI|3:40|Black Stone Cherry - Blind Man
B54UWtYatYM|3:31|Black Tide - Shout
2R6S5CJWlco|3:41|Bloc Party - Helicopter
xQG_sP-gN1s|3:30|Deichkind - Ich Betäube Mich
OJg7QR87whc|4:32|Die! Die! Die! - Sideways Here We Come
YWwmPgsNEeA|6:08|Dinosaur Pile-Up - All Around The World
jxczVhG0os8|3:39|Elbow - Grounds For Divorce
X_bFO1SNRZg|3:57|Ladyhawke - My Delirium
M33t394H73M|3:02|Madina Lake - Never Take Us Alive
GH2IuNnwPMc|6:04|MSTRKRFT - Work On You
JYq-KxiY9E0|5:13|The Prodigy - Warrior's Dance
UgSOnHbaXTM|4:36|The Qemists - Lost Weekend
hGRqnNEOpe0|2:58|Queens Of The Stone Age - Little Sister
DZpxoNcm0AA|3:20|Rise Against - Injection
ciJDA0tcQfs|3:29|Santigold - L.E.S. Artistes
LEJjkIP0Yc4|2:54|Scars On Broadway - They Say
hdcg4fEMNN4|5:34|Silversun Pickups - There's No Secrets This Year
xYHKT3rvggU|3:59|Bloc Party - Talons
w5CTu5RylCM|3:12|Franz Ferdinand - Ulysses
ri-4CGxGo1M|3:52|Friendly Fires - In The Hospital
jdbMVmPoXxw|3:55|Friendly Fires - Lovesick
sIola5UK1uI|3:43|The Automatic - Steve McQueen
UeSDJy9hYzE|3:21|The Cribs - Men's Needs
YG93oDxQ4UE|3:01|The Futureheads - Radio Heart
m_wLK19UYco|3:01|The Rakes - 1989
DbyrOBVDtR4|5:01|The Stone Roses - This Is The One
S6dDLeHyPxM|3:50|The Subways - I Won't Let You Down
m1vkXxn65ec|3:59|The Temper Trap - Science Of Fear
asI2DsUPWJ4|4:29|The Walkmen - The Rat
t44etbU0cUU|3:32|You Me At Six - Save It For The Bedroom
vScsbzV8768|4:24|UNKLE - Restless
gHxrookgMJo|3:55|White Denim - Let's Talk About It
GGEjz12YLiM|3:21|White Lies - To Lose My Life
IcjPFAV1foU|3:56|Yeah Yeah Yeahs - Y Control`,
  dt03: `ER_1t0MY5AU|3:48|65daysofstatic - Crash Tactics
KaWt-EvlWRo|3:29|Aceyalone - All For U
8Pnlm1Ky_sA|4:14|Alter Bridge - Isolation
2xIJUkDH2c4|3:01|Atmosphere - The Waitress
NDmeMjsV35U|3:47|Biffy Clyro - That Golden Rule
YzxyXmv_1z4|4:30|Black Spiders - What Good's A Rock Without A Roll
zYpDJw7fThU|5:42|Chase & Status - Blind Faith
TuM5pB4dE-A|4:36|Chromeo - Don't Turn The Lights On
CSGb2mfxuwY|5:33|Crocodiles - Mirrors
lXHx9kREem8|5:38|Danny Byrd - We Can Have It All
pyRRJz4P7ZE|2:49|Deaf Havana - Smiles All Round
PNFkm8-eRRY|4:04|Everything Everything - Suffragette Suffragette
DamtMmO_NCo|3:13|Hudson Mohawke - Fuse
D2N99BwVmXw|5:45|Leftfield - Storm 3000
h9ZGN_eAEbA|4:03|Manchester Orchestra - I've Got Friends
hTjyhydMURI|3:49|Moloko - Fun For Me
CuaQZqKUo0k|4:12|People Under The Stairs - Trippin' At The Disco
Pf1JnI0_Rd8|4:58|RJD2 - Good Times Roll Pt. 2
Sd5gFx001qg|3:26|Run-DMC - Peter Piper
Pmo1-DnfPy0|3:28|Skream - Listenin' To The Records On My Wall
0tzK-KAuchI|4:54|Starkey - Pleasure Points
z9FZ0l_P1NE|4:13|The Gap Band - Burn Rubber On Me
0jlg3oBLkf4|2:09|The Go! Team - T.O.R.N.A.D.O.
QmjvnU4VKaA|2:16|We Are Scientists - Rules Don't Stop
qOQ0F105otA|3:26|Young Guns - Crystal Clear`,
  dt05: `X5WwzunjA1Q|3:00|American Authors - Microphone
7CdcqGjQvb4|3:04|Arkells - Years In The Making
CRCjMP8SGIw|3:18|Barns Courtney - Fun Never Ends
ka9l8X8W03Y|3:22|Car Seat Headrest - Hollywood
RecY5iZn6B0|4:01|Chaka Khan - Like Sugar
_7ZQytOqmCk|3:22|Dinosaur Pile-Up - Back Foot
S8fFo4REHOE|4:43|Floating Points - LesAlpx
SND8xV_YFsw|5:06|Foals - In Degrees
33NrK1qOU3c|3:32|Hockey Dad - I Missed Out
DlmqLOq-YmU|3:59|Inhaler - We Have To Move On
qYoWZgY2HAk|3:24|New Found Glory - Hit or Miss
qMUojoEQJ1M|5:12|Pearl Jam - Who Ever Said
2EGVigGAMt8|4:27|Sports Team - The Races
v17EjVRJKKo|2:33|Starcrawler - Home Alone
RPOliorHlOs|2:32|Stormzy - Pop Boy
_F3_hVmMA2U|5:14|The Amazons - Mother
yJcks5n43hs|4:08|The Chemical Brothers - Bango
811I__OK5Ug|2:48|The Heavy - A Whole Lot of Love
WrpBgN_iUnA|4:29|The Killers - Caution
rat9cdxV9c4|2:17|The Mysterines - Gasoline
-5tHiZACxbI|3:25|The Prodigy - Timebomb Zone
EmkfXrdTiCQ|3:52|Twin Atlantic - Volcano
C_QFMjm7e-Y|3:48|Wolfmother - Chase The Feeling
QKnIKYE2yUo|3:24|YUNGBLUD - Tin Pan Boy`
};
const ABOUT = {"dt02": {"y": "September 8, 2009", "p": "PlayStation 3, Xbox 360, PC, Wii, PSP, Nintendo DS", "c": ["Ken Block", "Travis Pastrana"], "n": ["X Games events", "RV hub between events", "Rally, rallycross and trailblazer"], "m": null}, "dt03": {"y": "May 24, 2011", "p": "PlayStation 3, Xbox 360, PC", "c": ["Ken Block"], "n": ["Gymkhana events", "Dynamic weather and night stages", "Return of split screen"], "m": null}, "dt05": {"y": "November 6, 2020", "p": "PlayStation 4, PlayStation 5, Xbox One, Xbox Series X/S, PC", "c": [], "n": ["Career narrated by Troy Baker and Nolan North", "Playgrounds track creator", "Four-player split screen"], "m": null}};
