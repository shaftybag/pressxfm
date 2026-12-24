/* FIFA Street station song lists. One YouTube video per song: videoId|length|Artist - Song.
   Only songs with an official YouTube upload are included. */
const PRESET_VIDS = {
  fs01: `wmg9mpZXkns|6:40|Artificial Intelligence - Uprising (Overthrown) VIP
WDF2J-pdLnk|5:55|Artificial Intelligence - Slam
h-PyRa9qX0Q|5:32|Criminal Mindz - Baptised By Dub
XL0Ndvj-5yg|3:10|Crooked Stilo - Ya Lo Saben
PgmeV_3Nzwk|5:51|Distortionz - Onion Ringz VIP
o_VKsq72y4c|3:12|Dizzee Rascal - Stand Up Tall
kN2uCPq0SYc|5:48|DJ Marky & XRS - Rudebwoy
GdBlvVLZTdc|5:01|Drumagick - Malandragem
ochZuOQwW0g|4:41|Fatboy Slim - Jin Go Lo Ba
CzjGjJPQUN0|5:26|Max Sedgely - Happy (Fatboy Slim Remix)
9Y_WjdOm0oA|4:12|Ming + FS - Fish Eyes
L_4xadyFaro|3:40|Ozomatli - Ya Viene El Sol (The Beatle Bob Remix)
HEwgxwRV6L4|6:31|Ramilson Maia - A Busca Da Vida
xE__Hn2cNQM|6:35|Shimano - Dope Style
M6vgWFsKpdw|5:00|SL2 - On a Ragga Tip
f0xaPCLLh7Q|4:45|Sur-Choc - Fou Ho
88qgAfuFcYs|7:32|TAISHAN - Shinjuku Drop`,
  fs02: `BZpM3NKq_cQ|6:17|Airto Moreira - Samba de Flora
LnGB0oiZAhQ|2:53|Art Brut - Formed a Band
HtH0FOMC7QY|7:05|Artificial Intelligence - Big Picture
22Vg3WaT42Q|6:22|Artificial Intelligence - No Return
73LUvjzEV2M|3:20|Boy Kill Boy - Suzie
RdlYgyrjP3M|3:56|Bran Van 3000 ft. Curtis Mayfield - Astounded
3b2Ui6W0VtU|5:15|Café Tacuba - Futurismo y Tradición
3RD-4hjEuMQ|3:35|Coldcut ft. Roots Manuva - True Skool
8exqtCKPV0I|7:27|Concord Dawn - Say Your Words
Yxw7wLhmMro|4:13|Craggz & Parallel Forces - Your Isolation
uX9bu8EGLdo|4:12|Curumin - Guerreiro
vUkTwUR71EU|5:55|DJ Fresh ft. Pendulum - Babylon Rising
RlK9dalm5JQ|5:32|DJ Fresh - Funk Academy
D4-fVJcLHlk|6:20|DJ Marky & Bungle - No Time 2 Love
5ONtU3PrcYg|5:45|DJ Marky & XRS - Going Deaf
-FakQY5OJDo|6:52|DJ Patife ft. Cleveland Watkiss, Cortejo Afro, Mariene de Castro e MC Fats - Made in Bahia
NXisq5jOrPk|3:41|Editors - Munich
ME_EW7DVhw4|3:01|End of Fashion - O Yeah
AEu2BWIer34|4:56|The Flaming Lips - Yeah, Yeah, Yeah
qBEWDcS6Ch8|3:53|Giant Robot - Get Up
Zy051WaV5_Q|2:55|Hyper - Ant Music
y0cY-26DIpQ|4:40|Jimmy Bosch - Gaviota
G0XTE6XX5HE|4:02|João Marcello Bôscoli - Acredite ou Não (Funk Esquema Morro Mix)
aRzDQShQDT4|3:00|Lethal Bizzle - Kickback
i4NNIIMFul8|3:40|The Nextmen ft. Dynamite MC - Blood & Fire
S7EoalpcqRg|3:30|Nortec Collective - Tijuana Bass
vxtG-6r4Du0|4:12|Pendulum - Hold Your Colour (Bi-Polar Mix)
Sv2-aczMGmY|3:53|Shy FX & T Power ft. Di - Rock the Boat
tN2tjhj_IsI|2:51|The Subways - Rock & Roll Queen
7tjMAptkG_U|3:38|Sway - Flo Fashion
3NI5i6keBeE|2:39|Swingfly - Something's Got Me Started
LhSa50WOTh8|5:52|Total Science - Defcom 69 (Remix)`,
  fs03: `c_H83SLnTHM|3:28|Hexstatic - Red Laser Beam
Y96oj9eGAmc|4:20|Hexstatic - Tokyo Traffic
U7emeAHhTNQ|3:14|Tim Deluxe - Let the Beats Roll
JbAhb2k4zu8|7:18|Tim Deluxe - Let the Beats Roll (Rennie Pilgrim Mix)
hfZAGZk_Gps|4:48|Bassnectar ft. Ms. Persia - Kick It Complex
ypgNhfuN6FA|4:14|Bassnectar ft. Ms. Persia - Kick It Complex (Bassnectar Remix)
YPA8Drzsd-k|5:07|Bassnectar ft. Ms. Persia - Bomb the Blocks
wIy--LFjvrA|4:09|Bassnectar ft. Ms. Persia - Bomb the Blocks (Ghislain Poirier Mix)
gOaQOaYLcCo|3:41|Bassnectar ft. Kristinamaria - Yo San Francisco
gOaQOaYLcCo|3:41|Bassnectar ft. Kristinamaria - Yo (Speaker Junk's Jackin' Mix) Brazil
8drGfmKSEgo|3:29|Buraka Som Sistema ft. Petty - Yah!
3ZKq2ptu7qw|3:22|Chromeo - Fancy Footwork (DIM Mix)
wJm9kbQFO9c|6:27|Coburn ft. Solidstate - We Interrupt This Programme
By-ryzuKtxU|7:05|Datarock - I Used to Dance with My Daddy (M.O.M. Mix)
Tf_Rv0hCF6I|2:58|Does It Offend You, Yeah? - We Are Rockstars
YfxFXFraQcg|3:36|Does It Offend You, Yeah? - Battle Royale
yx3kOBb6DPE|5:03|Forro in the Dark - Suor de Futbol Fina (Mawglee Mix)
lSmmM5NdW88|4:19|Innerpartysystem - Don't Stop
VDSnLcu2HTI|3:24|M.I.A. - Bird Flu
wcN1i6Qcjxg|3:28|M.I.A. - Boyz
w6KfJcjrSTM|3:21|The Go! Team - Grip Like a Vice
DennVxCJv_4|3:13|The Tigerpicks - Disco Punk Electro Funk
KXrwB-xFVYI|3:56|Underworld - Crocodile
UdCFbntQm5g|3:29|Walter Meego - Wanna Be a Star
vt2fAFjvM68|3:47|Walter Meego - Wanna Be a Star (Walter Sees Stars Mix)
ycozivPPHc4|3:25|Wax Poetic - Bombeiro`,
  fs04: `WbatfN-FTpI|2:27|Denzal Park vs. United States Wizard Sleeve - I'm a Drum Machine (Step Up)
_EOASlozkxc|2:11|Camo & Krooked feat. Skittles (England) - The Lesson
Z3kwHU-NjLw|3:59|Mustard Pimp - The Amazons
GOCWr3M16Bo|4:57|Celt Islam - Dub Reflex
iRk4nqiWqv4|4:29|The Chain Gang of 1974 - Undercover
Fx0YhAIX9IA|5:50|The Chain Gang of 1974 - Devil is a Lady
DIKUOZ3K2eI|3:05|Wretch 32 feat. Example - Unorthodox
qCshj1SalVM|3:56|Fugative feat. Mz Bratt & Wiley - Go Hard
am3Y2XS3mRc|3:31|Hilltop Hoods - Still Standing
6eVZUVz-Zg0|4:03|Malachai - Anne (Parker Remix)
KAhcPviUP1M|3:58|Quantic and His Combo Barbaro - Un Canto a Mi Tierra (Cut Chemist Remix)
R0WiiQ5r2v4|6:07|Fatboy Slim - Ya Mama (Moguai Remix)
aGqxgOdQERc|4:24|Vato Gonzalez - Badman Riddim
mFumhc0e-pY|2:58|Vato Gonzalez ft. Foreign Beggars (England) - Badman Riddim (Jump)
U7gRsPpAhEc|4:10|Foreign Beggars feat. Lazer Sword - What's Good
Sh9w0d2iyNQ|3:51|Spank Rock feat. Santigold - Car Song
j9_xniHg8pc|3:35|The Big Pink - Hit the Ground (Superman)`
};
const ABOUT = {"fs01": {"y": "February 22, 2005", "p": "PlayStation 2, Xbox, GameCube", "c": ["Ronaldinho"], "n": ["4-on-4 street football with trick moves", "From the makers of NBA Street and NFL Street"], "m": ""}, "fs02": {"y": "February 2006", "p": "PlayStation 2, Xbox, GameCube, PSP, Nintendo DS", "c": ["Cristiano Ronaldo"], "n": ["Trick stick controls for skill moves"], "m": ""}, "fs03": {"y": "February 2008", "p": "PlayStation 3, Xbox 360, Nintendo DS", "c": ["Ronaldinho", "Peter Crouch", "Gennaro Gattuso"], "n": ["Cartoon-style art", "Last game under the EA Sports BIG label"], "m": ""}, "fs04": {"y": "March 2012", "p": "PlayStation 3, Xbox 360", "c": ["Lionel Messi"], "n": ["Built on the FIFA 12 engine", "World Tour mode with real street locations"], "m": ""}};
