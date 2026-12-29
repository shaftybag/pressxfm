/* Xbox station song lists. One YouTube video per song: videoId|length|Artist - Song.
   Official uploads (Halo - Topic, Martin O'Donnell - Topic) where they exist, fan uploads for the rest (owner-approved). */
const PRESET_VIDS = {
  hx02: `Wly8IcmKqvQ|4:12|Martin O'Donnell & Michael Salvatori - Halo Theme Mjolnir Mix
ePLDO68lcA4|3:26|Breaking Benjamin - Blow Me Away
viPzyHYMrFk|1:23|Martin O'Donnell & Michael Salvatori - Ghosts of Reach
eAdrAZTvJUQ|2:35|Martin O'Donnell & Michael Salvatori - Heretic, Hero
1UMQ6-zspYY|1:59|Martin O'Donnell & Michael Salvatori - Flawed Legacy
bVq-RwS3hpg|0:51|Martin O'Donnell & Michael Salvatori - Impend
1HGd0IPsI1A|3:36|Martin O'Donnell & Michael Salvatori - Never Surrender
mcKHOhuxv9o|4:16|Martin O'Donnell & Michael Salvatori - Follow
uxKH5JKaduQ|2:39|Martin O'Donnell & Michael Salvatori - Unforgotten
tXnO37mdBYU|8:30|Martin O'Donnell & Michael Salvatori - High Charity Suite
HXY8_103JMQ|8:13|Martin O'Donnell & Michael Salvatori - Mausoleum Suite
ulhbr5F870M|11:28|Martin O'Donnell & Michael Salvatori - Delta Halo Suite
Ur11mO0XTos|1:17|Martin O'Donnell & Michael Salvatori - Remembrance
SCfl1swx5oM|1:43|Martin O'Donnell & Michael Salvatori - Sacred Icon Suite
jN2cWwAg7N0|3:07|Martin O'Donnell & Michael Salvatori - Reclaimer
8MsxlQMyreM|2:47|Martin O'Donnell & Michael Salvatori - Peril
3RljpPyCpeY|2:37|Martin O'Donnell & Michael Salvatori - Prologue
MBBanr5TetA|2:10|Martin O'Donnell & Michael Salvatori - Cairo Suite
mVDMTVIjrME|1:40|Martin O'Donnell & Michael Salvatori - In Amber Clad
LtqJSrQW4O4|1:18|Martin O'Donnell & Michael Salvatori - Orbit of Glass
qhL0Lr1fJs8|3:06|Martin O'Donnell & Michael Salvatori - Unyielding
mMM5n6Qymn4|2:37|Martin O'Donnell & Michael Salvatori - Penance
RSafs22vRmM|2:32|Martin O'Donnell & Michael Salvatori - Heavy Price Paid
RhOhjdCp4SY|1:39|Martin O'Donnell & Michael Salvatori - Ancient Machine`,
  hx03: `WUO6ggvso-A|3:26|Martin O'Donnell & Michael Salvatori - Luck
3vQQ6ESZEgI|5:21|Martin O'Donnell & Michael Salvatori - Released
ph9oKNqpMRc|3:50|Martin O'Donnell & Michael Salvatori - Infiltrate
xynqRwYnFc4|2:47|Martin O'Donnell & Michael Salvatori - Honorable Intentions
jIcEgkh00Vs|1:14|Martin O'Donnell & Michael Salvatori - Last Stand
F0H28WsCpgk|5:39|Martin O'Donnell & Michael Salvatori - Behold a Pale Horse
FHBCP_E1yx4|2:27|Martin O'Donnell & Michael Salvatori - The Last Spartan
oRRzeYnDNo4|3:09|Martin O'Donnell & Michael Salvatori - Never Forget
6NXwGYfOlcE|5:02|Martin O'Donnell & Michael Salvatori - No More Dead Heroes
fCecybn2aZI|5:59|Martin O'Donnell & Michael Salvatori - Roll Call
-c5cKoMLNDk|2:53|Martin O'Donnell & Michael Salvatori - Tribute
wO5gFolwV14|5:15|Martin O'Donnell & Michael Salvatori - Farthest Outpost
WUCswKg1J3c|6:06|Martin O'Donnell & Michael Salvatori - Black Tower
GP9jrUvRRDU|2:37|Martin O'Donnell & Michael Salvatori - Keep What You Steal
gmo7zm_J87k|5:08|Martin O'Donnell & Michael Salvatori - Brutes
8smGWHErm00|5:27|Martin O'Donnell & Michael Salvatori - Dread Intrusion
AheMrkoej5s|1:54|Martin O'Donnell & Michael Salvatori - Halo Reborn
PI6FcH4WqKM|3:14|Martin O'Donnell & Michael Salvatori - Greatest Journey
BcQ4IBy9tZM|4:35|Martin O'Donnell & Michael Salvatori - Three Gates
ssG96ePyZ1Y|3:26|Martin O'Donnell & Michael Salvatori - Earth City`,
  hx01: `DOZLSho2o-M|4:23|Martin O'Donnell & Michael Salvatori - Halo
EFWILHcCagI|3:34|Martin O'Donnell & Michael Salvatori - Opening Suite
JGdOHUvGGoM|5:58|Martin O'Donnell & Michael Salvatori - Truth and Reconciliation Suite
o6K1z2neEdo|1:30|Martin O'Donnell & Michael Salvatori - Brothers in Arms
b37oI_kiO08|3:02|Martin O'Donnell & Michael Salvatori - Enough Dead Heroes
TGz-AfDaDAM|2:28|Martin O'Donnell & Michael Salvatori - Perilous Journey
vDVDwgCQ6Qo|1:53|Martin O'Donnell & Michael Salvatori - A Walk in the Woods
Uhf0hMuy62Q|1:57|Martin O'Donnell & Michael Salvatori - Ambient Wonder
1irMFEWsbb8|2:27|Martin O'Donnell & Michael Salvatori - The Gun Pointed at the Head of the Universe
z8auGlMYOKM|1:52|Martin O'Donnell & Michael Salvatori - Trace Amounts
8mHd5LohpOo|1:41|Martin O'Donnell & Michael Salvatori - What Once Was Lost
eWHVVEuj5Dk|1:15|Martin O'Donnell & Michael Salvatori - Lament for Pvt. Jenkins
YMKf6j-AFIQ|1:58|Martin O'Donnell & Michael Salvatori - Covenant Dance
BGPBjldZsM8|1:49|Martin O'Donnell & Michael Salvatori - Alien Corridors
zptzXFVU1eg|1:19|Martin O'Donnell & Michael Salvatori - Rock Anthem for Saving the World
HHl5jIPCrWM|1:07|Martin O'Donnell & Michael Salvatori - The Maw
8i5wqVldvW0|1:02|Martin O'Donnell & Michael Salvatori - Drumrun
_BNBc4H9p00|1:35|Martin O'Donnell & Michael Salvatori - On a Pale Horse
UmMvyjuSa60|1:01|Martin O'Donnell & Michael Salvatori - Perchance to Dream
mEkHTXbFA1Y|6:49|Martin O'Donnell & Michael Salvatori - Library Suite
IPEsTCtfGjY|2:12|Martin O'Donnell & Michael Salvatori - The Long Run
lB-rWwnJtG0|4:24|Martin O'Donnell & Michael Salvatori - Suite Autumn
5oY0ThVjRh4|1:00|Martin O'Donnell & Michael Salvatori - Shadows
KTXe_hSHLQ0|2:50|Martin O'Donnell & Michael Salvatori - Dust and Echoes`
};
const ABOUT = {"hx01": {"y": "November 15, 2001", "p": "Xbox, PC, Mac", "c": [], "n": ["Xbox launch title", "Master Chief and Cortana debut", "Score by Martin O'Donnell and Michael Salvatori"], "m": null}, "hx02": {"y": "November 9, 2004", "p": "Xbox, PC", "c": [], "n": ["Xbox Live multiplayer", "Play as the Arbiter", "Dual wielding"], "m": null}, "hx03": {"y": "September 25, 2007", "p": "Xbox 360", "c": [], "n": ["Finish the fight", "Forge map editor and Theater mode", "Four-player online co-op"], "m": null}};
