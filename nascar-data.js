/* NASCAR station song lists. One YouTube video per song: videoId|length|Artist - Song.
   Only songs with an official YouTube upload are included. */
const PRESET_VIDS = {
  nc05: `-kBtimrrt1w|2:23|The Hiss - Clever Kicks
gPI9221Gf4g|4:28|Submersed - Divide the Hate
UOkHvz9Drho|3:17|Seven Wiser - Life
MOfABKWH9Y0|3:36|Atomship - Pencil Fight
icRL9f5hfec|4:21|Saliva - Survival of the Sickest
Dg7b_Knpe4U|5:14|Foghat - Drivin' Wheel
9ulw0UXwoFs|3:10|Papa Roach - Not Listening`,
  nc07: `Ci_h4nJRga0|3:21|Breaking Benjamin - The Diary of Jane
oVdII2ZeopM|2:46|Gary Nichols - Going Fast
kksHRxruTZw|3:18|James Otto - Ain't Gonna Stop
jd427PmAWk4|3:22|The Pink Spiders - Soft Smoke
7d4tc1vOsKI|4:33|Shooter Jennings - Electric Rodeo
lix0oDoFb6U|3:11|Shooter Jennings - Steady at the Wheel
eQ61iibmkvE|4:04|Southern Culture on the Skids - 40 Miles to Vegas
szsXHm-tCm8|4:11|Trace Adkins - Southern Hallelujah
72_XpnL1weg|3:18|Van Zant - I'm Doin' Alright`,
  nc08: `JsCPpQ_cHPQ|4:06|Airbourne - Stand Up For Rock 'N' Roll
6SqfQBUYlBg|3:02|Big & Rich - Loud
dej4r3CvTjQ|4:49|Big & Rich - Radio
DCqCwJC7HRg|4:04|Black Rebel Motorcycle Club - Need Some Air
1NI1WzFAlTo|3:31|Blackberry Smoke - Up In Smoke
Zi4MWNAo9Ac|3:27|Bucky Covington - Empty Handed
m3-Csd_vrvM|3:11|Jason Aldean - Johnny Cash
4Hqe3jMHhvA|4:06|Velvet Revolver - She Builds Quick Machines`,
  nc09: `j2IyX5LXGyg|3:56|Airbourne - Runnin' Wild
AkMZ6fV3T_0|3:42|Airbourne - Too Much, Too Young, Too Fast
YvRowiuG0Is|3:50|Christian Kane - The House Rules
v1t6Ai4y5fU|4:39|The Parks - Born Into It
zMTK7aOBAuw|3:21|Jet Black Stare - It's Over
2GW3iArO-RQ|3:15|Jet Black Stare - Ready to Roll
bkMgjJbKPgo|3:34|Keith Anderson - C'MON!
WzsfJ4_O34Y|3:37|The Parlor Mob - Hard Times
3DZPGpaiPS4|4:03|P.O.D. - Condescending
_3bQ49ZUgG8|4:12|Rev Theory - Light It Up
ZQJA330yZV0|3:41|The Black Keys - Strange Times
R3UNQ061TN8|3:15|Theory of a Deadman - Got It Made
LoSiqwaKzWg|2:30|Third Day - This Is Who I Am`,
  nc25: `w0GfewGYR3g|3:36|Breaking Benjamin - Awaken
o4KgA44VBwI|3:07|Bryce Leatherwood - The Finger
s6JJ1qoS_0w|3:17|Eddie Rabbitt - Drivin' My Life Away
AJgYxVMPpTI|3:13|Killer Mike - Nobody Knows
TKRpYAFmnpU|3:51|Letdown. - Shipwreck
dN1NnCp0TVE|5:00|Molly Hatchet - Flirtin' with Disaster
VnTkH7ZvKKs|4:01|Royal Blood - Out Of The Black
3aR5e_mJHDM|3:32|Slow Joy - Pulling Teeth
LoheCz4t2xc|3:49|System Of A Down - Hypnotize
WuNLKoWOIEw|3:12|The Cadillac Three - Party Like You
K5kiS3jiBwY|4:31|The Dangerous Summer - Gravity
Fi6un2mcWV4|3:36|Whiskey Myers - Time Bomb`,
  nc26: `cs72v-2zjsg|3:34|Sick Puppies - All The Same
wwTRI4qlCTs|2:51|Nathaniel Rateliff & The Night Sweats - Cars in the Desert
-gYy0DyArs0|4:01|Stone Sour - Digital (Did You Tell)
B6pRse_MaCI|5:17|Tim Dugger - Mama Tried
AoGKh0S5BG0|4:10|Chevelle - Rabbit Hole (Cowards, Pt. 1)
7MMYhJzZoY8|3:33|Alien Ant Farm - Reasons
xnYIE1wq10k|3:47|Lainey Wilson - Road Runner
va8NH_zvb10|3:52|Citizen Cope - Son's Gonna Rise
g_AOvYiSa7w|3:33|Soul Coughing - Super Bon Bon
-p8GXZcdrIk|4:46|Lynyrd Skynyrd - Sweet Home Alabama
DyN3UOHX1MQ|4:24|Angels & Airwaves - Tunnels
-z32Aar4Bz4|3:51|Papa Roach - Wake Up Calling
DLbHfOhJNR4|3:55|Finch - What It Is To Burn
XI0KljAg8pU|3:31|Stephen Wilson Jr. - Year To Be Young 1994`
};
const ABOUT = {"nc05": {"y": "August 31, 2004", "p": "PlayStation 2, Xbox, GameCube", "c": ["Dale Earnhardt Jr."], "n": ["Fight to the Top career mode", "Chase for the Cup format", "Lightning Challenges"], "m": null}, "nc07": {"y": "September 5, 2006", "p": "PlayStation 2, Xbox, PSP", "c": ["Tony Stewart"], "n": ["Updated Fight to the Top mode", "Inside Line rivalries"], "m": null}, "nc08": {"y": "July 10, 2007", "p": "PlayStation 2, PlayStation 3, Xbox 360", "c": ["Dale Earnhardt Jr."], "n": ["Car of Tomorrow", "First EA NASCAR on PS3 and Xbox 360", "Chase Mode"], "m": null}, "nc09": {"y": "June 10, 2008", "p": "PlayStation 2, PlayStation 3, Xbox 360", "c": ["Jeff Gordon"], "n": ["Last EA Sports NASCAR game", "Sprint Cup Series license", "Jeff Gordon Racing School"], "m": null}, "nc25": {"y": "October 2025", "p": "PlayStation 5, Xbox Series X/S, PC", "c": [], "n": ["First console NASCAR game from iRacing", "iRacing physics engine", "Career mode"], "m": null}, "nc26": {"y": "2026", "p": "PlayStation 5, Xbox Series X/S, PC", "c": [], "n": ["Soundtrack curated by Dale Earnhardt Jr."], "m": null}};
