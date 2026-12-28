/* F1 station song lists. One YouTube video per song: videoId|length|Artist - Song.
   Only songs with an official YouTube upload are included. */
const PRESET_VIDS = {
  fo23: `WUu39PJ_TI0|3:22|070 Shake - Cocoon
M6MV1nxxGf8|2:07|100 gecs - 757
wfj26-cQkx8|2:57|2hollis - FORFEIT
PcGX3QGFtv8|3:51|Anna of the North - I Do
oUN8AfR9aYc|3:25|DNMO - Speed Of Light
Wypxk5H8kmE|3:36|Flume - Go
NIj1HQEisik|4:52|Golden Features - Endit
lHwXHHiCQ20|3:53|Hot Chip - Eleanor
Olbt3yo7ZFk|5:09|Kx5 - Alive
MsgRtlnCjUM|2:53|LP Giobbi - Can't Let You Go
M2Hx_9qcuXo|4:09|Metrik - Immortal
1qxD3A6EMbs|2:49|Nicky Romero - Out Of Control
3aFF09jjZwk|3:55|Romy - Strong
jx878XZJZKE|3:41|SBTRKT - Miss The Days
U41bONK2V-U|2:45|Skrillex - Supersonic (My Existence)
kPtutBnUdCI|5:09|Swedish House Mafia - See The Light
Jm_WdaHBdlg|4:01|The Chemical Brothers - No Reason
EXIWlRrkjKE|3:02|Tiësto - 10:35
3zm-DF7rMdo|3:30|Wet Leg - Too Late Now
LSRkfaroEDs|2:13|Whyte Fang - Transport God
kKWX3C_odcc|2:42|Wilkinson - Used to This`,
  fo24: `pKR7EoT01RY|4:22|A.D.O.R. - Renegade
4fAO9AkK_CE|2:54|Ahadadream - TAKA
P-lexBtqQOs|2:32|Alison Wonderland - Fight or Flight
sgLEEQCbO0w|3:22|Aluna - Running Blind
o5PVzsGRbm8|3:44|CamelPhat - Cola
KD1_12pfy9E|4:17|Disclosure - Go The Distance
hjdqNC9foUw|6:00|Fontaines D.C. - In ár gCroíthe go deo
wVeNG432eNg|3:44|Golden Features - Vapid
MZTg2WMb8Ps|3:31|Justice - Generator
3V6rjyL_63U|3:14|Justice - One Night/All Night
S2TaAcwC_zI|2:54|Kenya Grace - Strangers
ugcH0xHlIUM|2:57|MEDUZA - Back Again
EqaRYhIkR_Y|2:42|Michaël Brun - Coming Your Way
oEIHBnmCAr0|2:39|Nia Archives - Bad Gyalz
6ztwSTu5B8A|2:39|PinkPantheress - Mosquito
Ifwu0lWQJzI|2:35|Priya Ragu - School Me Like That
5YqG9-ViFSg|3:11|Swedish House Mafia - Ray of Solar
SInJ2tWxPKc|3:55|The Glitch Mob - Peace
jOrCAy3ivTo|3:51|Tkay Maidza - Out of Luck
s-DIXNa5DYA|2:10|TroyBoi - Carti
fdkvkHUEgP4|3:25|Underworld - Techno Shinkansen
7P0YpeMPZ9g|8:25|Yard Act - The Trench Coat Museum`,
  fo25: `Z92JGegBYm0|2:58|Anyma - Hypnotized
gnA13qIsEpc|3:55|Diplo - Receipts
g_UbFZuSYx4|2:51|Elderbrook - Run
xeKSdJqFM6o|3:43|Jamie xx - Baddy On The Floor
MndpcV4MwEE|3:20|Kaskade - Shine On
iN9Ja4jrk9U|3:24|Mild Minds - DNA
SCGP4OTGBvE|2:40|SOFI TUKKER - Bread
PK1aLAn2tTY|2:39|Sub Focus - Push The Tempo
NHMNlhf3JW4|2:22|The Dare - I Destroyed Disco
ZTRJbVSVHjQ|2:41|Alfie Templeman - Just A Dance`
};
const ABOUT = {"fo23": {"y": "June 16, 2023", "p": "PlayStation 4, PlayStation 5, Xbox One, Xbox Series X/S, PC", "c": ["Max Verstappen"], "n": ["Braking Point story returns", "F1 World hub", "Las Vegas and Qatar tracks"], "m": null}, "fo24": {"y": "May 31, 2024", "p": "PlayStation 4, PlayStation 5, Xbox One, Xbox Series X/S, PC", "c": ["Max Verstappen"], "n": ["EA Sports Dynamic Handling", "Driver Career with Recognition system", "Challenge Career"], "m": null}, "fo25": {"y": "May 30, 2025", "p": "PlayStation 5, Xbox Series X/S, PC", "c": ["Oscar Piastri", "Lando Norris", "Lewis Hamilton"], "n": ["Braking Point 3", "My Team 2.0 as team owner", "Reverse layouts on some tracks"], "m": null}};
