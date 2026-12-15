/* YouTube soundtrack videos, by station id. Links pasted on the page are kept in this browser and override these. */
const PRESET = {
  f02:'Z3XZCj-RLno',
  f03: 'LmRRj48Bndk',
  f04: 'Iifwn3HvU3o',
  f05: 's9ehKEKFcGw',
  f06: '7Q0gZvm8vx0',
  f07: 't7rFxjmgZFg',
  f09: 'OYPu5YCA2oM',
  f10: 'x03TNfk-QJs',
  f11: 'DWhxHG7mwyQ',
  f12: '7VJ753B5omA',
  f13: 'xxwt84z8q_E',
  f14: 'tHBGy8hiV24',
  f15: '4gQr6wfCeGU',
  f16: 'pSSln18vpb4',
  f18: 'ViyVDLM1yBI',
  f19: 'LJERIP3zQBo',
  f20: '5ZKUL6CIUvQ',
  f21: 'Tpkb5OpIxGI',
  f22: '_XDhwb32YXQ'
};
const YTL = Object.assign({}, PRESET);
try{ Object.assign(YTL, JSON.parse(localStorage.getItem('fifa-radio-yt') || '{}')) }catch(e){}
const saveYT = () => { try{ localStorage.setItem('fifa-radio-yt', JSON.stringify(YTL)) }catch(e){} };
function ytId(s){
  s = (s||'').trim();
  if(/^[\w-]{11}$/.test(s)) return s;
  const m = s.match(/(?:v=|youtu\.be\/|\/embed\/|\/live\/|\/shorts\/)([\w-]{11})/);
  return m ? m[1] : null;
}
/* Song lists with start times for each YouTube video, kept as the pasted text. */
const PRESET_TIMES = {
  f02:`0:00 Gorillaz - 19-2000 (Soulchild Remix)
3:30 BT feat. Mike Doughty - Never Gonna Come Back Down (Hybrid's Echoplex Dub Remix)
12:10 DJ Tiësto - Flight 643
21:15 Conjure One - Redemption (Max Graham's Dead Sea Mix)
32:30 Vitae - Energy Flow
39:06 Issi Noho - First Snow (General MIDI Remix)
47:35 Gouryella - Tenshi (Original Extended Mix)
56:06 DJ Sandy vs. Housetrap - Overdrive (Junkie XL Remix)
1:04:02 Cirrus - Stop and Panic
1:11:20 The Edison Factor - Repeat the Sequence
1:18:24 Schiller - Das Glockenspiel (Tiësto Remix)
1:25:52 Tepsichord - The Bells
1:33:25 R4 - Revolution`,
  f03: `00:00 EA Sports - EA Sports
00:03 Jumping' to the Moon - a.mia (Unexplored Field Mix)
03:04 In My Mind - Antiloop
05:49 Complicated - Avril Lavigne (Pablo La Rossa Vocal Mix)
09:04 Drivin' - Bedroom Rockers
11:25 Force - D.O.G.
14:55 Real Fonky Time - Dax Riders
18:28 You Held The World In Your Arms - Idlewild
21:50 Hide U - Kosheen
24:10 Pride - Kosheen
26:31 Dy-Na-Mi-Tee - Ms. Dynamite
30:01 Played-A-Live - Safri Duo
33:05 Independent - Sportfreunde Stiller
35:50 Bigger and Better - Sportrunnaz
40:06 To Get Down - Timo Maas (Fatboy Slim Remix)
42:55 Highlights #1 - EA Sports
44:09 Highlights #2 - EA Sports`,
  f04: `0:00 Zeca Pagodinho - Deixa a Vida Me Levar
4:38 Wir Sind Helden - Guten Tag
8:15 Vicentico - Se Despierta La Ciudad
12:25 Underworld - Two Months Off
16:28 Tosca feat. Tweed - Gute Laune
21:27 Timo Maas - Unite
28:45 The Stone Roses - Fools Gold
33:00 The Dandy Warhols - We Used To Be Friends
36:20 The Jam - Town Called Malice
39:18 The Individuals - Take A Ride
42:22 The Cooper Temple Clause - Promises, Promises
45:50 Suburbia - Always
49:35 Junior Senior - Rhythm Bandits
52:28 The Raveonettes - That Great Love Sound
55:42 Radiohead - Myxomatosis
59:37 Paul Van Dyk - Nothing But You
1:06:35 Kasabian - LSF
1:09:36 Lostprophets - Burn Burn
1:13:33 Kings of Leon - Red Morning Light
1:16:33 Kane - Rain Down On Me (Tiësto Remix)
1:23:33 Tribalistas - Já Sei Namorar
1:26:48 Goldfrapp - Train
1:32:40 Caesars - Jerk It Out
1:36:03 Babamania - Wanna Rock
1:39:20 DJ Sensei - Musica Grande
1:43:06 The Clones - Crazy Boys
1:48:09 Café Tacvba - Eo
1:50:23 caBas - Juancho
1:53:56 Asian Dub Foundation - Rise To The Challenge`,
  f05: `00:00 Air - Surfing on a Rocket
03:43 Brothers - Dieci Cento Mille
07:36 Debi Nova - One Rhythm (Da Yard Riddim Mix)
11:40 Emma Warren - She Wants You Back
15:25 Faithless - No Roots
19:28 Ferry Corsten - Rock Your Body, Rock
24:31 Flogging Molly - To Youth (My Sweet Roisin Dubh)
27:50 Franz Ferdinand - Tell Her Tonight
30:08 Future Funk Squad - Sorcerary
34:01 Gusanito - Vive La Vida
37:32 Head Automatica - Brooklyn is Burning
41:27 Inverga + Num Kebra - Eu Perdi Voce
44:50 Ivete Sangalo - Sorte Grande
48:39 Jose - A Necessidade
52:42 Los Amigos Invisibles - Esto Es Lo Que Hay (Reggaeton Remix)
56:08 Mala Rodriguez - Jugadoras, Jugadores
1:00:30 Manana - Miss Evening
1:04:49 Marcelo D2 - Profissao MC
1:07:38 Miss J - Follow Me
1:12:17 Morrissey - Irish Blood, English Heart
1:14:55 Nachlader - An die Wand
1:18:34 Clorofila of Nortec Collective - Almada
1:23:24 Oomph! - Augen Auf!
1:26:44 Paul Oakenfold - EA SPORTS FIFA THEME
1:28:19 Sandro Bit - Ciao Sono Io
1:32:00 Sarah McLachlan - World on Fire (Junkie XL Remix)
1:37:15 Scissor Sisters - Take Your Mama
1:41:22 Seeed - Release
1:45:08 Sneak Attack Tigers - The End of All Good
1:49:16 Sober - Cientos de Preguntas
1:52:59 Soul'dOut - 1,000,000 Monsters Attack
1:57:44 The Sounds - Seven Days A Week
2:00:45 The Soundtrack of our Lives - Karmageddon
2:04:24 The Streets - Fit But You Know It
2:07:35 Wayne Marshall - Hot In The Club
2:11:08 Zion y Lennox - Ahora
2:13:29 INXS - What You Need (Coldcut Force Mix)
2:17:18 New Order - Blue Monday`,
  f06: `0:00 3DVoz - Fiesta
3:13 AK4711 - Rock
6:19 Athena - Tam Zamanı Şimdi
9:41 Bloc Party - Helicopter
13:22 Blues Brother Castro - Flirt
15:45 boTECOeletro - Coco Nutz Mass
19:34 Boy - Same Old Song
23:44 The Film - Can You Touch Me?
27:02 Carlinhos Brown & DJ Dero - Nabika
32:07 Damian Marley - Welcome To Jamrock
35:52 Dogs - London Bridge
39:24 Doves - Black and White Town
43:44 Duels - Potential Futures
47:32 Embrace - Ashes
51:42 The Gipsys - La Discoteca
55:12 Hard-Fi - Gotta Reason
58:02 Jamiroquai - Feels Just Like it Should
1:01:40 Kaos - Now and Forever
1:05:35 LCD Soundsystem - Daft Punk Is Playing At My House
1:10:59 Linea 77 - Inno All'Odio
1:15:07 Mando Diao - God Knows
1:19:02 maNga - Bir Kadın Çizeceksin
1:23:07 Marcelinho da Lua - Tranqüilo
1:27:38 Nine Black Alps - Cosmopolitan
1:32:08 Paul Oakenfold - Beautiful Goal
1:35:59 Röyksopp - Follow My Ruin
1:39:52 Selasee - Run
1:43:52 Kinky - Coqueta
1:47:32 K'Naan - Soobax
1:51:17 SoShy - The Way I
1:54:03 Subsonica - Corpo A Corpo
1:58:08 Teddybears - Cobrastyle
2:01:08 The Departure - Be My Enemy
2:04:30 The Gift - 11.33
2:08:29 The Rakes - Strasbourg
2:11:05 Vitalic - My Friend Dario
2:14:44 Yerba Buena - Cityzen Citysoy`,
  f07: `0:01 Angélique Kidjo - Wele Wele
2:12 Belasco - Chloroform
5:21 Bersuit Vergarabat - O Vas A Misa...
8:43 Bitman & Roban - Get On The Floor
12:10 Blasted Mechanism - Blasted Empire
15:47 caBas - La Cadena De Oro
19:31 Carlos Jean - Get Down
23:04 Boy Kill Boy - Civil Sin
27:06 d.o.c.h.! - Was In Der Zeitung Steht
29:03 Elefant - Uh-Oh Hello
32:18 Fertig, los! - Sie Ist In Mich Verliebt
36:00 Infadels - Can't Get Enough (Mekon Remix)
40:02 Keane - Nothing In My Way
44:04 Malibu Stacy - Los Angeles
47:04 Mellowdrone - Oh My
50:33 Mobile - New York Minute
54:00 Morning Runner - Gone Up In Flames
56:56 Muse - Supermassive Black Hole
1:00:27 Nightmare Of You - Dear Scene, I Wish I Were Deaf
1:03:49 Outlandish - Kom Igen
1:07:16 Paul Oakenfold - Beautiful Goal
1:09:40 Persephone's Bees - Muzika Dlya Fil'ma
1:15:24 Plastilina Mosh - Peligroso Pop
1:19:01 Polysics - Tei! Tei! Tei!
1:21:37 Ralph Myerz and The Jack Herren Band - Deepest Red
1:25:14 Seu Jorge - Tive Razão
1:29:45 Shiny Toy Guns - You Are The One
1:34:13 Stijn - Gasoline & Matches
1:38:02 Suferosa - Royal Uniform
1:41:27 Tahiti 80 - Big Day
1:44:43 The Feeling - Sewn
1:48:30 The Pinker Tones - TMCR Grand Finale
1:52:05 The Prototypes - Kaleidoscope
1:55:58 The Sheer - Understand
2:00:54 The Young Punx - You've Got To...
2:04:04 Tigarah - Girl Fight
2:07:51 Trash Inc. - Punk Rock Chick
2:14:08 Us3 - Kick This
2:18:35 Young Love - Discotech
2:22:30 Epik High - Fly`,
  f08: `0:00 !!! - All My Heroes Are Weirdos
3:04 Apartment - Fall Into Place
6:28 Art Brut - Direct Hit
10:04 Babamars - The Core
14:10 Bodyrox feat. Luciana - What Planet You On
17:28 Bonde do Rolê - Solta O Frango
20:13 CAMP - From Extremely Far Away
23:15 Carpark North - Human
25:43 Céu - Malemolencia
28:37 DJ Cheb I Sabbah - Toura Toura (The Nav Deep Remix)
33:14 CSS - Off The Hook
35:55 Datarock - Fa-Fa-Fa
39:46 Digitalism - Pogo
43:22 Disco Ensemble - We Might Fall Apart
47:47 Pacha Massive - Don't Let Go
51:26 Dover - Do Ya
54:24 Mexican Institute of Sound - El Micrófono
57:32 Heroes and Zeros - Into The Light
1:01:18 Junkie XL - Clash
1:06:01 Kenna - Out of Control (State of Emotion)
1:10:03 k-os - Born To Run
1:14:56 La Rocca - Sketches (Twenty Something Life)
1:18:39 Lukas Kasha - Love Abuse
1:21:59 Madness feat. Sway and Baby Blue - I'm Sorry
1:25:43 Maximo Park - The Unshockable
1:29:00 Melody Club - Fever Fever
1:32:36 Modeselektor feat. Sasha Perera - Silikon
1:36:24 Noisettes - Don't Give Up
1:38:56 Aterciopelados - Paces
1:43:35 Peter Bjorn and John - Young Folks
1:48:11 Planet Funk - Static
1:53:09 Ivy Queen - Que Lloren
1:57:00 Robyn - Bum Like You
2:00:33 Rocky Dawuni - Wake Up The Town
2:07:17 Santigold - You'll Find A Way
2:10:21 Simian Mobile Disco - I Believe
2:13:40 Superbus - Butterfly
2:17:37 Switches - Drama Queen
2:21:18 The Automatic - Monster
2:25:04 The Cat Empire - Sly
2:28:49 The Hoosiers - Goodbye Mr. A
2:32:48 The Tellers - More
2:35:50 Tigarah - Culture, Colour, Money, Beauty
2:40:08 Travis - Closer
2:44:26 Tumi and the Volume - Afrique
2:46:54 Jupiter One - Unglued
2:52:33 VASSY - Wanna Fly
2:56:40 Wir sind Helden - Endlich ein Grund zur Panik
3:00:25 Yonderboi - Were You Thinking of Me?`,
  f09: `0:00 Caesar Palace - 1ne
3:46 Chromeo - Bonafied Lovin' (Yuksek Remix)
8:12 CSS - Jager Yoga
12:00 Cut Copy - Lights & Music
15:38 Damian Marley - Something for You (One Loaf of Bread)
19:00 Datarock - True Stories
21:53 DJ Bitman - Me Gustan
24:50 Duffy - Mercy
28:20 Foals - Olympic Airways
32:41 Gonzales - Working Together (Boys Noize Dub Remix)
37:58 Hot Chip - Ready for the Floor (Soulwax Remix)
46:08 Jakobinarina - I'm a Villain
49:06 Junkie XL feat. Electrocute - Mad Pursuit
53:27 Jupiter One - Platform Moon
59:12 Kasabian - Fast Fuse
1:03:23 Ladytron - Runaway
1:06:53 Plastilina Mosh - Let U Know
1:10:29 Lykke Li - I'm Good I'm Gone
1:13:29 Macaco - Moving
1:17:01 Curumin - Magrela Fever
1:21:29 MGMT - Kids
1:27:35 My Federation - What Gods Are These
1:31:28 Najwajean - Drive Me
1:35:49 Radiopilot - Fahrrad
1:38:43 Reverend And The Makers - Open Your Window
1:42:13 Sam Sparro - Black & Gold
1:45:51 Señor Flavio - Lo Mejor del Mundo
1:48:13 Soprano - Victory
1:52:37 The Airborne Toxic Event - Gasoline
1:56:09 The Bloody Beetroots - Butter
2:00:12 The Fratellis - Tell Me A Lie
2:04:12 The Heavy - That Kind Of Man
2:07:54 The Kissaway Trail - 61
2:11:09 The Kooks - Always Where I Need to Be
2:13:50 The Pinker Tones - The Whistling Song
2:17:42 The Script - The End Where I Begin
2:21:18 Black Kids - I'm Not Gonna Teach Your Boyfriend How to Dance With You (The Twelves Remix)
2:24:53 The Ting Tings - Keep Your Head
2:28:10 The Veronicas - Untouched
2:32:01 The Whip - Muzzle #1
2:35:20 Tom Jones - Feels Like Music (Junkie XL Remix)
2:39:46 Ungdomskulen - Modern Drummer`,
  f10: `0:00 Adiam Dymott - Miss You
2:53 Afrobots - Favela Rock
6:18 Alex Metric - Head Straight
10:43 The Answering Machine - It's Over! It's Over! It's Over!
13:37 Auletta - Meine Stadt
17:07 Balkan Beat Box feat. Tomer Yosef and Saz - Ramallah-Tel Aviv
21:09 Bebe
25:03 BLK JKS - Lakeside
29:11 Bomba Estéreo - Fuego
33:48 The BPA feat. Ashley Beedle - Should I Stay or Should I Blow
36:17 Buraka Som Sistema feat. Pongolove - Kalemba (Wegue - Wegue)
40:10 CasioKids - Fot I Hose
43:07 Children Collide - Skeleton Dance
46:38 Crookers feat. The Very Best, Two Fingers & Marina Gasolina - Birthday Bash
50:05 Cut Off Your Hands - Happy as Can Be
53:39 Dananananaykroyd - Black Wax
57:42 Datarock - Give It Up
1:00:28 Fabri Fibra - Donna Famosa
1:03:19 Fidel Nadal - International Love
1:07:24 Los Fabulosos Cadillacs - La Luz del Ritmo
1:11:29 Macaco - Hacen Falta Dos
1:15:22 Major Lazer - Hold the Line
1:18:29 Marcio Local - Soul Do Samba
1:21:48 Matt and Kim - Daylight (Troublemaker Remix)
1:25:52 Metric - Gold Guns Girls
1:29:55 Mexican Institute of Sound - Alocatel
1:33:05 Nneka - Kangpe
1:36:51 Passion Pit - Moth's Wings
1:41:07 Peter Bjorn and John - Nothing to Worry About
1:44:05 Pint Shot Riot - Not Thinking Straight
1:46:30 Playing for Change - War / No More Trouble
1:50:56 Rocky Dawuni - Download the Revolution
1:55:37 Röyksopp - It's What I Want
1:58:42 SoShy - Dorothy
2:02:29 The Enemy - Be Somebody
2:05:34 The Temper Trap - Science of Fear
2:09:53 Tommy Sparks - She's Got Me Dancing
2:13:25 The Whitest Boy Alive - 1517
2:17:06 Wyclef Jean - MVP Kompa
2:22:11 Zap Mama - Vibrations`,
  f11: `0:00 Adrian Lux - Can't Sleep
3:11 Ana Tijoux - 1977
6:33 Caribou - Odessa
10:25 Charlotte Gainsbourg - Trick Pony
13:17 ChocQuibTown - El Bombo
16:48 Chromeo - Don't Turn the Lights On
21:21 Dan Black - Wonder
25:05 Dapuntobeat - :O
28:48 Dum Dum Girls - It Only Takes One Night
30:50 Ebony Bones - W.A.R.R.I.O.R.
34:10 Gorillaz - Rhinestone Eyes
37:30 Groove Armada - Paper Romance
43:47 Howl - Controller
47:06 Jónsi - Around Us
52:25 Jump Jump Dance Dance - White Picket Fences
55:58 Ladytron - Ace of Hz
59:33 LCD Soundsystem - I Can Change
1:05:26 Linkin Park - Blackout
1:10:05 Locnville - Sun in My Pocket
1:13:32 Malachai - Snowflake
1:17:04 Maluca - El Tigeraso
1:19:51 Mark Ronson feat. Simon Le Bon & Wiley - Record Collection
1:23:37 Massive Attack - Splitting the Atom
1:27:50 MGMT - Flash Delirium
1:32:05 Ram Di Dam - Flashbacks
1:34:41 Scissor Sisters - Fire with Fire
1:38:55 The Black Keys - Tighten Up
1:42:26 The Pinker Tones - Sampleame
1:46:00 Tulipa Ruiz - Efêmera
1:49:45 Two Door Cinema Club - I Can Talk
1:52:42 We Are Scientists - Rules Don't Stop
1:54:53 Yeasayer - O.N.E.
2:00:17 Zemaria - The Space Ahead`,
  f12: `0:00 EA Sports - Intro
0:05 Alex Metric & Steve Angello feat. Ian Brown - Open Your Eyes
3:43 All Mankind - Break The Spell
7:03 Alvin Risk & Tittsworth - La Campana (feat. Maluca)
11:58 Architecture In Helsinki - Escapee
15:03 Chase & Status - No Problem
19:12 Digitalism - Circles
23:11 Crystal Castles feat. Robert Smith - Not In Love
26:57 Cut Copy - Where I'm Going
30:35 DJ Raff - Latino & Proud
34:22 Empresarios - Sabor Tropical
37:56 El Guincho - Bombay (Fresh Touch Dub Mix)
43:17 Foster The People - Call It What You Want
47:15 Givers - Up Up Up
50:56 Glasvegas - The World Is Yours
56:16 Graffiti6 - Stare Into The Sun
59:39 Grouplove - Colours (Captain Cuts Remix)
1:04:11 CSS feat. Bobby Gillespie - Hits Me Like A Rock
1:07:46 Kasabian - Switchblade Smiles
1:12:01 La Vida Bohème - El Buen Salvaje
1:15:27 Little Dragon - Nightlight
1:18:51 Bloco Bleque feat. Gabriel O Pensador - Só Tem Jogador
1:22:44 Macaco - Una Sola Voz
1:26:08 Marteria feat. Yasha - Verstrahlt
1:29:41 Monarchy - The Phoenix Alive (Kris Menace Remix)
1:37:12 Pint Shot Riot - Twisted Soul
1:40:31 Portugal. The Man - Got It All
1:44:18 Rock Mafia - The Big Bang
1:46:58 Spank Rock - Energy
1:50:27 The Chain Gang of 1974 - Hold On
1:54:25 The Hives - Thousand Answers
1:56:35 The Japanese Popstars - Let Go
2:00:10 The Medics - City
2:02:35 The Naked & Famous - Punching In A Dream
2:06:18 The Strokes - Machu Picchu
2:09:48 The Ting Tings - Hands
2:13:08 The Vaccines - Wreckin' Bar (Ra Ra Ra)
2:14:36 Thievery Corporation - Stargazer
2:18:23 TV on the Radio - Will Do
2:22:10 Tying Tiffany - Drownin'`,
  f13: `0:00 Animal Kingdom - Get Away With It
3:16 Ashtar Command feat. Joshua Radin - Mark IV
8:57 Astro - Panda
11:54 Atlas Genius - If So
14:53 Band of Horses - Feud
17:50 Bastille - Weight Of Living, Part 2
20:51 Bloc Party - We Are Not Good People
24:11 Cali - Outta My Mind
27:52 Clement Marfo & The Frontline - Us Against The World
31:35 Crystal Fighters - Follow
34:54 Django Django - Hail Bop
38:57 Duologue - Get Out While You Can
43:17 Elliphant feat. Adam - TeKKno Scene
47:13 Featurecast feat. Pugs Atomz - Got That Fire (Oh La Ha)
50:56 Fitz and The Tantrums - Spark
54:15 Flo Rida feat. Lil Wayne - Let It Roll, Part 2
57:44 Foreign Beggars & Bare Noize - See The Light
1:02:52 Hadouken! - Bliss Out
1:06:17 Imagine Dragons - On Top Of The World
1:10:17 Jagwar Ma - What Love
1:14:10 Jonathan Boulet - You're A Animal
1:17:40 Kasabian - Club Foot
1:21:20 Kimbra - Come Into My Head
1:26:00 Kitten - G#
1:30:46 Kraftklub - Eure Mädchen
1:33:38 Ladyhawke - Black White & Blue
1:37:20 Madeon - Finale
1:40:44 Matisyahu - Searchin'
1:45:05 Metric - Speed The Collapse
1:48:48 Miike Snow - Paddling Out
1:52:50 Passion Pit - I'll Be Alright
1:57:17 deadmau5 feat. Gerard Way - Professional Griefers
2:01:21 Reptar - Sweet Sipping Soda
2:07:05 Reverend and the Makers - Shine The Light
2:10:31 Rock Mafia - Fly Or Die
2:14:03 Royal Teeth - Wild
2:18:40 Santigold - Big Mouth
2:21:50 St. Lucia - September
2:27:37 Stepdad - Jungles
2:32:21 The Chevin - Champion
2:36:09 The Enemy - Saturday
2:39:30 The Heavy - Don't Say Nothing
2:43:08 The Presets - Ghosts
2:46:55 The Royal Concept - Goldrushed
2:50:44 Two Door Cinema Club - Sleep Alone
2:54:31 Walk The Moon - Quesadilla
2:57:46 Wretch 32 - Blur
3:01:27 Young Empires - Rain Of Gold
3:04:44 Youngblood Hawke - We Come Running
3:09:07 Zemaria - Past 2`,
  f14: `0:00 Guards - I Know It's You
5:02 American Authors - Hit It
8:29 Amplify Dot - Get Down
11:52 Bloc Party - Ratchet
15:08 CHVRCHES - We Sink
18:42 Crystal Fighters - Love Natural
22:31 Dan Croll - Compliment Your Soul
25:32 David Dallas - Runnin'
29:21 De Staat - Down Town
32:54 Disclosure - F for You
37:07 Empire of the Sun - Alive
40:34 Foals - My Number (Trophy Wife Remix)
46:00 Grouplove - I'm With You
51:28 Robert DeLong - Here
55:38 Illya Kuryaki and the Valderramas - Funky Futurista
59:42 Jamie N Commons - Marathon
1:02:55 John Newman - Love Me Again
1:06:47 Los Rakas - Hot
1:10:18 Marcelo D2 - Você Diz que o Amor Não Dói
1:13:12 Miles Kane - Don't Forget Who You Are
1:16:36 Nine Inch Nails - Copy of A
1:22:00 OK Kid - Am Ende
1:25:33 Oliver - Mechanical
1:29:18 Olympic Ayres - Magic
1:33:22 Portugal. The Man - Purple, Yellow, Red and Blue
1:37:43 Rock Mafia feat. Wyclef Jean & David Correy - I Am
1:41:09 Smallpools - Dreaming
1:44:54 The 1975 - The City
1:48:26 The Chain Gang of 1974 - Miko
1:51:28 The Colourist - Little Games (St. Lucia Remix)
1:56:02 The Naked and Famous - Hearts Like Ours
2:00:51 The Royal Concept - On Our Way
2:04:14 Vampire Weekend - Worship You
2:07:38 Wretch 32 - 24 Hours
2:11:52 You Me at Six - Lived A Lie
2:15:18 Chinza Dopeness - T.U.B.E.`,
  f15: `0:00 A-Trak feat. Andrew Wyatt - Push
3:33 Avicii - The Nights
6:29 Bang La Decks feat. Dominique Young Unique - Utopia
10:12 Broods - L.A.F.
13:07 Catfish and the Bottlemen - Cocoon
16:39 ChocQuibTown - Uh La La
20:25 FMLYBND - Come Alive
23:39 Dirty South feat. SomeKindaWonderful - Tunnel Vision
28:07 Elliphant feat. Bunji Garlin & Diplo - All Or Nothing
31:04 Elliphant feat. Doja Cat - Purple Light
34:42 Emicida feat. Rael - Levanta e Anda
37:53 Foster The People - Are You What You Want To Be?
42:26 Jacob Banks - Move With You
45:49 Joywave feat. KOPPS - Tongues
49:40 Jungle - Busy Earnin'
52:50 Kasabian - stevie
57:37 Kinski Gallo - Cumbia Del Corazón
1:00:59 Kwabs - Walk
1:04:41 Lowell - Palm Trees
1:09:14 Madeon - Imperium
1:12:35 Magic Man - Tonight
1:16:17 Milky Chance - Down By The River
1:20:05 MPB4 - Agiboré (Marky's Ye-Mele Refix)
1:25:13 Nico & Vinz - When The Day Comes
1:31:16 Polock - Everlasting
1:34:27 Prides - Out Of The Blue
1:38:12 Rudimental feat. Alex Clare - Give You Up (World Cup Remix)
1:43:14 Saint Motel - My Type
1:46:45 Saint Raymond - Wild Heart
1:51:04 Santé Les Amis - Brasil
1:54:49 Slaptop - Sunrise
1:58:25 Teddybears feat. Natalie Storm - Sunshine
2:01:46 Tensnake feat. Thabo - Pressure
2:04:42 The Griswolds - 16 Years
2:08:29 The Kooks - Around Town
2:12:03 The Madden Brothers - We Are Done
2:15:40 The Mountains - The Valleys
2:19:20 The Ting Tings - Super Critical
2:22:55 tUnE-yArDs - Water Fountain
2:26:04 Vance Joy - Mess Is Mine`,
  f16: `0:00 All Tvvins - Darkest Ocean
3:45 April Towers - A Little Bit Of Fear
7:32 Atlas Genius - Stockholm
10:45 AURORA - Conqueror
14:12 BaianaSystem - Playsom
18:10 Baio - Sister Of Pearl
22:24 BANNERS - Shine A Light
26:10 Bastille - Hangin'
29:38 Beck - Dreams
34:54 Bomba Estéreo - Soy Yo
37:35 BØRNS - Fool
41:12 Coasts - Tonight
45:20 Disclosure feat. Sam Smith - Omen
48:37 Durante feat. Chuck Ellis - Slow Burn
54:07 Everything Everything - Distant Past
57:50 Foals - Mountain At My Gates
1:01:54 Gin Wigmore - New Rush
1:05:43 Icona Pop - Emergency
1:08:34 Jax Jones - Yeah Yeah Yeah
1:12:12 John Newman feat. Charlie Wilson - Tiring Game
1:15:38 Kaleo - Way Down We Go
1:19:17 Kygo - ID
1:24:08 Louis The Child feat. K.Flay - It's Strange
1:28:12 Miami Horror - All It Ever Was
1:33:56 No Wyld - Let Me Know
1:38:08 Nothing But Thieves - Trip Switch
1:41:10 Of Monsters And Men - Crystals
1:45:13 Parade Of Lights - Feeling Electric
1:48:55 RAC feat. Nate Henricks - Back Of The Car
1:53:07 Raury - Crystal Express
1:57:07 Seinabo Sey - Pretend
2:00:35 Skylar Grey feat. X Ambassadors - Cannonball
2:04:32 Slaptop - Walls
2:08:31 Speelburg - Lay It Right
2:11:57 Swim Deep - One Great Song And I Could Change The World
2:15:56 The Royal Concept - Smile
2:19:12 The Very Best feat. Jutty Taylor - Makes A King
2:23:48 Tiggs Da Author - Run
2:26:37 Unknown Mortal Orchestra - Can't Keep Checking My Phone
2:30:56 X-Wife - Movin' Up
2:34:36 Years & Years - Gold
2:38:42 Zibra - Goodbye Mondays`,
  f18: `0:00 alt-J - Deadcrush
5:00 Bad Sounds - Wages (PHRESSSH Mix)
7:55 Baloji - L'hiver indien - Ghetto Mirador
11:23 BØRNS - Faded Heart
14:57 Karol Conká - Caxambu
17:53 ChocQuibTown - Move
21:37 Cut Copy - Standing In The Middle Of The Field (Radio Edit)
27:10 Django Django - Tic Tac Toe
31:05 Bomba Estéreo - Fuego
34:22 IDER - King Ruby
38:06 Kimbra - Top of The World
41:31 Kovic - Drown
44:38 Leo Justi - Deela Ding
47:56 Lorde - Supercut
52:31 Mondo Cozmo - 11 Acre
55:49 Mondo Cozmo - Automatic
59:24 Mura Masa feat. Tom Tripp - Helpline
1:02:50 ODESZA - La Ciudad
1:07:22 Off Bloom - Falcon Eye
1:11:18 Oliver feat. De La Soul - Heart Attack
1:15:06 Outsider - Miol Mor Mara
1:18:52 Perfume Genius - Slip Away
1:21:56 Phantoms - Throw It In The Fire
1:27:17 Portugal. The Man - Live In The Moment
1:31:24 RAC feat. St. Lucia - Beautiful Game
1:35:57 Residente - Dagombas en Tamale
1:39:54 Rex Orange County - Never Enough
1:44:50 Run The Jewels - Mean Demeanor
1:47:52 Sir Sly - &Run
1:51:37 Slowdive - Star Roving
1:57:17 Sofi Tukker feat. NERVO, The Knocks & Alisa Ueno - Best Friend
2:00:20 Superorganism - Something For Your M.I.N.D.
2:03:08 Systema Solar - Yo Voy Ganao
2:08:13 Tash Sultana - Jungle
2:11:43 Témé Tan - Ça Va Pas La Tête?
2:14:43 The Amazons - Stay With Me
2:18:12 The National - The System Only Dreams In Total Darkness
2:22:15 The War On Drugs - Holding On
2:28:38 The xx - Dangerous
2:32:49 Tom Grennan - Found What I've Been Looking For
2:36:03 Toothless - Sisyphus
2:39:40 Vessels feat. The Flaming Lips - Deflect the Light
2:43:52 Washed Out - Get Lost
2:47:58 Weezer - Feels Like Summer`,
  f19: `0:00 Atomic Drum Assembly - Island Life
3:23 Bakar - Big Dreams
5:55 Bas feat. J. Cole - Tribe
9:52 Bantu & Dr. Chaii - Jackie Chan
12:53 BC Unidos feat. U.S. Girls & Ledinsky - Take It Easy
16:04 Billie Eilish - you should see me in a crown
19:05 Bob Moses - Heaven Only Knows
23:26 Broods - Peach
27:41 Bugzy Malone feat. JP Cooper - Ordinary People
32:10 Childish Gambino - Feels Like Summer (removed from this video)
36:55 Courtney Barnett - City Looks Pretty
41:36 Death Cab for Cutie - Gold Rush
45:23 Easy Life - Pockets
49:22 Ghali - Habibi (removed from this video)
52:30 Gizmo Varillas - Losing You (Baio Remix)
58:04 Gorillaz - Sorcererz (removed from this video)
1:01:03 Kojey Radical feat. Mahalia & Swindle - Water
1:04:30 LADAMA - Porro Maracatu (Toy Selectah Remix)
1:07:30 Logic feat. Young Sinatra - Warm It Up
1:11:30 LSD - Genius
1:15:07 Mansionair - Violet City
1:18:35 NoMBe feat. Big Data - Drama
1:22:12 Ocean Wisdom - Tom & Jerry
1:25:34 Peggy Gou - It Makes You Forget
1:32:00 Sam Fender - Play God
1:35:44 Stereo Honey - Where No One Knows Your Name
1:39:44 Tove Styrke - Sway
1:43:57 Yolanda Be Cool feat. Kwanzaa Posse - Musika
1:47:27 Young Fathers - Border Girl`,
  f20: `0:00 Major Lazer feat. J Balvin & El Alfa - Que Calor
2:58 ROSALÍA & Ozuna - Yo x Ti, Tu x Mi
6:27 Another Sky - The Cracks
10:19 half•alive - Runaway
13:05 JyellowL - Ozone
16:25 Obongjayar - Frens
19:45 Suzi Wu - Highway
23:09 APRE - Come Down
27:13 BJ The Chicago Kid - Feel The Vibe
31:15 Cautious Clay - Erase
33:41 Child of the Parish - Before the Moment's Gone
37:41 Colouring - Oh My God!
41:11 Danay Suárez - La razón del equilibrio
44:59 Dennis Lloyd - Wild West
47:42 Dominic Fike - Phone Numbers
50:10 Everyone You Know - She Don't Dance
54:10 Fieh - Glu
58:04 Foals - The Runner
1:02:26 Friedberg - Go Wild
1:05:44 GoldLink feat. Maleek Berry & Bibi Bourelly - Zulu Screams
1:08:58 Hot Chip - Positive
1:14:36 Janice - Hearts Will Bleed
1:17:33 JB Scofield - Stretch It
1:20:42 Judah & the Lion - Why Did You Run
1:24:40 Kamakaze & Massappeals feat. Morgan Munroe - Last Night
1:28:24 Kojey Radical - Where Do I Begin
1:30:25 Loyle Carner feat. Tom Misch - Angel
1:35:09 Masego - Big Girls
1:38:17 MNDR - Save Me
1:41:40 P Money feat. Giggs - Where & When
1:45:05 Sampa the Great - OMG
1:47:59 Skepta - Same Old Story
1:51:24 Sofi Tukker - Swing
1:54:26 The Knocks & Kah-Lo - Awa Ni
1:58:16 The S.L.P. feat. Little Simz - Favourites
2:02:14 Tierra Whack - Unemployed`,
  f21: `0:00 Park Hye Jin - Like This
4:05 Zaia - SHADE
7:11 Trooko & Diogo Piçarra - No Es Mi Culpa
12:05 The Snuts - That's All It Is
14:30 tha Supreme feat. Dani Faiv - no14
17:27 Tame Impala - Is It True
21:25 Still Woozy - Window
23:46 Steam Down feat. Afronaut Zu - Etcetera
28:26 Royal Blood - Trouble's Coming
32:18 Priya Ragu - Good Love 2.0
35:27 Peel - Citizen X
38:46 Oscar Lang - Apple Juice
42:05 Oliver Malcolm - Switched Up
44:38 Nnena - Work It Out
47:20 Nia Wyn - Who Asked You
51:04 Naika - Water
52:58 Mike Sabath - Good Energy
56:47 La Vida Bohème - Manos Arriba
1:00:23 Madame Gandhi - Bad Habits
1:04:18 Louis The Child - Big Love
1:07:17 Larry Pink The Human - Might Delete Later (3Quel Remix)
1:11:05 La Priest - Beginning
1:15:48 Kawala - Ticket To Ride
1:18:45 Josef - Does It Make You Feel Good
1:21:54 Ice Kiid - Errudumellahvad
1:24:22 Glass Animals - Heat Waves
1:28:17 Fireboy DML - Scatter
1:31:24 Everything Is Recorded feat. Infinite Coles - Walk Alone
1:34:52 Dylan Fraser - Vipers
1:38:10 Dua Lipa - Love Is Religion (The Blessed Madonna Remix)
1:41:51 Domino Saints - Buya
1:44:54 De Lux - Cool Up
1:49:53 Chloe Black - Sacrifice (Radio Mix)
1:53:18 Celeste - Stop This Flame
1:56:49 Carlos Sadness - Aloha
2:00:10 Buju Banton - Unity
2:04:05 Biig Piig - Don't Turn Around (Buddy Remix)
2:07:00 Leyma - Been A Minute
2:09:24 Anitta - Me Gusta
2:12:31 Alfie Templeman - Wish I Was Younger
2:14:39 Aitch - MICE
2:17:38 070 Shake - Morrow`,
  f22: `0:00 Area 21 - Followers
3:08 ArrDee - Oliver Twist
6:13 Baby Queen - You Shaped Hole
9:13 Bakar - The Mission
12:37 Binki - Landline
15:19 Caio Prado - Baobá
19:13 Che Lingo - Eyes On The Prize
22:20 Easy Life - Skeletons
25:22 Elderbrook - Innerlight
29:42 Enny - I Want
33:14 Feiertag - Treptation
36:19 girl in red - Apartment 402
39:47 Glass Animals - I Don't Wanna Talk (I Just Wanna Dance)
43:07 Greentea Peng - Free My People
46:53 Harvey Causon - Tenfold
50:20 Hendrix Harris - The Hill
52:58 Hope Tala - Mad
56:44 Inhaler - Totally
1:00:43 Island - Do You Remember The Times
1:04:30 Joy Crookes - Feet Don't Fail Me Now
1:08:52 Jungle - Talk About It
1:11:24 Kero Kero Bonito - Well Rested
1:18:36 Little Simz - Fear No Man
1:22:45 Loyle Carner - Yesterday
1:25:48 Luke Hemmings - Motion
1:29:25 Moodoïd - Only One Man
1:32:34 Morad - Seguimos
1:37:42 Musti - Fuego
1:40:27 My Morning Jacket - Love Love Love
1:44:16 Pa Salieu - Glidin
1:47:34 Polo & Pan - Tunnel
1:52:45 Public Order - Feels Like Summer
1:55:35 Sam Fender - Get You Down
2:00:00 Seb - Seaside
2:02:41 Shango SK - High Way
2:05:30 Sir Was - Before The Morning Comes
2:09:00 Swedish House Mafia - Lifetime
2:12:40 Terry Presume - Act Up
2:15:50 The Chemical Brothers - The Darkness That You Fear
2:19:48 Tsha - Demba
2:25:00 V.I.C - A Teen
2:28:24 Willow Kayne - Two Seater
2:30:53 Yard Act - The Overload
2:34:10 Young Franco - Fallin' Apart`
};
const PRESET_SONG_FIRST = ['f03'];   // lists written "Song - Artist"
const YTT = Object.assign({}, PRESET_TIMES);
try{ Object.assign(YTT, JSON.parse(localStorage.getItem('fifa-radio-ytt') || '{}')) }catch(e){}
const saveYTT = () => { try{ localStorage.setItem('fifa-radio-ytt', JSON.stringify(YTT)) }catch(e){} };
const TIME = /(?:(\d{1,2}):)?(\d{1,2}):(\d{2})/;
const YTS = Object.fromEntries(PRESET_SONG_FIRST.map(id=>[id,1]));   // stations whose song lists put the song name before the artist
try{ Object.assign(YTS, JSON.parse(localStorage.getItem('fifa-radio-yts') || '{}')) }catch(e){}
const saveYTS = () => { try{ localStorage.setItem('fifa-radio-yts', JSON.stringify(YTS)) }catch(e){} };
function parseTimes(txt, swap){
  const out = [];
  for(let line of (txt||'').split(/\r?\n/)){
    line = line.replace(/\[([^\]]*)\]\([^)]*\)/g,'$1').replace(/https?:\/\/\S+/g,' ').replace(/^\s*\d{1,3}[.)]?\s+(?=[\[(]?\d{1,2}:\d{2})/,'');
    const m = line.match(TIME); if(!m) continue;
    const t = (+(m[1]||0))*3600 + (+m[2])*60 + (+m[3]);
    let rest = line.replace(m[0],'').replace(/\(\s*\)|\[\s*\]/g,' ').replace(/[\[\]]/g,' ').replace(/^\s*(?:\d{1,3}[.)]\s+)?/,'').replace(/^[\s\-–—|:.•·]+|[\s\-–—|:•·]+$/g,'').trim();
    rest = rest.replace(new RegExp('^' + TIME.source + '[\\s\\-–—|:]*'), '').trim();   // end time of a "0:00 - 3:43" range
    rest = rest.replace(/^\d{1,3}[.)]\s+/,'').trim();
    if(!rest) continue;
    const p = rest.split(/\s+[-–—|]\s+/);
    let s;
    if(p.length < 2) s = {t, artist:'', title:rest};
    else if(swap) s = {t, title:p[0].trim(), artist:p.slice(1).join(' - ').trim()};
    else s = {t, artist:p[0].trim(), title:p.slice(1).join(' - ').trim()};
    const mix = s.artist.match(/\s*(\([^()]*\))\s*$/);   // "(Fatboy Slim Remix)" belongs with the song
    if(mix){ s.artist = s.artist.slice(0, mix.index).trim(); s.title += ' ' + mix[1] }
    out.push(s);
  }
  out.sort((a,b)=>a.t-b.t);
  return out.filter((s,i)=>i===0 || s.t!==out[i-1].t);
}
const tcache = {};
const ytList = gid => { const s = (YTS[gid]?'1':'0') + (YTT[gid] || ''); if(!tcache[gid] || tcache[gid].s!==s) tcache[gid] = {s, l:parseTimes(YTT[gid], !!YTS[gid])}; return tcache[gid].l };
/* Stations built from one YouTube video per song: "videoId|length|Artist - Song" per line. */
const PRESET_VIDS = {
  f08: `q6kxxKtienQ|3:05|!!! - All My Heroes Are Weirdos
IQaEg6GguLk|3:24|Apartment - Fall Into Place
T6VS_VOHiqc|3:32|Art Brut - Direct Hit
gSmdDV_D0jM|3:40|Babamars - The Core
6IgaDHRiujA|3:17|Bodyrox feat. Luciana - What Planet You On
nnQW_4LhXvo|2:21|Bonde do Rolê - Solta O Frango
-fM93PUWBdM|3:01|CAMP - From Extremely Far Away
p-9d9w_pMgI|2:28|Carpark North - Human
g-9C9E2YVz8|3:44|Céu - Malemolencia
csL8eJOYaxw|4:40|DJ Cheb I Sabbah - Toura Toura (The Nav Deep Remix)
rRvDLg13Oxw|2:42|CSS - Off The Hook
N6xoFhkthls|3:53|Datarock - Fa-Fa-Fa
VJ-X42dbigc|3:48|Digitalism - Pogo
9zPyr-GoTWE|4:23|Disco Ensemble - We Might Fall Apart
ArUETbpegbs|3:26|Pacha Massive - Don't Let Go
fKuTUSEqH2g|3:00|Dover - Do Ya
Kzwzx4O44L0|3:08|Mexican Institute of Sound - El Micrófono
8bYAAqSLPgY|3:49|Heroes and Zeros - Into The Light
B0DrXxVg4OU|5:07|Junkie XL - Clash
GKAkpPHzpXA|3:54|Kenna - Out of Control (State of Emotion)
2wpBXCxtonI|4:49|k-os - Born To Run
GBCRfS7SqWI|3:42|La Rocca - Sketches (Twenty Something Life)
sXyzYlzFhXM|3:17|Lukas Kasha - Love Abuse
XJG5klbXpcI|3:45|Madness feat. Sway and Baby Blue - I'm Sorry
9gKwpto11m8|3:17|Maximo Park - The Unshockable
eNe7QBzqcFU|3:40|Melody Club - Fever Fever
FqtQfSmkPVA|3:47|Modeselektor feat. Sasha Perera - Silikon
1-RI8-eSQoQ|2:33|Noisettes - Don't Give Up
AgZBJ6zp9OY|4:39|Aterciopelados - Paces
Dpv5G0747V4|4:39|Peter Bjorn and John - Young Folks
8hRTxRuh7Xo|4:58|Planet Funk - Static
eKGb2EdpYd0|3:14|Ivy Queen - Que Lloren
F25bmXoTewc|3:30|Robyn - Bum Like You
Afu-XVPSpek|6:10|Rocky Dawuni - Wake Up The Town
IodbPh7RkBw|3:02|Santigold - You'll Find A Way
wm26N2HdtrE|3:37|Simian Mobile Disco - I Believe
v2AXuUrn3yU|3:53|Superbus - Butterfly
WjshXWcSrtI|3:13|Switches - Drama Queen
dtGrb3eHSaw|3:40|The Automatic - Monster
-qWCXhxa_bc|3:48|The Cat Empire - Sly
Eb-A5aCAXPg|3:50|The Hoosiers - Goodbye Mr. A
dBHSoAZuxD0|2:11|The Tellers - More
flGOC3G_TUQ|4:08|Tigarah - Culture, Colour, Money, Beauty
u2hYn_4yuhc|4:22|Travis - Closer
aXvTfxtDezY|2:28|Tumi and the Volume - Afrique
Bt8i-ffgS70|5:08|Jupiter One - Unglued
Yu4e2rIt_Cc|3:33|VASSY - Wanna Fly
cr5NSTou15A|3:46|Wir sind Helden - Endlich ein Grund zur Panik
mPeoY_jsT9U|3:22|Yonderboi - Were You Thinking of Me?`,
  f17: `qCrPI61el7I|3:34|Balkan Beat Box - I Trusted U
ZL8WgyUvBhI|3:08|Barns Courtney - Hobo Rocket
o7G7pQUfNzY|4:26|Bayonne - Appeals
EAa9I5z816c|3:47|Beaty Heart - Slide To The Side
pdmyQDWTmjk|2:47|Beck - Up All Night
jiN9ljK1x6s|3:14|Bishop Briggs - Be Your Love
E3SnVY9xgfQ|5:26|Bob Moses - Tearing Me Up (RAC Mix)
LWxy7BXM8Gg|3:09|Capital Cities - Vowels
o1MT36czGyI|3:02|Ceci Bastida feat. Aloe Blacc - Un Sueño
-xnMwiXlGmE|3:55|Compass: Mexican Institute of Sound + Toy Selectah - Explotar
N4sPZTs3SI8|4:06|Catfish and the Bottlemen - Postpone
IpgMGs3X7cc|3:44|Declan McKenna - Isombard
T2jy5c1smtw|3:43|Digitalism - Shangri La
dLF89CnzQho|3:26|DMA's - Play It Out
Uh1T0li7zKQ|3:45|Bastille - Send Them Off!
wldMkvvfBww|3:44|Empire Of The Sun - High And Low
JjN0cdF9L6o|3:29|Formation - Pleasure
b-oigEgDrC4|3:54|Glass Animals - Youth
is5IUs7dfMw|3:01|Grouplove - Don't Stop Making It Happen
O8pVfNgMPa8|3:21|HUNTAR - Anyway
js3Ife9JZRk|4:28|Jack Garratt - Surprise Yourself
4UCBwCUVHCA|5:19|Jagwar Ma - O B 1
WRMZ6RDyxfk|3:29|KAMAU feat. No Wyld - Jusfayu
sSXO_aoq4HQ|4:21|Kasabian - Comeback Kid
FFOpNdb635o|3:45|Kygo feat. Kodaline - Raging
FWz5iPZWjLM|3:31|Lemaitre feat. The Knocks - We Got U
j-RkKtVBYqg|4:31|Lewis Del Mar - Painting (Masterpiece)
nDmobSmjo58|3:42|Lola Coca - Love Songs
QtzS0Nymsdk|3:37|Lucius - Almighty Gosh
3_WY3qy9xUU|5:28|LOYAL - Moving As One
jsIwhw9oZYI|3:19|NGOD - Blue
vOrHkmXkUmU|3:37|Oliver feat. Scott Mellis - Electrify
-uql8dg8ULw|4:35|Paper Route - Chariots
Kk_EYUgvC30|3:47|Paul Kalkbrenner - (Let Me Hear You) Scream
hkMLlxhFZr4|3:29|Phantogram - Same Old Blues
DKPBl6NNjG4|3:38|Porter Robinson & Madeon - Shelter
qwahsvkH-dw|3:30|RAT BOY - Get Over It
GrCeg6XmKvg|3:16|Rocco Hunt - Sto bene così
jb2ATsPlIWI|3:11|Saint Motel - Move
YZEkeAJitYI|3:13|SAFIA - Bye Bye
cN-6lqkVa6Y|4:00|Skott - Porcelain
9gmg6ynkKhE|4:06|Society - Protocol
-GYhTjoKvUc|3:06|Sofi Tukker - Johny
DT4ApyiE6no|2:58|Souls - Satisfied
IlfKhoxu5L8|3:15|Spring King - Who Are You
YJWgyuJ3oPQ|3:14|ST feat. Marta Kot - Vera i Nadezhda (WIN)
nvljLJ5EMBI|3:36|Systema Solar - Rumbera
Nqp_Iz-arXw|4:09|Tourist - Run
9TkWrvmxxGs|4:16|Two Door Cinema Club - Are We Ready? (Wreck) (Live)
SRaiczv5hUI|2:49|Zedd & Grey - Adrenaline
wquN0Mz3kNo|5:07|ZHU - Money`,
  f23v: `LHPytHxK5ls|3:11|AC Slater & Bleu Clair feat. Kate Wild - Green Light (Moksi Remix)
3cQEHLDi3Vo|2:36|Baby Tate - Pedi
808d7cJtp4Q|3:25|Bad Boy Timz feat. Olamide - Skelele
QS6ALQUYJrU|6:12|Bonobo feat. O'Flynn - Otomo
R9MWWQ-GiOI|1:58|Central Cee - Obsessed With You
jmLygpB-iGo|4:00|Chase & Status feat. Takura - Don't Be Scared
RYTrH8UPFLk|2:39|Curtis Richa & WayBetta - Work It Out
rVtT4xAJdmQ|2:54|Dapz On The Map - Give Thanks
JZQJuYNUDo8|3:33|Denzel Curry feat. slowthai - Zatoichi
JViedqGVJXM|3:53|Disclosure & RAYE - Waterfall
KnTsB5_6EbY|2:51|Doss - Look
j7kbcYZ74sw|2:58|Edd - Mama Used to Say
xhH3vKDrl3Q|4:52|Effy - Not Yours
sg4YIV0HKUE|2:48|Eunique - MAN NENNT MICH
Ay9lAERDl1w|3:24|Gardna, MC Spyda & Selecta J-Man - Disturb Them
GwQKydcF54I|3:35|Gorgon City & DRAMA - You've Done Enough
gPsDucW4wNA|2:44|Graham Lake feat. Avelino - Run Em Down
qZLNPhrMHe8|3:05|IDK & Denzel Curry - Dog Food
FtuqjPUztJ8|3:29|Jack Harlow - Nail Tech
iGAgluwUxFo|2:40|James BKS feat. The Big Hash - High Level
1SjoD-ajjk8|2:52|Koffee - Pull Up
wKhxaMfpOrY|2:43|Kojey Radical feat. Knucks - Payback
02WZ1PNZprs|3:43|Kungs & The Knocks - People
IPTBUTrz3Rw|3:07|LODATO & Janice Robinson - Dreamer
kQ1fgYW9E0s|2:10|Lous and The Yakuza - Kisé
0xmfxlI-wjI|2:27|Luude feat. Dear Sunday - Wanna Stay
6fSfyEvromw|4:06|LYAM feat. Wiki - The Reapers
pdyRtqMbSAs|3:05|Mall Grab feat. Novelist & D Double E - Times Change
vz-wWQFhliU|2:17|Manga Saint Hilare & Jelani Blackman - Maybe Not
BgkfofMMisE|2:36|Michael Calfan & Leo Stannard - Better
KA7nBWwX-oA|3:25|Monty & Visages feat. Strategy & PAV4N - Hardware
IuJWs6-yQEY|3:58|Nightmares On Wax feat. OSHUN - Breathe In
k_usNguEsDo|3:35|P Money x Whiney - Sorry I'm Not Sorry
clS8mBp9Ye4|2:42|Piers James - SHOWBIZ
wzuNIs6OsmU|2:30|Quevedo & Linton - Ahora Y Siempre
SW8D1-bnQSk|4:14|Regents, Cartridge & Strategy - Heritage
Scm3MXZkUbU|3:15|Remi Wolf - Quiet On Set
GI9puLJn1ZY|2:36|sadeyes feat. lil xtra & nothing,nowhere. - i'm not okay
cVg1DP5J4RE|3:12|seeyousoon - FIX YOUR FACE
R481ZippH2M|3:03|Seun Kuti & Black Thought - Kuku Kee Me (Remix)
GN3v_QZYFNU|3:12|Shenseea - Run Run
lMFaM1kxaks|3:02|Silvana Imam feat. Jaqe - Hela Vägen Upp
aGopN87fq4o|3:08|Smoke DZA & Girl Talk - Season
73FPiM9kt3M|2:49|Tassia Zappia - I'm Gon' Get You
FBr_NKdZHMI|4:23|Watch The Ride x Emz - READY4DEM
7FuxbVae8HA|3:39|Wh0 - Sunshine
mCx67dT3lu0|3:06|Young Franco feat. Jay Prince, Scrufizzer & Close Counters - Rollout
TlpRwTB2qZQ|4:09|yunè pinku - DC Rot`,
  f23: `sOjOHx3yqzs|3:06|Willow Kayne - White City
b3f_G9Rn8MA|3:38|The Knocks feat. TEED - Walking On Water
ijxJHawndsU|3:31|Badshah, J Balvin, Tainy - Voodoo
LcJIsrZ7xaw|4:08|Phoenix feat. Ezra Koenig - Tonight
XlBrAK9w9NA|3:57|Trueno & Victor Heredia - TIERRA ZANTA
msKEEQHUzCQ|2:56|Daniela Lalita - Tenía Razón
cNFAowShvls|2:48|Greentea Peng - Stuck in The Middle
xk90rpO_yl8|4:22|Yeah Yeah Yeahs - Spitting Off the Edge of the World
swrpcNjkeKY|2:50|Haich Ber Na - So Sick Of Me
8hVsjc_mDPE|2:50|Muddy Monk - Smthng
0C-QAAawjzc|3:58|Flume feat. Caroline Polachek - Sirens
5mkKnNCuJ98|2:19|ROSALÍA - SAOKO
yXcGr3BVhpc|3:35|Bru-C - Playground
6zB9P5vOnVo|4:00|George Fitzgerald - Passed Tense
1vFY1Vagpa8|3:35|FKA twigs feat. Shygirl - papi bones
BTMKxlt_CJI|3:42|Cassian & Hayden James - On Your Own
YfhXxLikc-k|4:22|Bad Bunny feat. Bomba Estéreo - Ojitos Lindos
L6LaI3m6Tq0|4:32|Tseba - Must Be Love
orOn1H68kGA|3:25|Disco Closure - MILKBLOOD
cF5fdA1Vn3M|3:31|Ibeyi & Pa Salieu - Made of Gold
K0hVPVr4IpE|3:07|Bakermat - Madan
m5Gs5GQWaMY|3:18|M.I.A. - SOHN
mFbaNLUaOC8|3:07|Labrinth - Lift Off
_K94T58rq18|3:55|Sampa The Great feat. Angélique Kidjo - Let Me Be Great
-MAtp_ibYzU|3:55|PONGO - Kuzola
asNMBkNaKlc|5:13|Alewya - Jagna
fXMInZXwAxg|3:26|Cryalot - Hurt Me
ytKp9w5tqNQ|2:42|James BKS feat. The Big Hash - High Level
HkX-CEjBoYA|3:26|Nathan Day - Hello Alien
oPJsF5ELSVs|2:35|Biig Piig - FUN
WnkhLEMsILQ|4:15|Chappaqua Wrestling - Full Round Table
OJR5PeHeYlA|2:56|ROLE MODEL - forever&more
e2yXrK3Fb6M|2:45|Nia Archives - Forbidden Feelingz
4bw_MGztSLQ|4:04|Phantoms feat. Big Wild - Firepit
xzRzECvsJV8|2:51|Pheelz feat. BNXN - Finesse
DJWLEF0QOKs|3:59|Stromae - Fils de joie
g00-_f0c4RQ|3:53|Crooked Colours - Feel It
ElJwYFg7NJo|3:21|Sea Girls - Falling Apart
Txr0WYzuH40|3:29|moa moa - Drive
ZPdf1LTUNEA|3:47|VENICE - Can't Sleep
QtRRGnLP1Wc|3:27|Harry Stone - Daydreaming
yoUVuNtoozI|3:27|Wings of Desire - Choose a Life
04xb2OwVKcw|3:58|Hak Baker - Bricks in the Wall
wS_qMhLiwIs|3:19|SOFY - Big Talk
rXjen82v1j4|4:10|ODESZA - Behind the Sun
Bp9-QfNHc-0|2:00|M.I.A. - Beep
iThFIUVfJLg|3:26|San Holo - All The Highs
IaNy35OirrI|4:01|Lane 8 feat. Arctic Lake - All I Want`,
  f24v: `ZRAQzHMFst0|4:43|Zakes Bantwini, Kasango, Bruno Be & Ralk - Osama
lsjTCdu3oWU|2:31|Young Eman feat. Emannuel Manunure - EAZI
RNvJbvSed30|2:30|Willo & niina - i've got a bf (best friend)
iMQo70AL03Q|3:33|WALKER. - TOMMY
yyvIgfRvKe4|2:59|The Blessed Madonna feat. Jacob Lusk - Mercy
8xh7Vn4v1Co|3:04|Stormzy - LONGEVITY FLOW
ZXAOfe7L4qs|2:12|Souls Of Creation & Bobbie Johnson - I Go Get It
UK34v_W6dS4|3:58|Soo Joo & Hudson Mohawke - Running Water
3Tu8JT57ITQ|3:08|Snakehips feat. Tkay Maidza - Show Me The Money
RXWSzDsiphE|3:44|SLUMBERJACK feat. The Kite String Tangle - Paradox
uN_vzhkiBkk|2:27|Skrillex, Fred again.. & Flowdan - Rumble
VMUWZ_MPaKM|2:31|Skinny Local & Cartel Madras - MMM
mhrgE4zXS_s|2:29|Shakes - Better Than I
1Qj08itoVmE|3:07|sam gellaitry - assumptions (jengi remix)
Ojscu1M8A6Y|4:00|salute - Wait For It
89CQyAx8qNQ|4:05|Run The Jewels feat. Baco Exu Do Blues - Fuera De La Vista
GjOVUY3PU54|2:51|ROD feat. Helio Bentes & Rashid - O Que Se Leva (Dói)
_cGHpK225so|4:04|Pahua feat. Barzo - Sigo Tus Pasos
whj8Jb20ecI|3:22|P Money & Whiney - Lowkey
NUpN-C7k3-8|2:41|Overmono - Good Lies
IHWWYR7WTEI|3:04|Obongjayar - Who Let Him In
m2lxwaJgO4w|3:07|Ninho feat. Central Cee - EUROSTAR
4v-fcbObx-U|1:52|Michaël Brun, Paul Beaubrun & Cimafunk - Oh Ah
gRT65GAQdPA|2:36|MEDUZA feat. Sam Tompkins & Em Beihold - Phone
w-bBpHq0gRc|3:36|La Fine Equipe & Gaël Faye - Pemmican
E_lZJGRXEuY|2:48|Killer Mike feat. El-P & thankugoodsir - Don't Let The Devil
MqWNRG8fsQ4|1:33|KayCyy - Who Else Would It Be
DC01zVIAsOs|2:15|KAROL G - BICHOTAG
Ux7CSFgT9ow|5:48|Karma Kid - The Gates Will Open
aR9zsKhK9gE|2:52|Kaleena Zanders & Shift K3Y - V I B R A T I O N
KrUW24ok-is|1:56|Kah-Lo - Get It
h4080z2gzTQ|4:28|Jords - FIST IN THE SKY
in6jIatxD0w|2:01|Jack Harlow - They Don't Love It
BNNS_nSDCTM|3:27|IMANU & Tudor - Haunt My Mind (Machinedrum Remix)
nVXlCRmiVCc|2:44|Higgo & mustbejohn - I Just Wanna Dance
l_MwNr5HzFU|2:52|ILLAMAN & Pitch 92 feat. PAV4N - Absolutely Tidy
EXBOZH2_JkA|2:51|Hypho, Ternion Sound, Strategy & PAV4N - Relentless
EwD50PiJkOc|2:49|HAVA & DARDAN - Killa
E-Fu88COh1c|3:34|Gardna - R.A.V.E.A.S.A.P (Unglued Remix)
dqIYEgKDk-w|3:47|Halogenix feat. Sparkz - Sekkle In
DEAFWZpUDlA|3:34|Fliptrix - So Clear
ZZlkCyOMFrk|3:03|Effy & Flowdan - Stone
I2uV2JOl1cs|2:35|DRS, Duskee & Disrupta - Waiting To Go
9kIrc_DSXvA|3:27|DROELOE & IMANU - CATALYST
DSRLDFg4G1o|2:36|Doktor feat. Serum & Agent Sasco - Why You Waiting
2iNKpsQKv5w|3:25|Disrupta - Dreaming Of You
TaHSrevto3U|2:30|Charlotte Devaney - My Way
Qx8svyjLcmc|4:19|Charli Brix, Visages & DRS - I Can't Stay
A3_yK6kNvmU|3:44|Belters Only & Micky Modelle feat. Simone Denny - Superstar
FKIeJbsrSk0|2:08|Bree Runway - THAT GIRL
CD8MC9c1Ch4|3:01|Bianca Oblivion & Eliza Legzdina - EZ 4 Me
uoWlj8fpCLQ|2:38|BABY MALA - 1,2 & Mer
HVzBnwdwIQk|3:35|Baby Keem & Kendrick Lamar - The Hillbillies
M55f7apK-vg|4:52|Awich, tubaki, OZworld & CHICO CARLITO - RASEN in OKINAWA
YsqVA4dygCw|2:29|Ashnikko - Worms`,
  fc25: `iS1Kb4m6j5k|3:21|Glass Animals - A Tear in Space (Airlock)
18LwBnsG7ZU|4:13|Jamie xx feat. The Avalanches - All You Children
6l4iswxNTEs|2:33|Pa Salieu - Allergy
dcS2V_F1oKs|2:46|BLANCO - Ancora, Ancora, Ancora
8Y8DH9lCAW4|3:04|Teddy Swims - Apple Juice
zvaktNWAZ-8|2:43|Young Miko - arcoíris
4zsttunru00|2:29|JUMADIBA - BABE
0qabW35moP0|4:40|Dawn Richard - Babe Ruth
5Ko6QhNqS_A|2:52|Rema & Shallipopi - BENIN BOYS
viifOnha6fM|4:12|Self Esteem & Moonchild Sanelly - Big Man
rDZt8kfaoAI|3:08|Channel Tres feat. Barney Bones - Berghain
GSumklE-Fuw|2:57|St. Vincent - Big Time Nothing
RIsl7SnbQWg|2:12|Los Rabanes - Billete
69lE59jLfas|4:54|SANITY feat. Kofi Stone - Black Eye
_1pJuHlgDU8|3:19|Vince Staples - Black&Blue
wvrF26G_xo4|2:58|Monrroe & Sparkz - Blindside
hauIT54-BC8|4:21|RÜFÜS DU SOL - Break My Love
9lGyXEGAYfU|4:29|Sofi Tukker & Channel Tres - Cafuné
b_yAhvLYGys|2:29|Kasabian - Call
ppLaGZSwIgE|2:52|49th & Main & A Little Sound - Can't Walk Away
jw6Ir5AYYSo|2:57|Nia Archives - Cards On The Table
K5oDc95x-6I|3:57|Porter Robinson - Cheerleader
P_UIVm18PN0|5:03|Billie Eilish - CHIHIRO
22hrvGu6_z0|2:05|Soft Launch - Cartwheels
P6QJD5Yv1A4|3:04|Good Neighbours - Daisies
sNzXUFqijio|4:11|Phantogram - Come Alive
lUapodfYN84|3:22|Sunday Scaries feat. Kaleena Zanders - Dance No More
49yg-8is59g|2:38|DJ LYAN feat. Chip & Malkit Singh x YUNG SAMMY - DESI TRILL (Remix)
yJYT282fKOw|1:59|Ice Spice & Central Cee - Did It First
8St_SOLvSjg|2:08|MEDUZA feat. Varun Jain - Dola re Dola
6U0YITYlU0I|3:46|Hinds - En Forma
kpcmUo5VH6I|4:05|Kaeto - Don't Ask
x3gKLnbOtVY|2:50|Bizarrap & Natanael Cano - Entre las de 20
WNchweOGu1A|2:29|Vale & YEИDRY - Escándalo
eUlje_Ieza8|4:00|Joe P - Everybody's Different
I6Bp4KV5dOA|3:10|DJ Susan & Shift K3Y - Feel Alive
5rP7OHhkBGo|3:23|NuTone, Doktor & Gardna - Fighter
bA8SXaFOaPw|3:21|Lola Young - Flicker of Light
wuXpNwW-d6Y|3:09|J Balvin & SAIKO - Gaga
aYlloo_v8LE|3:01|Elyanna - Ganeni
-eQRJPPmob4|2:31|Tiakola - FORMIDABLE
-HDzXnH3Hbg|2:47|Kat Dahlia - Futuro Amor
bg7sXr2fh-o|3:30|Logic - Gardens III
wsWf-VYiPfM|3:15|Free Nationals, A$AP Rocky & Anderson .Paak - Gangsta
nWBgFS1yOWM|4:00|Ezra Collective feat. Yazmin Lacey - God Gave Me Feet For Dancing
Iyqlzkyx7KI|3:12|Noga Erez feat. Eden Ben Zaken - GODMOTHER
sQPOP-clm54|2:44|Shelailai - Goodtime
V-r1ufGTIu0|3:18|Moonchild Sanelly - Gwara Gwara
7GXqosYhuBQ|3:40|ACRAZE, Joey Valencia & Brae - Heard It Like This
z9eXQ9FySi0|3:09|Geolier - I P' ME, TU P' TE
aNmE0-HHgeo|3:34|Sia & Labrinth - Incredible
ZnYFoZA8La4|2:22|Alok & Brô MC's - JARAHA
pLJjrsyaPEY|5:28|Fred again.., Duoteque & Orion Sun - ItsNotREEAALLLLLLLL
zUUvCKELki8|3:46|Angélica Garcia - Juanita
tIpoX3RhoVY|4:10|Future Islands - King of Sweden
5ZN1-KzO714|4:20|Busy Twist & Kombilesa Mi - LDN PLNQ
yemWo_cOkXE|2:54|Hybrid Minds & Charlotte Plank - Lights
B3_HC6rw5gg|2:07|Mata - Lloret de Mar
U3exCVwGMvk|3:08|Future Utopia - Looking For A Way Out (Of Del Rio)
YjkL_tBaYj0|3:33|GIFT - Light Runner
3HbgvYdYszg|3:00|Apashe & Geoffroy - Lost in Mumbai
-gxWRzIxtcM|3:01|Bklava & bullet tooth - makes me (wanna move)
MG412-crtHE|3:55|OZWorld feat. Tsubaki & Awich - MIKOTO 〜SUN NO KUNI〜
8Rp9gk2E5-o|3:15|Twenty One Pilots - Midwest Indigo
c-UJqOzeqD0|2:21|Omah Lay - Moving
d5D6-iDVtoA|3:10|NERVO & Hook N Sling - My Reason
9nhGrLG8Hjo|2:22|Delfina Dib & Dr Ryo - Nassy
k-5-G8f0yqo|4:25|Justice & Tame Impala - Neverender
Y8RAGAV1gLk|2:17|Alex Spencer - Nightmares
jSSSgcuHApk|3:37|Boston Bun - NOBODY ME
wEBMpNrKrig|2:40|DijahSB & Oh Hi Ali - On Sight
mSPsvICYgOM|2:36|Andruss & Sam Collins - PAPI
RlLggNjkKxs|3:22|Brittany Howard - Prove It To You
cgCIrYlp9aA|3:49|Fred again.., Anderson .Paak & CHIKA - places to be
AxjKC-J2iFs|2:59|AntsLive - Richer
vHsvqlKj99s|3:50|salute & Karma Kid - reason
E4JHkzIJriw|2:58|Maverick Sabre - Roses Ether
VZSgRY4VWTM|3:02|McKinley Dixon - Run, Run, Run
ybGq7_oZpA0|3:46|Disclosure - She's Gone, Dance On
ZmRn4aMikkM|2:36|Erick the Architect, Joey Bada$$ & FARR - Shook Up
SZD_NqErFIc|2:36|Pastel - samba de rua
Guhj61jvH3g|3:10|Buddy feat. Smino & Cedxric - Should've Known
MiTVEw0p29c|4:11|Tiga, Hudson Mohawke & Jesse Boykins III - Silence of Love
v7htXalY_UE|3:21|Balu Brigada - So Cold
Ah_-pQ-fuyc|2:40|Arka - Soul
lOZj8xxW5bA|2:32|Charli XCX - Sympathy is a knife
fPxgMr6-Vqw|3:40|Fontaines D.C. - Starburster
BeIJbugmoEw|3:01|Dpart & Niall T - Tainted
NOiTO43T4Wg|2:56|Ahadadream, Priya Ragu, Skrillex & contra - TAKA
4OfZR76dm_8|3:17|Willo - Tha Rhythm
YYIr7zJhwGg|2:58|Jack White - That's How I'm Feeling
y7aXEdl2zVY|4:16|Justice & Thundercat - The End
nvzY3tL0BTw|3:03|Freq Motif & Kaleta - Today
D5RLTiwcq68|3:19|Flight Facilities & Owl Eyes - Trouble
GOI1Kzj9sj0|3:27|Jordan Rakei - Trust
SU6-gS8hLgg|4:23|Overmono & The Streets - Turn The Page
EpnvZcGzn0w|3:35|Touch Sensitive feat. Telenova - U Want More
h8e-UJb9fRI|2:56|Nonô - Vem
hvXtaaaSOP4|2:26|Summer Cem - VER KAÇ
CFRp8m9smSI|3:12|Gino & P Money - Villains`,
  fc26: `2PXIh0EL-fM|3:10|4Rain, Anlly Marín, and Faul & Wad - Flores Blancas
eon-L4DuGS4|2:23|Aminé - Vacay
qNtgk8_mrFk|3:26|Animal Collective - Love on the Big Screen
hamixdzVm3o|3:01|AR CO, Punctual & NewEra - Generation Love
ARfklUb_3Hk|4:27|Baby Universe - We Can Pretend
XDWC5NOuna8|3:05|Bad Bunny - NUEVAYol
7g4y2gU81r0|3:54|Bag Raiders & Panama - Flowers
5LOnPZ7qvlA|3:50|Barry Can't Swim & O'Flynn - Kimpton
0eqXwheBc3Q|3:00|Bearcubs - Take Me Home
DRvy0tbFPEw|4:55|Big Wild feat. iDA HAWK - Universe
hV_wtoMdqJA|2:37|Bou & DRS - Mercy
7s8iJvhAzA4|3:38|Boy Amor - Surfin'
wbPrZ-aWNn8|4:55|Brent de la Cruz - Save Your Breath
mHVN0yGOyZU|2:40|CA7RIEL & Paco Amoroso - IMPOSTOR
RJ1NFKwMsIE|4:37|Catching Flies & Fejcá - lajo
X4QkVnqVtLk|2:59|corto.alto - DON'T LISTEN
0hedZoUNBuM|2:57|D.O.D feat. RAHH - Sunshine
LcIl7AhOmBk|3:09|Deki Alem - Fun
AR1dI4DE40g|5:24|Djo - Back on You
CtGUzVYqUdY|3:01|DMNO & Confz - Slumber
ZlIIQtwSans|2:34|Dominic Fike - Upset & Aggressive
ZWia8YIRqVc|2:42|DYSTINCT feat. 3robi - MA3LISH
i5xBFl2o8Kk|2:05|Ebony & AG Beatz - Festas e Manequins
gYyi99V9u4I|2:50|Ed Sheeran - Symmetry
uLvPEXHetVI|2:40|els B - UYUNI
Y8uWvXjaJC8|3:46|Falle Nioke - Heaviness
oeX64XglWh8|2:49|Fiction, Stylo G & Riko Dan feat. Frisco - Bang Bang
BJ_PNzC717Q|2:49|Fred again.., PlaqueBoyMax & Skepta - Victory Lap
6IBJ93Yarpk|2:48|Good Neighbours - People Need People
IxVuURS3BJU|3:00|Graft - Headliner
WdfjAZiu-yk|3:10|Gurriers - Erasure
JOAweznp01o|4:19|HAIM - Gone
YyKMaqykcN8|2:33|INJI - GOOD TIME GIRL
cMmVc9uEsqw|4:07|Jack Garratt - Higher
jrIRkc23EZw|3:40|Jadu Heart - U
eVZQ1it7rmY|3:16|Jalen Ngonda - Just As Long As We're Together
bLc3HD9l7nQ|3:07|Jazz Alonso - SCORPION
gWOo52YhhEM|2:04|JENNIE - like JENNIE
cihTIKs1uNM|3:27|Jersey - Colors Turn Grey
v4jGFkRC9hg|3:18|Joalin - Camaleón
3tJmpcMCBuo|3:00|KILIMANJARO & AMAKA - Better Days
H3sGuLh23hc|3:00|King Princess - Cry Cry Cry
DBs_D_tL9jU|4:27|Kinky - Sonido de la Casa
x9-kpAv2OrE|2:19|KMB - Bombay
WSPiSMhVEMk|3:21|Kofi Stone - Colours In My Mind
y2jVa7Ng3UQ|2:33|Kojey Radical - Conversation
YnUy2N7bwDI|2:49|Little Simz feat. Obongjayar & Moonchild Sanelly - Flood
ADHnzPoW1bI|1:45|Liza feat. 7 - PARALLEL
x_SxH7IgjTo|2:15|Master Peace - There's No More Underground
eIAcmLxKeRk|3:10|Mei Semones - Dumb Feeling
RZymgpuVBDM|2:50|Mergui - Risk It All
K3DaXvgnbto|3:36|Mild Minds - LAST CHANCE
6pFY5XM4GfY|4:09|MORN - Modern Man
v2lTov2wbVY|2:56|Moses Yoofee Trio & ENNY - Green Light
oJLlOupgBAs|3:14|Mumzy Stranger & DESI TRILL feat. Muza - Ki Kori
geMHJZqdYWE|3:36|Myd - Our Home
IC9oxnEjXwI|2:44|Myles Smith - Gold
2Hm46TvGeZg|2:30|Nick León, Esty & Mediopicky - Millennium Freak
V1puSKul7_4|3:20|Obongjayar - Not In Surrender
cEBDePqBAHk|2:27|Original Koffee - KOFFEE
uIygKeLzEC0|2:58|Roy Orbison, Overmono & Skiifall - Lippy
WVj1oiaf8Ug|3:03|Pahua - Gritar
22NyMRCvisY|1:56|Papatinho, Naldo Benny, Fernanda Abreu & BK feat. DJ Chernobyl - PASSE A RESPEITAR
0Ap48NjUthA|2:25|PinkPantheress - Girl Like Me
1fxxnTt-1rc|3:00|PLS&TY & Sofiya Nzau - Your Love (Antdot Remix)
mtr9xAl179o|3:13|Polo & Pan feat. Metronomy - Disco Pan
YbZx9X8HC30|2:23|PPARTYOF2, Jadagrace & SWIM - all 4 the best
Tq1hNtzv4T0|4:42|Pulp - Spike Island
VEUvdwZ3V_M|2:54|Raf-Saperra & Ikky - Ni Billo
WFXiorkau_U|6:59|Reaper - SHARK
G0eXd90bVOM|3:03|reezy - SABÍA QUE NO
reFE-oCkF2Y|4:03|RIO KOSTA - Mountain Top
AeREmU64QJs|3:18|Rudimental feat. Idris Elba & Peter Xan - London Burning
Qd1TZFCfzcE|2:41|Sammy Virji & Skepta - Cops & Robbers
cln7p73lc8M|3:30|Saya Gray - THUS IS WHY (I DON'T SPRING 4 LOVE)
a5ejPU86DDk|2:35|Sheng - BENZ
v7s37FRyVwo|2:00|Silver Gore - All The Good Men
WxhkQY4cVMA|3:54|Sofia Kourtesis - Sisters
wZlvH_DQJn0|3:07|SOMETHING ELSE & Stephan Jolk feat. BaianaSystem, Alok & Kawz - Miçanga
CJuz-lSZpj4|3:23|Sonnee feat. Khazali - Heartfalls
HLrCb-NJvxc|4:43|Soulwax - Run Free
zzu3FtBgn8c|3:05|Starjunk 95 - Beat Keep Rockin'
d2mxCI3ZZcU|4:08|Sudan Archives - DEAD
jxBP2M6gYg4|2:50|Taiki Nulight & P Money & Jolie P - Stay In Your Lane
GxtaNuM1Po8|8:44|The Cure - And Nothing Is Forever (Cosmodelica Electrick Eden Remix)
t96kwVT4LO8|3:38|The Glitch Mob - Wild Inside
aklLE0eaDE8|2:57|Tom Grennan - Cool With That
swy0dtUpkuU|3:00|Tshegue - MOTO
dm8Ns09BUfI|3:25|VLURE feat. Psweatpants - Something Real
pzlxoiCuac8|3:01|Wet Leg - pond song
fdIKlkjMeHQ|3:48|Weval - MOVING ON
flj9bwoilsc|2:56|y3llow bike - hard life
yG_0iv5pdXs|2:41|Yazmin Lacey - Ain't I Good For You
lXbZaf-pvbQ|2:43|Young Miko - WASSUP
AoPx99scVeA|4:19|Yuno - Gimme Ocean`,
  fc27: `6Rw6jmyQtXE|2:43|Bruvvy - Little Shiva
R-hYM3BqTbA|3:01|Temper City - Self Aware
oxoiJ-nExv4|3:55|Cage The Elephant - Dying In Reverse
8HuoA5uUl28|3:12|SDM - NZELA
O2tKlnfrLkY|2:57|Disiz - melodrama
d5NnDC716wg|3:21|The Strokes - Lonely in the Future
YqmXjNZWg18|2:49|Milo J - Bajo De La Piel
yuIB3jmC_0M|2:54|GENER8ION - STORM II
TCmWGKOql_w|3:38|Barry Can't Swim - Dance Dance Dance!
SRqnO1ZbW-k|2:15|oskar med k - On The Ground
M1T68o5Fsag|2:48|Dahi - How To Pray
j-uQtd9bHmE|3:26|nimino - Orla
bU9kTNlGk0g|2:30|Joji - Last of a Dying Breed
qXpYB9T8UTA|2:26|Maria Becerra - HACE CALOR
lnpBwaH_Rk4|3:50|Ca7riel - Muero
SkSjTBXxxfg|2:37|Bakermat feat. RANI - I Love Life
bc8fZA9SDEg|3:12|The Neighbourhood - Red Flag
Jk7bgiPe1U0|3:52|Shygirl - Alyse
hrK12SX8Z98|4:57|Interpol - See Out Loud
p8DVwLDUwrQ|4:31|Bonobo - Drift
MRO2aBb-580|3:22|Cazzu - Dolce
amxXGtbaa38|2:27|Jim Legxacy - idk idk
_4MOByKY5eM|2:43|YVES feat. Lolo Zouaï - NAIL
rWOigjNRNg4|3:30|GENER8ION - STORM I
Jpz6LarMR-w|4:12|TOMORA - SOMEWHERE ELSE
LEA3yJ2SoW0|3:36|French 79 - Colors Collide
DXoiuYHgKDo|2:29|Small Town Kid - Your Eyes
mGAcJWpuxO8|3:43|Fat Dog - Cancel Me (I'm Tired)
SSW3q7bcvYI|3:23|Angèle - What You Want (Fcukers Remix)
Qhs8Nv0HOdo|2:45|Cypress Hill - Run
QcXna5iWtOk|5:15|The War On Drugs - Who's That
GfLDnW4i31g|3:00|Miki - particule
7Fwptq3fn3g|2:12|Nicki Nicole - SHEITE
DvqPKd2hwMw|4:36|LAYEGROS - Trocitos de Madera
PGeDw6tOOgs|3:53|Alcalá Norte - El Hombre Planeta
Sz9JhkkDV_Y|4:38|BSEARL - BELIEVE ME
XonaYNal128|1:40|Nathy Peluso - APRENDER A AMAR
FBWkjQ2AqLs|3:08|LEMONSUCKR - Stain
4Ncdi03YXhY|2:20|FaceBrooklyn - el combito
Lkoqy2E5k8A|3:13|Grace Ives - Avalanche
8yLPU0BEfTM|3:35|Snail Mail - Tractor Beam
S80o_qOZOpQ|3:05|Sycco - Look Up
wSqzFyr3tOQ|2:43|Cobrah - Platinum
Qw8b436Rs3I|2:46|NOTION - FITNESS FIRST
6LyZww1sAX8|2:15|ZEP - FIGURE IT OUT
2RYBHTVwqas|4:33|LB aka LABAT - Feel So Good Around U
Ap2Et-GyRMQ|2:49|Lime Garden - 23
PDoEWB_DSiM|2:53|Yard Act - Cherophobe Rock
ZnYwzhlq3co|2:37|Nia Archives - Vertical
RCmUBLdCeVU|2:47|alexsucks - Autopilot
pBOOYv2RX1M|3:07|TWO LANES - Sign (Revision)
ixtub56Ejow|2:22|Miyachi - WAY UP
XVR-Cdflc1Q|2:02|arøne - dramatique
YNlmK1P4WIg|3:07|Bluprint - This World Of Mine
mv4HUggv-ks|2:29|Amigo de Artistas - UN DÍA NUEVO (FUEGO)
SOWLsA1F9w8|4:19|bed - デトロイト｜Detoroito
6dkNlRdNbaw|3:47|Jamie Webster - Small Town Life
RJ66NHgPXxQ|3:11|DOPAMOON - Chat dans la nuit
O7VfuZW8kMI|3:38|Chalk - Can't Feel It
ruLoMKmYGYU|3:30|Lala Lala - Arrow
XX8cMzd-j4U|3:24|MaWayy - Moon And Back
xegrTRLTw2c|4:09|Digitalism - Achtung! Optimism
SbxgfAcKVjs|2:48|Kyan - Garage
whO0qpwhivE|3:04|Of The Trees - Look Into My Eyes
TXJ7FzK4xUU|2:57|DigitalTV - MEGATRON
vWxOsNJQh9A|2:42|spill tab - Assis
XudWmxRYHiQ|2:36|Lolo Zouaï - Lemon Squeeze
zgKSLoIfvFM|3:41|kuleeangee - Pretty Love
Ia-4qstUm7w|2:26|Kumo 99 - Eyesore
ev2derw8Bks|3:01|Tao - Adieu Clémence
XVuOzgrlBHo|3:34|Crooked Colours - Pink Limo
2DBXmBJ4vJM|3:39|Miel De Montagne - Le Summerlove
KqtiwWAbwJA|3:50|Dante Spinetta - Starlight
oVJilajUrsM|2:22|ORKID - Ethereal
InOQBB1YBP8|2:19|Don Elektron - Quiero Mas
43_eu2ACNEY|2:37|Monsieur Periné - Aguaráchate
VeBoq43YSZo|2:46|The Itch - No More Sprechgesang
J6u942pXA5I|3:54|RUBIO - Calla (Montoya Remix)
FuEfWzexmaQ|2:52|Feli Colina - Diabla
YTzn1z7uJ64|2:37|Squeezie - ça fait pas mal
BjngtAr6up4|2:30|H JeuneCrack - Au max
DLQpBn9cUXQ|2:42|Small X - BLOOM
fb9xFDU22wI|3:06|ZAINAB - Her Eyes
OgjgytqdsDA|4:16|Gentleman's Dub Club - BOP
Mdu7mNXnXW0|2:42|Jeanne Bonjour - Métamorphose
yxwGPRilWHc|6:09|John Beltran - I Want What I Want
nJfRBx5Ego8|2:30|Apache Las Minas - POR ESTAS CALLES
eOyzzfQXZ3I|3:05|AKA - It Grows On Trees (Money)
g6IQ68tpWo8|3:07|BEN plg - Nickel
hRevS6RfejE|3:34|Alexia Gredy - Un peu plus souvent (Yuksek Remix)
faO6D_IHBNU|3:42|Steel Beans - Too On
mn29RuZ7RAA|2:26|Delfina Dib - GARDEL EN EL AVIÓN
sRjQc4wAeH4|2:24|JayaHadADream - The Bank
gdzk_ZXes40|4:34|Paul Prier - The Rush
lDMkJjowqnY|2:05|Nonô - Joga Bonito
rpRjAsvrW9c|3:56|Max Baby - Hardcore
RXGjZsScUC4|4:04|CAMI - Pena Negra
qjm1vRGk340|2:41|Adé - More Love
4ANsRMwSWxw|2:43|Rylo - Motivation
AdSskfTYRBQ|3:43|Carli - The Runner`,
  f96: `BtcbT4lhfOo|2:37|FIFA 96 Original Score - Track 1
YFMKVbXxBWk|2:23|FIFA 96 Original Score - Track 2
Wx2UH2ChM9k|2:02|FIFA 96 Original Score - Track 3
ltemDGPjc7g|2:00|FIFA 96 Original Score - Track 4
bNWp7pgAXNs|1:55|FIFA 96 Original Score - Track 5
5Ansgl-6kxg|1:56|FIFA 96 Original Score - Track 6
enWt43LFyIk|1:44|FIFA 96 Original Score - Track 7
olmteua1RI0|1:36|FIFA 96 Original Score - Track 8
WUIRxHynrrE|1:21|FIFA 96 Original Score - Track 9
v6GKWZ-v5bE|1:12|FIFA 96 Original Score - Track 10
eCBvyy4m4u4|1:12|FIFA 96 Original Score - Track 11
FJRjl9ZEwqY|0:59|FIFA 96 Original Score - Track 12
Yh0pZI6s6jo|0:55|FIFA 96 Original Score - Track 13
1SDNRWag75Y|0:50|FIFA 96 Original Score - Track 14
7Q7DSWk8tzk|0:49|FIFA 96 Original Score - Track 15`,
  f97: `nX8U-rQFp84|2:02|FIFA 97 Original Score - Track 1
RlEh0RIgSjE|2:03|FIFA 97 Original Score - Track 2
sInFWp8_tQc|1:21|FIFA 97 Original Score - Track 3
mrMqNtRHNik|2:48|FIFA 97 Original Score - Track 4
YXevMM4ZL1E|1:36|FIFA 97 Original Score - Track 5
8ljkGkPR214|2:20|FIFA 97 Original Score - Track 6
kh6JleGObnA|3:14|FIFA 97 Original Score - Track 7
0YMAY0OqBwQ|1:17|FIFA 97 Original Score - Track 8
3_DiLk2ulnA|2:49|FIFA 97 Original Score - Track 9
Rn6hWimIRiw|2:05|FIFA 97 Original Score - Track 10`,
  f98: `E_ZLarXzN5o|1:25|FIFA 98 Original Score - Intro Theme
1Un1n2wDhgQ|2:03|Blur - Song 2
W4dZYdvq-fg|2:03|The Crystal Method - Busy Child
UVvlEjG_sPQ|2:49|The Crystal Method - More
nm-Jcs36t8A|2:02|The Crystal Method - Now Is The Time
mSFv8tApqvk|2:11|The Crystal Method - Keep Hope Alive
1LaJCBDXIoI|3:59|Electric Skychurch - Hugga Bear`,
  f99: `x8_orZ5HHdk|1:22|FIFA 99 Original Score - Intro Theme
75GhvJhpyx0|3:02|Fatboy Slim - The Rockafeller Skank
KgIQXm54GEE|2:51|Lionrock - Rude Boy Rock
HL_BV4xor9Y|2:08|God Within - Raincry (Spiritual Thirst)
Tx4IpwwZVFY|1:47|Gearwhore - Passion
3O8eE-WGJ4w|2:12|Dylan Rhymes - Naked And Ashamed
hEcxDZiT4Jo|2:17|Danmass - Gotta Learn (Dub Pistols Sick Junkie Remix)`,
  f00: `5i1iv4IHdDk|2:53|Robbie Williams - It's Only Us
GmLDhmPnZIw|3:50|Reel Big Fish - Sell Out
OVMuPfCWnHc|3:28|Apollo 440 - Stop The Rock
vyMwSgPRWrc|2:18|Lunatic Calm - LC001 (Neon Ray Mix)
maiDBlgdOdk|2:46|Gay Dad - Joy!
3KjicQxe_10|2:49|DJ Sniper - Crossfader Dominator
5pnaI0Tn4M8|2:48|Elite Force - Call It Brisco
q9tOqdK4F7o|5:15|Junior Blanks - All About Beats (DJ Scissoricks Mix)`,
  f01: `k6ob1OHCNP4|3:17|Grand Theft Audio - We Luv You
tkNO2ycHNGg|3:10|Utah Saints - Power To The Beats
FOuk8m25Ggg|2:07|Utah Saints - Funky Music (Levent's Funk-O-Rama Mix)
9eK6I0TJzwA|3:20|The Source - Fly Away
ytisoCFtfUk|9:52|Curve - Chinese Burn (Paul Van Dyk Forbidden City Remix)
cEyrFcxr2Ks|3:04|Curve - Chinese Burn (Lunatic Calm Remix)
KxcNlNYFQ68|3:37|Moby - Bodyrock`,
  fc24: `eyBOgTz1pXs|3:55|070 Shake - Black Dress
vTithBCTS-8|3:04|ARIETE - AVVISO
wB8-VJSfxJk|4:50|Awich, tubaki, OZworld & CHICO CARLITO - RASEN in OKINAWA
FQkq6tLqge0|3:25|Baby Keem & Kendrick Lamar - The Hillbillies
zN1eMAoYGik|2:38|BABY MALA - 1,2 & Mer
pFR8EQ61AsA|3:22|Baby Queen - We Can Be Anything
RteQFOy5cDk|3:22|Barry Can't Swim feat. Surya Sen - Always Get Through To You
TMTvfzLHIZk|2:44|Bas feat. J. Cole - Passport Bros
1kmEdf6QRN8|3:33|blackwave. & Lute - cracked screen
qPmSCrTk0sw|2:31|Dahi & Elmiene - Shame
oebTEwiN2ps|2:46|DAMEDAME - A STRANGER
0zPssbwJyzo|2:36|Doktor feat. Serum & Agent Sasco - Why You Waiting
zU0qKmICG7A|3:09|English Teacher - The World's Biggest Paving Slab
9_PUzxYyezM|2:43|Ezekiel - there she goes
UXCMXFP-CB0|3:39|Fred again.. & Obongjayar - adore u
u28bSslnYoY|3:46|Frost Children - FLATLINE
_ZsIdRGgsC0|3:52|Genesis Owusu - What Comes Will Come
JbO0DBRQmNI|3:43|Gus Dapperton - The Stranger
S2gqVMzeFUM|3:23|Hak Baker - Doolally
XF90GSfO99o|2:48|Hava & Dardan - Killa
C82wZ4h0Coo|2:02|2hollis - poster boy
-rr5P_LXVlE|4:06|ill peach - HOLD ON
gyl9BAnQrhY|5:47|Karma Kid - The Gates Will Open
ZtYcmfB0hBo|2:14|KAROL G - BICHOTAG
QZcdVT_4Lco|1:32|KayCyy - Who Else Would It Be
lkwiX_76iis|4:06|King Krule - Seaforth
eZc8Zu9SXzI|3:47|Lovejoy - Portrait of a Blank Slate
EcoDrmLOOH0|4:04|M83 - Amnesia
Ye0Vc07K8Fk|3:58|Major Lazer & Major League Djz feat. Brenda Fassie - Mamgobhozi
QvXaLW9pyaE|2:30|Mandy & Indiana - Pinking Shears
N_1VD_zwPWs|2:49|Meduza, OneRepublic, Leony - Fire
GnYXLCF4_Yc|2:36|MEDUZA, Sam Tompkins, Em Beihold - Phone
rS74XGiSBZo|1:51|Michael Brun, Paul Beaubrun & Cimafunk - Oh Ah
rk1ZgF07piw|4:44|Miss Grit - Follow the Cyborg
MzYrF42vXD4|3:15|Myke Towers - LALA
GELLMsh_Lpk|3:06|Ninho feat. Central Cee - Eurostar
JAuoaM0tfps|3:06|Obongjayar - Who Let Him In
HV4UU2UXkNc|4:17|ODESZA & Yellow House - Heavier
xgpIMWjCRHI|2:42|Overmono - Good Lies
rjKJHhpQeQw|3:19|P Money & Whiney - Lowkey
Mu9_psDtsxQ|3:30|Peso Pluma feat. Grupo Frontera - TULUM
cvXouMFvpYs|3:29|Peter Xan - Hostage
pI2ep3pGqdY|2:52|piri & Tommy Villiers - nice 2 me
ALinb00L_5I|3:24|Pontypool - Powder
dPV2vW1Gv5o|3:13|Rael, Gloria Groove & Tropkillaz - Vem com tudo
Ery8b3R6_fE|2:50|Rod 3030 feat. Helio Bentes & Rashid - O Que Se Leva (Dói)
FX4pKg2qf5A|3:10|Romy - The Sea
8d3ZGCOfSYg|4:39|Roosevelt - Fall Right In
8y4fk7qbsqY|3:13|Royel Otis - Going Kokomo
Spx4l1NQfDU|3:07|Sam Gellaitry - Assumptions (Jengi Remix)
UuWIscxXqM0|3:33|Sid Sriram - The Hard Way
cO5Me3T_qT4|2:30|Skrillex, Fred again.. & Flowdan - Rumble
MgoQsgye3KU|3:03|Stormzy - Longevity Flow
Wst2x5cRgdw|3:27|swim school - BORED
WED1KZbEvt0|4:26|The Blaze - LONELY
ZJhBYU4aB5k|2:58|The Blessed Madonna feat. Jacob Lusk - Mercy
AAQj60t4XkI|3:02|The Last Dinner Party - Nothing Matters
ftECl-JAi9E|3:46|The Rolling Stones - Angry
s4e_HsaMvEI|3:33|WALKER - TOMMY
r8eG4nUj1cY|4:07|whenyoung - Gan Ainm
AnOvmbOmAHQ|2:30|Willo & niina - i've got a bf (best friend)
1To4tw4gFPQ|2:45|Yaeji - For Granted
gCsLU8RVw9A|2:28|Young Eman - EAZI
JKUrfixtVXg|2:28|Zack Bia feat. Lil Yachty & 347aidan - One Of Those Days`
};
const ABOUT = {"f96": {"y": "September 30, 1995", "p": "PC, PlayStation, Saturn, 32X, SNES, Mega Drive, Game Gear, Game Boy", "c": ["Ioan Ovidiu Sabău & Jason McAteer (Europe)"], "n": ["First FIFA with real player names, thanks to a FIFPro licence", "\"Virtual Stadium\" real-time 3D on PlayStation, Saturn, PC and 32X", "First player and team editor"], "m": ""}, "f97": {"y": "November 30, 1996", "p": "PC, PlayStation, Saturn, Mega Drive, SNES, Game Boy", "c": ["David Ginola (Europe)", "Bebeto (rest of world)"], "n": ["Polygonal players, with motion capture by Ginola", "New 6-a-side indoor mode"], "m": ""}, "f98": {"y": "November 8, 1997", "p": "PC, PlayStation, N64, Saturn, SNES, Mega Drive, Game Boy", "c": ["Roy Lassiter (USA)", "David Beckham (UK)", "Paolo Maldini (Italy)", "David Ginola (France)", "Andreas Möller (Germany)", "Raúl (Spain)"], "n": ["\"Road to World Cup\" qualifying mode", "16 stadiums and adjustable referee strictness"], "m": "A licensed soundtrack, with Blur's \"Song 2\" as the title song."}, "f99": {"y": "November 30, 1998", "p": "PC, PlayStation, N64", "c": ["Dennis Bergkamp (World)", "Kasey Keller (USA)", "Fabien Barthez (France)", "Hidetoshi Nakata (Japan)", "Olaf Thon (Germany)", "Rui Costa (Portugal)", "Christian Vieri (Italy)", "Ahn Jung-hwan (South Korea)", "Fernando Morientes (Spain)"], "n": [], "m": "Title song: Fatboy Slim, \"The Rockafeller Skank.\""}, "f00": {"y": "October 26, 1999", "p": "PC, PlayStation, Game Boy Color", "c": ["Sol Campbell (UK)", "Hidetoshi Nakata (Japan)", "Vincenzo Montella (Italy)", "Pep Guardiola (Spain)", "Emmanuel Petit (France)", "Jaap Stam (Netherlands)", "Vasilios Tsiartas (Greece)", "Mehmet Scholl (Germany)", "Simão (Portugal)", "Eddie Pope (US)", "Raí (Brazil)", "Pär Zetterberg (Sweden)", "Đovani Roso (Israel)", "Kim Byung-ji (South Korea)", "Kiatisuk Senamuang (Thailand)"], "n": ["Over 40 classic teams", "MLS added"], "m": "Title song: Robbie Williams, \"It's Only Us.\""}, "f01": {"y": "November 8, 2000", "p": "PC, PlayStation 2, PlayStation", "c": ["Edgar Davids (Netherlands)", "Paul Scholes (UK)", "Gheorghe Hagi (Romania, Turkey)", "Ben Olsen (US)", "Ricardo Sá Pinto (Portugal)", "Gaizka Mendieta (Spain)", "Filippo Inzaghi (Italy)", "Lothar Matthäus (Germany)", "Hidetoshi Nakata (Japan)", "Thierry Henry (France)", "Leonardo (Brazil)", "Shimon Gershon (Israel)", "Ko Jong-soo (South Korea)"], "n": ["First online play (PC)", "Shooting power bar introduced"], "m": "Title song: Moby, \"Bodyrock.\""}, "f02": {"y": "November 1, 2001", "p": "PC, PlayStation 2, GameCube, PlayStation", "c": ["Thierry Henry (France, UK, USA)", "Hidetoshi Nakata (Japan)", "Zlatan Ibrahimović (Sweden)", "Nuno Gomes (Portugal)", "Francesco Totti (Italy)", "Ruud van Nistelrooy (Netherlands)", "İlhan Mansız (Turkey)", "Gerald Asamoah (Germany)", "Lampros Choutos (Greece)", "Hong Myung-bo (South Korea)", "Sibusiso Zuma (South Africa, Denmark)", "Nawaf Al-Temyat (Saudi Arabia)", "Roberto Carlos (Brazil)", "Iker Casillas (Spain)", "Tomasz Frankowski (Poland)", "Haim Revivo (Israel)"], "n": ["Power bars for passing", "Panini card rewards"], "m": "Title song: Gorillaz, \"19-2000.\""}, "f03": {"y": "November 5, 2002", "p": "PC, PS2, Xbox, GameCube, PlayStation, GBA", "c": ["Roberto Carlos, Ryan Giggs & Edgar Davids", "Landon Donovan (US)"], "n": ["New Club Championship mode", "Freestyle Control"], "m": "First game to use EA Trax. Title song: Timo Maas, \"To Get Down.\""}, "f04": {"y": "October 18, 2003", "p": "PC, PS2, Xbox, GameCube, PlayStation, GBA, N-Gage", "c": ["Thierry Henry, Alessandro Del Piero & Ronaldinho"], "n": ["Second divisions added", "\"Off the ball\" control", "Football Fusion with Total Club Manager 2004"], "m": "Title song: Kings of Leon, \"Red Morning Light.\""}, "f05": {"y": "October 11, 2004", "p": "PC, PS2, Xbox, GameCube, PSP, GBA, N-Gage", "c": ["Patrick Vieira, Fernando Morientes & Andriy Shevchenko", "Oswaldo Sánchez replaced Vieira (North America)"], "n": ["First-touch gameplay", "Full Mexican league", "Create-a-player returns"], "m": "Soundtrack headed by Paul Oakenfold."}, "f06": {"y": "October 4, 2005", "p": "PC, PS2, Xbox, GameCube, Xbox 360, PSP, DS, GBA", "c": ["Wayne Rooney & Ronaldinho", "Ronaldinho, Omar Bravo & Freddy Adu (North America)"], "n": ["Major engine overhaul", "\"Team chemistry\"", "First FIFA on Xbox 360"], "m": ""}, "f07": {"y": "September 27, 2006", "p": "PC, Xbox 360, PS2, Xbox, GameCube, PSP, DS, GBA", "c": ["Wayne Rooney & Ronaldinho (worldwide)", "Ronaldinho & Lukas Podolski (Germany)", "Ronaldinho, Landon Donovan & Francisco Fonseca (North America)", "Ronaldinho & Juninho Pernambucano (France)", "Ronaldinho & David Villa (Spain)", "Kim Nam-il (South Korea)"], "n": ["Interactive Leagues", "New stadiums and custom teams"], "m": ""}, "f08": {"y": "September 20, 2007", "p": "PC, Xbox 360, PS3, Wii, PS2, PSP, DS", "c": ["Wayne Rooney & Ronaldinho (worldwide)", "Ronaldinho & Miroslav Klose (Germany)", "Ronaldinho & Sergio Ramos (Spain)", "Ronaldinho, Jozy Altidore & Guillermo Ochoa (North America)", "Ronaldinho & Ebi Smolarek (Poland)"], "n": ["\"Be a Pro\" mode debuts", "First FIFA on PS3 and Wii"], "m": "Title song: La Rocca, \"Sketches (20 Something Life).\""}, "f09": {"y": "October 3, 2008", "p": "PC, PS3, Xbox 360, Wii, PS2, PSP, DS", "c": ["Wayne Rooney & Ronaldinho (worldwide)", "Ronaldinho & Petr Čech (Czech Republic)", "Wayne Rooney & Sergio Ramos (Spain)", "Ronaldinho & Kevin Kuranyi (Germany)", "Ronaldinho & Balázs Dzsudzsák (Hungary)", "Ronaldinho & Daniele De Rossi (Italy)", "Ronaldinho, Maurice Edu & Guillermo Ochoa (North America)"], "n": ["Adidas Live Season", "10 vs 10 online Be a Pro", "First user-controlled goal celebrations"], "m": ""}, "f10": {"y": "October 2, 2009 (Europe) · October 20, 2009 (US)", "p": "PC, Xbox 360, PS3, Wii, PS2, PSP, DS, iOS", "c": ["Theo Walcott, Frank Lampard & Wayne Rooney (UK)", "Wayne Rooney & Tim Cahill (Australia)", "Wayne Rooney & Andreas Ivanschitz (Austria)", "Wayne Rooney & Balázs Dzsudzsák (Hungary)", "Wayne Rooney & Robert Lewandowski (Poland)", "Ronaldinho & Giorgio Chiellini (Italy)", "Karim Benzema, Steve Mandanda & Guillaume Hoarau (France)", "Wayne Rooney & Bastian Schweinsteiger (Germany)", "Frank Lampard & Simão (Portugal)", "Karim Benzema & Xavi (Spain)", "Sacha Kljestan & Cuauhtémoc Blanco (North America)", "Sergei Semak (Russia)"], "n": ["360-degree player control", "Expanded Manager mode", "50 stadiums and 31 leagues"], "m": ""}, "f11": {"y": "September 28, 2010 (US) · October 1, 2010 (Europe)", "p": "PC, Xbox 360, PS3, Wii, PS2, PSP, DS, iOS", "c": ["Kaká (World)", "Wayne Rooney (UK, Ireland, Australia)", "Mesut Özil & René Adler (Germany)", "Tim Cahill (Australia)", "Jakub Błaszczykowski (Poland)", "Sergei Semak (Russia)"], "n": ["Career Mode replaces Manager mode", "First chance to play as a goalkeeper"], "m": ""}, "f12": {"y": "September 27, 2011 (US) · September 30, 2011 (Europe)", "p": "PC, Mac, PS3, Xbox 360, Wii, Vita, 3DS, iOS", "c": ["Wayne Rooney & Jack Wilshere (UK, Ireland)", "Landon Donovan & Rafael Márquez (North America)", "Lukas Podolski & Mats Hummels (Germany)", "Jakub Błaszczykowski (Poland)", "Kaká & Vasili Berezutski (Russia)"], "n": ["First Arabic commentary", "PC version matched consoles for the first time", "Record first-week sales for the series"], "m": ""}, "f13": {"y": "September 25, 2012 (US) · September 28, 2012 (Europe)", "p": "PC, PS3, Xbox 360, Wii U, Wii, Vita, 3DS", "c": ["Lionel Messi (World)", "Messi with Joe Hart & Alex Oxlade-Chamberlain (UK)", "Jakub Błaszczykowski (Poland)"], "n": ["Kinect and PlayStation Move support", "Attacking Intelligence", "The only FIFA on Wii U"], "m": ""}, "f14": {"y": "September 24, 2013 (US) · September 26, 2013 (Europe)", "p": "PC, PS4, Xbox One, PS3, Xbox 360, Vita, 3DS", "c": ["Lionel Messi (World)", "Javier Hernández (North America)", "Stephan El Shaarawy (Italy)", "Arturo Vidal & Radamel Falcao (Argentina, Chile, Panama, Venezuela)", "Gareth Bale (UK, Ireland)", "Michal Kadlec (Czech Republic)", "Robert Lewandowski (Poland)", "Balázs Dzsudzsák (Hungary)", "Xherdan Shaqiri (Switzerland)", "David Alaba (Austria)", "Tim Cahill (Australia)", "Maya Yoshida & Makoto Hasebe (Japan)", "Mustafa Al-Bassas (Middle East)"], "n": ["Ignite engine on PS4 and Xbox One", "Co-op Seasons", "Argentine, Chilean and Colombian leagues"], "m": ""}, "f15": {"y": "September 23, 2014 (US) · September 25, 2014 (Europe)", "p": "PC, PS4, Xbox One, PS3, Xbox 360, Vita, 3DS", "c": ["Lionel Messi (World)", "Eden Hazard (UK, Ireland, France, Belgium, Netherlands)", "Gonzalo Higuaín (Italy)", "Clint Dempsey (USA)", "Tim Cahill (Australia)", "Robert Lewandowski (Poland)", "David Alaba (Austria)", "Xherdan Shaqiri (Switzerland)", "Javier Hernández (Mexico)", "Arturo Vidal (South America)", "Michal Kadlec (Czech Republic)", "Arda Turan (Turkey)", "Atsuto Uchida (Japan)", "Yahya Al-Shehri (Arabian Peninsula)"], "n": ["Ignite engine comes to PC", "All 20 Premier League stadiums"], "m": ""}, "f16": {"y": "September 22, 2015 (North America) · September 24, 2015 (Europe)", "p": "PC, PS4, Xbox One, PS3, Xbox 360", "c": ["Lionel Messi (World)", "Jordan Henderson (UK, Ireland)", "Shinji Kagawa (Japan)", "David Alaba (Austria)", "Oscar (Brazil)", "Antoine Griezmann (France)", "Eden Hazard (Belgium)", "Yann Sommer (Switzerland)", "Juan Cuadrado (Latin America)", "Marco Fabián (Mexico)", "Steph Catley & Tim Cahill (Australia)", "Alex Morgan (USA)", "Christine Sinclair (Canada)", "Mauro Icardi (Italy)", "Arkadiusz Milik (Poland)", "Arda Turan (Turkey)", "Omar Hawsawi (Arab world)", "Sebastian Giovinco (USA, MLS edition)"], "n": ["First FIFA with female players and women's national teams"], "m": ""}, "f17": {"y": "September 29, 2016", "p": "PC, PS4, Xbox One, PS3, Xbox 360", "c": ["Marco Reus (World, chosen by fan vote)"], "n": ["First FIFA on the Frostbite engine", "Story mode \"The Journey\" debuts"], "m": ""}, "f18": {"y": "September 29, 2017", "p": "PC, PS4, Xbox One, Switch, PS3, Xbox 360", "c": ["Cristiano Ronaldo (World)", "Ronaldo Nazário (Icon Edition)"], "n": ["Ultimate Team ICONS on every system", "Quick Subs", "World Cup mode added after launch"], "m": ""}, "f19": {"y": "September 28, 2018", "p": "PC, PS4, Xbox One, Switch", "c": ["Cristiano Ronaldo (World)", "Cristiano Ronaldo & Neymar (Champions Edition)"], "n": ["All UEFA club competitions added", "Final chapter of The Journey"], "m": "Hans Zimmer and Vince Staples remixed the Champions League anthem."}, "f20": {"y": "September 27, 2019", "p": "PC, PS4, Xbox One, Switch", "c": ["Eden Hazard (Standard Edition)", "Virgil van Dijk (Champions Edition)", "Zinedine Zidane (Ultimate Edition)"], "n": ["VOLTA Football debuts: street football, 3v3 to 5v5 and futsal"], "m": ""}, "f21": {"y": "October 9, 2020", "p": "PC, PS4, Xbox One, Switch, PS5, Xbox Series X|S", "c": ["Kylian Mbappé (all editions)"], "n": ["First FIFA on PS5 and Xbox Series X|S"], "m": ""}, "f22": {"y": "October 1, 2021", "p": "PC, PS4, Xbox One, Switch, PS5, Xbox Series X|S", "c": ["Kylian Mbappé (Standard and Ultimate Editions)"], "n": ["HyperMotion Technology, built from motion capture of a full 22-player match", "Wrexham added"], "m": ""}, "f23": {"y": "September 30, 2022", "p": "PC, PS4, Xbox One, Switch, PS5, Xbox Series X|S", "c": ["Kylian Mbappé (Standard Edition)", "Sam Kerr (Standard Edition, Australasia)", "Kylian Mbappé & Sam Kerr (Ultimate Edition)"], "n": ["First playable women's club leagues", "Cross-play at launch", "World Cup and Women's World Cup modes"], "m": "The last game under the FIFA name."}, "f23v": {"y": "September 30, 2022", "p": "PC, PS4, Xbox One, Switch, PS5, Xbox Series X|S", "c": [], "n": ["The VOLTA street football mode inside FIFA 23. VOLTA first arrived in FIFA 20."], "m": ""}, "fc24": {"y": "September 29, 2023", "p": "PC, PS4, PS5, Xbox One, Xbox Series X|S, Switch", "c": ["Erling Haaland (Standard Edition)", "31 current and former stars (Ultimate Edition)"], "n": ["The first game under the EA Sports FC name, after EA and FIFA parted ways"], "m": ""}, "f24v": {"y": "September 29, 2023", "p": "PC, PS4, PS5, Xbox One, Xbox Series X|S, Switch", "c": [], "n": ["The VOLTA street football mode inside EA Sports FC 24"], "m": ""}, "fc25": {"y": "September 27, 2024", "p": "PC, PS4, PS5, Xbox One, Xbox Series X|S, Switch", "c": ["Jude Bellingham"], "n": ["Rush, a new 5-a-side mode, replaces VOLTA"], "m": ""}, "fc26": {"y": "September 26, 2025", "p": "PC, PS4, PS5, Xbox One, Xbox Series X|S, Switch, Switch 2", "c": ["Jude Bellingham & Jamal Musiala (Standard Edition)", "Zlatan Ibrahimović (Ultimate Edition)"], "n": ["Built around community feedback, with two gameplay styles", "Manager Live challenges in Career mode", "Be-A-Goalkeeper in Clubs Rush"], "m": ""}, "fc27": {"y": "September 25, 2026", "p": "PC, PS5, Xbox Series X|S, Switch 2", "c": ["Kylian Mbappé (Standard and Ultimate Editions)", "Kylian Mbappé & Jude Bellingham (Ultimate Plus Edition)"], "n": ["\"The Grounds,\" a new social football playground", "A new FUT Gallery and a rebuilt Career transfer market"], "m": ""}};
