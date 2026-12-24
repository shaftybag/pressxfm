/* NBA 2K station song lists. One YouTube video per song: videoId|length|Artist - Song.
   Only songs with an official YouTube upload are included. */
const PRESET_VIDS = {
  k01: `ZtzNc2hyJqM|3:43|Redman, Busta Rhymes - DA GOODNESS`,
  k04: `MBgbTg4LNrA|3:13|Hazen Street - Back Home
D5TWXh83fkc|3:41|Abstract Rude - What Tyme Iz It?
A4l90dYKa-g|4:06|Haiku D'etat (Aceyalone, Mikah9, Abstract Rude) - Mike, Aaron, and Eddie
2R3i1RtYKko|4:36|Del The Funky Homosapien - Don't Forget the Bass
XJHtCG5wqYs|3:57|Heiroglyphics ft. Goapele - Soweto
xYGFIlAGdo8|3:20|Lyrics Born - Bad Dream
OsRJ6wXU6YM|5:11|J Boogie ft. Goapele & Capitol A - Try me
wWgzY0lgBOE|4:03|DJ Design - Soul Power '70
uGKaJ6LcmNg|3:29|Romanowski - Train Song
8Mme_bP3aIU|3:30|Abstract Rude - Through These Streets
Vku75UtpQxU|3:29|People Under the Stairs - Outrun
o3RBQCPYQUA|2:54|Romanowski - Up to No Good
FbZa0snsfYk|3:52|Bukue One - Watch Me Now
mQoW6t7JiTE|3:27|RJD2 - Act 2
dLxAOgxRpiQ|5:06|Romanowski - Why?`,
  k05: `6YkbioGWggQ|3:40|Aceyalone - Doing My Job
Gym2Qm1eny8|2:25|Aesop Rock - Bazooka Tooth
44E0yQ8U4Ug|3:59|Afu-Ra - God of Rap
w2TBFGptOJ8|2:43|Blackalicious - Excellent
JsmhdUxGCQo|4:24|Common - The Movement
1LCUeGi11Z8|4:17|Disco D - Work That
Tnu2itjsvK0|3:55|Disco D - Six AM Funk
QQRuW6XFXX4|4:06|DJ Godfather - First Contact Breakdown Mix
32dkDLRFEk8|3:42|DJ Godfather feat. Starsky - Chopper
nl_A7_VhqO4|3:34|DJ Godfather - Rock It Don't Stop
sxsdpW3S53I|4:27|DJ Godfather - Playa Haters in Dis House
4xMjqc5O-f4|3:46|DJ Godfather - Rodeo (Instrumental)
YxFlF80d1TQ|3:25|Ghostface feat. Trife da God - Milk 'Em
JygO5WyMidg|3:52|I Am - Turn It Up
bGAzwwbdaAM|4:19|Jean Grae - The Jam
53u8MKWB1MA|3:38|Little Brother - Carolina Agents
ZbKexKpEoT0|3:54|Lyrics Born - Big Money Talk
RLi0mn6oYZM|5:18|Meat Beat Manifesto - Wild
Cj6BjZXH-8Y|3:56|Oh No - The Ride (Instrumental)
T96QQUVadr4|1:54|RJD2 - Schoolyard Scrimage Outro
jBT7Q9NzExQ|1:00|RJD2 - Schoolyard Scrimage Intro
v-hnOhD_MOg|2:44|Skillz - 2K6
3Hc5EhgIEuo|3:51|Zion I - Ride`,
  k06: `RNPKdjaAwOk|1:01|Dan The Automator - Intro
IuwuTvGyoq8|3:08|Slim Thug - I Love This Game
lrzHBotuYbQ|3:10|Rhymefest - Bang the Ball
uF9p9_Ox4Is|4:02|Hieroglyphics - Don't Hate the Player
aQNmVOb4_Rs|3:59|Aceyalone ft. Rakaa - Champions
mTsD44WWmQg|3:37|E-40 & San Quinn - Baller Blockin'
D60HuVJJIpk|3:49|Ghostface & A.G. - 2K007
66sdWXjQOas|3:36|Lupe Fiasco ft. Evidence - Catch Me
aaZYhtViFA4|4:22|Mos Def & Anwar Superstar - Here Comes the Champ
hTrwSJqJIaE|4:21|Chali 2na - Anchor Man
QE1afZJSvqI|4:09|A Tribe Called Quest - Lyrics to Go (Remix)
t7ulbk8sGvc|3:37|Zion I - Fade Away
TcM9viQdgIo|3:40|Abstract Rude - Fourth Quarter
SqS8X-5aIns|6:22|Afrika Bambaataa - Planet Rock
bSPKWCIZD0I|4:19|The Crest - Heart Shaped Box
yaur7uo01X8|3:27|Deep Rooted ft. Brea - La La
SdvJwhxu1rI|4:26|DJ Godfather - Pump
Ik-zzt9E1x0|3:32|DJ Godfather - Scientific
MUN2hL1R4Q8|2:55|DJ Godfather - Be Quiet
PmaADwoP-io|3:53|DJ Godfather - Under the Abyss
BGAaiBkEEos|4:54|DJ Godfather - First Contact
4xMjqc5O-f4|3:46|DJ Godfather - Rodeo (Instrumental)
2Zb1tDe6vNQ|3:39|DJ Nasty - Ballers from the D
v5I5VkNOrNc|3:38|DJ Nasty - Pop Wit It
tEUkQNrT82k|3:44|Ithaka - What U Gotta Do
cMzSw0cELBw|3:52|Ithaka - Dine N Dash (Instrumental)
j0KLr8Wexxs|4:33|Ithaka - Seabra Is Mad (Instrumental)
Ih9VpHIskQk|4:29|Wax Tailor ft. The Others - Walk the Line`,
  k07: `zBUHvS40jT8|1:55|J Dilla ft. Q-Tip & Talib Kweli - Lightworks
CWMR7jWLnaI|3:16|J Dilla ft. Common - E=MC2
iOKMWSR2Aio|3:16|Run-D.M.C. - Sucker MC's
NSD11dnphg0|4:15|The Stone Roses - Fool's Gold
H5-Mf2dMneM|4:14|Breakestra - Getcho Soul Together Pt. 2
ggD17fHSMaw|2:52|Fishbone - Skankin' to the Beat
GpZSIq_Xb2M|3:00|Tommy Guerrero - Molotov Telegram
cby4vjy23xI|3:32|Percee P - Throwback Rap Attack
RqlSwJazH2w|1:23|Quasimoto - Chrome Dreams
Gnhnks1rt9Y|3:14|Devo - Through Being Cool
hYAe5rpyIrI|4:39|Quantic - When You're Through
U5Kj6P-fMt0|7:40|Cut Chemist - Bunky's Pick
kj0YiMJZfJQ|2:13|Billy Ball & The Upsetters - Tighten Up Tighter
JH0eNsUzgF8|5:17|The Highlighters Band - Funky 16 Corners
qkN3BYufcf4|3:51|A Guy Called Gerald - Hurry to Go Easy
vmPCGBcNvoo|4:47|Baron Zen - Turn Around (Peanut Butter Wolf Instrumental Mix)
SCLMk6e5VHs|3:52|Finley Quaye - Ultra Stimulation
fS5BAS7-OxE|3:06|Ernie & The Topnotes - Dap Walk
tYWzk7Qw1vw|2:45|The Fabulous Jades - Cold Heat`,
  k08: `9f5C_R25OLo|3:26|The Cool Kids - 2K Pennies
Xf1YF_MH1xc|3:35|Beastie Boys - Root Down
Hb25qkXiMMk|3:33|Santigold ft. Switch & FreQ Nasty - Creator
LvI69CV4bsM|2:57|Dangerdoom - Sofa King
5aNWNXQIld4|3:19|Brand New Heavies - Jump N' Move
a-mAK3uB2_0|4:40|The Pharcyde - Passin' Me By
JGqzdEmjAUE|3:20|Dawn Penn - You Don't Love Me (Extended Mix)
PqX1SkYpNJQ|3:28|N.E.R.D. - Spaz
alku-x9VPc8|4:12|Ursula 1000 - Step Back (Deekline & Ed Solo Remix)
YB9MydR-DeM|2:34|Mommy and Daddy - Pretty Loser
jNreFqgOsto|3:02|Mochipet - Sharpdrest
1Z77Mc2xL7o|4:27|Nickodemus - Funky in the Middle
4swZgKFv0Ho|4:02|The Limp Twins - Moving Closer to the Sofa
Jdt0JCzLuos|6:01|Skeewiff - Light the Fuse
u_R9fId_Rqo|2:48|Gnarls Barkley - Going On
XdfwqlaGeM4|3:07|The Meters - Cissy Strut
S15oUfslxl8|3:00|The Heavy - Coleen
FH3t1g4N03I|4:03|Blockhead - Duke of Hazzard`,
  k09: `1OUo_45CxOQ|3:31|Ace Hood - Top of the World
22yp93TTGeg|3:28|Chali 2na ft. Beenie Man - International
319MnwStI08|3:34|Chali 2na - Lock Shit Down (Instrumental)
wGiCoAXJEwY|3:45|Flo Rida - R.O.O.T.S.
PH4JPgVD2SM|3:59|Kanye West ft. Young Jeezy - Amazing
WRmBChQjZPs|3:33|Matisyahu - One Day
MmZexg8sxyk|3:48|MGMT - Electric Feel
3dcXhkxODHw|3:19|Saul Williams - List of Demands (Reparations)
nPhYXMzUlDg|4:48|Vincent Van Go Go - Do You Know (Twelve's Reclaim)
VrurenhpPxE|3:38|K'naan - Wavin' Flag
qq-IE3DmwoA|3:47|Adam Tensta - My Cool
rrWroX5v_Xo|3:15|Akala - The Edge
4dqixf2Dp1U|3:50|Donnie Bravo - Run Away
heLnZ4uK8sE|3:49|Iglu & Hartly - In This City
_Vai418Pc3M|3:24|Izza Kizza - They’re Everywhere
VxqUr2aJDSI|3:02|Kenan Bell - Like This
we_czU9sJ3g|4:51|Metric - Help I'm Alive
qi6JdELgrxA|3:41|Metronomy - Radio Ladio
8oKQSAt4c4c|3:42|Miike Snow - Black & Blue
4ohkCQp4xL0|3:55|Ratatat - Falcon Jab
Fk8qcGOtBFw|3:53|Ratatat - Mirando
NCld8h3WCpQ|3:33|Santigold - Unstoppable
OZQoLKfwgn4|2:59|Fujiya and Miyagi - Sore Thumb`,
  k10: `rWsvkW6rKkQ|4:21|Big Boi - Shutterbugg
2lTB1pIg1y0|4:02|Drake - Over
FlnqWFBAkzY|3:28|Kidz In Space - Downtime
OkC_oi0ksuw|1:57|The Alan Parsons Project - Sirius (Chicago Bulls theme version)
1J7afRfNnTE|3:36|The Brunettes - Red Rollerskates
e0mcE0yFUb8|3:21|Chicharones - Little by Little
rVsbJyMzjyU|3:30|The Constellations ft. Asher Roth - We're Here to Save the Day
uWWG75lLemA|3:42|Dan Black ft. Kid Cudi - Symphonies (Remix)
pm4G3KrUMc8|4:41|Delorean - Deli
Bm1asJIE8yg|2:56|Failsafe - Hope
bCIDv2-y3ZM|3:26|Failsafe - Only If We Learn
1RBVf19HxZU|2:44|Hogni - Bow Down
0VJaJ9fO8Xg|3:14|Middleman - It's Not Over Yet
FFVetfm2134|4:23|Rakaa ft. Aloe Blacc - Crown of Thorns
DuDCLSui7Kw|3:41|The Redland - So Far
jYRqihWjNbU|2:50|The Russian Futurists - Paul Simon
0Ln3QDNXOzo|2:21|The Russian Futurists - Precious Metals
T8ONgNCAfPs|3:15|Sonny Bones - Rise
mYf5nQad-So|2:49|Two Door Cinema Club - I Can Talk
XgMbyVJNU64|3:20|Yung Automatik & Bayroot Productions - Go Hard or Go Home
qU7qmHWA4-8|4:21|Dux Jones - Pourin' It On`,
  k11: `UWt1y8tSXHE|3:28|Travis Barker ft. Yelawolf, Twista, Busta Rhymes and Lil Jon - Let's Go
6yp6PUhcm98|6:34|Cyhi Da Prynce - Sideways (2K Remix)
_shxzlTRK44|3:56|Kurtis Blow - Basketball
GyA8zfouG4Y|3:59|Friendly Fires - Skeleton Boy
a_96YVSV-sk|4:26|Machinedrum - Let It (edIT Remix)
xVWxLjlYEJk|3:12|Aceyalone ft. CeeLo Green - Workin' Man's Blues
jQHW8kp-obQ|3:22|Chiddy Bang ft. Q-Tip - Here We Go
B__vtB450bQ|4:34|Zion I ft. Rebelution - Many Stylez
lJdXmur09Ww|3:58|Duck Down All-Stars 2 - Shout the Winners Out (2K Original)
A5GYOsKLp6o|4:39|Middle Class Rut - New Low
uFm749jvHK0|3:44|Bassnectar - Cozza Frenzy
-f0MTDcCVgc|3:49|Ancient Astronauts - Still a Soldier
Xy_bQ01z7C4|4:17|See-I - Haterz
qvErrmMZNVY|3:59|James Pants - We're Through
co43u14IfpM|3:07|Shinobi Ninja - Rock Hood
zWuhexANoAk|3:50|Dels - Shapeshift
f_CUt7gTVv0|3:18|Hudson Mohawke - Thunder Bay (Instrumental)
oc6r7gyvcuk|2:36|Mr. Chop - Intermezzo 2 (Instrumental)
3_IUmwI3zWE|3:36|Kid Mac ft. Mat McHugh - Hear You Calling
1QPJ-OTK5AU|4:09|Thunderball - Make Your Move
Ax-4KWsOcRE|1:11|The Freeze Tag - The Shuffle (Instrumental)
AYRSXBpvlRU|3:00|The Death Set - It's Another Day
On9e3EIu3yA|3:49|Project Lionheart - They Come Back
JOTuuGb6teA|3:23|Jamaica - By the Numbers
rJOsjP33nF4|4:09|Bad Meets Evil (Eminem & Royce Da 5'9) - Fast Lane
pn8XU0DcMMQ|3:21|XV - Awesome`,
  k12: `dvgZkm1xWPE|4:02|Coldplay - Viva la Vida
K0HSD_i2DvA|4:02|Daft Punk - Around the World
2TN-kDEKxF0|3:53|Eric B. & Rakim - I Ain't No Joke
0qXmxVySMzw|4:59|Justice - Stress
VTYXVwrWz4Y|4:18|Jay-Z - On to the Next One
vzUHPOZXnhY|2:53|Jay-Z - Public Service Announcement
QZHDoFqH-9E|1:58|Jay-Z - Pump It Up (Freestyle)
ztygmWtWCjQ|5:15|Jay-Z, Rihanna & Kanye West - Run This Town
9tkiQdhSuRk|4:19|Jay-Z ft. Kanye West - The Bounce
CBJtzEKetBM|3:09|Too $hort - Blow the Whistle
7Dqgr0wNyPo|5:34|Kanye West - Mercy
_fr4SV4fGAw|7:28|Kanye West - We Major
PH4JPgVD2SM|3:59|Kanye West ft. Jeezy - Amazing
e5PnuIRnJW8|4:08|Nas - The World Is Yours
ChNBMA-soXA|4:56|P. Diddy ft. The Notorious B.I.G. & Busta Rhymes - Victory
36_4xjLFjM0|3:13|Phoenix - 1901
YMPF6lpM0XM|4:10|The Dirty Projectors - Stillness in The Move
yoYZf-lBF_U|4:25|Mobb Deep - The Shook Ones Pt. II
Tg9cN2A7-cA|3:46|Santigold ft. Spank Rock - Shove It
qvn1ev1b6Q4|3:46|Roy Ayers - We Live in Brooklyn, Baby
AxNX5M_XSeA|3:59|The Hours - All in the Jungle
19KstSgU-c0|3:50|U2 - Elevation`,
  k13: `Je9xFam2Jms|3:22|Big K.R.I.T. - Cool 2 Be Southern
ui08lLeuHrk|3:35|Cris Cab - Paradise (On Earth)
Pkgeai985rA|4:21|Coldplay - Lost!
5NV6Rdv1a3I|4:09|Daft Punk ft. Pharrell Williams and Nile Rodgers - Get Lucky
RubBzkZzpUA|5:21|Drake - Started From the Bottom
j5-yKhDd64s|4:19|Eminem - Not Afraid
B4dGisSbGYw|4:21|Fly Union - Long Run
1V_xRb0x9aw|4:27|Gorillaz feat. Del Tha Funkee Homosapien - Clint Eastwood
ktvTqknDobU|4:21|Imagine Dragons - Radioactive
pik1dRC8dTA|3:21|Jadakiss ft. Ayanna Irish - Can't Stop Me
35KDNqGEd7g|3:49|Jay-Z - The Ruler's Back
EHhobtwob64|4:55|John Legend ft. Rick Ross - Who Do We Think We Are
HAfFfqiYLp0|5:28|Kanye West ft. Rihanna - All of the Lights
GHHzj6R_EnM|4:16|Kendrick Lamar ft. Mary J. Blige - Now or Never
2zNSgSzhBfM|7:04|Macklemore & Ryan Lewis ft. Ray Dalton - Can't Hold Us
6HQ3AdE4jDw|4:44|Nas ft. Puff Daddy - Hate Me Now
YkADj0TPrJA|4:43|Phil Collins - In the Air Tonight
yyDUC1LUXSU|4:32|Robin Thicke ft. Pharrell Williams - Blurred Lines
6ImddR-lugM|3:44|The Black Keys - Elevator
Zs3cyuXSFII|3:12|The Black Keys - Howlin' for You
YKeCc09b4LY|4:40|Sian Cotton - Almost Home`,
  k14: `Q6TLWqn82J4|4:22|A Tribe Called Quest - Scenario
SqS8X-5aIns|6:22|Afrika Bambaataa & Soulsonic Force - Planet Rock
lWel_VtIujA|4:00|Basement Jaxx - Hot 'n Cold
wvkCE9F9X-0|3:56|Black Rebel Motorcycle Club - River Styx
4b6P12eiLpo|4:55|Busta Rhymes - Dangerous
TjWAWcx4xdE|4:13|Clipse - Grindin'
h4MqAJ2H9c4|4:08|Death from Above 1979 - Romantic Rights
u1xrNaTO1bI|3:46|Depeche Mode - Personal Jesus
YPzxQgwyqoE|6:41|Junior - Mama Used to Say
T6QKqFPRZSA|3:58|Lauryn Hill - Doo Wop (That Thing)
f2JuxM-snGc|3:20|Lorde - Team
SFUYbp1o4no|3:04|Major Lazer ft. Pharrell Williams - Aerosol Can
cODB1G47pgM|4:46|Missy Elliott - On & On
6ZktNItwexo|4:03|No Doubt - Spiderwebs
0OWj0CiM8WU|3:48|OneRepublic - Love Runs Out
3vDRDwwYi_E|3:36|Pharrell Williams - How Does It Feel?
cdp9W5rxKqA|4:01|Pharrell Williams - Hunter
IDC5yOSuCv0|4:00|Pharrell Williams ft. Gwen Stefani - Can I Have It Like That
3NFqqUoh3BI|4:26|Ratatat - Seventeen Years
C6jElKMMOWM|3:39|Red Hot Chili Peppers - Suck My Kiss
Hb25qkXiMMk|3:33|Santigold - Creator
GtUVQei3nX4|4:23|Snoop Dogg ft. Pharrell Williams - Drop It Like It's Hot
3kX9JoOUORE|9:45|Strafe - Set It Off
oE2U01cUHE0|3:25|The Black Keys - Everlasting Light
xgkIDKyEP0I|5:05|The Rapture - House of Jealous Lovers
_l09H-3zzgA|4:25|The Strokes - Under Cover of Darkness`,
  k15: `UqenyJdCYow|2:44|DJ Premier ft. Papoose - Hold the City Down
CfznmfmXf2U|3:46|Gang Starr ft. NYGz, H. Stax - Same Team, No Games
DhPtRA7zieE|3:36|Nas - Made You Look
7xxgRUyzgs0|4:53|Living Colour - Cult of Personality
FeYBHzlVSZE|4:39|Jeru the Damaja - You Can't Stop the Prophet
skdE0KAFCEA|2:14|Ramones - Blitzkrieg Bop
xFK_fe9cvZw|4:50|DJ Premier & Bumpy Knuckles - More Levels
I-SIJwiq0zA|2:47|PRhyme - U Looz
4w4ZHukivB8|4:23|DJ Khaled ft. Akon, T.I., Rick Ross, Fat Joe, Baby, Lil Wayne - We Takin' Over
r_dh16HQkqQ|3:35|Ace Hood - Hustle Hard
78hT0H8nt_E|3:19|Rick Ross ft. T-Pain - The Boss
QL6TLmxw7GM|4:32|Jay-Z - Where I'm From
UX6K7waag5Q|3:58|Wiz Khalifa - We Dem Boyz
djE-BLrdDDc|5:05|Ace Hood ft. Future & Rick Ross - Bugatti
xiVY_yPgvMs|4:14|Nas - Represent
WRc4lH6_bEU|4:03|DJ Khaled ft. T-Pain, Ludacris, Snoop Dogg, Rick Ross - All I Do Is Win
nxwCBrNSbOQ|4:35|J. Cole - Rise and Shine
GLyP0B2Q-R4|5:09|Fergie - L.A.LOVE (la la)
78El9Q-_WzU|3:50|Imagine Dragons - I'm So Sorry
KJ2lsG3I8IU|4:24|M.I.A. - Y.A.L.A.
pKDABrZ418c|6:48|Machine Gun Kelly (credited in-game as MGK) - Till I Die (Cavs Version)
s0PZYWA4LoM|4:35|Drake - 0 to 100
NHG1_ejTveo|3:22|IAMSU! - I Love My Squad
mIMMZQJ1H6E|3:59|Santigold - Disparate Youth
u_R9fId_Rqo|2:48|Gnarls Barkley - Going On
GyA8zfouG4Y|3:59|Friendly Fires - Skeleton Boy
K1SKj0jV-6M|4:12|LCD Soundsystem - Time to Get Away
Tg9cN2A7-cA|3:46|Santigold ft. Spank Rock - Shove It
j8sb_Or0FUs|3:34|OneRepublic - Everyone Loves Me
WSN4dVeGRV0|4:30|RJD2 - Clean Living
3Hc5EhgIEuo|3:51|Zion I - Ride
9FLmkFboW-U|3:15|The Flaming Lips - The W.A.N.D. (The Will Always Negates Defeat)
1RBVf19HxZU|2:44|Hogni - Bow Down (to no man)
e0mcE0yFUb8|3:21|The Chicharones - Little by Little
Jv6CBAEdq9A|4:27|Rael - Vejo Depois
6ACl8s_tBzE|4:15|Calvin Harris ft. John Newman - Blame
X46t8ZFqUB4|4:07|Zedd ft. Selena Gomez - I Want You to Know
U-5QuXxtY2Q|3:39|Emicida & FeFe - Bonjour
BN4k3mnJteo|3:13|Ana Tijoux - Vengo
YqeW9_5kURI|2:59|Major Lazer & DJ Snake ft. MØ - Lean On
sqZngMccFv0|4:25|Club Dogo ft. Arisa - Fragili
FjHJ7cX6z6E|4:24|AM444 - Lies (Jay. Soul Truth Remix)
BAdLRRbzOv4|3:47|Bag Raiders - Shooting Stars
DYz-LjtiVOc|5:17|Dynamic Duo & DJ Premier - AEAO`,
  k16: `fhiZR64qLvs|3:22|Imagine Dragons - Friction
Rl3ELiPXFRo|3:48|Imagine Dragons - Gold (Remix)
k2WcOdz96ko|3:37|K.Flay - Blood in the Cut
X4V-R2Z9E1c|4:06|Nico Vega - Beast
Ic8YJ0mRYEk|3:09|Paper Route - Writing on the Wall
sUUXrTNJApM|4:51|Stokeswood - Forget
bqDrftAxYpk|3:56|The Moth & The Flame - Red Flag
qSg1hJZVoL4|3:55|Tigertown - Lonely Cities
oyK-kD55s4o|3:55|Tor Miller - Carter & Cash
CTI8JWnT8EI|4:14|A Tribe Called Red ft. OKA & Chippewa Travellers - Maima Koopi
CncbXK6vURA|3:24|Chairlift - Romeo
c2EJMd7ZN7w|4:37|Grimes - Kill v. Maim (titled as KVM)
UUe9rnucPoU|2:20|Grimes - SCREAM (Instrumental)
OsCfufAp2tM|3:26|Grimes (credited as Hana) - California (Remix)
vd4aLl6A_o4|3:30|Lizzo & Caroline Smith - Let 'Em Say
IHECoY-gzq8|3:44|Now, Now - Thread
drsQLEU0N1Y|4:27|OutKast - Rosa Parks
Hb25qkXiMMk|3:33|Santigold - Creator
ESxDzsv3CkI|2:58|The Internet - Special Affair
debIyWS6Byc|4:18|Action Bronson - Actin Crazy
ksjvMToth6M|3:30|Drake - Hype
D7hNP_zDs9Q|3:29|Drake - Pop Style
urmfyMOv8DQ|3:23|Future - Ain’t No Time
avFq9errZCk|4:36|ILOVEMAKONNEN ft. Drake - Tuesday
X-vCNmpyVdI|3:42|Majid Jordan - Every Step Every Way
Ockhq8E2FrA|3:46|PARTYNEXTDOOR ft. Drake - Come and See Me
MQOG5BkY2Bc|2:51|Skepta - Shutdown
7ZpiErgcBcU|3:27|Dougie ft. Pitbull and 40 Cobras - On Purpose
bSfpSOBD30U|5:49|G-Eazy x Bebe Rexha - Me, Myself & I
BjLBB-TMa84|3:31|Jamie xx ft. Young Thug & Popcaan - I Know There's Gonna Be (Good Times)
n3GfToH_l4g|3:46|Jay-Z - Heart of the City (Ain’t No Love)
sO9cBXRcBvo|3:38|Kiiara - Gold
CdfJfbiW6h4|4:20|Diddy - Workin
zVMwlP3J76U|3:52|Sam Sparro - 21st Century Life
A-LEiOzXHWM|3:35|SBTRKT - Wildfire
YLCm9lP-3Uk|3:33|Alison Wonderland - I Want U
1ZoqgBtOrxM|3:24|CRO - Melodie
KDXOzr0GoA4|2:40|Jain - Come
UbL_QdnLusA|4:36|Kali Uchis - Ridin Round
Hm1yCY29CBk|3:21|Lil' Kleine ft. Ronnie Flex - Bel Me Op
Jy9aKEENYJw|6:30|Marcus Marr & Chet Faker - Learning For Your Love
v1_wCBjurGM|2:58|Sofi de la Torre - London x Paris (MACE Remix)
FSnAllHtG70|4:25|The 1975 - The Sound
Nj_J9FxYwzk|3:58|Posso - Tidal Wave
uBleajJy60c|3:20|Linda Lind - All Night Long
9qwy0vVxHK0|2:54|Linda Lind - Burning
Spt-dRkyy1I|2:55|Linda Lind - Reckless Behavior
rLKmXovPVP8|4:13|Gang Starr - ALONGWAYTOGO
M34OelgSlKI|3:36|Rakim - When I B on Tha Mic
CvF4VrVcpg0|2:48|DJ Premier - Pee-An-Oh
i1ChTi9bO-s|4:40|The Four Owls - Think Twice
VC4ORS5n9Hg|3:58|Nas - Nas Is Like
zRZDVhs9xWc|4:22|PRhyme ft. Dwele - You Should Know
w9x5Vxrw1I0|2:30|Joell Ortiz - Sing Like Bilal
B6DYRkrCTx8|2:31|Blaq Poet - Ain't Nuttin' Changed
mWdLy9o8btE|2:56|Gang Starr - Now You're Mine
xnI8JEW7Ty4|4:12|KRS-One - MC's Act Like They Don't Know
M94XzHozS_g|4:26|Torii Wolf ft. Dilated Peoples - 1st (Remix)
Yid-UtHPpeI|3:53|Jeru the Damaja - Come Clean
i6Fqd0WOBjw|3:58|Dilated Peoples - Good as Gone
JFGXlTb2ovA|1:52|Big Shug - I Am Somebody
ZOGEZpWpX_4|4:13|MC Eiht ft. Young Maylay - Runn the Blocc (Remix)
gWDwW78Q-aA|3:53|M.O.P. - Ante Up (Robbin Hoodz Theory)
n54-lt55PzM|3:05|Big Shug - Spit Six
1BJrkGADMX0|3:24|Jadakiss - First 48 (Intro)
Zfz4vMiduj8|3:16|MC Lyte - Stop, Look, Listen
K-H3K1hhfKA|4:20|Papoose ft. DJ Premier - Turn It Up (DJ Premier Remix)
SviM0EzTEdo|3:47|The Game - Born in the Trap
OilKLOOBEdA|2:38|Torii Wolf - Shadows Crawl
9aFoR-CVIGQ|3:45|Jeru the Damaja - My Mind Spray
HFhVJbgK3Sc|4:17|PRhyme ft. Joey Bada$$ - Golden Era
eXDU9um19HM|3:19|The Weeknd - Secrets
WREJHHrmn6A|5:33|Mary Jane Girls - All Night Long
FxwrLLlQwBw|4:06|Whodini - Freaks Come Out At Night
6zNf3VZaosM|3:46|Special Ed - The Mission
0hiUuL5uTKc|3:54|Montell Jordan - This is How We Do It
YqVIogQxTCI|5:41|Buju Banton - Ring The Alarm (ft. Tenor Saw)
X7IxTx9gBAM|4:10|Ini Kamoze - Here Comes The Hotstepper
odXROw5Jz3g|4:01|Lil Uzi Vert - Money Longer
drprt4Dft7Y|3:26|Drake & Future - Jumpman
Ekqu_Ku7nuY|3:40|DJ Esco - Too Much Sauce
2y-edrXIZjA|4:43|Future - Blood on the Money
9VY8Be0TSsc|3:12|2 Chainz - Big Amount (ft. Drake)
K_9tX4eHztY|5:23|Future - Low Life (ft. The Weeknd)
3gt-rxxs-RQ|2:56|Future - Wicked
2odzD0dnDLI|3:40|Future - Maybach`,
  k17: `SSW9HLYVH5g|3:24|Mase - Feel So Good
LaTGrV58wec|4:07|C+C Music Factory - Gonna Make You Sweat (Everybody Dance Now)
hgdw3BsUfFE|4:33|Naughty By Nature - Hip Hop Hooray
RvV3nn_de2k|4:40|Sammy Hagar - I Can't Drive 55
aqXW57WM9TA|3:17|X Ambassadors feat. Jamie N Commons - Jungle
0UIB9Y4OFPs|4:56|Def Leppard - Pour Some Sugar on Me
GSoQDaXh144|3:22|Busta Rhymes - Put Your Hands Where My Eyes Could See
yoYZf-lBF_U|4:25|Mobb Deep - Shook Ones Pt. II
OkC_oi0ksuw|1:57|The Alan Parsons Project - Sirius (New version)
-JfEJq56IwI|4:01|OutKast - So Fresh, So Clean
nGBLlFMn9Xc|4:12|Fitz and The Tantrums - The Walker
X27IfAgzhTY|5:29|Scorpions - The Zoo
qs0ou8b9GS8|4:47|Pete Rock & CL Smooth - They Reminisce Over You
x7KIOFaqZeY|5:50|Puff Daddy feat. The Notorious B.I.G. & Busta Rhymes - Victory
fXJc2NYwHjw|3:35|Souls of Mischief - '93 Til Infinity
yYhTJU4hHkI|3:49|Big Gigantic feat. Logic & Rozes - All of Me
vvPeJLcK2Lk|4:14|Anderson .Paak feat. ScHoolboy Q - Am I Wrong
52gLOlRP6PI|3:31|The Shelters - Birdwatching
VZGwnMPWvoQ|3:38|Pitbull feat. Steven A. Clark & Ape Drums - Can't Have
uhUlubcBoDA|4:15|Future feat. The Weeknd - Comin Out Strong
Eg2ps6KtGRI|3:32|A Tribe Called Quest - Conrad Tokyo
KWqOJ44nTxk|4:42|THEY. - Deep End (Tarro Remix)
zqflC-as2Qo|2:58|Lil Uzi Vert - Do What I Want
H5NqIsnyTG8|3:44|Panic! at the Disco - Don't Threaten Me With a Good Time
u2RqkL6KFUo|3:13|Vintage Lee - Hennythings Possible
tvTRZJ-4EyI|3:04|Kendrick Lamar - HUMBLE.
OPkWYTUiPTo|3:46|Eric B. & Rakim - Know the Ledge
AGdK9-wrXNY|2:58|Dribble2Much - Let It Fly
mBRsCbKt0KQ|3:31|Cousin Stizz - Living Like Khaled
VC4ORS5n9Hg|3:58|Nas - Nas Is Like
GzU8KqOY8YA|3:49|Sean Paul feat. Dua Lipa - No Lie
pBdVsDC4vpA|3:57|Drake ft. Quavo & Travis Scott - Portland
vehdGO-zIY8|3:44|Shy Luv - Shock Horror
7ADgCeYJMN4|3:38|Onyx - Slam
2svrlzRpIPk|3:26|PnB Rock feat. A Boogie wit da Hoodie - Stand Back
DrtdwD7_c6k|2:36|Joey Bada$$ - Victory
__uxcAniKfc|4:25|Dame D.O.L.L.A. - Wasatch Front
_zhR6d6LDzM|4:09|Nas, Dave East, Lin-Manuel Miranda, & Aloe Blacc - Wrote My Way Out
TxCcR1h09O8|3:09|Linda Lind - Hush
GMhtz17F2KQ|4:28|RL Grime - Aurora
tyU_n_5tQww|4:18|Salmo - 1984
omREmwQOgBQ|4:10|Take a Mic - 4 Vérités
6Mgqbai3fKo|3:19|Shakira feat. Maluma - Chantaje
8bjjoIJaaLU|3:54|Emis Killa - Cult
zw1XLrZ-Spg|3:35|GTA & What So Not feat. Tunji Ige - Feel It
ToyuZwTO068|4:20|Roosevelt - Fever
L3wKzyIN1yk|3:18|Rag'n'Bone Man - Human (Rudimental Remix)
qUp_aa00NdM|3:05|Woodie Smalls - Tokyo Drift
CcnKq8xGfn4|3:54|Dame D.O.L.L.A. ft. Dupre - Shot Clock`,
  k18: `_RDVOYOW-rs|2:59|A$AP Twelvyy feat. A$AP Ferg - Hop Out
w8uTJqLWFbA|3:20|Alison Wonderland & Buddy - Cry
s5hE51YO1lE|3:09|Angel The God - The Life
FRG3DzGYQQk|4:08|BADBADNOTGOOD - Speaking Gently
f7VokfmltY8|3:00|Ball Park Music - Hands Off My Body
crO4csq2pJ4|3:03|Bishop Nehru - Driftin'
ah2q_b9KdfU|4:42|Black Veil Brides - The Last One
7lKl_YvTizw|3:22|BROCKHAMPTION - ZIPPER
LsoLEjrDogU|3:43|Bruno Mars feat. Cardi B - Finesse (Remix)
iqgfEucWUVI|3:24|Cal-A feat. P-Lo, Rexx Life Raj & Nef The Pharaoh - We On It
xhOPiPwpEHQ|2:59|Childish Major - NoEyeInTeam
L3zDecVqCIg|4:42|Dilated Peoples - Live on Stage
nonEwV8KBLs|3:05|Dribble2much - Ankle Bully
k2qgadSvNyU|3:44|Dua Lipa - New Rules (Alison Wonderland Remix)
QKoZY18_R3w|2:39|EMoneyOne11 & Skippa Da Flippa - Swervin
7YAAyUFL1GQ|3:50|Fall Out Boy - The Last of the Real Ones
M10ZmEz_uT4|3:16|Frisco, Shorty & JME - Go Thru Face
pwdNcS_KpYg|3:30|G Herbo - Man Now
_tGiigGPs9E|2:34|Higher Brothers - Chanel
dzt4yEuFWAM|3:22|Jerreau - Really Got It
PFirmUhBC7w|3:13|Keys N Krates feat. Tory Lanez - Music to My Ears
K5-f1Bnltu8|4:33|King Krule - Dum Surfer
Jir-7B3vkmQ|3:52|Lil' Flip - Game Over
InGtiEXQyF0|4:10|Lil' Troy - Wanna Be a Baller
bncb3dm8K7g|3:27|Lil Uzi Vert - Sauce It Up
oRArmtMA9AI|3:14|Marshmello feat. Leah Culver - Fly
HI-mXMr8glQ|6:38|Migos - Stir Fry
76O3w4pt0CA|3:29|Miguel feat. Travis Scott - Sky Walker
7ZAYzLjQAd4|3:42|Mike Jones feat. Slim Thug & Paul Wall - Still Tippin'
qwEZGsf_MXA|3:39|Nef The Pharaoh - Big Tymin'
4PPHoCymPEA|3:33|PARTYNEXTDOOR feat. Halsey - Damage
hOYAZPRBK60|2:02|Pi'erre Bourne - Hacked My Instagram
U-uadpyaPU8|3:27|P-Lo feat. E-40 - Put Me on Somethin'
0rkprvDvCB0|3:49|PRhyme - Rock It
ReCv64PVR3A|3:00|Rexx Life Raj feat. Kembe X - Flightman
Ml90FJK-emo|2:50|Rich Brian feat. Offset - Attention
VWoIpDVkOH0|3:06|Sheck Wes - Mo Bamba
f6suaDGWmOo|3:42|Skepta - No Security
WM5yCRiSQPY|2:54|SOB X RBE - Anti
BBDMXxdnJHg|2:25|Supa Bwe feat. Xavier Omar - Up Right Now
g8DGrc1uh7I|3:25|The Beatnuts - No Escapin' This
xBcpaB8lq44|3:19|The Gap Band - Outstanding
XblV5A1PlDo|3:22|Three Days Grace - The Mountain
OogtUQWYHck|5:09|Toro y Moi - Mirage
KnZ8h3MRuYg|4:43|Travis Scott - Antidote
HioPaqrdZvA|2:57|Travis Scott - A-Team
khWaiSmdo2Q|3:43|Travis Scott - Sweet Sweet
wrvN87l3s08|4:17|Trippie Redd feat. Travis Scott - Dark Knight Dummo
4wAu7KaMYPg|4:11|Young M.A. - Practice
6ONRf7h3Mdk|5:23|Travis Scott - Sicko Mode
2a8PgqWrc_4|4:32|Travis Scott - Stargazing`,
  k19: `NH1wkRWdqSk|3:39|J.I.D ft. BJ the Chicago Kid - Skrawberries
SlSNHEfnqn8|3:10|Juice WRLD - Hear Me Calling
S2qjSbdtFJY|3:57|EARTHGANG ft. Young Thug - Proud of U
06oA6TE5h_Y|3:19|Calid B - Mansa Musa
nCglrp951YI|4:06|Offset ft. Travis Scott & 21 Savage - Legacy
Tztc73r8348|2:45|Benny Blanco, Tainy, Selena Gomez & J Balvin - I Can't Get Enough
GnF1S-WedwI|2:38|XXXTentacion - whoa (mind in awe)
8cJ7kufF5I4|2:57|Bad Bunny ft. Diplo - 200 MPH
fM6gAa5oZok|6:11|Jay Prince - RUN IT DOWN
NhSyqwHTUOw|2:56|Gunna - Big Shot
j0BlmF2cv0Y|2:08|Dribble2much ft. Problem - Dribble2much
xnI8JEW7Ty4|4:12|KRS-One - MC's Act Like They Don't Know
6SkDR6PpnI4|2:37|Dribble2much - Swishhh
4ApKKfyZuVY|3:14|Run The Jewels ft. Joi - Down
cJWgF22UOIU|3:21|Cousin Stizz - Butterfly
TrFldU08260|3:16|Dreezy - Play Wit Ya
vn4ViCsrw9k|2:10|Q Da Fool ft. Kenny Beats - Win
7AocLuDCQjY|3:33|Billie Eilish - MyBoi (TroyBoi Remix)
2m6nGyM8kTs|5:06|YUNGBLUD & Halsey feat. Travis Barker - 11 Minutes
RoS5EvwC0xA|3:12|1K Phew, WHATUPRG - We Did It
Em1uK7KKc6o|2:49|Post Malone, Roddy Ricch, Tyga - Wow - Remix
FbA5noYxuKc|2:57|Saba feat. IDK - Beautiful Smile
OkIjRPo1CW0|3:53|Tobe Nwigwe, David Michael Wyatt - I'M DOPE
AVrNHI4RdPM|7:28|Nipsey Hussle - Grinding All My Life
WRf33KFgPfI|3:36|Belly ft. Nav - Maintain
r3HCilj6KYM|3:11|Meek Mill ft. Anuel AA & Fabolous - Uptown Vibes
m_h2xTcMHP0|3:44|T-Pain ft. Lil Wayne - Goat Talk
YrbgUtCfnC0|4:23|Zedd, Katy Perry - 365 (KUURO Remix)
AqG0EGTqjVI|3:49|Aaron Taos - Control
dMI_7klSfkM|3:33|BLESSED - Superfly
gqU9vRjUvPk|4:50|Deniro Farrar feat. JAYWAYSOSA - Ran Off
t0pryRrJvfI|2:36|Ariana Grande & Victoria Monét - MONOPOLY
Ahq4blDfU5s|3:18|Mötley Crüe - Live Wire
ir6nk2zrMG0|3:55|Calvin Harris, Rag'n'Bone Man - Giant
lFPWcn68nz0|4:01|IDK - Digital
v8PRzHXYcII|4:38|Offset ft. J. Cole - How Did I Get Here
H-07kKBZcZA|3:25|Campfire ft. Shane Eli - Superhuman
PpJLgLY3X9k|2:52|Higher Brothers - 16 Hours
yMAk7h9ajoc|3:37|Jane Holiday - Something To Believe In
AnG5OJ43LF8|3:18|Kairo x Sha'Ki - We Came to Win
24QaheLr1Yc|3:38|Pardison Fontaine - Rodman
zwQ3j5XDnls|4:00|Ray Moon - So Sorry
3tfbEyaDLuw|3:53|The Seige - Back Up
1LyFnFxDfXI|3:06|Bishop Nehru - IN MY ZONE
I7-47-xgf0w|3:02|Rexx Life Raj & Kenny Beats - Moonwalk
lJTRVX9R5EA|5:16|Drake - Nonstop
zh4J-yW3LHw|3:53|2 Chainz ft. Ariana Grande - Rule the World
-iNpdrhzDxI|4:05|Gang Starr - Bad Name
C8vugpEB9nY|4:31|Idris Elba ft. Kah-Lo - Ballie
f093Uo3J6s8|2:09|Tobe Nwigwe - WE GOT NEXT
eQw6lSes4iA|2:31|1K Phew feat. nobigdyl. - Bigger Than Me
e1TQpnFY9h8|2:49|24kGoldn - Games on Your Phone
qLPC3FoGFns|3:58|Nach - Bienvenido Al Mañana
nrU9o0gPOZc|3:24|Dayne Carter - G.N.S.L (Intro)
uCu7-bIFHWs|3:00|Dayne Carter - Pull Up
x8TI0OL2M2Y|2:38|Higher Brothers feat. J.I.D - Do It Like Me
uWDkQCcxwCY|3:36|Mister V feat. Rowjay - Saint Laurent
6X1PVce3Gwo|2:37|Moe - Outta There (Prod By. Ayo N Keyz)
was67UDs0cA|4:20|Channel Tres feat. JPEGMafia - Black Moses
gBSoGly_els|2:24|Mister V - AGAMAGOHENMAPOKE (I Got My Gun in My Pocket)
1YIoFzBwu4c|2:43|570JV - My Soul
ytyCBe_VHco|2:03|Anonymuz - Rockstar
JYCgbvJZ5Zg|3:01|Bravo - Diamonds
imd3rP9wjXg|3:48|Fourtee - Freeze
7mIi3IKxzOc|2:48|Lee Bezel - Big Duffy
7n5sEEg0i9s|1:41|Q - I Might Slip Away If I Don't Feel Nothing
x9Cfk_kZkfM|3:01|Quantrelle - Momentum
ZeU1Rvxcu84|2:09|Swoosh God - Just Do It
tfSS1e3kYeo|2:57|Travis Scott - HIGHEST IN THE ROOM
xZOmsK74-c0|3:38|Roddy Ricch feat. Gunna - Start Wit Me
nUEqPtVGIpE|3:07|Lil Baby - Whoa
bBjaRzqWA50|3:31|ScHoolboy Q - 5200
X7ztPmiEsG8|2:44|Trippie Redd - UKA UKA
HnFyDUMNIEk|4:00|pineappleCITI - Recognize
V9OiWaPJOfc|4:00|Warm Brew - Fame
mOHjf3OUz5g|3:07|Gavin Haley - Long Game
uGnWKWnklaQ|3:35|NGHTMRE & Gunna - CASH COW
TquvWn_1y6Y|3:24|Kaleb Mitchell - Get It
F0V-QMUnGUY|3:48|The Aces - Strong Enough
jM9_hw5nsXA|2:45|Erick Lottary - Ball Is Life
m5L47sNRyds|3:21|The Future Kingz - 3 Vets
R32-Zooy5s4|3:49|Armani White - 2maro
yJxG0KFcRgI|4:06|Rae Khalil - Maria
ZJp5g7eyS9M|2:49|jusLo - Wristwatch
C8bvM99-1mI|3:03|ill Nick & Tre Aces - FourThirty
_6iHAJ7-5i4|2:25|Stizzy Stackz - Road 2 Riches
Y5FZB7Ps2Rs|3:28|Peezy International - Assist
-ZiBqP74US8|1:53|$wave - Woah
LpaSQCjolyo|1:48|Curtis Roach - WJIT
8eHhwsk3s2k|1:50|Aaron May - Yung Hustla
ijR54MCrV8g|4:01|Maxine Ashley - Lobster
i4mld3fP1eE|3:59|Shepherd - Gametime (2K Edition)
MwTUySAIJc8|3:18|Puku - Move Right Past`,
  k20: `7JCbYOoIdBw|3:50|Dame D.O.L.L.A. feat. Snoop Dogg and Derrick Milano - Kobe
4NRXx6U8ABQ|4:23|The Weeknd - Blinding Lights
HIwAI05Y1fU|3:48|Jack Harlow - WHATS POPPIN
sM5FSFQCVLk|2:16|Roddy Ricch - Gods Eyes
swDam6Hrsm8|3:36|Juice WRLD - Let Me Know (I Wonder Why Freestyle)
9FPanB5Q1a0|2:55|Anonymuz ft. Denzel Curry - No Threat
xOjy0tL5EuA|3:26|Lil Baby - Sum 2 Prove
kGNU84hATy8|2:25|Stormzy - Bronze
kx7P_ENnDPE|3:11|JACKBOYS, Pop Smoke, Travis Scott - GATTI
PEEoaKwwxbg|2:55|Polo G, Stunna 4 Vegas & NLE Choppa feat. Mike WiLL Made-It - Go Stupid
JS2EGhR0-LE|2:45|A$AP Ferg - Value
yUEgDjS6sYM|2:36|Little Simz - Venom
5fbZTnZDvPA|4:55|The Strokes - Bad Decisions
oorVWW9ywG0|2:53|Pop Smoke - Dior
rgV4KRVUnN4|4:26|Lil Tjay ft. Jay Critch - Ruthless
JO7eGxGh5nI|3:19|J Hus - Fight for Your Right
6ljSbN0Pg28|3:06|CHIKA - CROWN
74y3GMYvZV4|4:53|Rick Ross ft. D. Wade, Raphael Saadiq & UD - Season Ticket Holder
xeA7sqs0yi0|2:36|YoungBoy Never Broke Again - Red Eye
R1eWteO5z34|4:19|Che Lingo - My Block
rTVjstuyuJU|2:04|Tory Lanez - Broke in a Minute
zNxnwRBLnzU|4:25|Lauren Declasse - Evisu
KzZCDgevliM|3:42|Ocean Wisdom x P Money - BREATHIN'
PxCeCWecDOE|4:13|Pure Bathing Culture - Dream the Dare
VBaAOiFHP8A|1:54|Chris Patrick - SWISH
x8PqVrVYoyM|2:36|Jay Critch - Cameras
51SD43kxyJc|3:35|Wale feat. Rick Ross & Meek Mill - Routine
f5Qz6xFeuGU|3:11|Jerreau - SAME TEAM
63XzcR4HXUo|2:49|Tarik - Don't I?
2KwneyfHWnM|2:42|Red Cafe - I Want All the Bags
gq7VDRGMwhI|3:21|Boy In Space x unheard - Cold
CXUVpqaCTRk|2:59|Abderly - Racks
57VR5sTIlGE|2:52|Stix - Any Other Way
OS55H1my8j0|2:24|Samwyse - $ & Problems
9KJk6FtWmxU|3:21|Chaz Marcus - Balmain Belt
ok8yzk51HwM|3:27|Rae Khalil - THEYKNO FREESTYLE
1B3vurQYxvk|2:45|Malz Monday - How It Is
HfSQ1Room90|3:28|ELO - Alarm
owvHuGnRlLk|2:42|Sage English - 3 Pointer
zb7jVDxUraI|2:51|Black$tar - Game Time
Rd3DcMIlZpk|2:06|Erick Lottary - Savage
xz1WctXB2lU|3:03|ill Nicky - Photograph
9Z0Dy7-Xxk4|2:57|Zebbo - BALL
JnHwX_CtEkM|3:31|Avidince - Wave
baDO9ejpwoc|3:13|Ro$$ Mac - A Dub
xc-bB67KSwA|2:20|Jared Anthony - Mayday
F3Wloi2XpU8|3:52|Flight Gang DraE - Hoop Dreams
G9-XNrgKqIY|3:34|2 Chainz ft. Ty Dolla $ign & Lil Duval - Can't Go For That
AKiC2mm8eVE|3:25|2 Chainz ft. YoungBoy Never Broke Again - Save Me
9GflUzunIpU|3:53|2 Chainz ft. Latto - Quarantine Thick
bjOpebOcMDw|2:53|2 Chainz - Lambo Wrist
SLoNq94eEgM|2:55|2 Chainz ft. Lil Uzi Vert & Chief Keef - Free Lighter
h70ljX25Bf8|3:35|Lil Baby Feat. Lil Uzi Vert - Commercial
ViV0u4RFlKk|2:33|Dreamville ft. J.I.D - Big Black Truck
cM4kqL13jGM|4:20|Digable Planets - Rebirth of Slick (Cool Like Dat)
OlWhr_3jkJ4|2:06|Lee Bezel - OFF THE LEASH
8_oOES_uKPI|2:08|Pop Smoke - Invincible
loowVwE4wVk|2:21|CHIKA - INDUSTRY GAMES
cxN4nKk2cfk|5:04|A Tribe Called Quest - Buggin' Out
9W2kKMRXraU|4:56|AG Club - Columbia
zZCqkZzpT6c|3:32|Dave - Professor X
vRkmRvwLaBY|3:00|REASON - Show Stop
lEuVJjWloSs|3:08|Dribble2much - One and Done
1tGl7RYTMCM|3:27|IDK & Juicy J - SQUARE UP
5Pc7TJZUx8o|3:33|James BKS feat. Q-Tip, Idris Elba & Little Simz - New Breed
tjMHy2yEM0w|2:40|Jay Critch - Dreams in a Wraith
5Di20x6vVVU|3:26|Juice WRLD ft. Marshmello - Come & Go
veDvew-rqrQ|2:32|KILLY - OH NO
UmjpA6uW3v8|3:04|Lil Wayne ft. Big Sean & Lil Baby - I Do It
vFXJiJSC9GE|2:16|Maniscooler x Kamakaze - Shanghai
H9F9NowCjD4|3:37|Ocean Wisdom x Ghetts - LOWRIDER
q_9sFj5zCGI|2:35|pineappleCITI - Believe
ZjVAGAkpgHw|3:15|Popcaan - Promise
p2Znmk-nPOk|3:05|Rich Brian ft. Guapdad 4000 - BALI
Sff7Kc77QAY|3:28|Run The Jewels feat. Greg Nice & DJ Premier - Ooh LA LA
JGJviMg84lI|3:28|Russ ft. Rick Ross - GUESS WHAT
zDEmHo0Uo5A|2:26|SAINt JHN - All I Want Is a Yacht
KLso1t03Sgs|2:33|Stormzy - Handsome
9E7jKxVSvBk|2:27|Sky Katz - Back At It
gs-MtItyOFc|6:13|Tame Impala - Breathe Deeper
utCjuKDXQsE|4:20|Tame Impala - Lost In Yesterday
nlfj3TMuU_s|2:58|Travis Barker, Wiz Khalifa - Drums Drums Drums
nEmehcK7KfQ|3:55|Tyla Yaweh ft. Post Malone - Tommy Lee
1NUR7gHj5gU|2:30|.shy - Break The News
KfXxnVEYwWo|3:26|2xSammy - Ball Harder
RPP-8tcEc-k|3:29|2xSammy - 2 Official
JMmc3RZLLpQ|3:10|451 - BEST INTEREST
CrC3_ztSX1k|2:22|AB (Antonio Brown) ft. YDtheBest - Home From the N.O. (prod. by Siouyari)
n-SQ5s6SpAI|2:08|A.G Roid - ON ME
wvf7qWqW0II|3:02|Alexis Renee - Racks
7tfzxp4JCq0|2:25|Anonymuz - Unless
at-krUGcCpQ|2:40|Ariaa - 661
VQCptnZbu1o|2:48|Ayo Breeze - OverTime
huKRBK58G-k|3:29|B1uan - BETTER
SQCGG3A_8fM|2:33|Bryce Oliver - Living Legend
QnqwIEg5eSQ|2:58|Chief Armand - Talk Game
zt6MxaRQTPY|3:21|Christof Hunte - Break Time
uCoBpq9szcY|3:55|CHRYS THOMPSON - Aerials
p6DuInWUgRA|2:54|Craigy F. - Up Now
weNVWpnf2yU|3:17|Decarlo Tatum Jr. - On Go
BwBOnIdRi7s|2:44|Dot Cromwell - MOOD
-ebu5Vye7W8|2:40|Dre nello - All Hype
xtbx_y20bc8|2:49|Edo 100 - OVERTIME
VE06_9PNM00|2:25|Epthemars - Zoom
nLrTY9MYKs0|3:12|Erick Lottary - Word
4OXHpvVf1sw|2:47|Figuero Jones - Chief Spinner
-g2fiqyT0_w|3:06|First Name Shayne - The Motive
SLx5EL78VUU|3:00|Geechi Da Don - Want It All
ANV4mwvWVJE|2:53|Glory - That Boy Good
tH0J8zZrYpg|2:26|Holt - Dance With Me
t-asz2z-438|2:34|iivrson - Pressure
HLvPqmKGMLs|2:03|iivrson - Money Callin
H5HIOmhSwLw|4:04|ill Nicky - California
5-tpNbqfADI|4:44|Iman. - Hello
nl8byj0sLV4|2:16|iZZE - Porsche Dreams
QHpcNSlNP5E|2:07|JAY VOSS - Take It From Me
SDJMQf_t0gU|2:07|JAY VOSS - They Gonna Follow
fkC6ceOJ3fA|3:25|Jaywop - Carousel
TYuT_1YIfrk|3:00|Jevon Alexander - Mamba Mentality
1h3Yg6uBVJQ|2:45|Josh Dominguez - DOUBT
dzI7NLZ8GTc|3:32|KC Carter - Someday
v0_oW339Dqc|2:06|Kai Ca$h - Ghost
iXVl94nS0C8|1:45|Kai Ca$h - $tunna
QF9VFRL1FU4|2:58|kj feeds - WORK
wT03HCiGXnE|4:12|KuuL - WIN
SyRLYXEQ7cE|2:35|Lando Ameen - KAMS REVENGE
4fIITLs22Yg|2:14|Loovy. - I DO THIS.
qDBuC2tSvl4|3:25|Loretta Mars - Post Up
mTQD7A4dJIc|3:33|Mille Manny - ALL IN
LMK5Zx_M-RU|2:53|Neo Sohl - Big Dreams
UEvYQEuCdA0|3:16|Nique - UP HIGH, DOWN LOW
LB9U7AJWqPU|3:05|Noah Sims - Theatrics
6xfSEikZDOE|2:20|O Fresh - Hype
qMcMWW2MP-c|4:56|O Fresh - WWW
KHF6PMovAow|2:41|Orrin - HARLEY
xZAb_xHYbqA|4:03|OTW Kilo - Juice
BitlWO8wLYI|4:09|OTW Kilo - Stack That Money
6Rv6OH7frWA|3:23|Ponce De'leioun - Be About It
hu2sAaJ8ZWk|2:02|Ron Suno - Ball
ClxsW0D8B0s|2:46|Runup Rico - Life or Death
U3POPrA601Q|3:01|SNUBBS - Masked Up
rnKwiYEBcLc|3:33|SONNY NITEZ - NO TOMORROW
XJbfRjkW-HA|2:14|Splash Zanotti - VIBRATE HIGH
A8WM0xpplqM|2:46|Swoosh God - Main Topic
KmNzKk5Ir0U|2:26|Tariq Lloyd - You vs. Yourself
_mjHTQp1FvA|2:29|Tariq Lloyd - Championship Rings
_WC2-g2RT3Y|3:12|The Royal Waev - Passport
IC1hMxwbMGg|3:00|The Seige - Run for Your Life
45fmMo_LgUQ|2:36|Tizzy Stackz - Red Light
0dleknSgVhY|2:43|TRVP BRAZY - Every Season
2wAd_p9FxbQ|2:45|Vuccini - Watch
O8PH2lLfM8Y|2:39|Wes Blanco - Gimmie That
hFPZ-RDwZzw|3:45|X Nikko - Rendez-Vous
Jtt5wvKnkHM|3:26|Xpress - Keep Ya Head Up
MsZGhgdlcHI|2:35|YSB Tril - Do The Most
c3joFmGjfHw|3:09|YUNG CORY - Movie
8h1X83mKaw4|2:09|YUNG CORY - Hustle
J2bBdIF4FL8|2:17|Yurms - I Spy
uIf7I9mp0fg|3:44|Yurms - Back in Action
Ouk7lKKVT9Y|1:43|Zachary Jordan - Toy
8tajV2H8sng|3:56|I.T. Official - China Bulls
MQS9P7MsEk8|4:32|Carl'eone - I Got Next
Ye8NQ_V093A|3:27|Warcub - My World
YJgRy-ZDU7s|3:15|CRUEL HEARTS CLUB - HEY COMPADRE
VaitOfmI2aA|2:44|Remiri - The Rise
jRc7Vhb0b6Y|3:22|Vinnin - Top of The Game
wK-GOpuLJ3Q|2:11|Delly Everyday - Same Game
r2P219p_T5o|2:45|Caleb Isaiah - Legend
J0XipXw9V4o|2:30|Scotty Valid - UP
SiYrKCf25DM|3:38|Jupiter Ki - $20Mill
WDeXjOJ_IGE|3:05|Zane Smith - 24 Hours
Y-OrJQbtoHc|3:33|Smoovebeendidit - Hands Tied
f30Dp134BCE|2:48|Skippa Da Flippa - Win Again
ouzhcuyguLQ|1:54|10k.Caash - Left Knee
qyfL_W2ep4I|2:58|A1 Illa - Elevating`,
  k21: `glgPZmSwC4M|4:21|Louis Cole - Weird Part of the Night
zCewP3CEJ38|3:59|Freddie Gibbs & The Alchemist - God is Perfect
_xJUCsyMQes|3:22|Saweetie feat. Doja Cat - Best Friend
veJFhiDbjQs|4:25|Jazmine Sullivan feat. Anderson .Paak - Price Tags
Dm6hcG5GT24|4:24|People Under the Stairs feat. Camel MC - Acid Rain Drops
_VRyoaNF9sk|3:55|Travis Scott feat. Young Thug & M.I.A. - Franchise
1YzXZN37stw|3:38|DaBaby - Practice
kUhHdASVjGs|2:47|BLXST feat. Ty Dolla $ign & Tyga - Chosen
BrgQDsgwC0E|1:50|Medhane - Na FR
np9Ub1LilKU|3:00|Jack Harlow - Tyler Herro
EZ4rDmKsk7o|3:04|JJ Doom - Guv'nor
chqs92fhilA|4:56|Danileigh feat. DaBaby - Levi High
zipMEqEFrws|2:28|Smino feat. Bari - Summer Salt
e2U3I_-MjSo|3:16|Beenie Man - Who Am I
smVoxgny20U|2:25|Bishop Nehru feat. MF Doom - Meathead
an7nUiBnzHk|2:44|Academy - Lockdown
IoFOXgIme9M|3:59|Thundercat feat. Ty Dolla $ign & Lil B - Fair Chance
IN37ZSTxisI|3:43|Machinedrum feat A$AP Ferg, Mono/Poly & Tanerelle - Star (A$AP Ferg Remix)
qBWhc4qbsjo|3:34|Metro Boomin feat. Gunna - Space Cadet
u0LaoQks5mY|3:16|Migos feat. YoungBoy Never Broke Again - Need It
7vfnAY4fCbo|3:57|Gunna feat. Young Thug - DOLLAZ ON MY HEAD
W_CHl3UHtKo|4:25|Mick Jenkins feat. EARTHGANG - The Light
XHA-QM-q-3E|3:17|SAINt JHN feat. Future - Roses (Remix)
ANzgMYgoJsA|6:20|Dreamville, EARTHGANG & J. Cole feat. Smino & Saba - Sacrifices
N7oBVZTr9pQ|2:05|Seers - Twilight
Bo1ohmIZQQw|3:23|Frisco - Half Full or Half Empty
CYqQpPGbeYY|3:05|Princess Nokia - Gemini
HlBh4QG9lI0|2:27|Aitch - Safe to Say
mV30rcc30o4|3:37|Pi'erre Bourne - 4U
sP9t8WGDwfg|2:37|Juice WRLD feat. Young Thug - Bad Boy
7PBYGu4Az8s|2:54|Megan Thee Stallion - Body
5o2TeJ211Zc|2:34|Night Lovell - Alone
grO-f46KSrg|3:21|Higher Brothers - Empire
1H6xw0B3phU|2:36|Moneybagg Yo - Time Today
jsLL6MTOHG0|2:26|24kGoldn - Outta Pocket
E3Vo9S7RrLA|2:39|Bartees Strange - Flagey God
akmGJiUBlCg|5:08|Mello Music Group, Stalley, Joell Ortiz, Namir Blade & Solemn Brigham - Black Rock
cx15TNUGik0|4:21|Oddisee - Shoot Your Shot
wt_0zxgXoUU|2:56|Audio Two - Top Billin'
8o5BHH9U2Mg|4:53|Robyn - Missing U (Weiss Remix Edit)
JmDvTxGeJuY|3:30|Little Dragon - Hold On
7CXI5QBN1sA|2:44|Dribble2much - Showtime
DhPtRA7zieE|3:36|Nas - Made You Look
RZFDS7SIid4|3:13|Boldy James & The Alchemist feat. Freddie Gibbs - S.N.O.R.T.
Jf3Nmim1kaM|3:42|Insightful - Last Time
Q8d3hzB9iSQ|2:28|Young M.A - Successful
BRdRbLucHq4|2:48|IDK & Offset - Shoot My Shot
m7ylUoY8M5A|2:48|Badda TD feat. 42 Dugg - Feel Like a Boss
_q3lFjLxP7U|3:44|Dom Dolla - Pump the Brakes
SHLnZf6mwow|3:36|Lion Babe feat. Busta Rhymes - Harder
xfjQ27hhkPY|3:50|EARTHGANG - Top Down
H8NEnmUI99g|2:41|Jordan Lyles - We're Here
wxsqn_bhmUY|3:43|TRDMRK feat. Guilty Simpson - Fall in Numbers
u8ULHmJiGbw|3:34|The Lamonts - Starting 5 (2K Remix)
uPh7SCyZIvI|2:27|Brandz - Roll the Dice
f3qvXKRUNNo|3:24|Kay Eye - Out Fuh Blood
RAiYLyiIW3c|2:46|Eriq Trilly - 4th Grade (Freestyle)
K6qrX5HtbYg|2:39|BuddieRoe - Follow Me
-ibM0VOjq7k|2:22|E.R.A. - The Come Up
TyPxmDHvpDA|2:49|Pascall feat. Erzo - No Sheep
cd1XA0LdoQA|3:33|Sak Pase feat Keenan The First - Wet
NjDBw6NwIJE|2:04|Swayyvo - Never Lose
LHF7VJkL2Xs|2:00|Qajim - Max Volume
9sAZYWDi-MQ|3:19|Jay Morris - Don't Mind Me
ncwp2EIKqrE|3:05|KALAN - Scoring
bgWb_7Tp5bU|4:50|Shrike! x Sheridan - We Need Heroes
CoJk2LMWEAc|2:39|BEENZINO - Monet
s5cYXknsDbY|2:51|Eladio Carrión - Eladio Carrión: BZRP Music Sessions #40
FsF3o9XNcN8|2:58|MORAD - MORAD: BZRP Music Sessions #47
t490zXLrQDE|3:03|Snow Tha Product - Snow Tha Product: BZRP Music Sessions #39
xIFGODKcsKA|4:45|Westside Gunn feat. Conway the Machine & Benny the Butcher - George Bondo
9I7IJtgk2xM|3:41|Conway The Machine feat. Method Man - Lemon
bo2RjeDYd6g|3:19|Benny The Butcher feat. Freddie Gibbs - One Way Flight
-ynm4H8IyhY|4:16|Griselda - DR BIRDS
cxgpwRSKspA|3:52|Ghetts feat. Skepta - IC3
m9DZ-O34LwE|3:02|Mello Music Group, The Lasso & Open Mike Eagle - GOLD GLOVES
84d64ets6sY|3:03|Melii & 6LACK - You Ain't Worth It
yjbiik9Wb5s|2:27|24kGoldn - Yellow Lights
2eFOITdO5Q4|2:20|Lee Bezel - LONG DAY
NCFSbipfFVM|3:00|EARTHGANG - Powered Up
iASCmOXuDrU|2:22|Mick Jenkins - The Fit
-zYcqo-8VV4|3:50|Smino - Spinz
FfAqs_si5RM|3:47|Lo Village - Lost in America
PMIi1Tu4ZzI|4:20|Jordan Lyles - Mike Jackson Effect
RxIqj4vzRCg|2:43|Smino feat. Valee - KRUSHED ICE
YdSOEAmPFis|2:21|Sky Katz - Bounce Rock Skate
mMI1QWz3QbU|3:39|G Yamazawa - Yao Ming
VTU7ZbtDciU|2:58|pineappleCITI feat. Serious Klein - All My Shots
6-jZUkvkHe0|3:42|Year of The Ox - Stampede
yHy0AGcLm0c|3:07|Dom Kennedy - 6th Ave (Intro)
uolSh4_0LEk|2:14|Oren Major feat. Djay Cass - My Time
gsKZjWyf9dk|2:25|Yoza - Problems
BseHPjzJmPE|4:00|ULTRA BEAST feat. Mudnoc & General Vega - 360 Windmill
-765aM_xIvs|3:00|Coco & Breezy feat. Dawn Richard - U.
pqixU1iIeJQ|2:52|Dom Kennedy - By My Lonely
8GGJclyPT-Y|2:42|Scoodii - Ya Manz
x5E5cI0j5pM|2:32|KhalilKhalil feat. Bezo - Stamina
feasD5oMeX0|4:14|KhalilKhalil feat. Wavy Josef, Kadren & K-Wicks - Beat the Block Up
BwB9QX7jBCg|2:52|KhalilKhalil - Hustle Vision
UtbWk64iiCg|2:59|Coco & Breezy - Convo
Bbdww8QRk7s|4:47|Kritta feat. Ucantkilljawsh - Yokin
Eq1nQnL5ZbQ|3:17|The Hollies - Long Cool Woman (In a Black Dress)
aJ5IzGBnWAc|3:58|The Score - Born for This
tX5DBdZFHgA|3:04|Brandz - Me
P9SdQSXMTPk|3:53|BuddieRoe - Flying Into Fire
W6M-wo1Pn_s|3:14|E.R.A. - All Star Freestyle
PNpQpYFeJZo|2:51|Eriq Trilly - Silence of the Lambs
GFzSwxiUotQ|4:52|Jay Morris - What Lies Beneath Me
LPRYkMtn-xI|4:41|Kay Eye - Hades
7xA181qT2Dc|2:26|Pascall - Don't Panic
hvws5dwmcvo|2:44|Qajim - Ballin
GjCv-O1AMGs|3:36|Swayyvo - RED
2K0q74jtV8s|4:39|The Game - Dreams
5McDktuzVos|2:48|Freddie Gibbs - Weight
B7M6cMrgFrI|4:12|People Under the Stairs - The Effects of Climate Change on Densely Populated Areas
DfvDlXAWRTk|2:34|Swízzy - OLD WAYS
WbHfQgVi1GA|2:25|24kGoldn - 3, 2, 1
tQZS2E8Ay9w|3:54|The Lamonts - Face of The Franchise
BuzJ5NArvgw|3:08|Thundercat - Them Changes
HdImM__iStg|2:31|NxWorries - Lyk Dis
latYpZ5yvrI|4:25|Boldy James & The Alchemist - Giant Slide
5SejM_hBvMM|4:02|Juice WRLD - Lean Wit Me
sK_BwprqgRw|3:03|Mick Jenkins - Carefree
OsGR31e0kjw|3:38|Smino - L.M.F.
yF3Ha5VieuM|3:54|Nas - The Message
dEsOTfcT3H8|2:29|Andreya Triana - Beautiful People
b0C3aM6WDvM|3:57|Frisco - Sleepless Nights
VYqkYSJDyY0|3:24|BuddieRoe - West Fuqua Kids
OcCoCyp086g|3:51|D Double E - 24/7
8RhJ6G7KT4U|3:28|Kamakaze - The Truth of It/Way Down
KnumAWWWgUE|3:12|Playboi Carti - Sky
yxgdICie1F0|3:40|Craig Grant feat. Phinisey - Falling
HTp5PH8ot6Q|3:37|Night Lovell - Dark Night
Wfwlbr78S2M|7:37|Kindrid feat. Dominique - Caught Up in the Moment
cqHb4NRpNPY|2:07|MK xyz - GEAUX
kROvD8m1vho|3:04|Gizzle x ClickNPress - Not a Drill
3kdCp7cSPWE|3:07|BEAM - WIN
_l3lEZh7YWU|3:00|Aleks James & Kairo feat. JL - Legendary
QV0lCCZxEOE|3:42|Cashwell - Eating Money
m0IlvIVGh04|2:44|TRDMRK - Temptations
ZOV7JKAQ1Zw|3:00|binki - WIGGLE
m5OcE21MJVw|2:59|24kGoldn & Lil Tecca - Prada
K9rE13zAUMg|2:37|347aidan - Harmony
ByBkaWQzLT4|2:26|Aries - One Punch
v6HBZC9pZHQ|4:19|Baby Keem feat. Kendrick Lamar - family ties
MkzncIxhP9U|2:13|Cochise - Pocket Rocket
jOV2RF8cK7o|2:54|Fivio Foreign - Story Time
QDYDRA5JPLE|2:41|Lil Nas X - THATS WHAT I WANT
h9CSvdiOY3M|3:14|Polo G - Black Hearted
haAKCqMGJLc|2:54|Scorey - Love Letter
ocUxX2jSw7o|2:01|SSGKobe - MIA
kTJczUoc26U|2:38|The Kid LAROI & Justin Bieber - Stay
vFyQAcNywWA|2:26|Tyler, the Creator feat. Lil Uzi Vert & Pharrell Williams - Juggernaut
uIgyxNuzbg0|3:10|Big Sean & Hit-Boy - Chaos
ZDdU45u2Ozo|1:56|Bino Rideaux - STOP IT
KSTBed1IOwc|2:19|Goon des Garcons - LET'S GO
GGVhpKcG1KI|3:06|John Lindahl - AMF
RPAJVhx4LjA|2:48|Kendra Jae - Big
h4-7vCNKL9U|3:36|LATheGoat - You Wouldn’t Believe Me
BtjpsxnlQD4|2:09|Logic - untitled
RNcSR8p4odg|1:25|Roddy Rackzz - Realist Richest Youngin
MQ4lV2MAhpE|2:48|Saint Bodhi - Win
3Eg3cQkCKX0|3:09|070 Shake feat. NLE Choppa - Lose My Cool
58g_dyMTQHQ|3:59|Freddie Gibbs feat. Jadakiss - Black Illuminati
NabmJWtYK5c|2:59|Freddie Gibbs - Big Boss Rabbit
6rPl9a9ts1Y|2:55|Fresco Trey - Draft Kings
mkiA9tuJ-xM|3:09|Saweetie - Fast (Motion)
bYBXcc_QmYA|3:09|Isaiah Rashad feat. Lil Uzi Vert - From the Garden
Rb9JCbcnaQ0|2:19|IDK - Santa Monica Blvd
FyNyMLKviNw|2:33|Erica Banks - The Best
Gj8mnPcpjHA|2:24|BKTHERULA - WATCH ME
yjNJDJQZuhI|3:14|NLE Choppa feat. Polo G - Jumpin
5_GFgbWcq_o|4:21|Majid Jordan feat. Drake - Stars Align
qaqvwkhelS8|2:34|Smiley feat. Drake - Over the Top
-JurLyp2__4|2:43|Chrome Sparks & Reo Cragun - Blood
q12YnJ_9y4Q|5:47|Weval - Changed for the Better
li3OzX2Et8k|3:44|Andreya Triana - Gold (Nikitch Remix)
ZwdBaYxVyCI|4:06|Jordan Rakei - Mind's Eye
7I6aMLiYJm8|2:53|Lapalux - IAMSYS - Tape Intro
ab2rqdzUv14|2:18|Machinedrum feat. Freddie Gibbs - Kane Train
DAHMvq4Fi_4|3:16|Park Hye Jin & Nosaj Thing - Clouds
jXR_C6FDJag|4:39|Roots Manuva - Witness (1 Hope)
10ys2OflFbE|3:55|Two Fingers - Fools Rhythm
9K8-5paPF7w|3:54|Thunderheist - Jerk It
ekPUFVUrsp8|2:27|Krisy - Bounce
q_v1fUKEbvI|3:09|MANIK MC - Muckiest
yDmdMCmoib4|3:05|Jelani Blackman - Hello
4kC5_BRj4sM|2:33|La Dame Blanche - Veneno
bUSLEe4tQ8k|3:17|Smino - Rice & Gravy
i6qETLNhFP4|2:38|Ojerime - Often Enough
cP2GQqk2kx0|3:16|Guapdad 4000 - Black Iverson
IoLGL-hiGK4|2:24|Jamari Parish feat. Maestro Musik - Summit
vaBiFogFphU|3:44|J Nolan - Splash
s6XpXb0r40s|2:38|Lulu Be - Gimme Dat
ISvHDW0TIgA|3:00|Neek - Shaggy
LujrfLPCIs8|2:50|Samad Savage feat. Lex Bratcher & Drok - Mama I Made It
JAUd_GCZFAs|3:34|Third Coast Chris - Cruise Control Pt. 2
gOKnPFfHnco|3:18|OttoMattic - Rounds (Part 3)
XuIiZn5Xv3I|2:25|4KPHIL - Young Picasso
dtkr-lB_1hw|3:01|KC Carter - Cash Flow
qAZ-Q-Ro7Z8|2:51|Shiwan - The Arrival
YHeCAfOETyY|3:06|NYNE - Villian
jbOK--kDZIw|2:07|AR Immortal - Oski
qgev8TTB4ic|3:40|tyler coolidge - SLOW BURNER
E0jeBz2zUHM|1:46|SAMMY STANZA feat. MAL-THA-MIND - Saints & Sinners
baJ6ZYcw0wk|3:29|Trey Wavey - Power To Heal
KAnaGe_4MAI|2:21|DAVEYTHEGREAT - Rebellious Subjects, Enemies of Progress
on9Se-90RvY|2:58|TT (TopTier) - Step Up
B87NnwErubw|2:52|Martian - I Know
sYFXl-LGLBs|2:03|josh! - Dope
0muYoiYk6Bw|2:30|Mvkeyyj feat. Aklesso - Gimmie Dat
8qN90_nLJKM|2:37|Alex Frankel - Still Got It
I07iFiusBkQ|2:32|Teddi Gold & Coolio - The Floor is Lava
PBzuQUdQHeg|2:31|Saba - Stop That
gjudtDUNVMo|2:01|Deaton Chris Anthony - Das Right
TLFQYLlyJJA|2:46|Xan Griffin feat. Lani Rose - Lighty
G-PAMmuFg3U|3:48|AV Dummy - Commerical Street
tnzH3Y-SFYE|3:34|Saba - MOST`,
  k22: `HKCmh9Q0jZg|2:29|Jackson Wang ft. Rich Brian - TITANIC
y1Lhxvl0ap8|5:45|Alemán - Rucón
D7rNXB7Tqcc|3:51|Destiny Rogers ft. Kalan.FrFr - West Like
3C5MYzQs7Jg|2:12|Ski Mask the Slump God - The Matrix
Y19q-7VN2WI|4:32|J.I.D ft. 21 Savage & Baby Tate - Surround Sound
U6k5dIhB6AM|3:13|Drake ft. Lil Baby - Wants and Needs
e2AeKIzfQus|3:28|Jack Harlow - Nail Tech
77ZCb8tILCw|1:54|Megan Thee Stallion - Megan's Piano
jSCA4-k3SAs|2:31|Mike Dimes - NO TRENDS
NFTT-VnWjy4|2:33|Snow Tha Product - Que Oso
w2IhccXakkE|2:48|Polo G - RAPSTAR
D-YDEyuDxWU|3:14|CKay feat. Joeboy & Kuami Eugene - love nwantiti (ah ah ah) (Remix)
OrNyZ7X87sE|2:59|Joey Bada$$ - THE REV3NGE
og3NDXjCr4I|2:43|BlocBoy JB & Co Cash - Devin Booker
0ofKT9TGMPs|2:49|Lil Tecca - NEVER LEFT
yTOyaiCxdUg|3:07|Rod Wave ft. Polo G - Richer
y1xZ_kAhjMc|2:03|Sleepy Hallow - 2055
rs0K-KDH09s|3:03|Cordae - Super
v0E0eQ_hH7k|2:19|Vince Staples - ARE YOU WITH THAT?
cP2GQqk2kx0|3:16|Guapdad 4000 - Black Iverson
MEg-oqI9qmw|2:32|Masked Wolf - Astronaut in the Ocean
F8NeBYucGcw|2:09|Dijon - Many Times
Aw443tQ0FrI|3:05|IDK ft. Denzel Curry - Dog Food
zpH0Rxcl4JY|3:59|EARTHGANG - ALL EYES ON ME
SY_2DZxBpA4|3:06|Coi Leray - Anxiety
yxW5yuzVi8w|3:13|Doja Cat - Woman
MK9hxakQMN8|3:31|KAYTRANADA ft. H.E.R. - Intimidated
unA029iqiZM|2:31|Audrey Nuna ft. Jack Harlow - Comic Sans
njTFjTrxeFs|3:04|LAY - Changsha (沸)
gmRfTETH-f4|2:55|Dreamville (Baz & Cozz) ft. Baby Tate, Guapdad 4000 & Buddy - Don't Hit Me Right Now
zwNcZJx4Bns|2:49|Kidd Kenn - Good Day
-u829N55Lvk|3:37|Dua Saleh & Amaarae - fitt
D9QtiNBfy3Q|4:20|Sik-K, pH-1, Jay Park & GroovyRoom - iffy
AOQ1ssTGdTc|3:45|Sam Dew ft. Kirby - GONE
YlTWKdwdet0|3:08|The Lamonts - On the One
OkC_oi0ksuw|1:57|The Alan Parsons Project - Sirius (Chicago Bulls Theme Song)
gfxTa4uEV3U|4:56|Shanti Dope & Flow G - Kamusta
dhwvev7Tdp0|3:12|Hotboii ft. 42 Dugg & Moneybagg Yo - I Really
KnumAWWWgUE|3:12|Playboi Carti - Sky
kiB9qk4gnt4|3:17|Kodak Black - Super Gremlin
f0AucThLgp8|3:15|Internet Money ft. Gunna, Don Toliver & NAV - Lemonade
2xWkATdMQms|2:05|CJ - Whoopty
OLi5_8JWoAU|3:47|Morray - Quicksand
0SeZHOqSsZA|2:19|P-Lo - Samesquad
AUfNeCozJBw|4:39|Rudy Ibarra ft. Rocky Rivera, Klassy & Faith Santilla - US
cT0py5LBMLk|4:06|Ez Mil - Panalo (Trap Cariñosa)
2ow-9oyca40|3:45|Trippie Redd & Playboi Carti - Miss the Rage
ruHF-BlO-tU|3:54|Lil Tjay ft. Offset & Moneybagg Yo - Run It Up
BTivsHlVcGU|3:57|DJ Khaled ft. Lil Baby & Lil Durk - EVERY CHANCE I GET
0C80BSgjb8M|2:31|YoungBoy Never Broke Again - Kacey Talk
tRF4J5WDJhw|2:16|Pharmacist - North Memphis
2bFh8KhDuAs|2:22|DUSTY LOCANE - Rolando (Caught in the Rain)
L3Vo-KLTF4Y|3:18|J. Cole - Lights Please
klZNvJArVSE|3:53|Benny the Butcher ft. J. Cole - Johnny P's Caddy
pudIZbCRq_c|4:10|Rich Boy ft. Polow Da Don - Throw Some D's
YaM6_yiUchw|4:26|Waka Flocka Flame ft. Kebo Gotti - Grove St. Party
aqZMoLXoVxs|4:12|Young Dro ft. T.I. - Shoulder Lean
QXPWQqXv2zM|4:50|OutKast - A Life in the Day of Benjamin André (Incomplete)
zgi30OqnKN4|3:17|Adekunle Gold - Okay
9hVp47f5YZg|5:37|Erykah Badu - Window Seat
dHbQUzkhFAk|5:50|Conway The Machine ft. Wallo267 - Stressed
UMNEo10GpPk|4:05|Ransom ft. Rome Streetz - Rooftop Sermons
AakmQm-AkAk|4:21|Juvenile - 400 Degreez
KJPYP8yDVt0|4:43|Hot Boys - Respect My Mind
_Z_5lpErdyM|3:22|Omarion - Touch
YVLHaqeJzEk|4:28|Lloyd ft. Lil Wayne - You
SDB4IRU3tjw|8:00|Dele Sosimi Afrobeat Orchestra - Too Much Information (Laolu Remix)
yj31nNryVR8|3:28|Nas - You're Da Man
juT9i9LyU6M|5:17|Rich Boy - Let's Get This Paper
mQlp9Va80A4|6:39|OutKast - Vibrate
Np21rH7Ldto|4:03|Erykah Badu - Didn't Cha Know
Ea4ndLe_hn8|3:01|Denzel Curry - X-Wing
IkuBYRUwWdg|5:18|Baby Keem ft. Kendrick Lamar - range brothers
jo8sxsqaNmQ|2:01|Remble - Touchable
Udf_-VjleiQ|2:27|Paulo Londra - Paulo Londra: Bzrp Music Sessions, Vol. 23
hgoRBGOwJLo|2:56|A Boogie wit da Hoodie - Ballin
8Q7JDYg-LI0|4:03|Migos - Modern Day
jfNNoN5g37U|3:24|Roddy Ricch - 25 million
K8q-3m_q9UE|2:47|Yeat - Poppin
CTr3YuD4J4I|2:57|Connie Diiamond ft. Dame D.O.L.L.A. - Raid
uLXPCPkQBh0|3:50|Tyler, the Creator ft. Teezo Touchdown - RUNITUP
uAIa-JMriag|2:27|Aminé - Charmander
ZGJxTuYJP8o|3:24|YG ft. J. Cole & Moneybagg Yo - Scared Money
bNVlA2WGcy0|3:11|Dave East - Dope Boy
fYd-esC2Iw4|3:45|Gunna ft. Future & Roddy Ricch - too easy (Remix)
39KThFMveQQ|2:51|$tupid Young ft. Mozzy - Mando
l9cmyFG6fwU|2:29|anders - Bad Guy
Q_6OZd6FFYg|2:32|Jnr Choi ft. Sam Tompkins - TO THE MOON
MwPorEIN6QU|2:28|Kofi Stone - Busker Flow
s5lGwteZRnU|2:34|FelixThe1st, Dréya Mac & Finch Fetti - Own Brand Freestyle
qGUTMw4zPZA|2:08|Lil Pump - Walked
xqCpiFUR-e0|3:16|Jovanie - Running
cF8yLNaIN0A|3:12|Hit-Boy & Dom Kennedy - Corsa
Tv5YJguUaxs|2:29|AG Club - Mr. Put It On
U-_XJkIqWPs|2:28|SOB X RBE - Calvin Cambridge
T7peU-8_GDM|2:30|Audrey Nuna - Cool Kids
y17mXewFpjs|2:51|JMB Juvie - Wicked
DZQL3EsZztw|4:14|Common ft. Black Thought & Seun Kuti - When We Move
-Gz_AFG8XO4|2:30|IDK - Taco
IBDgHaTy_wU|3:39|Duckwrth ft. EARTHGANG - Super Bounce
aQY3bQcDQxs|1:57|E the Profit - Bluegrass
KTvzBCdk1Ac|2:18|Benny The Butcher ft. Elcamino - PWRDRL
ANgBdBRVBC8|2:57|Junoflo - Acid Freestyle
UiWStwI6NLw|2:00|Sango & ESTA. - Mountain Dew
MgNMI_stP9w|2:34|Monte Booker - steel drum
iMGm1g5Dc0o|2:29|J. Robb - WITHDRAW
nkPqNeNyKk8|1:50|Phabo - Step 2 Me
aRDr6U9KXfI|6:44|Jared Jackson - No More (Instrumental)
iBotFTA27Bg|2:32|Mack Keane & ESTA. - I'm On
rkdHJHDU5vE|2:55|Jayla Darden - Idea 43
f7KovLBf9GY|3:00|JBird - The Shattuck Effect (B.99 Suite Pt. II)
GumsgZ2oZMU|5:44|Hagan - Shockwave
L2Qbv1RQFZY|4:19|Jared Jackson - Could've Been
GxE070km8T8|2:38|Dayne Carter - 10 Toes
1JnVc7uG_to|4:00|Andrew Cushin - Yeah Yeah Yeah
9XDSfHGFSAI|4:34|Trampolene - Thinking Again
BBPe8ez9q_k|3:32|Vona Vella & Jason Stafford - Go Outside Forever (Albion Rooms Remix)
i_utRDnuUU4|4:54|Inder Paul Sandhu - I'm Sorry
-V9PJC8Rjwg|2:20|Chilla - Am Stram Gram
xk1c02v3U_U|3:42|Ziak - Fixette
kF1S1lm2a7E|2:34|AFK - terminal
qN0iSohHh_E|3:31|Rich Brian ft. Warren Hue - Getcho Mans
hLeOcxrksio|2:38|Lil Cherry ft. GOLDBUUDA - MUKKBANG!
-Uc1aELug7I|3:05|JP THE WAVY ft. OZworld & LEX - WAVEBODY
yEo87oaQXZY|3:56|MIYACHI - Wakarimasen
noG6zaj1w_A|2:48|Mac Miller - Here We Go
Hf0z4GUd7Jg|2:59|Shane Eagle - Chocolate Milk
wOGJzk1cLRw|3:37|G Yamazawa - Drumma Some
FJL3WGzoEHE|2:32|Chucky73 - Desde Cero
GqfYrwtEE6Q|2:47|LEALL - Encomenda
Ddf7Dru2Mrc|3:03|Nicki Nicole, Ptazeta & Snow Tha Product - Tengo To
TrpnoFE9KvA|2:49|JohnG - japan flights
rCiBgLOcuKU|2:50|Cardi B - Up
7O8Efo9g4_g|3:15|CHIKA - HICKORY DICKORY
GnMPEfV0bSA|3:12|Monaleo - Beating Down Yo Block
jqp_fsJlw5A|3:35|ENNY ft. Amia Brave - Peng Black Girls
qiQuNx-a5Hg|2:54|KenTheMan - About Me
6e0jmofPxLo|3:00|Ramengvrl ft. Ted Park - Look at Me Now
SQbA7EHbi4g|2:31|Youngn Lipz - Misunderstood
vuK5UUokdFs|3:44|Tkay Maidza - 24k
_zKscSL3SuE|2:47|A.GIRL ft. Jaecy - We Them Boyz
5i6A1IHAQsg|3:51|Masego ft. Don Toliver - Mystery Lady
RexRgUYkF4g|3:36|reggie - Traffic
hGu-MCJmqwc|3:21|iyla - Strings
6WXmaJcguXo|3:20|Lucky Daye - Roll Some Mo
BuzJ5NArvgw|3:08|Thundercat - Them Changes
ZDOZlEtpOok|4:02|Robert Glasper ft. Ty Dolla $ign - Bright Lights
dD96_Xyf45k|2:20|Premo Rice - Right Wriss, pt. 2
ARmzMGGlOuc|2:56|Trippie Redd & Lil B - SWAG LIKE OHIO, PT. 2
nk8GAOfD-OY|2:40|ChapD & John G - Iconic (Carhartt)
v0jHIKhgAMo|3:50|Shanti Dope ft Gloc 9 - Shantidope
TFyRQlBpySA|4:04|DJ ST THOMAS - Oblivion
2NtInfRsI60|3:44|Flow G - G Wolf
OYALAn8CE1E|3:02|ACADEMY ft. Outasight & Evan Gartner - Jordan Jump
m2dhF5s1KcQ|2:46|Matty Beats ft. Justin Starling - Cash Out
8ay_U-VMQ30|2:17|Craig Grant - Up
GItIU_Y1i1o|2:22|ØZI - SLIDE
n62YDq4PrHw|3:07|Craig Grant - Back 2 Back
fNhDB6pHfAk|1:59|Reddo ft. Brodinski - It's a Go (Salva Remix)
Ggp2gKIT_Mk|3:34|Bohan Phoenix ft. Higher Brothers - NO HOOK
08ipzmjjQ-A|2:58|Meechy Darko - PRADA U
Io-NgEz61BY|2:45|Joznez ft. Locksmith & Kataem - Flatline
P23zf8cGQqw|2:30|Clyde Guevara - Never Let a N**** Ice Me
tkz7CSSprYo|2:36|Vonni ft. Kalan.FrFr - Eastside
ctJMg8a5r9g|3:30|Anik Khan - Big Fax
aiyI_mMepOQ|2:47|Blxst ft. Roddy Ricch - Passionate
feOJDD7gTE4|2:36|Blxst ft. Larry June - Keep Calling
Yoi0CuoQia8|3:06|Jay Millian - Baby
0aRYZtPApxE|3:28|Babyface Ray, Blxst & Nija - Spend It
bje6V93cxoU|1:52|Roddy Ricch - Stop Breathing
6hurZP22coQ|1:57|Jordan Ward & Joony - IDC
kaXkv07r3Eg|2:33|Benny the Butcher - Trade It All
e2v9XZdU2nU|2:30|Westside Webb ft. Polyester the Saint - Progress
qM6KACkPEfc|3:51|NAV - Lately
a1eXXphk2AM|2:39|Larry June - Private Valet
nRNBm3qKb7Q|2:49|Action Bronson ft. Roc Marciano - Zambezi
eLB0FYg6BF4|2:41|MASN - Crush
gx_mg-1WhWw|3:27|박재범 Jay Park ft. Ugly Duck - 몸매 Mommae`,
  k23: `-mgnGaPVwAM|2:58|A Boogie wit da Hoodie ft. Roddy Ricch - B.R.O. (Better Ride Out)
hPki8OEbdEc|4:06|Andrew Cushin - It's Coming Round Again
0nCLnfKqnJg|3:44|Armani White ft. Denzel Curry - GOATED.
nJaFpoo9Fl0|4:14|Awich ft. JP THE WAVY & YZERR - GILA GILA
UOrv5ZSbTIY|2:39|Baby Keem - hooligan
KQcFyX5O6Rc|1:55|Blxst - Still Omw
eKv5CBr-kKo|2:16|Burna Boy - Kilometre
ch87EkDQdbg|2:40|Central Cee - One Up
HFmQ6NCvWkU|2:14|Connie Diiamond - Crazy
TvoKlLYUAcY|2:08|Cookie$ - Bogo
a9ton5yY7_Q|3:57|Destiny Rogers ft. CARELESS - Fall Back
opR60q2ubg4|3:20|Duckwrth ft. Shaun Ross - Power Power
oGsOS2mUyGY|3:25|Evan Williams - The Arsonist
gBxUNRemnks|2:27|Flo Milli - Conceited
RmxF264KyIs|2:31|GloRilla ft. Hitkidd - Internet Trolls
zdKfyb_x0nk|2:34|Haiti Babii - My Time
hDzlbvARtFI|3:42|Hit-Boy ft. Avelino - 2 Certified
RIJbCb1KrOk|2:09|Ice Spice - In Ha Mood
voGq82lqo28|2:55|Jex Nwalor - Stand Out
V_h7Lm7C9Nk|3:48|John Tesh - Roundball Rock
g8P5BdObiu0|2:58|Kamaiyah - Thru the Week
_hHt0YWJl0Y|2:37|Kaash Paige - Doubted Me
pR0VsbyZxWg|4:11|Kevin Gates - Really Really
J8o4G1eKFK8|3:20|Kodak Black - Walk
xSnn0ljhljM|3:10|Larry June & The Alchemist - Breakfast in Monaco
UhbixyxgsiU|2:25|Lil Uzi Vert - Just Wanna Rock
IM7mMeUjX74|2:23|Lil Wayne - Kobe Bryant
LICLY1c7c6o|2:19|Louis Tomlinson - Out of My System
g9Zro7KQzgA|3:38|Nardo Wick ft. Future & Lil Baby - Me or Sum
kPxp6zntmHE|3:37|Nasty C & Ari Lennox - Black and White
Ot259zKa8z8|3:48|Navy Blue - Dolla
KTjZ2FRWLdY|2:52|P-Lo, E-40 & LaRussell - Again
Om0rYw6qzb8|3:24|Quavo & Takeoff - HOTEL LOBBY (Unc & Phew)
M87J2vz9UZk|2:53|Quevedo - AHORA QUÉ
EIp6Jz_tpjU|3:58|Ray Vaughn - Tradeline
Q4Js9OEODHM|3:53|Rels B - A Mí
JU9TouRnO84|4:09|Rick Ross - Hustlin'
LhOwcCSrmdE|2:49|Rome Streetz - Big Steppa
4TYv2PhG89A|4:18|Sade - Smooth Operator (Richie Rozex Remix)
7z25ZZ3DHds|2:27|Skrillex, Fred again.., Flowdan - Rumble
g8gf3E9VtEU|6:30|Smino & J. Cole - 90 Proof
VF-FGf_ZZiI|4:03|Steve Lacy - Bad Habit
YValRu8Kzl8|2:38|SwaVay - FOLD
5eZoJBcf6BE|3:06|The Ramona Flowers ft. Nile Rodgers - Up All Night
JCX_m9m7UO8|2:45|Trampolene - Gotta Do More, Gotta Be More
_Xf9us6yoVU|3:39|WAP5TAR & Young M.A. - Pick a Side
jEJa7t4ST0I|3:32|Warren G ft. O.G.L.B. - This DJ
WFBVYRy962k|2:09|YoungBoy Never Broke Again - Black
SW1qatQ3TGk|2:38|1300 - No Caller ID
xefOKV_1B4E|4:28|Ab-Soul ft. Russ & Big Sean - GO OFF
ct84taPg2gA|2:39|Al-Doms - MISS ME
oXDPAUPCkyQ|2:43|ArrDee - Loser
3B2aXYZ1Jj0|2:24|BXKS - Collateral Damage
UfNuombVZb4|3:19|Destroy Lonely - if looks can kill
8rU2hnKhDNA|4:17|Freddie Gibbs ft. Moneybagg Yo - Too Much
kaNuAFMy0X0|3:04|Genesis Owusu - Good Times
dDS0tPv1ImA|2:13|JELEEL! - RIDE THE WAVE!
_HhIU1QBHoc|4:06|Phabo - John Henry
48Kw7CLy1ok|3:00|Rae Sremmurd ft. Young Thug - Royal Flush
gTTsxSoYEFs|3:28|Rema & AJ Tracey - FYM
y7394ESN91Y|3:54|Rod Wave - By Your Side
6o7bCAZSxsg|2:20|Rosalía - SAOKO
Zc1aee1OhHA|3:33|Ruby Ibarra - Switch
UGomSuDPeSU|3:55|Sampa The Great - Let Me Be Great
AuKDvJCzfCU|3:56|Shakenation ft. Smino - Go For It
FxAcVFHTiFI|3:07|Snakehips & Tkay Maidza - Show Me The Money
p9tK1fvuSCU|3:31|Spence Lee ft. Big Blake - Pick N Roll
Zme_-F_h63M|3:12|Stray Kids - ITEM
C1noZeL2MaA|2:43|Symba ft. Pusha T - Never End Up Being Broke Pt. 2
tvmUrOSahsc|3:17|That Mexican OT ft. Paul Wall & DRODi - Johnny Dang
3OGeVHYxPz4|2:23|Yeat - Split
BtWtogJQbwA|3:59|Young Dolph - Hall of Fame
sO6r8pXZKwg|2:48|Young Miko - wiggy
LT7bCt1JwhY|2:54|A2 - Lavish Freestyle
_gYwPciC_i4|3:33|agajon ft. Jay Prince - higher
IhNifdQf5Oo|3:03|Al James - PSG
k5_WKz3Jbe8|3:11|Austin George - Off Season
3KctPzO-fKk|2:39|Ashley Mehta - When I Ride
zAK3gGXckWU|3:22|Bakar - The Mission
-VMcnKM09w0|2:55|Barkaa - King Brown
cH1zY13Rk0M|2:34|Dre Carter ft. Dom_Brady, Twista & naiqwanwanya - No Smoke
-wdsavoMMbI|1:58|G Yamazawa - Weight in Gold
Jvr3TJ5R1KM|3:13|Harikiri ft. thomeboydontkill & PSY.P - Law of Attraction
gBpFBUrg4-A|2:19|Headband Andy - Moncler
sAnxSN1scqg|2:35|Junoflo ft. G2 - OUTLAWZ
14Bn6H41qzA|1:45|Katori Walker - RNA
qdAtL71Rpjs|3:35|Mayzin ft. Symba, Stunnaman02 & Fya Man - Season
IrLXzCMvvH0|2:26|Rossi Rock ft. Steelz - SOUTHBAY
BcV7AJHJwMI|3:02|Siaosi - SeniLose (DRUMWISE Remix)
5djz6EDWxhs|3:28|Turich Benjy ft. Pink Siifu - Don't Break
FnXo3JE9mCw|3:29|1999 WRITE THE FUTURE ft. Ghostface Killah, Rich Brian, Smino & Surprise Chef - SPIKY BOiz
YFlZaR6QsTM|4:34|1999 WRITE THE FUTURE ft. Rick Ross & Rich Brian - LiGhT rAiLs *ੈ✩‧₊˚
yfB_rdmb0UY|4:00|1999 WRITE THE FUTURE ft. Rook Monroe - L'Eggo My EGO
3FrSKaH2iZ8|3:47|1999 WRITE THE FUTURE ft. Cuco & Warren Hue - COuGhDrOPs (,,Ծ‸Ծ,,)
y7na78C9Yls|3:39|1999 WRITE THE FUTURE ft. BADBADNOTGOOD, Westside Gunn & Conway the Machine - MiNt cHoCoLaTe
fz2uSuVOp_I|3:45|1999 WRITE THE FUTURE ft. Pos (of De La Soul), Warren Hue & The Budos Band - LONG in the tOOth
xdq_8YImwn4|4:08|1999 WRITE THE FUTURE ft. Dan The Automator & Del Tha Funkee Homosapien - a LEAp in tIME
YRqfs8rFRZw|4:18|1999 WRITE THE FUTURE ft. Eyedress - rUN tHE FaDE
xhIqJGRbuUw|3:29|1999 WRITE THE FUTURE ft. Phum Viphurit & Masiwei - STeAKFACe** ᕙ(⇀‸↼‶)ᕗ
HDo0C690k6A|2:55|1999 WRITE THE FUTURE ft. Offset & Warren Hue - SLOPES
9Ig_-fNBxkY|3:11|1999 WRITE THE FUTURE ft. Warren Hue & MILLI - WOWoW! ✎ (❁ᴗ͈ˬᴗ͈)
clEgby_Q4cA|3:46|1999 WRITE THE FUTURE ft. Rich Brian & Cuco - silence STArEs me down
puICR-2PJzs|3:04|1999 WRITE THE FUTURE ft. Tiger JK & Yoon Mirae - VOoDOo Boogie
VnXq06m9P4g|2:47|Adekunle Gold ft. Zinoleesky - Party No Dey Stop
phSXtiCJHmg|3:55|Bashworld - Lights Out
xhtSUm_No9o|2:37|BIG DUKE ft. pineappleCITI - No Favors
m60XKqEEnfg|3:58|Cam'ron ft. Juelz Santana, Freekey Zeekey & Toya - Hey Ma
FdU6zkMdSuM|2:15|Connie Diiamond - Shoot
dgk0FYvALW4|2:45|Dame D.O.L.L.A. - Judgement Day (James Jordan and Kimpe Remix)
ThlhSnRk21E|3:42|DMX - Ruff Ryder's Anthem
mZ-el4HHcgE|2:14|E-40 - Front Row 40
0EOO1GlSemM|2:15|Genia - Like That
d3aa6QYYOsc|2:17|GOON DES GARCONS - Smells Like Revolution
RgPbPSRQDG4|2:55|Kidd Kenn - Do It Like a Pro
2QWQVm9J5DM|4:47|Ludacris ft. Pharrell Williams - Southern Hospitality
5FKpb4XUs50|3:10|Mark 4ord ft. IFCYipeS, Graphwize & DJ Manipulator - Finish My Plate
WCYy8jpp7R8|2:27|Method Man & Redman - Da Rockwilder
Y1ggGR558QI|2:06|Nieman J ft. BigXthaPlug & Watr - Max Steppers
eQrJS8IjKxo|3:00|Offset ft. Travis Scott - SAY MY GRACE
1BQ03JxL4zQ|3:08|SELLO - Dublin
KMQy8ifGnvc|2:58|SWAVAY - Mutumbo
KHiW7w9Wxqc|2:13|Toosii ft. 21 Savage - Pull Up
_PJvpq8uOZM|7:20|Bad Bunny - MONACO
eyurjSNb20w|3:28|Bad Bunny ft. Mora - HIKIBI
Q5GswxdmfPI|3:09|Bad Bunny - MR. OCTOBER
ig-WD2cvXWw|2:03|Bad Bunny - VOU 787
2Si4RHnrTN8|3:11|Bad Bunny ft. Bryant Myers - SEDA
MW8tKMDdLdc|2:56|Bad Bunny - GRACIAS POR NADA
1DXmmZ7Hngw|5:55|Bad Bunny ft. Luar La L - TELEFONO NUEVO
9NeXro3wjnY|4:01|Bad Bunny - BABY NUEVA
CP3I036ZTaE|3:21|Bad Bunny ft. YOVNGCHIMI - MERCEDES CAROTA
yaHf1FwMYA4|4:11|Bad Bunny - LOS PITS
UBVm40IONzw|4:25|Bad Bunny - VUELVE CANDY B
QCqc3k0Tzbs|5:22|Bad Bunny - BATICANO
bef8QLNHubw|4:32|Bad Bunny - WHERE SHE GOES
WaGHUS4YplI|3:37|Bad Bunny ft. Eladio Carrión - THUNDER Y LIGHTNING
O2lC_oBI7DU|2:43|Bad Bunny ft. Feid - PERRO NEGRO
ssdN7ZfavHs|11:22|Bad Bunny ft. Arcángel, De La Ghetto, Ñengo Flow - ACHO PR
Ll2rA7IpeNI|2:51|Bad Bunny - UN PREVIEW
IEWBKhSs4bs|3:12|Bad Bunny - CYBERTRUCK
vVOFfBBKBXQ|3:04|1999 WRITE THE FUTURE ft. Jean Dawson - fIT chECK fREEsTYle
ctBPV8aNGKY|2:45|1999 WRITE THE FUTURE ft. Deb Never - WhAT yoU WaNT
EEpFGwnABBg|2:16|1999 WRITE THE FUTURE, Rich Brian & Tia Corine - Pump It Up
Dc63Zh_XX1c|2:55|1999 WRITE THE FUTURE, Amaarae & Warren Hue - cOoL WATeR foR thE nIGHT
QzeChXZvV60|1:02|1999 WRITE THE FUTURE & Dumbfoundead - PrAisE nIgHt BluES InteRLUde
hh0zPN12HBA|3:19|1999 WRITE THE FUTURE & Rook Monroe - PLAYSTATION 2
4RCrw6IOOIg|3:50|1999 WRITE THE FUTURE & 王OK - siGiL aNd the MaZE ✼ ҉ ✼ ҉”
XyicLDW1SaM|3:29|1999 WRITE THE FUTURE - avOcadO SHakE૮꒰ ˶• ༝ •˶꒱ა \\̅_̅/̷̚ʾ
Un7rNf0uqxc|2:36|1999 WRITE THE FUTURE - ♡ StiCKy piCtURe SyNDroMe ʕ•́ᴥ•̀ʔっ♡
VCFCH6wdhfA|3:20|1999 WRITE THE FUTURE & Joey Alexander - JoEys song ༼つ ◕_◕ ༽つ
xSSLSjNJIBw|3:02|Madison Beer - Home to Another One
UE7zOr7HcOM|2:55|Silver Cup - Ren McCormack
jgoqiCgYsc8|1:25|1999 WRITE THE FUTURE, DIESEL & NITTI ft. Shaquille O'Neal - Raw I Know I Got It
9NP9Tf5VsOE|2:19|2 Chainz - Moment
phvPN6mvujY|2:11|Dave East - Legacy
5xB727Efeo0|3:23|LL Cool J - Rock the Bells
STY7SRHAjqI|2:39|ODUMODUBLVCK - SHOT CLOCK
tsAKIX_APQw|2:02|Wale - Pardon Us
mmi6JXPRsv8|3:02|Zaytoven - Mafia Boss`,
  k24: `UckTOtne7Ns|1:25|310babii - forward back
GtF_FwhIZCE|2:54|A Boogie wit da Hoodie feat. G-Eazy - MVP
Kvusnu-WnBQ|1:47|Babyface Ray - All Star Team
4XxcKBUWxMs|2:34|Benny the Butcher - BRON
rWsvkW6rKkQ|4:21|Big Boi & Cutty - Shutterbugg
x_WayannFys|1:58|BigXthaPlug - Mmhmm
lBJOJ4O_Uwk|2:46|Bktherula feat. Destroy Lonely - FOREVER, PT. 2 (JEZEBEL)
6lVfNSPcmms|2:31|BOII Signal x Krozi Beats - Party Time
_uFMbBVPPWg|2:40|Chance the Rapper feat. Joey Purp - Bad Boys 2
rkjNL4dX-U4|3:40|Chase & Status & Bou ft. IRAH, Flowdan, Trigga & Takura - Baddadan
TjWAWcx4xdE|4:13|Clipse - Grindin'
pSY3i5XHHXo|3:49|Dave & Central Cee - Sprinter
SO-2LaXwkF4|2:00|DDG - Going to the Top
-P4Vet_iAWQ|2:46|DJ Snake & Peso Pluma - Teka
FauDn2LkeQ4|3:46|Don Toliver - BANDIT
7SCT_vf4T9E|2:58|Dua Saleh - day to day
9xn0OHEZZ8Q|4:45|Eminem, Big Sean & BabyTron - Tobey
9SuP4581LTA|2:44|Ice Spice & Travis Scott - Oh Shhh...
4cUe3hqUleA|3:29|Jack Jones - Breathe
KVzH2b7pp_M|2:46|Jasmine Alvarado - Trucha
V_h7Lm7C9Nk|3:48|John Tesh - Roundball Rock
eQMaLcweWq0|2:14|Karol G - BICHOTAG
AXoc2mRCqmE|2:36|KAYTRAMINE, Aminé, KAYTRANADA & Amaarae - Sossaup
G3QCk9sD3JY|2:31|Ken Carson - Fighting My Demons
lccI0Hp_7PY|4:42|Key Glock - Let's Go
g12R8CjVhPU|2:14|Killer Mike & Ty Dolla $ign - TWO DAYS
xZ1e4ADzthM|5:02|Kodak Black - Lemme See
KYXmAnPxaas|3:49|Knucks, Larry June & Kenny Beats - I Suppose
xbJxcFyaCpI|4:35|KRS-One - Step into a World (Rapture's Delight)
1c6P7gXCkyg|2:47|L Streetz - Dipset
3TqRqOu3KzI|3:25|The Lamonts - So They Say (Sonic Infinitude Mix)
_P2aM5j46Xs|3:07|Latto feat. BabyDrill - ISSA PARTY
g9KoLtojByY|3:48|Lil Baby - Go Hard
xt8AFXsUOPI|2:15|Lil Tecca - Dead or Alive
xzRnXEghqF4|3:54|Maino - For My City
3JiaOL_OXBs|1:48|Marshmello & Young Miko - Tempo
8-KAp_LhVWs|2:38|Mondo Slade & Daniel Son - Swivel
q5y5HHUwfBs|2:21|Moneybagg Yo - PLAY DA FOOL
0RndJdGObkA|2:54|Moszs & Jordan Johnson - Never Say It
khTFWdcBiOs|2:59|Myke Towers - HORA CERO
pPj2KDJzTI8|2:37|NAV - Baller
Hgbr55xCaUk|3:05|Never Broke Again ft. NBA YoungBoy & Lil Dump - Bling
wxZ8aqFPRkI|3:54|Paris Texas - PANIC!!!
5AgDZcM8In8|2:15|Paul Russell - Lil Boo Thang
Ia7bfsa-OOI|3:18|PREGOBLIN - Everybody's III (At The Moment), Pt. 2
ByAkyUnf2Hw|2:40|Quavo - Himothy
hxnDz3TXPnE|2:46|Real Farmer - The Straightest Line
Q7N99EzNQrw|2:06|Rich Amiri - One Call
0gG1UFrnGsE|2:48|ScHoolboy Q - Yeern 101
t4xfQDvrfqQ|2:18|Ski Mask the Slump God - Shibuya
JQVE3E_HIwQ|2:29|Smino - mister misfit but aint missed a fit in months
Z-T_O_vl-8Y|3:03|SZA - Low
E2M0OWy_nz4|2:31|Tee Grizzley feat. 21 Savage - Loop Hole
Zf1d8SGuxfs|2:47|Tommy Richman - MILLION DOLLAR BABY
qSAHleWWaB0|2:42|TroyBoi & Armani White - Shut Shit Down
Qqm-Sc_M5lE|3:21|Toosii - New Corvette
yaL9g4RahZg|3:27|Warmduscher - Fashion Week
hATwO_cJPd8|3:09|Watch the Ride x Nia Archives - Mash up the Dance
zWaVz9m3S_k|2:51|Yeat - Breathe
Wqd2JrkCfNM|1:48|504icygrl ft. PoppyH - For The Win
-ED32CdVKPo|3:41|Albee Al, Dave East, Millyz - Triangle Offense
QHb0PwCQPxg|3:45|Asake ft. Central Cee - Wave
apxaGRfaOaM|2:19|Babyface Ray ft. Doughboy Clay - Legacy
cQbGKWjUifc|1:55|BabyTron - Grab Yo Skates
DBfpm5FrsHI|3:24|Big Sean - Precision
uTfSFxurqls|2:37|donSMITH ft. Uncle Kizzy, Joshua Bryant & Stratos - RIGHT AWAY
L59dIq65LSY|2:32|HAARPER - NOTHING IS FOREVER
hOHKltAiKXQ|3:55|Hanumankind ft. Kalmi - Big Dawgs
vGM5TXEUO-o|3:06|Jawino - Lost My Brain
l_R51NpzlDo|2:30|Lani Rose - 100%
UhDtjLetXJI|1:50|Larry June - Magnum P.I.
9dQIZOcmAI8|2:19|LUCKI - ON POINT
UBP4d-vTTdw|2:37|Money Man ft. Key Glock - Demons in the Dark
BbUZkcN7mBk|2:49|Oddisee - Ever More Demo
98z7evezvAU|2:47|Outasight - Turn Me Loose
D2nyu8d7Sq0|2:43|Peezy - 2 Million Up
xKP8sZIx4E0|2:14|Ru AREYOU - Pop Out
PC95AYH6iM8|3:21|Sauce Walka ft. BossMan Dlow - Rules
yqFEc-TE9oM|4:22|Sick Wid It ft. E-40 - Conmackulations
LbIyy1rW24Y|3:34|SNC ft. Jayway Sosa & Tigo B - Dope
r6Aq2jaH7sM|2:32|Tru Def - Meant
RMT3AlAs0r8|3:22|A Boogie wit da Hoodie feat. Cash Cobain - Body
qXkfypbKA_0|2:58|A Boogie wit da Hoodie feat. PnB Rock & Lil Baby - Uptown/Bustdown
7YA_b1_DGVU|2:59|BossMan Dlow feat. Lil Baby - PJ
Z6CZzJMnbs8|3:42|Diany Dior & NAV - Favorite Lady
ULCb3krc5LI|2:20|Jordan Adetunji - KEHLANI
2NzuR5OLvnQ|3:17|Lil Uzi Vert - Red Moon
UKiNpmkkVq0|4:02|NLE Choppa - Champions
9JBaUcYOJ48|2:03|Sheff G - Everything Lit
X7aF3nZOS98|3:46|Travis Scott - I KNOW?
Kgh9TVm4X8s|4:38|YG Marley - Praise Jah In The Moonlight
Y5qKNlcUwKs|3:46|Nelly - Country Grammer (Hot…)
S8gfqs1-NuE|3:55|Meek Mill - Dreams and Nightmares
iYC9iMTC5QM|4:52|Nipsey Hussle feat. Stacy Barthe - Victory Lap
HqiZRQHhqQs|2:24|Gunna - One of Wun
-JfEJq56IwI|4:01|Outkast - So Fresh So Clean
EWdPzOQOCWU|3:23|Tay B feat. Lil Baby - ALL TEN
6TQhNUEZryM|4:11|Big Sean feat. Bryson Tiller & Kodak Black - This N That
C_j04lSGZWs|6:56|Future, Metro Boomin & J. Cole - Red Leather
-UG2F5G1Qk0|6:12|Teejay - Drift
5fKOVB1pw3M|3:11|BAMBII - TWITCH
vIDtq7N9oQA|2:31|Drewbryd feat. 22nd Jim & Jay Anthony - Chef Curry
fK5MOzH-oXY|6:10|Kitty Ca$h feat. Rico Nasty & Kilo Kash - Breaking News
0NSPpaXoUMo|2:30|Sainte - Champagne Shots
T_NhcHzyp8c|2:59|Mavado - So Special
ZeVIQe68R44|3:21|Larry June, The Alchemist & Big Sean - Palisades, CA
3POkgcrr5RE|3:44|Veeze - Not a Drill
GnKdDGoxtko|2:56|Veeze - Get Lucki
MmZexg8sxyk|3:48|MGMT - Electric Feel
QjlFqgRbICY|3:46|Kendrick Lamar - A.D.H.D.
pFY0hPCIDdM|2:16|Tommy Richman - WHAT DO YOU LIKE
cM4kqL13jGM|4:20|Digable Planets - Rebirth of Slick (Cool Like Dat)
pDddlvCfTiw|2:31|Central Cee & Lil Baby - BAND4BAND
f-vom4vjA2k|2:55|Rio Da Yung Og - Legendary
-iLMxZ0fJ2Y|2:28|Lil Yachty - Strike (Holster)
G2_jK7svF_k|4:11|Desire - Dark Side
B6QLFtMViaM|3:01|Ab-Soul feat. Jason Martin & Thristy P - All That
VGoWoavhxxk|5:24|Jay Rock & Kal Banx - Eastside
Pt1q_hwpVuc|3:02|Ray Vaughn - Blasphemy
NEnephbahLA|4:38|SZA & Kendrick Lamar - 30 For 30
rEMsjeq43_U|3:42|ScHoolboy Q - Man of the Year
MqQ9mtY-JmI|4:05|Jay Rock feat. Kendrick Lamar - Hood Gone Love It
v-cXlzSyPWg|2:38|Isaiah Rashad - RIP Young
iGbeZNqklic|2:10|Doechii - NISSAN ALTIMA
15BJ32cohbE|2:41|Doechii feat. KUNTFETISH - GTFO
8Efz3oUnIxk|3:43|Jay Rock feat. Bongo ByTheWay - Still That Way
2Mk7VTUwbck|3:21|GELO - Tweaker
m_FjDkd2sQ4|3:27|Denzel Curry & Ski Mask the Slump God - HIT THE FLOOR
_uFMbBVPPWg|2:40|Chance the Rapper & Joey Purp - Bad Boys 2
UnUyJaRYZc4|2:37|Dave East & Mike & Keys - DOIN GREAT
TponpWrt_6E|2:47|Kritta - Young Rapper
Av9YWmSmhzQ|2:09|2KBABY - Old Streets
F6iYcXynA4s|2:28|Playboi Carti - ALL RED
Uf8Uxgi1uwY|2:26|GloRilla - HOLLON
-ED32CdVKPo|3:41|Albee Mill, Dave East & Millyz - Triangle Offense
s5JaOnul46A|2:02|Hurricane Wisdom - Giannis
D3BHlRlQeyA|3:12|Meek Mill - Respect the Game
mNaMR8AyeWc|4:19|Nelly - E.I.
7bKhgHV7Hfg|2:19|Gunna & Future - too easy
nMeNzuToTJQ|3:27|Kwengface, Joy Orbison & Overmono - Freedom 2
VRvSX_6g100|3:20|Drewbyrd - cold truth
OnAR0ancM0U|3:31|Big Fella Zil - Workin' On My Shoulders
B1x3givWkOs|2:34|mediopicky - pa que
THdFmvJjgeM|2:40|MixMason - OFF Di JUiCE (feat. Trought The Static)`,
  k25: `9TZxpQlOjls|3:12|88GLAM ft. NAV - Bali
Zc4r7GGXAvw|2:50|BIA - WE ON GO
3QwZjhHcLZk|2:12|BigXthaPlug - The Largest
SSbBvKaM6sk|2:03|Blur - Song 2
RijB8wnJCN0|3:34|Cypress Hill - Insane in the Brain
r5BEwIpOfqE|3:53|Denzel Curry, LAZER DIM 700 & Bktherula - STILL IN THE PAINT
-MtLqyXoW1Y|2:14|Doechii - CATFISH
86kPjLvo86M|3:38|Don Toliver - NEW DROP
aPN0BjVBZzU|2:36|EARTHGANG, Jafunk and Young Franco - Lose Control
djtJ3VmMEQw|2:15|EBK Jaaybo - Boogieman
nHQtKWJbMyk|3:32|Evan Williams - Ride On
XcK8JdVlcXY|3:50|Future & Metro Boomin ft. Travis Scott & Playboi Carti - Type S**
M3S-b-FUNsU|3:27|GANS - NIGHTWALKING
22Zl9LnoKsQ|3:12|GELO - Law N Order
i8dh9gDzmz8|3:00|Green Day - When I Come Around
rzRqEWJYwX4|3:48|Ice Cube - You Know How We Do It
q3lX2p_Uy9I|4:00|Jungle - Back On 74
E7FU_mqhFGk|3:20|Justice & Tame Impala - Neverender
U8F5G5wR1mk|3:41|Kendrick Lamar ft. Lefty Gunplay - tv off
VT7C9dEKpfw|3:05|Larry June, 2 Chainz & The Alchemist - Bad Choices
ejEzHE5ZMT8|3:13|Leon Thomas - MUTT
YGkEVaBRkp4|2:10|Lithe - Fall Back
RjOjVrtL0mA|2:43|Luh Tyler ft. BossMan Dlow - 2 Slippery
ToCgyh1x_Xs|3:45|Mac Dre - Feelin' Myself
bQSHAfzU5ks|5:11|Master P, Silkk the Shocker, Mia X, & Fiend - Make 'Em Say Ugh
JHAumc-wjFE|2:33|Mick Jenkins - Wars & Rumors of Wars (Freestyle)
O54qf2Yc390|1:45|Ndotz - Embrace It
Q1Qdcl4ja1Y|7:59|Newcleus - Jam On It
NK2AYc9UVCU|1:36|NxWorries, Anderson .Paak & Knxwledge - 86Sentra
vbENLsxW4Aw|2:41|Real Farmer - Big Stepper
7sIMTuCuWBI|2:04|Rob49 - Homebody
ARlIWquGNR4|2:53|揽佬SKAI ISYOURGOD - 八方來財(Stacks from All Sides)
lto2kYhbvX4|3:09|Samara Cyn - Sinner
aatK_l9Yuyk|4:07|Stereo MC's - Connected
0Uc3ZrmhDN4|2:51|Sublime - What I Got
ajmI1P3r1w4|4:43|Terror Squad ft. Fat Joe & Remy Ma - Lean Back
iTxOKsyZ0Lw|3:27|The Chemical Brothers - Block Rockin' Beats
uLK2r3sG4lE|2:38|Tyla - PUSH 2 START
Nfk1Su1Q8SI|4:52|Turnstile - NEVER ENOUGH
PBwAxmrE194|4:02|Wu-Tang Clan - C.R.E.A.M. (Cash Rules Everything Around Me)
VYr5nagcybQ|3:52|Coast Contra, Masta Ace and Marco Polo - Certified
Q7Fx8LR8IWE|3:05|Vella - Carnival Vona
0t0j45tPYTE|2:46|The Lamonts - REVIVAL
A5mURRozXtg|4:15|Don Toliver - No Pole
8ekJMC8OtGU|4:25|Drake - NOKIA
YIFPFfynTgo|2:40|ian - 3.5
ny-IxcS7Yb4|2:23|Lil Yachty & Veeze - Sorry Not Sorry
BeAluF9HjC8|2:16|LUCKI - On They Way
X7aF3nZOS98|3:46|Travis Scott - I KNOW ?
3POkgcrr5RE|3:44|Veeze - Not a Drill
BfKmFYOuOQk|2:30|Yeat - Out thë way
p0x6FEDV-ig|3:50|Young Thug - Check
BjLBB-TMa84|3:31|Jamie xx ft. Young Thug - I Know There's Gonna Be (Good Times)
DYz-LjtiVOc|5:17|Dynamic Duo & DJ Premier - AEAO
GHHzj6R_EnM|4:16|Kendrick Lamar ft. Mary J. Blige - Now or Never
mIMMZQJ1H6E|3:59|Santigold - Disparate Youth
YPzxQgwyqoE|6:41|Junior - Mama Used to Say
vzUHPOZXnhY|2:53|Jay-Z - Public Service Announcement (Interlude)
BAdLRRbzOv4|3:47|Bag Raiders - Shooting Stars
UqenyJdCYow|2:44|DJ Premier ft. Papoose - Hold the City Down
InGtiEXQyF0|4:10|Lil' Troy - Wanna Be a Baller
sO9cBXRcBvo|3:38|Kiiara - Gold
T6QKqFPRZSA|3:58|Lauryn Hill - Doo Wop (That Thing)
f2JuxM-snGc|3:20|Lorde - Team
drsQLEU0N1Y|4:27|OutKast - Rosa Parks
B4dGisSbGYw|4:21|Fly Union - Long Run
xBcpaB8lq44|3:19|The Gap Band - Outstanding
yoYZf-lBF_U|4:25|Mobb Deep - Shook Ones, Pt. II
36_4xjLFjM0|3:13|Phoenix - 1901
CBJtzEKetBM|3:09|Too $hort - Blow the Whistle
URlPXepBZdo|3:18|Clipse - So Be It
Xtq_A2NnHKQ|2:36|Lil Tecca - Dark Thoughts
_hkoMopfRJU|3:24|Offset and J.I.D - Bodies
wNLN5xsx5dc|3:30|Tee Grizzley ft. J. Cole - Blow for Blow
vqBveK7XZg8|3:30|The Paradox - Do Me Like That
495zc7_vGgA|2:20|G Herbo and Southside - Went Legit
IXJTaHySW8I|3:09|Real Boston Richey - Help Me
sJEd8VSu50c|2:43|Werenoi - Laboratoire
T9Ybj8nrtQw|3:38|Sam Gellaitry - Assumptions
lD8-ffM6X2Q|2:36|BabyChiefDoit - The Viper
CN-6AaBb2_M|2:38|DJ Premier & Ransom - Amazing Graces
6sFFqVwikAY|2:14|DJ Premier & Roc Marciano - Prayer Hands
NQJMClTvKhQ|2:27|Papoose & DJ Premier - NBA Rhyme Scheme
rt2NgaW91-Q|2:33|PlaqueBoyMax - Yacht
ajunaSMrMK8|1:45|PlaqueBoyMax & Quavo - Glacier
bYIODnKGNdg|1:46|Ken Carson - Money Spread
XoUaH0xzxEI|3:48|Lil Baby, Future & Young Thug - Dum, Dumb, and Dumber
R1nFAjUM8W8|2:43|BabyChiefDoit - WENT WEST
RMpmBq0a1jk|2:00|PlaqueBoyMax, Rob49 & Veeze - 5Star
AfRQWpQtirA|2:33|PlaqueBoyMax & Concrete Boys - GO
z9pJvVKtnC8|2:21|PlaqueBoyMax, Rob49 & Veeze - Yea Yea
76O3w4pt0CA|3:29|Miguel ft. Travis Scott - Sky Walker
5NV6Rdv1a3I|4:09|Daft Punk ft. Pharrell Williams & Nile Rodgers - Get Lucky
e5PnuIRnJW8|4:08|Nas - The World is Yours
SlSNHEfnqn8|3:10|Juice WRLD - Hear Me Calling
ztygmWtWCjQ|5:15|Jay-Z ft. Rihanna & Kanye West - Run This Town
-JfEJq56IwI|4:01|OutKast - So Fresh, So Clean
e1TQpnFY9h8|2:49|24kGoldn - GAMES ON YOUR PHONE
4NRXx6U8ABQ|4:23|The Weeknd - Blinding Lights
1V_xRb0x9aw|4:27|Gorillaz ft. Del the Funky Homosapien - Clint Eastwood
8zPYegq2znI|3:24|The Brothers Macklovitch, Mike Dunn & Tony Romera - Bump
Yza6oBsFasY|2:41|The Cool Kids feat. Sango & A-Trak - 95 South
HXAoYFNhAUk|2:51|The Cool Kids - Foil Bass
bKjh5X8NUTU|5:05|A-Trak - Like I Said
3qe2LD8O-Cc|3:46|Michael Christmas - Ball
Wduj37v6X-8|3:47|George Reid - Girl I Need You
BFrbWh3Xtvg|3:04|A-Trak & AJ Christou feat. Duckwrth - Sway
tjmTQZUbee4|2:37|BRUX - BIG KICK NRG
e4-OrHjVcyI|2:48|Vincent the Owl, Nick Catchdubs & Chris Crack - Cold Sores
sWhEgRDEyLk|4:42|Matsu & Matthew Law - Pressure
-Q4kCS4u9b8|3:57|Disclosure & Anderson .Paak - NO CAP
Ym1fr9OdjHg|4:13|Giggs feat. Kasst 8 - Cash Converters
SMR-NItMevA|2:35|GloRilla - Let Her Cook
gsUHKoZDTZA|2:11|Devin Donnell - Satin
SseznVZWb54|2:14|pat junior feat. Tecoby Hines - nothing to lose
WXS-o57VJ5w|3:06|CORTIS - GO!
OklSZmIx9-o|2:30|Joey Valence & Brae - PUNK TACTICS
k6HFQAizpHI|2:19|Steven Joseph - Run It Up
YcLwSxF3eUM|4:58|Shawnna & L Streetz - Look Aye
3Pm309o8fTQ|3:28|Joyner Lucas - Waiting on This
0E5l73teAUs|2:50|P-Lo, Too $hort & E-40 - Had To (megaTRONG Remix)
yOzEeJZ92X8|3:14|Frank Sinatra - Come Fly With Me
-ERB4jxEapw|3:15|James Brown & The J.B's - The Boss
c7tOAGY59uQ|4:24|Lil Wayne ft. Cory Gunz - 6 Foot 7 Foot
fazMSCZg-mw|3:12|Pop Smoke ft. A Boogie wit da Hoodie - Hello
gczBgNB-p1w|4:25|Jeezy ft. Akon - Soul Survivor
tEYd8kKjVNQ|4:13|The LOX & Eve - Recognize
hTk_ZFb4lD4|4:11|Raekwon, Wu-Tang Clan, Ghostface Killah - Can It Be All So Simple (Remix)
M34OelgSlKI|3:36|Rakim - When I B on tha Mic
1W9yr_3p63o|5:05|Mos Def - UMI Says
LwSCplLupTA|2:48|Teyana Taylor - Gonna Love Me
xvpgZ_OvxU8|4:08|Marvin Gaye - Got to Give It Up - Pt. 1
y4854yQ1sHc|5:09|Maze & Frankie Beverly - Before I Let Go
cAmiuLeSlEU|3:12|Key Glock - Ambition for Cash
ozDjBjTfqUA|2:44|Yo Gotti, Moneybagg Yo, CMG the Label ft. Mozzy & Lil Poppa - Big League
cpn4MKF_07Y|2:41|Jake The Snake & Eastonm Fitz - Only Me
rNv8K8AYGi8|3:43|Fred again... & Baby Keem - leavemealone
Q3oIiiCFCSw|2:37|Baby Keem - booman
dVhSPTpMzd0|1:57|Eem Triplin - ALLOCATE
Cz200209hOs|2:24|Dominic Fike - White Keys
DxEHwcdTtAM|3:33|Daddex - Drown
m-E8w8ozBvc|3:05|Louis the Child - Wonderful
9gCYjY9Aeo8|2:27|MAVI - The Giver
PSsuTOgXK64|3:18|Gabriels - Angels & Queens
mANvg9R1xeI|3:05|Gunna & Burna Boy - wgft
-erjHASikDs|2:44|Nino Man & Albee Al - Keep On
5WSymgZ4Vn8|2:44|Life's Luckii - The Hottest
Qlfs9rk-l34|2:08|Danny Hesher - Good Morning Sunshine
hW-LJtjhIWA|3:21|Nieman - SHOOT MY SHOT
oyUKR3inmZ4|3:11|S. Fluid - Peace of Mind
aeZfE9Ai0eg|2:56|Eli Derby & J.O.N. - Slow Down
tOg-IMiT-oU|2:51|Young Bari & Bosslife Big Spence - THATS A PLAYA
_3j5GzKQvD8|3:45|Mista F.A.B. - Check Ball
ehVFK-qpA8A|1:28|John Mackk & Natalie Nunn - Pose For Me`,
  k26: `g1-46Nu3HxQ|3:08|A$AP Rocky - HELICOPTER
9Ap9htm5qA8|2:34|Awich feat. Westside Gunn - Hold It Down (prod. by RZA)
w5RbIIon4Mg|2:15|AZ Chike - Game Time
_yG-7xVYOhw|3:16|Baby Keem - House Money
Rdsz_z8rp9o|3:44|Babyshambles - Dandy Hooligan
KU5V5WZVcVE|3:43|Bad Bunny - NUEVAYoL
ghTVa3-5PTg|3:20|Balu Brigada - So Cold
ijkSMCZCbho|2:17|BigXthaPlug - From the Bottom
mrV8kK5t0V8|3:33|Bruno Mars - I Just Might (Austin Millz Remix)
Uj1g5oumzWY|2:37|Burna Boy feat. Travis Scott - TaTaTa
Lw0IKI_HsF0|1:56|Chad Hugo feat. Tierra Whack & Leikeli47 - Jumpupw!nya
vRvmyzKPaWU|4:04|Dame D.O.L.L.A. - And Still
NlykZ9DEFgs|3:11|Dess Dior, Belly Gang Kushington - Tell Me Now
OJqsiW8JuGE|2:05|Dina Ayada feat. Gunna - no rush
ll5uAeEanjY|2:56|disiz & Theodora - melodrama
NXLVnA9nWG4|3:20|DJ Snake feat. Future & Travis Scott - Tsunami
Ttwvz7QY4cg|2:02|Don Toliver - Gemstone
uk6jRfPcfHI|2:34|F3mii - LOSTWITHOUTMARIA
R-u5i-_eycw|3:14|Fred again.., Sammy Virji, Reggie - Talk of the Town
u9rdzKwhxhI|3:03|French Montana & Max B - Ever Since U Left Me (I Went Deaf)
6lzfU7TLFrY|3:20|GANS - DO YOU GLOW?
7CGKeID7nRc|2:39|GIMS & La Mano 1.9 - PARISIENNE
XI_vyUgpV30|2:34|Internet Girl - PULL UP
z_8vbppalKo|4:25|Isaiah Rashad - Same Shit
pvf_Qv4rmLM|4:15|J. Cole - Two Six
Hjm7k-Lcoe8|3:39|JID - WRK
X7kHGD3xJoc|2:25|KAYTRANADA - TARGET JOINT
6qatTTscK4c|3:44|Kehlani - After Hours
W-BQfQ1S0_A|3:00|Larry June, Curren$y, & The Alchemist - Everything Allocated
gNNZ165Zvn4|3:22|Leon Thomas - VIBES DON'T LIE
Am2ElEWNvTY|2:30|LEX - 完璧だ (Kanpekida)
HJzJhS5qP24|2:37|Master Peace - Good Times
6-ZCqAos93E|2:56|MIYACHI feat. AK-69AK-69 is credited as "A*-**" - DO ME
oQC97J_20d4|2:52|Nas & DJ Premier - GiT Ready
pVk1BwE_LLg|2:56|Nono La Grinta - Paris
THsiV8iPiY4|2:27|Pig Pen - Mental Mentality
8xGd8tLsQS4|2:39|Real Farmer - Heart Out
RzEY1TdLMGM|2:49|Samara Cyn - Moving Day
udFbXvbhuXk|3:04|Shelailai - London's Burning
2soGJXQAQec|4:34|Snoop Dogg - Who Am I (What's My Name)?
cZgUiR31m-Y|4:03|sombr - 12 to 12
lO9VVg4P3Eg|1:32|sosocamo - keep steady
ht672-wYelc|2:58|Stone Temple Pilots - Vasoline
mcg4z1gGbEw|2:56|T.I. - LET 'EM KNOW
gGdGFtwCNBE|3:48|The Killers - Mr. Brightside
b-8p6mGDKpE|3:56|Tiakola - PSYCHOLOGIQUE
gt-P0PpaauQ|2:42|Trampolene - Killing Me Sarah
M0qiZHV4E3U|2:54|Tyler, the Creator - THAT GUY
YhfVtuxoi8M|2:57|Veeze - Wrong Place, Wrong time
0l9kzS_B7gg|2:46|Vince Staples - Big Fish
7TtV-f_m6Qg|3:46|Vince Staples feat. Mustard - MAGIC
k2_bhC5E0mc|2:57|Yeat & EsDeeKid - Made It On Our Own
XoqyAWcedvM|3:45|YoungBoy Never Broke Again - Shot Callin
LEhTlLnOVDU|2:42|Young Miko - WASSUP
CHvvIk3TuBw|2:00|Yuki Chiba - Omote
NSZ26l3DIKE|4:57|Yung Miami - Spend Dat
1QWEPdgS3As|3:44|A Tribe Called Quest - Check the Rhime
WWMjRMJ0dTI|3:40|Big L - Put It On
7Xue-dOOLiY|4:37|Big Pun feat. Joe - Still Not a Player
W7FfCJb8JZQ|5:54|Busta Rhymes - Break Ya Neck
ThlhSnRk21E|3:42|DMX - Ruff Ryders' Anthem
4FFK5Oh10os|3:52|DMX - What's My Name
y2ak_oBeC-I|3:46|Fat Joe, Remy Ma & French Montana feat. Infrared - All the Way Up
znlFu_lemsU|3:45|Mary J. Blige - Family Affair
nfM43P_kIFU|3:46|Mobb Deep - Survival of the Fittest
aZvjiLbDQq8|3:44|Mos Def - Ms. Fat Booty
hYTjBhplTGY|3:24|Q-Tip - Vivrant Thing
phOW-CZJWT0|5:11|Rob Base & DJ E-Z Rock - It Takes Two
eCvxC8rofjs|3:52|The Diplomats - Dipset Anthem
rJOsjP33nF4|4:09|Bad Meets Evil (Eminem & Royce Da 5'9) - Fast Lane
kh5x_tMGEh0|5:27|Cordae feat. Anderson .Paak - RNP
MoR47PedfaU|2:48|Drake - Shabang
5i0GKTp8c1Q|1:31|Gunna - on one tonight
1RBVf19HxZU|2:44|Hogni - Bow Down (to no man)
FS4U-HAHwps|4:28|Jay-Z - Show Me What You Got
V0fCTKM9exk|6:30|Meek Mill - Glow Up
2IlEgT2J09s|3:11|Genezio & Niska - OG
_eUYB7M4EDE|2:42|Charlotte Cardin - Feel Good
Ln2fIYZmqAc|5:10|Cam'ron, Jay-Z & Juelz Santana - Welcome to New York City
fAugOjG4qOc|3:40|EPMD - You Gots to Chill
9899coNG-0o|4:11|Jadakiss - Knock Yourself Out
0QIy2jqAuXU|3:46|Jim Jones - We Fly High
VDFx8hJY5x8|4:43|Kool Moe Dee - I Go to Work
BHJ-1g1-kn4|2:51|Lil Tecca - Ransom
8oNOAXJDJio|3:31|Run-DMC - Beats to the Rhyme
d5sqzZHsXNw|3:40|Special Ed - I Got It Made
e-TsLuQz3kk|3:41|The Beatnuts - Watch Out Now
Of-lpfsBR8U|5:58|Wu-Tang Clan - Gravel Pit
gO3cFz53vs8|5:05|Quad City DJ's - Space Jam
49k_ZUcA_t0|3:53|Seal - Fly Like an Eagle
RpYmqyngPoo|2:09|BKTHERULA and Whethan - I GO PUNK
2GJfWMYCWY0|3:21|BLACKPINK - GO
fEl_ug9VfvQ|1:49|BossMan Dlow - Motion Party
HyHNuVaZJ-k|4:15|Gorillaz & De La Soul - Feel Good Inc.
jL-evIieJGs|2:13|Loe Shimmy - Everyday
PXxbEfhtDiM|2:49|Lil Baby - Dead Fresh
4qlCC1GOwFw|2:57|Linkin Park - One Step Closer`
};
const ABOUT = {"k01": {"y": "October 31, 2000 (NA)", "p": "Dreamcast", "c": ["Allen Iverson"], "n": ["Street basketball mode", "Franchise (GM) mode", "First online play in the series"], "m": ""}, "k04": {"y": "September 28, 2004 (NA)", "p": "PlayStation 2, Xbox", "c": ["Ben Wallace"], "n": ["24/7 street mode", "Stuart Scott presentation", "Launched at a $19.99 price"], "m": ""}, "k05": {"y": "September 27, 2005 (NA)", "p": "PlayStation 2, Xbox, Xbox 360", "c": ["Shaquille O'Neal"], "n": ["First 2K Sports release", "First on Xbox 360", "Kevin Harlan and Kenny Smith on commentary"], "m": ""}, "k06": {"y": "September 26, 2006 (NA)", "p": "PlayStation 2, PlayStation 3, Xbox, Xbox 360", "c": ["Shaquille O'Neal"], "n": ["First on PS3"], "m": "The first NBA 2K with a licensed soundtrack"}, "k07": {"y": "October 2, 2007 (NA)", "p": "PlayStation 2, PlayStation 3, Xbox 360", "c": ["Chris Paul"], "n": ["Slam Dunk Contest mode"], "m": ""}, "k08": {"y": "October 7, 2008 (NA)", "p": "PC, PlayStation 2, PlayStation 3, Xbox 360", "c": ["Kevin Garnett"], "n": ["First on PC", "Living Rosters updated daily"], "m": ""}, "k09": {"y": "October 6, 2009 (NA)", "p": "PC, PlayStation 2, PlayStation 3, Xbox 360, Wii, PSP", "c": ["Kobe Bryant"], "n": ["MyPlayer career mode debuts", "10th anniversary edition"], "m": ""}, "k10": {"y": "October 5, 2010 (NA)", "p": "PC, PlayStation 2, PlayStation 3, Xbox 360, Wii, PSP", "c": ["Michael Jordan"], "n": ["Jordan Challenge: recreate 10 of MJ's greatest games"], "m": ""}, "k11": {"y": "October 4, 2011 (NA)", "p": "PC, PlayStation 2, PlayStation 3, Xbox 360, Wii, PSP, iOS", "c": ["Magic Johnson", "Larry Bird", "Michael Jordan"], "n": ["NBA's Greatest mode with legendary teams"], "m": ""}, "k12": {"y": "October 2, 2012 (NA)", "p": "PC, PlayStation 3, Xbox 360, Wii, Wii U, PSP, iOS, Android", "c": ["Derrick Rose", "Blake Griffin", "Kevin Durant"], "n": ["MyTeam debuts", "Executive producer Jay-Z picked the soundtrack"], "m": ""}, "k13": {"y": "October 1, 2013 (NA)", "p": "PC, PlayStation 3, Xbox 360, PlayStation 4, Xbox One, iOS, Android", "c": ["LeBron James"], "n": ["EuroLeague teams", "Path to Greatness for LeBron", "Launch title for PS4 and Xbox One"], "m": ""}, "k14": {"y": "October 7, 2014 (NA)", "p": "PC, PlayStation 3, Xbox 360, PlayStation 4, Xbox One, iOS, Android", "c": ["Kevin Durant"], "n": ["Face scanning for created players"], "m": ""}, "k15": {"y": "September 29, 2015", "p": "PC, PlayStation 3, Xbox 360, PlayStation 4, Xbox One, iOS, Android", "c": ["Stephen Curry", "James Harden", "Anthony Davis"], "n": ["MyCareer story directed by Spike Lee", "Pro-Am mode"], "m": ""}, "k16": {"y": "September 20, 2016", "p": "PC, PlayStation 3, Xbox 360, PlayStation 4, Xbox One, iOS, Android", "c": ["Paul George"], "n": ["Kobe Bryant Legend Edition cover", "Expanded commentary team"], "m": ""}, "k17": {"y": "September 19, 2017", "p": "PC, PlayStation 3, Xbox 360, PlayStation 4, Xbox One, Nintendo Switch, iOS, Android", "c": ["Kyrie Irving"], "n": ["The Neighborhood open world debuts", "First NBA 2K on Nintendo Switch"], "m": ""}, "k18": {"y": "September 11, 2018", "p": "PC, PlayStation 4, Xbox One, Nintendo Switch, iOS, Android", "c": ["Giannis Antetokounmpo"], "n": ["20th anniversary (LeBron James edition)", "Bill Simmons joins the broadcast"], "m": ""}, "k19": {"y": "September 6, 2019", "p": "PC, PlayStation 4, Xbox One, Nintendo Switch, Android, iOS", "c": ["Anthony Davis"], "n": ["All 12 WNBA teams added", "Dwyane Wade Legend Edition"], "m": ""}, "k20": {"y": "September 4, 2020", "p": "PC, PlayStation 4, Xbox One, Nintendo Switch, Stadia, PlayStation 5, Xbox Series X|S", "c": ["Damian Lillard", "Zion Williamson (PS5/Xbox Series X|S)"], "n": ["First NBA 2K on PS5 and Xbox Series X|S", "Brian Anderson joins commentary"], "m": ""}, "k21": {"y": "September 10, 2021", "p": "PC, PlayStation 4, Xbox One, Nintendo Switch, PlayStation 5, Xbox Series X|S", "c": ["Luka Dončić"], "n": ["NBA 75th Anniversary Edition", "The City and The Cancha"], "m": ""}, "k22": {"y": "September 9, 2022", "p": "PC, PlayStation 4, Xbox One, Nintendo Switch, PlayStation 5, Xbox Series X|S", "c": ["Devin Booker"], "n": ["Jordan Challenges return", "Michael Jordan Edition"], "m": ""}, "k23": {"y": "September 8, 2023", "p": "PC, PlayStation 4, Xbox One, Nintendo Switch, PlayStation 5, Xbox Series X|S", "c": ["Kobe Bryant"], "n": ["Mamba Moments", "First Xbox and PlayStation cross-play"], "m": ""}, "k24": {"y": "September 6, 2024", "p": "PC, PlayStation 4, Xbox One, Nintendo Switch, PlayStation 5, Xbox Series X|S", "c": ["Jayson Tatum", "A'ja Wilson (WNBA Edition)"], "n": ["A'ja Wilson on the WNBA Edition"], "m": ""}, "k25": {"y": "September 5, 2025", "p": "PC, PlayStation 4, Xbox One, Nintendo Switch, Nintendo Switch 2, PlayStation 5, Xbox Series X|S", "c": ["Shai Gilgeous-Alexander", "Angel Reese (WNBA Edition)"], "n": ["ProPLAY Motion animation"], "m": ""}, "k26": {"y": "September 4, 2026 (Deluxe/Ultra early access August 26, 2026)", "p": "PC, PlayStation 5, Xbox Series X|S", "c": ["Victor Wembanyama", "Caitlin Clark (WNBA Edition)"], "n": ["Improved AI defense", "New Dunk Meter"], "m": ""}};
