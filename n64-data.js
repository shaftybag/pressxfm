/* N64 station song lists. One YouTube video per song: videoId|length|Artist - Song.
   No official uploads exist for this game, so these are fan uploads (owner-approved exception). */
const PRESET_VIDS = {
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
Da7256QXC-8|1:04|Kazumi Totaka - Ending`
};
const ABOUT = {"cr01": {"y": "1994 (arcade), December 1996 (N64)", "p": "Arcade, Nintendo 64", "c": [], "n": ["Coast-to-coast race from San Francisco to Washington, D.C.", "Midway arcade racer", "N64 launch-era port"], "m": null}, "cr02": {"y": "1996 (arcade), September 1998 (N64)", "p": "Arcade, Nintendo 64", "c": [], "n": ["Races across 14 countries", "Stunts added mid-race", "Championship mode on N64"], "m": null}, "cr03": {"y": "1999 (arcade), October 2000 (N64)", "p": "Arcade, Nintendo 64, Game Boy Color", "c": [], "n": ["Exotic locales including Tibet, Atlantis and Mars", "Last game in the original Cruis'n trilogy", "Kid-sized and novelty cars"], "m": null}, "wr01": {"y": "September 27, 1996 (Japan), November 1996 (US)", "p": "Nintendo 64", "c": [], "n": ["Realistic water physics", "Score by Kazumi Totaka", "Stunt mode"], "m": null}};
