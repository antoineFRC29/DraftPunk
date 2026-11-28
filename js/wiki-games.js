// Généré par scripts/sync-wiki.mjs depuis Wikipedia / Wikidata (2026-11-28).
// Ne pas modifier à la main : relancer le script.
const WIKI_GAMES = {
  "Pong": {
    "url": "https://en.wikipedia.org/wiki/Pong",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Signed_Pong_Cabinet.jpg/330px-Signed_Pong_Cabinet.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Space Invaders": {
    "url": "https://en.wikipedia.org/wiki/Space_Invaders",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/0f/Space_Invaders_flyer%2C_1978.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Pac-Man": {
    "url": "https://en.wikipedia.org/wiki/Pac-Man",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/16/Pac_flyer.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Donkey Kong": {
    "url": "https://en.wikipedia.org/wiki/Donkey_Kong_(1981_video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/14/Donkey_Kong_flier.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Tetris": {
    "url": "https://en.wikipedia.org/wiki/Tetris",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Tetris_logo_2019.svg/330px-Tetris_logo_2019.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Super Mario Bros.": {
    "url": "https://en.wikipedia.org/wiki/Super_Mario_Bros.",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/03/Super_Mario_Bros._box.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "The Legend of Zelda": {
    "url": "https://en.wikipedia.org/wiki/The_Legend_of_Zelda_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/41/Legend_of_zelda_cover_%28with_cartridge%29_gold.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Metroid": {
    "url": "https://en.wikipedia.org/wiki/Metroid",
    "photo": null
  },
  "Dragon Quest": {
    "url": "https://en.wikipedia.org/wiki/Dragon_Quest_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/84/Dragon_Warrior.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Final Fantasy": {
    "url": "https://en.wikipedia.org/wiki/Final_Fantasy_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/d8/FF1_USA_boxart.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Mega Man": {
    "url": "https://en.wikipedia.org/wiki/Mega_Man_(1987_video_game)",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/9/9b/Rockman_1987.jpg/330px-Rockman_1987.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Street Fighter II": {
    "url": "https://en.wikipedia.org/wiki/Street_Fighter_II",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/1d/SF2_JPN_flyer.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Sonic the Hedgehog": {
    "url": "https://en.wikipedia.org/wiki/Sonic_the_Hedgehog_(1991_video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/ba/Sonic_the_Hedgehog_1_Genesis_box_art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Super Mario World": {
    "url": "https://en.wikipedia.org/wiki/Super_Mario_World",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/3/32/Super_Mario_World_Coverart.png/330px-Super_Mario_World_Coverart.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "The Legend of Zelda: A Link to the Past": {
    "url": "https://en.wikipedia.org/wiki/The_Legend_of_Zelda%3A_A_Link_to_the_Past",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/2/21/The_Legend_of_Zelda_A_Link_to_the_Past_SNES_Game_Cover.jpg/330px-The_Legend_of_Zelda_A_Link_to_the_Past_SNES_Game_Cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Super Mario Kart": {
    "url": "https://en.wikipedia.org/wiki/Super_Mario_Kart",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/3/38/Supermariokart_box.JPG/330px-Supermariokart_box.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Another World": {
    "url": "https://en.wikipedia.org/wiki/Another_World_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/b9/Another_World_Coverart.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Flashback": {
    "url": "https://en.wikipedia.org/wiki/Flashback_(1992_video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/8d/Flashback_cover.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Prince of Persia": {
    "url": "https://en.wikipedia.org/wiki/Prince_of_Persia_(1989_video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/80/Prince_of_Persia_1989_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Lemmings": {
    "url": "https://en.wikipedia.org/wiki/Lemmings_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/0c/Lemmings-BoxScan.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Monkey Island": {
    "url": "https://en.wikipedia.org/wiki/The_Secret_of_Monkey_Island",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/a8/The_Secret_of_Monkey_Island_artwork.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Day of the Tentacle": {
    "url": "https://fr.wikipedia.org/wiki/Day_of_the_Tentacle",
    "photo": "https://thumb.wikimedia.org/wikipedia/fr/thumb/c/c8/Day_of_the_Tentacle_Logo.png/330px-Day_of_the_Tentacle_Logo.png?utm_source=fr.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Wolfenstein 3D": {
    "url": "https://en.wikipedia.org/wiki/Wolfenstein_3D",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/05/Wolfenstein-3d.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Quake": {
    "url": "https://en.wikipedia.org/wiki/Quake_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/4c/Quake1cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Myst": {
    "url": "https://en.wikipedia.org/wiki/Myst",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/6a/MystCover.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "SimCity": {
    "url": "https://en.wikipedia.org/wiki/SimCity_(1989_video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/7b/SimCity_Classic_cover_art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Civilization": {
    "url": "https://en.wikipedia.org/wiki/Civilization_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/e/ec/Civilizationboxart.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Warcraft II": {
    "url": "https://en.wikipedia.org/wiki/Warcraft_II%3A_Tides_of_Darkness",
    "photo": "https://upload.wikimedia.org/wikipedia/en/e/e3/Warcraft-2-Tides-Of-Darkness-Pc.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Command & Conquer": {
    "url": "https://en.wikipedia.org/wiki/Command_%26_Conquer_(1995_video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/3/34/Command_%26_Conquer_1995_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Diablo II": {
    "url": "https://en.wikipedia.org/wiki/Diablo_II",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/d5/Diablo_II_Coverart.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Age of Empires II": {
    "url": "https://en.wikipedia.org/wiki/Age_of_Empires_II",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/56/Age_of_Empires_II_-_The_Age_of_Kings_Coverart.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Rayman": {
    "url": "https://en.wikipedia.org/wiki/Rayman_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/45/Rayman_1_cover.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Super Mario 64": {
    "url": "https://en.wikipedia.org/wiki/Super_Mario_64",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/e/e9/Super_Mario_64.png/330px-Super_Mario_64.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Pokémon Rouge et Bleu": {
    "url": "https://en.wikipedia.org/wiki/Pok%C3%A9mon_Red%2C_Blue%2C_and_Yellow",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/a/af/Pok%C3%A9mon_Red_and_Blue_cover_art.webp/330px-Pok%C3%A9mon_Red_and_Blue_cover_art.webp?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Crash Bandicoot": {
    "url": "https://en.wikipedia.org/wiki/Crash_Bandicoot_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/44/Crash_Bandicoot_Cover.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Tomb Raider": {
    "url": "https://en.wikipedia.org/wiki/Tomb_Raider_(1996_video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/69/Tomb_Raider_%281996%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Final Fantasy VII": {
    "url": "https://en.wikipedia.org/wiki/Final_Fantasy_VII",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/c2/Final_Fantasy_VII_Box_Art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "GoldenEye 007": {
    "url": "https://en.wikipedia.org/wiki/GoldenEye_007",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/1/13/GoldenEye_007_N64_cover.jpg/330px-GoldenEye_007_N64_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Gran Turismo": {
    "url": "https://en.wikipedia.org/wiki/Gran_Turismo_(1997_video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/c8/Gran_Turismo_-_Cover_-_JP.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Diddy Kong Racing": {
    "url": "https://en.wikipedia.org/wiki/Diddy_Kong_Racing",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/7/72/Diddy_Kong_Racing_Cover_Art.png/330px-Diddy_Kong_Racing_Cover_Art.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "The Legend of Zelda: Ocarina of Time": {
    "url": "https://en.wikipedia.org/wiki/The_Legend_of_Zelda%3A_Ocarina_of_Time",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/5/57/The_Legend_of_Zelda_Ocarina_of_Time.jpg/330px-The_Legend_of_Zelda_Ocarina_of_Time.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Metal Gear Solid": {
    "url": "https://en.wikipedia.org/wiki/Metal_Gear_Solid_(video_game)",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/3/33/Metal_Gear_Solid_cover_art.png/330px-Metal_Gear_Solid_cover_art.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Half-Life": {
    "url": "https://en.wikipedia.org/wiki/Half-Life_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/fa/Half-Life_Cover_Art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Grim Fandango": {
    "url": "https://en.wikipedia.org/wiki/Grim_Fandango",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/76/Grim_Fandango_artwork.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Banjo-Kazooie": {
    "url": "https://en.wikipedia.org/wiki/Banjo-Kazooie",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Banjo_Kazooie_logo.png/330px-Banjo_Kazooie_logo.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Spyro the Dragon": {
    "url": "https://en.wikipedia.org/wiki/Spyro_the_Dragon",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/53/Spyro_the_Dragon.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Silent Hill": {
    "url": "https://en.wikipedia.org/wiki/Silent_Hill_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/96/Silent_Hill_video_game_cover.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Super Smash Bros. Melee": {
    "url": "https://en.wikipedia.org/wiki/Super_Smash_Bros._Melee",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/75/Super_Smash_Bros_Melee_box_art.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Tony Hawk's Pro Skater 2": {
    "url": "https://en.wikipedia.org/wiki/Tony_Hawk's_Pro_Skater_2",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/41/Tony_Hawk%27s_Pro_Skater_2_cover.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Counter-Strike": {
    "url": "https://en.wikipedia.org/wiki/Counter-Strike_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/67/Counter-Strike_Box.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Les Sims": {
    "url": "https://en.wikipedia.org/wiki/The_Sims_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/22/The_Sims_Coverart.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Deus Ex": {
    "url": "https://en.wikipedia.org/wiki/Deus_Ex_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/ba/Deus_Ex_%28game_box_art%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Shenmue": {
    "url": "https://en.wikipedia.org/wiki/Shenmue_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/e/e2/ShenmueDCbox.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Jet Set Radio": {
    "url": "https://en.wikipedia.org/wiki/Jet_Set_Radio",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/7b/Jetsetradiopalboxart.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Grand Theft Auto III": {
    "url": "https://en.wikipedia.org/wiki/Grand_Theft_Auto_III",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/be/GTA3boxcover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Grand Theft Auto: Vice City": {
    "url": "https://en.wikipedia.org/wiki/Grand_Theft_Auto%3A_Vice_City",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/ce/Vice-city-cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Grand Theft Auto: San Andreas": {
    "url": "https://en.wikipedia.org/wiki/Grand_Theft_Auto%3A_San_Andreas",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/c4/GTASABOX.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Halo: Combat Evolved": {
    "url": "https://en.wikipedia.org/wiki/Halo%3A_Combat_Evolved",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/80/Halo_-_Combat_Evolved_%28XBox_version_-_box_art%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Ico": {
    "url": "https://en.wikipedia.org/wiki/Ico",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/40/Ico_cover_-_EU%2BJP.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Shadow of the Colossus": {
    "url": "https://en.wikipedia.org/wiki/Shadow_of_the_Colossus",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/f8/Shadow_of_the_Colossus_%282005%29_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Metroid Prime": {
    "url": "https://en.wikipedia.org/wiki/Metroid_Prime",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/ba/MetroidPrimebox.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "The Legend of Zelda: The Wind Waker": {
    "url": "https://en.wikipedia.org/wiki/The_Legend_of_Zelda%3A_The_Wind_Waker",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/79/The_Legend_of_Zelda_The_Wind_Waker.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Kingdom Hearts": {
    "url": "https://en.wikipedia.org/wiki/Kingdom_Hearts_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/85/Kingdom_Hearts.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Beyond Good & Evil": {
    "url": "https://en.wikipedia.org/wiki/Beyond_Good_%26_Evil_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/ce/BGE-cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Prince of Persia : Les Sables du temps": {
    "url": "https://en.wikipedia.org/wiki/Prince_of_Persia%3A_The_Sands_of_Time",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/86/Sands_of_time_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Splinter Cell": {
    "url": "https://en.wikipedia.org/wiki/Tom_Clancy's_Splinter_Cell_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/dd/Tharealsplintercell.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Half-Life 2": {
    "url": "https://en.wikipedia.org/wiki/Half-Life_2",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/25/Half-Life_2_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "World of Warcraft": {
    "url": "https://en.wikipedia.org/wiki/World_of_Warcraft",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/65/World_of_Warcraft.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Pro Evolution Soccer 5": {
    "url": "https://en.wikipedia.org/wiki/Pro_Evolution_Soccer_5",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/11/Pro_Evolution_Soccer_5_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Burnout 3: Takedown": {
    "url": "https://en.wikipedia.org/wiki/Burnout_3%3A_Takedown",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/93/Burnout_3_-_Takedown_Coverart.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Need for Speed: Most Wanted": {
    "url": "https://fr.wikipedia.org/wiki/Need_for_Speed%3A_Most_Wanted_(jeu_vid%C3%A9o%2C_2005)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/8e/Need_for_Speed_Most_Wanted_Box_Art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Resident Evil 4": {
    "url": "https://en.wikipedia.org/wiki/Resident_Evil_4",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/d9/Resi4-gc-cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Guitar Hero": {
    "url": "https://en.wikipedia.org/wiki/Guitar_Hero_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/2d/Guitarhero-cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Okami": {
    "url": "https://en.wikipedia.org/wiki/%C5%8Ckami",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/be/OkamiNTSCcoverFinal.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Wii Sports": {
    "url": "https://en.wikipedia.org/wiki/Wii_Sports",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/54/Wii_Sports_Sleeve_Cover_Art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "The Elder Scrolls IV: Oblivion": {
    "url": "https://en.wikipedia.org/wiki/The_Elder_Scrolls_IV%3A_Oblivion",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/4b/The_Elder_Scrolls_IV_Oblivion_cover.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Gears of War": {
    "url": "https://en.wikipedia.org/wiki/Gears_of_War_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/82/Gears_of_war_cover_art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "BioShock": {
    "url": "https://en.wikipedia.org/wiki/BioShock",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/6d/BioShock_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Portal": {
    "url": "https://en.wikipedia.org/wiki/Portal_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/9f/Portal_standalonebox.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Call of Duty 4: Modern Warfare": {
    "url": "https://en.wikipedia.org/wiki/Call_of_Duty_4%3A_Modern_Warfare",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/5f/Call_of_Duty_4_Modern_Warfare.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Super Mario Galaxy": {
    "url": "https://en.wikipedia.org/wiki/Super_Mario_Galaxy",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/76/SuperMarioGalaxy.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Assassin's Creed": {
    "url": "https://en.wikipedia.org/wiki/Assassin's_Creed_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/52/Assassin%27s_Creed.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Mass Effect": {
    "url": "https://en.wikipedia.org/wiki/Mass_Effect_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/e/e8/MassEffect.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Uncharted 2: Among Thieves": {
    "url": "https://en.wikipedia.org/wiki/Uncharted_2%3A_Among_Thieves",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/7b/Uncharted_2_box_artwork.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Fallout 3": {
    "url": "https://en.wikipedia.org/wiki/Fallout_3",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/83/Fallout_3_cover_art.PNG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Braid": {
    "url": "https://en.wikipedia.org/wiki/Braid_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/6a/Braidlogo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Left 4 Dead": {
    "url": "https://fr.wikipedia.org/wiki/Left_4_Dead",
    "photo": "https://thumb.wikimedia.org/wikipedia/fr/thumb/6/6d/Left_4_Dead_Logo.png/330px-Left_4_Dead_Logo.png?utm_source=fr.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Batman: Arkham Asylum": {
    "url": "https://en.wikipedia.org/wiki/Batman%3A_Arkham_Asylum",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/42/Batman_Arkham_Asylum_Videogame_Cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Demon's Souls": {
    "url": "https://en.wikipedia.org/wiki/Demon's_Souls",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/91/Demon%27s_Souls_Cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Minecraft": {
    "url": "https://en.wikipedia.org/wiki/Minecraft",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Minecraft_-_Block_breaking_%28Full_frame%29.png/330px-Minecraft_-_Block_breaking_%28Full_frame%29.png?utm_source=fr.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Red Dead Redemption": {
    "url": "https://en.wikipedia.org/wiki/Red_Dead_Redemption",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/a7/Red_Dead_Redemption.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Limbo": {
    "url": "https://en.wikipedia.org/wiki/Limbo_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/cc/Limbo_Box_Art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Heavy Rain": {
    "url": "https://en.wikipedia.org/wiki/Heavy_Rain",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/c1/Heavy_Rain_Cover_Art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "League of Legends": {
    "url": "https://en.wikipedia.org/wiki/League_of_Legends",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/League_of_Legends_2019_vector.svg/330px-League_of_Legends_2019_vector.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Starcraft II": {
    "url": "https://en.wikipedia.org/wiki/StarCraft_II%3A_Wings_of_Liberty",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/20/StarCraft_II_-_Box_Art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "The Elder Scrolls V: Skyrim": {
    "url": "https://en.wikipedia.org/wiki/The_Elder_Scrolls_V%3A_Skyrim",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/15/The_Elder_Scrolls_V_Skyrim_cover.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Dark Souls": {
    "url": "https://en.wikipedia.org/wiki/Dark_Souls_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/8d/Dark_Souls_Cover_Art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Portal 2": {
    "url": "https://en.wikipedia.org/wiki/Portal_2",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/f9/Portal2cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "The Walking Dead": {
    "url": "https://en.wikipedia.org/wiki/The_Walking_Dead_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/3/31/The_Walking_Dead%2C_Season_One_cover.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "FTL: Faster Than Light": {
    "url": "https://en.wikipedia.org/wiki/FTL%3A_Faster_Than_Light",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/FTL_Faster_Than_Light_Logo.svg/330px-FTL_Faster_Than_Light_Logo.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Dishonored": {
    "url": "https://en.wikipedia.org/wiki/Dishonored",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/65/Dishonored_box_art_Bethesda.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Far Cry 3": {
    "url": "https://en.wikipedia.org/wiki/Far_Cry_3",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/c6/Far_Cry_3_PAL_box_art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "The Last of Us": {
    "url": "https://en.wikipedia.org/wiki/The_Last_of_Us",
    "photo": null
  },
  "Grand Theft Auto V": {
    "url": "https://en.wikipedia.org/wiki/Grand_Theft_Auto_V",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/a5/Grand_Theft_Auto_V.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "BioShock Infinite": {
    "url": "https://en.wikipedia.org/wiki/BioShock_Infinite",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/a3/Official_cover_art_for_Bioshock_Infinite.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Papers, Please": {
    "url": "https://en.wikipedia.org/wiki/Papers%2C_Please",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Papers_Please_-_Title_Logo.png/330px-Papers_Please_-_Title_Logo.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Rocket League": {
    "url": "https://en.wikipedia.org/wiki/Rocket_League",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Rocket_League_coverart.jpg/330px-Rocket_League_coverart.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "The Witcher 3: Wild Hunt": {
    "url": "https://en.wikipedia.org/wiki/The_Witcher_3%3A_Wild_Hunt",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/The_Witcher_3_-_Standard_Edition_Unboxing_%28Official_Trailer%29_cover.jpg/330px-The_Witcher_3_-_Standard_Edition_Unboxing_%28Official_Trailer%29_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Bloodborne": {
    "url": "https://en.wikipedia.org/wiki/Bloodborne",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/68/Bloodborne_Cover_Wallpaper.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Undertale": {
    "url": "https://en.wikipedia.org/wiki/Undertale",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Undertale_Soundtrack_2015.jpg/330px-Undertale_Soundtrack_2015.jpg?utm_source=fr.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Life Is Strange": {
    "url": "https://en.wikipedia.org/wiki/Life_Is_Strange_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/0d/Life_Is_Strange_cover_art.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Splatoon": {
    "url": "https://en.wikipedia.org/wiki/Splatoon_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/bb/Splatoon.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Super Mario Maker": {
    "url": "https://en.wikipedia.org/wiki/Super_Mario_Maker",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/da/Super_Mario_Maker_Artwork.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Overwatch": {
    "url": "https://fr.wikipedia.org/wiki/Overwatch",
    "photo": "https://thumb.wikimedia.org/wikipedia/fr/thumb/d/d9/Overwatch_Logo.png/330px-Overwatch_Logo.png?utm_source=fr.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Inside": {
    "url": "https://en.wikipedia.org/wiki/Inside_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/50/INSIDE_Xbox_One_cover_art.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Uncharted 4: A Thief's End": {
    "url": "https://en.wikipedia.org/wiki/Uncharted_4%3A_A_Thief's_End",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/1a/Uncharted_4_box_artwork.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Stardew Valley": {
    "url": "https://en.wikipedia.org/wiki/Stardew_Valley",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/fd/Logo_of_Stardew_Valley.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "The Legend of Zelda: Breath of the Wild": {
    "url": "https://en.wikipedia.org/wiki/The_Legend_of_Zelda%3A_Breath_of_the_Wild",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/c6/The_Legend_of_Zelda_Breath_of_the_Wild.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Super Mario Odyssey": {
    "url": "https://en.wikipedia.org/wiki/Super_Mario_Odyssey",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/8d/Super_Mario_Odyssey.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Horizon Zero Dawn": {
    "url": "https://en.wikipedia.org/wiki/Horizon_Zero_Dawn",
    "photo": "https://upload.wikimedia.org/wikipedia/en/3/3e/Horizon_Zero_Dawn_cover_art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Persona 5": {
    "url": "https://en.wikipedia.org/wiki/Persona_5",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/b0/Persona_5_cover_art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Cuphead": {
    "url": "https://en.wikipedia.org/wiki/Cuphead",
    "photo": "https://upload.wikimedia.org/wikipedia/en/e/eb/Cuphead_%28artwork%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Hollow Knight": {
    "url": "https://en.wikipedia.org/wiki/Hollow_Knight",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/de/Hollow_Knight_2026_cover_art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Fortnite": {
    "url": "https://en.wikipedia.org/wiki/Fortnite",
    "photo": null
  },
  "PlayerUnknown's Battlegrounds": {
    "url": "https://en.wikipedia.org/wiki/PUBG%3A_Battlegrounds",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/9f/Pubgbattlegrounds.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Celeste": {
    "url": "https://en.wikipedia.org/wiki/Celeste_(video_game)",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Celeste_box_art_full.png/330px-Celeste_box_art_full.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "God of War (2018)": {
    "url": "https://fr.wikipedia.org/wiki/God_of_War_(jeu_vid%C3%A9o%2C_2018)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/a7/God_of_War_4_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Red Dead Redemption 2": {
    "url": "https://en.wikipedia.org/wiki/Red_Dead_Redemption_2",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/44/Red_Dead_Redemption_II.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Super Smash Bros. Ultimate": {
    "url": "https://en.wikipedia.org/wiki/Super_Smash_Bros._Ultimate",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/50/Super_Smash_Bros._Ultimate.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Among Us": {
    "url": "https://en.wikipedia.org/wiki/Among_Us",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/9a/Among_Us_cover_art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Sekiro: Shadows Die Twice": {
    "url": "https://en.wikipedia.org/wiki/Sekiro%3A_Shadows_Die_Twice",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/6e/Sekiro_art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Animal Crossing: New Horizons": {
    "url": "https://en.wikipedia.org/wiki/Animal_Crossing%3A_New_Horizons",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/1f/Animal_Crossing_New_Horizons.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Hades": {
    "url": "https://en.wikipedia.org/wiki/Hades_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/cc/Hades_cover_art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "The Last of Us Part II": {
    "url": "https://en.wikipedia.org/wiki/The_Last_of_Us_Part_II",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/4f/TLOU_P2_Box_Art_2.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Ghost of Tsushima": {
    "url": "https://en.wikipedia.org/wiki/Ghost_of_Tsushima",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/b6/Ghost_of_Tsushima.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Half-Life: Alyx": {
    "url": "https://en.wikipedia.org/wiki/Half-Life%3A_Alyx",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/49/Half-Life_Alyx_Cover_Art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Cyberpunk 2077": {
    "url": "https://en.wikipedia.org/wiki/Cyberpunk_2077",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/9f/Cyberpunk_2077_box_art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "It Takes Two": {
    "url": "https://en.wikipedia.org/wiki/It_Takes_Two_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/aa/It_Takes_Two_cover_art.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Valheim": {
    "url": "https://en.wikipedia.org/wiki/Valheim",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/7/77/Valheim_2021_logo.jpg/330px-Valheim_2021_logo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Elden Ring": {
    "url": "https://en.wikipedia.org/wiki/Elden_Ring",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/b9/Elden_Ring_Box_art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Stray": {
    "url": "https://en.wikipedia.org/wiki/Stray_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/f1/Stray_cover_art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Vampire Survivors": {
    "url": "https://en.wikipedia.org/wiki/Vampire_Survivors",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/e/e6/Vampire_Survivors_key_art.jpg/330px-Vampire_Survivors_key_art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "The Legend of Zelda: Tears of the Kingdom": {
    "url": "https://en.wikipedia.org/wiki/The_Legend_of_Zelda%3A_Tears_of_the_Kingdom",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/fb/The_Legend_of_Zelda_Tears_of_the_Kingdom_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Baldur's Gate 3": {
    "url": "https://en.wikipedia.org/wiki/Baldur's_Gate_3",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/12/Baldur%27s_Gate_3_cover_art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Super Mario Bros. Wonder": {
    "url": "https://en.wikipedia.org/wiki/Super_Mario_Bros._Wonder",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/a3/Mariowonder.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Balatro": {
    "url": "https://en.wikipedia.org/wiki/Balatro",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/8/89/Balatro_cover.jpg/330px-Balatro_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Astro Bot": {
    "url": "https://en.wikipedia.org/wiki/Astro_Bot",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/a9/Astro_Bot_cover_art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Clair Obscur: Expedition 33": {
    "url": "https://en.wikipedia.org/wiki/Clair_Obscur%3A_Expedition_33",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/5a/Clair_Obscur%2C_Expedition_33_Cover_1.webp?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Mario Kart 8": {
    "url": "https://en.wikipedia.org/wiki/Mario_Kart_8",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/b5/MarioKart8Boxart.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Mario Kart 64": {
    "url": "https://en.wikipedia.org/wiki/Mario_Kart_64",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/a/a1/Mario_Kart_64.jpg/330px-Mario_Kart_64.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Mario Party": {
    "url": "https://en.wikipedia.org/wiki/Mario_Party_(video_game)",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/c/cd/Marioparty1.jpg/330px-Marioparty1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Tekken 3": {
    "url": "https://en.wikipedia.org/wiki/Tekken_3",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/7d/Tekken_3_flyer.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Soulcalibur": {
    "url": "https://en.wikipedia.org/wiki/Soulcalibur_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/45/Soulcalibur_flyer.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Street Fighter V": {
    "url": "https://en.wikipedia.org/wiki/Street_Fighter_V",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/80/Street_Fighter_V_box_artwork.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "The King of Fighters '98": {
    "url": "https://en.wikipedia.org/wiki/The_King_of_Fighters_'98",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/18/The_King_of_Fighters_%2798_arcade_flyer.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Metal Slug": {
    "url": "https://en.wikipedia.org/wiki/Metal_Slug",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/ab/MetalSlugLogo.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Out Run": {
    "url": "https://en.wikipedia.org/wiki/Out_Run",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/04/Out_Run_Coverart.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Ridge Racer": {
    "url": "https://en.wikipedia.org/wiki/Ridge_Racer",
    "photo": null
  },
  "Wipeout": {
    "url": "https://en.wikipedia.org/wiki/Wipeout_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/c3/WipEoutCover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Crash Team Racing": {
    "url": "https://en.wikipedia.org/wiki/Crash_Team_Racing",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/4f/CrashTeamRacingNACover.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Colin McRae Rally 2.0": {
    "url": "https://en.wikipedia.org/wiki/Colin_McRae_Rally_2.0",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/9e/Colin_McRae_Rally_2_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Forza Horizon 4": {
    "url": "https://en.wikipedia.org/wiki/Forza_Horizon_4",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/87/Forza_Horizon_4_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "FIFA 98": {
    "url": "https://en.wikipedia.org/wiki/FIFA%3A_Road_to_World_Cup_98",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/9a/FIFA_98_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "International Superstar Soccer Pro 98": {
    "url": "https://en.wikipedia.org/wiki/International_Superstar_Soccer_Pro_98",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/79/PlayStation_Cover_of_International_Superstar_Soccer_Pro_98_%28NTSC_USA_version%29.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "NBA Jam": {
    "url": "https://en.wikipedia.org/wiki/NBA_Jam_(1993_video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/a0/Nbajam.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "NBA 2K11": {
    "url": "https://en.wikipedia.org/wiki/NBA_2K11",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/91/NBA_2K11_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Football Manager 2010": {
    "url": "https://en.wikipedia.org/wiki/Football_Manager_2010",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/24/FM2010cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Tony Hawk's Pro Skater": {
    "url": "https://fr.wikipedia.org/wiki/Tony_Hawk's_Skateboarding",
    "photo": "https://thumb.wikimedia.org/wikipedia/fr/thumb/c/c2/Tony_Hawk%27s_Skateboarding_Logo.png/330px-Tony_Hawk%27s_Skateboarding_Logo.png?utm_source=fr.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "SSX Tricky": {
    "url": "https://en.wikipedia.org/wiki/SSX_Tricky",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/6a/SSX_Tricky.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Dance Dance Revolution": {
    "url": "https://en.wikipedia.org/wiki/Dance_Dance_Revolution_(1998_video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/b4/DDR_1stMIX_flyer.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Rock Band": {
    "url": "https://en.wikipedia.org/wiki/Rock_Band_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/e/e0/Rock_band_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Just Dance": {
    "url": "https://en.wikipedia.org/wiki/Just_Dance_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/50/Just_Dance_%28Wii%29_boxart.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "PaRappa the Rapper": {
    "url": "https://en.wikipedia.org/wiki/PaRappa_the_Rapper",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/74/JPPaRappacover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Rayman Contre les Lapins Crétins": {
    "url": "https://en.wikipedia.org/wiki/Rayman_Raving_Rabbids",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/ac/Rrr-wii-cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Heroes of Might and Magic III": {
    "url": "https://en.wikipedia.org/wiki/Heroes_of_Might_and_Magic_III",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/9b/Homm3boxart.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "XCOM: Enemy Unknown": {
    "url": "https://en.wikipedia.org/wiki/XCOM%3A_Enemy_Unknown",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/fd/XCOM_Enemy_Unknown_Game_Cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Civilization VI": {
    "url": "https://en.wikipedia.org/wiki/Civilization_VI",
    "photo": "https://upload.wikimedia.org/wikipedia/en/3/3b/Civilization_VI_cover_art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "RollerCoaster Tycoon": {
    "url": "https://en.wikipedia.org/wiki/RollerCoaster_Tycoon_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/1d/Rct-box.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Theme Hospital": {
    "url": "https://en.wikipedia.org/wiki/Theme_Hospital",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/26/Theme_Hospital.front_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Dungeon Keeper": {
    "url": "https://en.wikipedia.org/wiki/Dungeon_Keeper",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/4b/Dungkeep.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Black & White": {
    "url": "https://en.wikipedia.org/wiki/Black_%26_White_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/7b/Black_%26_White_Coverart.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Fable": {
    "url": "https://en.wikipedia.org/wiki/Fable_(2004_video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/5b/Fablebox.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Chrono Trigger": {
    "url": "https://en.wikipedia.org/wiki/Chrono_Trigger",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/a/a7/Chrono_Trigger.jpg/330px-Chrono_Trigger.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Final Fantasy X": {
    "url": "https://en.wikipedia.org/wiki/Final_Fantasy_X",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/a7/Ffxboxart.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Secret of Mana": {
    "url": "https://en.wikipedia.org/wiki/Secret_of_Mana",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/b/b7/Secret_of_Mana_Box.jpg/330px-Secret_of_Mana_Box.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "EarthBound": {
    "url": "https://en.wikipedia.org/wiki/EarthBound",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/1/1f/EarthBound_Box.jpg/330px-EarthBound_Box.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Pokémon Or et Argent": {
    "url": "https://en.wikipedia.org/wiki/Pok%C3%A9mon_Gold_and_Silver",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/4/4c/Pok%C3%A9mon_box_art_-_Gold_Version.png/330px-Pok%C3%A9mon_box_art_-_Gold_Version.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Baldur's Gate II": {
    "url": "https://en.wikipedia.org/wiki/Baldur's_Gate_II%3A_Shadows_of_Amn",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/17/Baldur%27s_Gate_II_-_Shadows_of_Amn_Coverart.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Star Wars: Knights of the Old Republic": {
    "url": "https://en.wikipedia.org/wiki/Star_Wars%3A_Knights_of_the_Old_Republic",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/9/94/Star_Wars_Knights_of_the_Old_Republic_logo.png/330px-Star_Wars_Knights_of_the_Old_Republic_logo.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Dragon Ball Z: Budokai Tenkaichi 3": {
    "url": "https://en.wikipedia.org/wiki/Dragon_Ball_Z%3A_Budokai_Tenkaichi",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/c/c5/Dragon_Ball_Z_Budokai_Tenkaichi.png/330px-Dragon_Ball_Z_Budokai_Tenkaichi.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Kirby's Dream Land": {
    "url": "https://en.wikipedia.org/wiki/Kirby's_Dream_Land",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/6a/Kirbys-dream-land-gameboy-boxart.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Donkey Kong Country": {
    "url": "https://en.wikipedia.org/wiki/Donkey_Kong_Country",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/1a/Donkey_Kong_Country_SNES_cover.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Yoshi's Island": {
    "url": "https://en.wikipedia.org/wiki/Yoshi's_Island",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/9/9a/Yoshi%27s_Island_%28Super_Mario_World_2%29_box_art.jpg/330px-Yoshi%27s_Island_%28Super_Mario_World_2%29_box_art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Castlevania: Symphony of the Night": {
    "url": "https://en.wikipedia.org/wiki/Castlevania%3A_Symphony_of_the_Night",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/cf/Castlevania_SOTN_PAL.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Ratchet & Clank": {
    "url": "https://en.wikipedia.org/wiki/Ratchet_%26_Clank_(2002_video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/b6/RaCbox.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Jak and Daxter": {
    "url": "https://en.wikipedia.org/wiki/Jak_and_Daxter%3A_The_Precursor_Legacy",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/b6/Jak_and_Daxter_-_The_Precursor_Legacy_Coverart.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Sly Cooper": {
    "url": "https://en.wikipedia.org/wiki/Sly_Cooper_and_the_Thievius_Raccoonus",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/8e/SlyCooper2002cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Hitman: Blood Money": {
    "url": "https://en.wikipedia.org/wiki/Hitman%3A_Blood_Money",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/ba/Hitman_4_artwork.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Metal Gear Solid 3: Snake Eater": {
    "url": "https://en.wikipedia.org/wiki/Metal_Gear_Solid_3%3A_Snake_Eater",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/b3/Mgs3box.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Death Stranding": {
    "url": "https://en.wikipedia.org/wiki/Death_Stranding",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/22/Death_Stranding.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Silent Hill 2": {
    "url": "https://en.wikipedia.org/wiki/Silent_Hill_2",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/95/Silent_Hill_2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Amnesia: The Dark Descent": {
    "url": "https://en.wikipedia.org/wiki/Amnesia%3A_The_Dark_Descent",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/62/Amnesia-The-Dark-Descent-Cover-Art.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Outlast": {
    "url": "https://en.wikipedia.org/wiki/Outlast",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/aa/Outlast_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Five Nights at Freddy's": {
    "url": "https://en.wikipedia.org/wiki/Five_Nights_at_Freddy's_(video_game)",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/1/12/FNAF1logo.jpg/330px-FNAF1logo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Resident Evil 2 (2019)": {
    "url": "https://en.wikipedia.org/wiki/Resident_Evil_2_(2019_video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/fd/Resident_Evil_2_Remake.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Angry Birds": {
    "url": "https://en.wikipedia.org/wiki/Angry_Birds_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/2d/Angry_Birds_promo_art.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Candy Crush Saga": {
    "url": "https://en.wikipedia.org/wiki/Candy_Crush_Saga",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/bc/Candy_Crush_logo.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Clash of Clans": {
    "url": "https://fr.wikipedia.org/wiki/Clash_of_Clans",
    "photo": "https://thumb.wikimedia.org/wikipedia/fr/thumb/5/59/Clash_of_Clans_Logo.png/330px-Clash_of_Clans_Logo.png?utm_source=fr.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Lemmings 2": {
    "url": "https://en.wikipedia.org/wiki/Lemmings_2%3A_The_Tribes",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/be/Lemmings_2_box_art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Worms": {
    "url": "https://en.wikipedia.org/wiki/Worms_(1995_video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/fd/Worms_cover_art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Bomberman": {
    "url": "https://en.wikipedia.org/wiki/Bomberman_(1983_video_game)",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/c/c7/Bakudan_Otoko_FM-7_box_art.jpg/330px-Bakudan_Otoko_FM-7_box_art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Pikmin": {
    "url": "https://en.wikipedia.org/wiki/Pikmin_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/13/Pikmin_cover_art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Luigi's Mansion": {
    "url": "https://en.wikipedia.org/wiki/Luigi's_Mansion",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/5e/Lmbox.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Star Fox 64": {
    "url": "https://en.wikipedia.org/wiki/Star_Fox_64",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/6/63/StarFox64_N64_Game_Box.jpg/330px-StarFox64_N64_Game_Box.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "R-Type": {
    "url": "https://en.wikipedia.org/wiki/R-Type",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/80/R-Type_arcade_flyer.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Ikaruga": {
    "url": "https://en.wikipedia.org/wiki/Ikaruga",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/1a/Ikaruga_arcade_flyer.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Asteroids": {
    "url": "https://en.wikipedia.org/wiki/Asteroids_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/81/Asteroids-arcadegame.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Galaga": {
    "url": "https://en.wikipedia.org/wiki/Galaga",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/4d/Galaga_flyer.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Frogger": {
    "url": "https://en.wikipedia.org/wiki/Frogger",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Sega_-_Gremlin_-_Frogger_-_December_1st_1981_Play_Meter_advert.jpg/330px-Sega_-_Gremlin_-_Frogger_-_December_1st_1981_Play_Meter_advert.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Golden Axe": {
    "url": "https://en.wikipedia.org/wiki/Golden_Axe_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/ab/Golden_Axe_Promo_Flyer.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Streets of Rage 2": {
    "url": "https://en.wikipedia.org/wiki/Streets_of_Rage_2",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/26/Streets_of_Rage_2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Teenage Mutant Ninja Turtles: Turtles in Time": {
    "url": "https://en.wikipedia.org/wiki/Teenage_Mutant_Ninja_Turtles%3A_Turtles_in_Time",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/6d/Teenage_Mutant_Ninja_Turtles-_Turtles_in_Time_%28flyer%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Double Dragon": {
    "url": "https://en.wikipedia.org/wiki/Double_Dragon_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/e/e6/Ddragon_chirashi.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Spelunky": {
    "url": "https://fr.wikipedia.org/wiki/Spelunky",
    "photo": null
  },
  "Terraria": {
    "url": "https://en.wikipedia.org/wiki/Terraria",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/1a/Terraria_Steam_artwork.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Garry's Mod": {
    "url": "https://en.wikipedia.org/wiki/Garry's_Mod",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Garry%27s_Mod_logo.svg/330px-Garry%27s_Mod_logo.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Fall Guys": {
    "url": "https://en.wikipedia.org/wiki/Fall_Guys",
    "photo": null
  },
  "Overcooked": {
    "url": "https://en.wikipedia.org/wiki/Overcooked",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/69/Overcooked_cover_art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "WarioWare": {
    "url": "https://en.wikipedia.org/wiki/WarioWare%2C_Inc.%3A_Mega_Microgames!",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/84/Warioware1box.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Brain Training": {
    "url": "https://en.wikipedia.org/wiki/Brain_Age%3A_Train_Your_Brain_in_Minutes_a_Day!",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/e/ef/NDS_BrainTrainingForAdults.jpg/330px-NDS_BrainTrainingForAdults.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Professeur Layton et l'Étrange Village": {
    "url": "https://en.wikipedia.org/wiki/Professor_Layton_and_the_Curious_Village",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/1/1b/Professor_Layton_and_the_Curious_Village_NA_Boxart.JPG/330px-Professor_Layton_and_the_Curious_Village_NA_Boxart.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Phoenix Wright: Ace Attorney": {
    "url": "https://en.wikipedia.org/wiki/Phoenix_Wright%3A_Ace_Attorney",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/7/73/Phoenix_Wright_-_Ace_Attorney_Coverart.png/330px-Phoenix_Wright_-_Ace_Attorney_Coverart.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Nintendogs": {
    "url": "https://en.wikipedia.org/wiki/Nintendogs",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/8/82/Dalmatianfriends.jpg/330px-Dalmatianfriends.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Sid Meier's Pirates!": {
    "url": "https://en.wikipedia.org/wiki/Sid_Meier's_Pirates!",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/46/Sid_Meier%27s_Pirates%21_%281987%29_Coverart.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Heart of Darkness": {
    "url": "https://en.wikipedia.org/wiki/Heart_of_Darkness_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/e/ee/Heart_of_Darkness_Coverart.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "L'Amerzone": {
    "url": "https://en.wikipedia.org/wiki/Amerzone",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/8e/Amerzone_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Syberia": {
    "url": "https://en.wikipedia.org/wiki/Syberia",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Syberia-logo.svg/330px-Syberia-logo.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Little Big Adventure": {
    "url": "https://en.wikipedia.org/wiki/Little_Big_Adventure",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/83/Little_Big_Adventure.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Les Voyageurs du temps": {
    "url": "https://en.wikipedia.org/wiki/Future_Wars",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/c7/Future_Wars_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Detroit: Become Human": {
    "url": "https://en.wikipedia.org/wiki/Detroit%3A_Become_Human",
    "photo": "https://upload.wikimedia.org/wikipedia/en/e/ee/Detroit_Become_Human.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "A Plague Tale: Innocence": {
    "url": "https://en.wikipedia.org/wiki/A_Plague_Tale%3A_Innocence",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/1d/A_Plague_Tale_cover_art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Dead Cells": {
    "url": "https://en.wikipedia.org/wiki/Dead_Cells",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/1f/Dead_cells_cover_art.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Rayman Origins": {
    "url": "https://en.wikipedia.org/wiki/Rayman_Origins",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/7f/Rayman_Origins_Box_Art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Assassin's Creed II": {
    "url": "https://en.wikipedia.org/wiki/Assassin's_Creed_II",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/77/Assassins_Creed_2_Box_Art.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Mirror's Edge": {
    "url": "https://en.wikipedia.org/wiki/Mirror's_Edge",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/97/Mirror%27s_Edge.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Battlefield 1942": {
    "url": "https://en.wikipedia.org/wiki/Battlefield_1942",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/27/Battlefield_1942_Box_Art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Unreal Tournament": {
    "url": "https://en.wikipedia.org/wiki/Unreal_Tournament",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/f4/Unrealtournament.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Team Fortress 2": {
    "url": "https://en.wikipedia.org/wiki/Team_Fortress_2",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/5f/Tf2_standalonebox.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Titanfall 2": {
    "url": "https://en.wikipedia.org/wiki/Titanfall_2",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/13/Titanfall_2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Apex Legends": {
    "url": "https://en.wikipedia.org/wiki/Apex_Legends",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/db/Apex_legends_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Valorant": {
    "url": "https://en.wikipedia.org/wiki/Valorant",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Valorant_logo_-_pink_color_version.svg/330px-Valorant_logo_-_pink_color_version.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Dota 2": {
    "url": "https://en.wikipedia.org/wiki/Dota_2",
    "photo": "https://upload.wikimedia.org/wikipedia/en/3/31/Dota_2_Steam_artwork.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Hearthstone": {
    "url": "https://fr.wikipedia.org/wiki/Hearthstone",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Pyrkon_2018_Heartstone_Cosplay.jpg/330px-Pyrkon_2018_Heartstone_Cosplay.jpg?utm_source=fr.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Diablo": {
    "url": "https://en.wikipedia.org/wiki/Diablo_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/3/3a/Diablo_Coverart.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Final Fantasy VI": {
    "url": "https://en.wikipedia.org/wiki/Final_Fantasy_VI",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/0/05/Final_Fantasy_VI.jpg/330px-Final_Fantasy_VI.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Xenoblade Chronicles": {
    "url": "https://en.wikipedia.org/wiki/Xenoblade_Chronicles_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/d9/Xenoblade_box_artwork.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Monster Hunter: World": {
    "url": "https://en.wikipedia.org/wiki/Monster_Hunter%3A_World",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/1b/Monster_Hunter_World_cover_art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Devil May Cry": {
    "url": "https://en.wikipedia.org/wiki/Devil_May_Cry_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/1e/DMC1FrontCover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Bayonetta": {
    "url": "https://en.wikipedia.org/wiki/Bayonetta_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/81/Bayonetta_box_artwork.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Nier: Automata": {
    "url": "https://en.wikipedia.org/wiki/Nier%3A_Automata",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/21/Nier_Automata_cover_art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Yakuza 0": {
    "url": "https://en.wikipedia.org/wiki/Yakuza_0",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/ba/Yakuza0.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Katamari Damacy": {
    "url": "https://en.wikipedia.org/wiki/Katamari_Damacy",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/aa/KatamariDamacybox.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Sonic Adventure": {
    "url": "https://en.wikipedia.org/wiki/Sonic_Adventure",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/60/Sonic_Adventure.PNG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Crazy Taxi": {
    "url": "https://en.wikipedia.org/wiki/Crazy_Taxi_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/75/CrazyTaxi_cover.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Shadow of the Tomb Raider": {
    "url": "https://en.wikipedia.org/wiki/Shadow_of_the_Tomb_Raider",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/11/Shadow_of_the_Tomb_Raider_cover.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Tomb Raider (2013)": {
    "url": "https://en.wikipedia.org/wiki/Tomb_Raider_(2013_video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/f1/TombRaider2013.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Spider-Man": {
    "url": "https://en.wikipedia.org/wiki/Marvel's_Spider-Man_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/e/e1/Spider-Man_PS4_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Mass Effect 2": {
    "url": "https://en.wikipedia.org/wiki/Mass_Effect_2",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/05/MassEffect2_cover.PNG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Dragon Age: Origins": {
    "url": "https://en.wikipedia.org/wiki/Dragon_Age%3A_Origins",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/89/Dragon_Age_Origins_cover.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Disco Elysium": {
    "url": "https://en.wikipedia.org/wiki/Disco_Elysium",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/0d/Disco_Elysium_Poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Outer Wilds": {
    "url": "https://en.wikipedia.org/wiki/Outer_Wilds",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/f6/Outer_Wilds_Steam_artwork.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Return of the Obra Dinn": {
    "url": "https://en.wikipedia.org/wiki/Return_of_the_Obra_Dinn",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/d6/Return_of_the_Obra_Dinn_logo-title.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "The Witness": {
    "url": "https://en.wikipedia.org/wiki/The_Witness_(2016_video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/f4/The_Witness_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Ori and the Blind Forest": {
    "url": "https://en.wikipedia.org/wiki/Ori_and_the_Blind_Forest",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/b2/Ori_and_the_Blind_Forest_Logo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Hotline Miami": {
    "url": "https://en.wikipedia.org/wiki/Hotline_Miami",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/f4/Hotline_Miami_cover.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Super Meat Boy": {
    "url": "https://en.wikipedia.org/wiki/Super_Meat_Boy",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/aa/SuperMeatBoy_cover.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "The Binding of Isaac": {
    "url": "https://en.wikipedia.org/wiki/The_Binding_of_Isaac_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/fa/Binding_of_isaac_header.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Slay the Spire": {
    "url": "https://fr.wikipedia.org/wiki/Slay_the_Spire",
    "photo": "https://thumb.wikimedia.org/wikipedia/fr/thumb/0/0b/Slay_the_Spire_Logo.png/330px-Slay_the_Spire_Logo.png?utm_source=fr.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Factorio": {
    "url": "https://en.wikipedia.org/wiki/Factorio",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/08/Factorio_cover.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Subnautica": {
    "url": "https://en.wikipedia.org/wiki/Subnautica",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/6d/Subnautica_cover_art.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Kerbal Space Program": {
    "url": "https://en.wikipedia.org/wiki/Kerbal_Space_Program",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/e/e7/Kerbal_Space_Program_High_Res_Logo.png/330px-Kerbal_Space_Program_High_Res_Logo.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Microsoft Flight Simulator": {
    "url": "https://en.wikipedia.org/wiki/Microsoft_Flight_Simulator_(2020_video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/84/Microsoft_Flight_Simulator_2020_cover_art.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Euro Truck Simulator 2": {
    "url": "https://en.wikipedia.org/wiki/Euro_Truck_Simulator_2",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/0e/Euro_Truck_Simulator_2_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Cities: Skylines": {
    "url": "https://en.wikipedia.org/wiki/Cities%3A_Skylines",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/58/Cities_Skylines_cover_art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Lethal Company": {
    "url": "https://en.wikipedia.org/wiki/Lethal_Company",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/fb/Lethal_Company_Steam_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Palworld": {
    "url": "https://en.wikipedia.org/wiki/Palworld",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/fb/Palworld_Steam_artwork.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Helldivers 2": {
    "url": "https://en.wikipedia.org/wiki/Helldivers_2",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/96/Helldivers_2_cover_art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Black Myth: Wukong": {
    "url": "https://en.wikipedia.org/wiki/Black_Myth%3A_Wukong",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/a6/Black_Myth_Wukong_cover_art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Metaphor: ReFantazio": {
    "url": "https://en.wikipedia.org/wiki/Metaphor%3A_ReFantazio",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/4d/Metaphor_Refantazio_Cover_Art.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Final Fantasy VII Remake": {
    "url": "https://en.wikipedia.org/wiki/Final_Fantasy_VII_Remake",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/ce/FFVIIRemake.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Street Fighter 6": {
    "url": "https://en.wikipedia.org/wiki/Street_Fighter_6",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/94/Street_Fighter_6_box_art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Tekken 7": {
    "url": "https://fr.wikipedia.org/wiki/Tekken_7",
    "photo": "https://thumb.wikimedia.org/wikipedia/fr/thumb/3/35/Tekken_7_Logo.svg/langfr-330px-Tekken_7_Logo.svg.png?utm_source=fr.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Mortal Kombat": {
    "url": "https://en.wikipedia.org/wiki/Mortal_Kombat_(1992_video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/3/33/Mortal_Kombat_cover.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Alone in the Dark": {
    "url": "https://en.wikipedia.org/wiki/Alone_in_the_Dark_(1992_video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/73/Alone_in_the_Dark_boxart.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Doom": {
    "url": "https://en.wikipedia.org/wiki/Doom_(1993_video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/57/Doom_cover_art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "StarCraft": {
    "url": "https://en.wikipedia.org/wiki/StarCraft_(video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/93/StarCraft_box_art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Resident Evil": {
    "url": "https://en.wikipedia.org/wiki/Resident_Evil_(1996_video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/a6/Resident_Evil_1_cover.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "God of War": {
    "url": "https://en.wikipedia.org/wiki/God_of_War_(2005_video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/b5/God_of_War_%282005%29_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Journey": {
    "url": "https://en.wikipedia.org/wiki/Journey_(2012_video_game)",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/6/64/Journey_Title_Poster.png/330px-Journey_Title_Poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Doom (2016)": {
    "url": "https://en.wikipedia.org/wiki/Doom_(2016_video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/28/Doom_Cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Super Smash Bros.": {
    "url": "https://en.wikipedia.org/wiki/Super_Smash_Bros._(video_game)",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/4/42/Supersmashbox.jpg/330px-Supersmashbox.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Beat Saber": {
    "url": "https://en.wikipedia.org/wiki/Beat_Saber",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/58/Beat_Saber_logo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Dead Space": {
    "url": "https://en.wikipedia.org/wiki/Dead_Space_(2008_video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/57/Dead_Space_Box_Art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Pokémon Go": {
    "url": "https://en.wikipedia.org/wiki/Pok%C3%A9mon_Go",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/0/0f/Pokemon_Go.svg/330px-Pokemon_Go.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "F-Zero": {
    "url": "https://en.wikipedia.org/wiki/F-Zero_(video_game)",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/9/9b/SNES_F-Zero_boxart.jpg/330px-SNES_F-Zero_boxart.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Dragon's Lair": {
    "url": "https://en.wikipedia.org/wiki/Dragon's_Lair_(1983_video_game)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/5c/Dragons_lair.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Roblox": {
    "url": "https://en.wikipedia.org/wiki/Roblox",
    "photo": null
  },
  "Tamagotchi": {
    "url": "https://en.wikipedia.org/wiki/Tamagotchi",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Tamagotchi_0124_ubt.jpeg/330px-Tamagotchi_0124_ubt.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Gris": {
    "url": "https://en.wikipedia.org/wiki/Gris",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/84/GrisCoverImage.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  }
};
