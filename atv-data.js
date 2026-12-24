/* ATV Offroad Fury station song lists. One YouTube video per song: videoId|length|Artist - Song.
   Only songs with an official YouTube upload are included. */
const PRESET_VIDS = {
  a01: `PUSDt2LwYWU|3:02|Strawhorse - Atlanta
JWW8KK8kd1I|4:25|Ultraspank - Click
Zp8rD-Y25nE|3:47|Ultraspank - Crumble
4PqrPFwI7wA|4:22|Anthrax - Crush
_PcDBxwNS2g|4:19|Sevendust - Denial
xI-KMsbKWDo|3:18|Strawhorse - Fishbowl
Kfo1tWiL53g|3:46|Bender - Isolate
_oanJVP5Tg8|3:11|Primus - Jerry Was a Race Car Driver
_p19wJ-QKnA|2:52|Strung Out - Mephisto
0yHLTNyJbfQ|2:15|Strung Out - Scarecrow
T0_zzCLLRvE|4:26|Soundgarden - Spoonman
Uh8RiAWo3e4|2:54|Bender - Superfly
0-9SSpKfL_Y|7:20|Cirrus - Stop & Panic
zTuD8k3JvxQ|2:34|Alice in Chains - Them Bones
dVj35lPR9sE|4:10|Apollo 440 - Yo! Future
hEuvnbHQ9Io|2:44|Jan Cyrka & Toby Bricheno - Paranoia`,
  a02: `Nm4w01y8peE|3:50|Cypress Hill - Amplified
qJW_hv1b6Xc|3:19|Stereomud - Don't Be Afraid
AWjgS4O1Aes|3:20|Deadsy - The Key to Gramercy Park
k8p24b_RWfE|2:36|Riddlin' Kids - Pick Up the Pieces
TPwpPgrjqIA|2:48|Lostprophets - Shinobi vs. Dragon Ninja
oiBfIJ_iUyI|3:50|Quarashi - Stick 'Em Up
sZc6A9CoKps|3:53|Utah Saints - Techknowledgy
J27fuVJlTFQ|3:07|Systematic - Thick Skin
hq90ZrDrPGw|3:38|Filter - American Cliché
aNskpJlHbTs|3:31|Alien Ant Farm - Courage
XsZKrctSDaw|3:15|Jurassic 5 - What's Golden
tSpNQovouqk|4:32|Korn - Here to Stay
VSvlQmBEO_c|4:14|Mekon ft. Roxanne Shanté - What's Going on Mekon?
hYUuT6rQQFc|4:07|Garbage - Parade
xm6BpujzwcI|5:10|Blackalicious - Paragraph President
7ycj03v3KdM|4:15|BT - The Revolution
n4W31QsA8NA|2:43|System of a Down - Science
fTmdjCxijx0|3:23|Filter - So I Quit`,
  a03: `vTABPqiYJC4|3:07|The Mooney Suzuki - Alive & Amplified
nO6YL09T8Fw|2:48|Joan Jett - Bad Reputation
F6uW7q8mFOs|3:15|The Distillers - Beat Your Heart Out
UlPrgvJRnGs|3:09|Dirty Americans - Burn You Down
wgjkLhMgjuU|2:20|Spiderbait - Cows
5EHlk6MeEA0|2:11|Soulfly - Defeat U (Instrumental)
5XmLirrb91k|3:17|Red Tape - Dive Bomb
H19KzV1UHLk|3:53|Killradio - Do You Know (Knife in Your Back)
6fVE8kSM43I|3:35|Slipknot - Duality
z1KlB6AjQ4g|3:32|Thornley - Easy Comes
IcrCoHFUML0|3:58|Coheed and Cambria - A Favor House Atlantic
T45xjQWIJaU|1:42|Red Tape - Golden
a1lvU4fwIX0|2:51|Ween - It's Gonna Be a Long Night
RtLXIJIO6IY|3:45|Future Leaders of the World - Kill Pop
xKYD1N_Y-Gw|3:27|Future Leaders of the World - Make You Believe
UJCvbzTRKkQ|3:39|Borialis - Mightier Than the Sword
3tIC9t0014c|2:37|Less Than Jake - Motown Never Sounded So Good
owGmgOaLCuo|3:39|Steriogram - On and On
OkR1PM5Oi3s|3:24|Boss Martians - Opportunistic Girl
aL-470mgwTE|3:22|Acceptance - Permanent
js8pCCxcVuc|3:13|Good Charlotte - Predictable
irFD8rOijBU|2:55|Keith Urban - Rollercoaster
r_d8NhNmiRs|3:44|Pepe Deluxe - Salami Fever
9T0RhxWjcDs|2:26|Steriogram - Schmack!
tYwUeidiK54|3:36|Auf der Maur - Skin Receiver
ZCWEL0nCxGM|3:26|Crossfade - So Far Away
vQFa6XL-k7Y|5:47|Robert Randolph and the Family Band - Squeeze
3nLk5QTbbck|3:42|Less Than Jake - Surrender
_uUU40ecO7g|4:33|Chevelle - Tug-O-War
BU-97DAxeXI|3:42|Eighteen Visions - Waiting for the Heavens
c1yfygIW81s|4:21|Lostprophets - We Still Kill the Old Way`,
  a04: `vTABPqiYJC4|3:07|The Mooney Suzuki - Alive & Amplified
nO6YL09T8Fw|2:48|Joan Jett - Bad Reputation
F6uW7q8mFOs|3:15|The Distillers - Beat Your Heart Out
UlPrgvJRnGs|3:09|Dirty Americans - Burn You Down
wgjkLhMgjuU|2:20|Spiderbait - Cows
5EHlk6MeEA0|2:11|Soulfly - Defeat U (Instrumental)
5XmLirrb91k|3:17|Red Tape - Dive Bomb
H19KzV1UHLk|3:53|Killradio - Do You Know (Knife in Your Back)
6fVE8kSM43I|3:35|Slipknot - Duality
z1KlB6AjQ4g|3:32|Thornley - Easy Comes
IcrCoHFUML0|3:58|Coheed and Cambria - A Favor House Atlantic
T45xjQWIJaU|1:42|Red Tape - Golden
a1lvU4fwIX0|2:51|Ween - It's Gonna Be a Long Night
RtLXIJIO6IY|3:45|Future Leaders of the World - Kill Pop
xKYD1N_Y-Gw|3:27|Future Leaders of the World - Make You Believe
UJCvbzTRKkQ|3:39|Borialis - Mightier Than the Sword
3tIC9t0014c|2:37|Less Than Jake - Motown Never Sounded So Good
owGmgOaLCuo|3:39|Steriogram - On and On
OkR1PM5Oi3s|3:24|Boss Martians - Opportunistic Girl
aL-470mgwTE|3:22|Acceptance - Permanent
js8pCCxcVuc|3:13|Good Charlotte - Predictable
irFD8rOijBU|2:55|Keith Urban - Rollercoaster
r_d8NhNmiRs|3:44|Pepe Deluxe - Salami Fever
9T0RhxWjcDs|2:26|Steriogram - Schmack!
tYwUeidiK54|3:36|Auf der Maur - Skin Receiver
ZCWEL0nCxGM|3:26|Crossfade - So Far Away
vQFa6XL-k7Y|5:47|Robert Randolph and the Family Band - Squeeze
3nLk5QTbbck|3:42|Less Than Jake - Surrender
_uUU40ecO7g|4:33|Chevelle - Tug-O-War
BU-97DAxeXI|3:42|Eighteen Visions - Waiting for the Heavens
c1yfygIW81s|4:21|Lostprophets - We Still Kill the Old Way`,
  a05: `M_I-3KvhWMw|4:22|Aesop Rock - Zodiaccupuncture
xQhgaRVeKXk|3:11|Alkaline Trio - We Can Never Break Up
ejzxyMl1JEY|4:03|All That Remains - Follow
1WbVqS0SWAs|3:39|Andrew W.K. - I Want to See You Go Wild
Nv5kkI5X1QM|3:04|Billy Talent - Devil in a Midnight Mass
org1ITRGGNg|3:25|Black Stone Cherry - Rain Wizard
kXRDHcMDcjw|3:11|Bullets and Octane - Cancer California
DZyYapMZSec|7:20|DragonForce - Through the Fire and Flames
isEcR-VxnH0|3:14|From Autumn to Ashes - Love It or Left It
GSEA2L5OH2g|3:09|Living Things - Bombs Below
a46nK9KOeHo|3:33|Lostprophets - The New Transmission
DBlkfdVSgcc|3:43|Mercy Fall - Insurmountable
UObbXHzFaBQ|3:56|Punchline - Don't Try This at Home
JHaDI9X_Cs0|2:58|Quietdrive - Rise from the Ashes
94jNiRvh7Nc|3:29|The Red Jumpsuit Apparatus - Justify
zz_cgq44PMU|2:15|Scanners - Raw
H-10tkJV2Ss|3:03|Senses Fail - Stretch Your Legs to Coffin Length
26KXkAYDU1k|6:11|Strangeboy ft. Greg Nice - Hollywood
2gHwujK7yUI|1:24|The Vines - Gross Out
lPNtx57PW_s|3:04|The Walkmen - Tenley Town
RaFZXbnLjoA|4:03|Underoath - Writing on the Walls
NmeTCJvxILA|3:16|Wheatus - BMX Bandits
iFg71mORGGs|3:39|Monty Are I - Between the Sheets
Q3HWkHFrwgs|2:52|Saosin - Sleepers`,
  a06: `acIU7yxzJ70|3:09|30 Seconds to Mars - Attack
xQhgaRVeKXk|3:11|Alkaline Trio - We Can Never Break Up
isEcR-VxnH0|3:14|From Autumn to Ashes - Love It or Left It
ialeW8bdgd8|3:26|Priestess - Everything That You Are
FE8cvSaO9uE|3:03|Riverboat Gamblers - True Crime
H-10tkJV2Ss|3:03|Senses Fail - Stretch Your Legs to Coffin Length
u1mexmK6bDY|3:38|Audioslave - Original Fire
wl3NdrXW1tE|4:29|The Confession - Jealousy
otiAoYfpmXA|3:52|Damone - What We Came Here For
vSLpve2P9IY|3:04|Diplo - Newsflash
zdmPseD9hAo|3:00|Eighteen Visions - Victim
OeJ_ssZwCSY|4:33|El-P - EMG (Everything Must Go)
PYKB-TUtChc|2:50|End of Fashion - The Game
SlOcdqBbwEs|3:28|Family Force 5 - Cadillac Phunque
VVGYSUJL6Y8|3:12|Ima Robot - Creeps Me Out
oqdZpxkzNvc|4:09|Lamb of God - Redneck
jcD8CWIjctM|4:06|Monty Are I - In This Legacy
biIKL3qh0L4|3:58|Mutemath - Typical
bjeRz5q3fhw|1:31|Rise Against - Bricks
q0rZW6O9lXs|4:00|Rock Kills Kid - Raise Your Hands
70XAoFdY12I|3:14|Röyksopp - Go with the Flow
fDB1137M7KE|3:46|Someday Never - The Natural Trend of Breathing
LjNdE7yn4dU|3:55|Supagroup - Invincible Me`
};
const ABOUT = {"a01": {"y": "February 6, 2001", "p": "PlayStation 2", "c": [], "n": ["Launch-window PS2 racer from Rainbow Studios", "Freestyle stunt racing"], "m": ""}, "a02": {"y": "November 12, 2002", "p": "PlayStation 2", "c": [], "n": ["Online play on PS2", "Bigger open terrain"], "m": ""}, "a03": {"y": "November 2, 2004", "p": "PlayStation 2", "c": [], "n": ["Developed by Climax Racing"], "m": ""}, "a04": {"y": "April 19, 2005", "p": "PSP", "c": [], "n": ["First handheld version"], "m": ""}, "a05": {"y": "October 26, 2006", "p": "PSP", "c": [], "n": ["PSP sequel to Blazin' Trails"], "m": ""}, "a06": {"y": "October 31, 2006", "p": "PlayStation 2", "c": [], "n": ["Last game in the series"], "m": ""}};
