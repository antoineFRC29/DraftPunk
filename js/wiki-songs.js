// Généré par scripts/sync-wiki.mjs depuis Wikipedia / Wikidata (2026-11-28).
// Ne pas modifier à la main : relancer le script.
const WIKI_SONGS = {
  "Johnny B. Goode": {
    "url": "https://en.wikipedia.org/wiki/Johnny_B._Goode",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Johnny_B_Goode_by_Chuck_Berry_US_single_side-A.png/330px-Johnny_B_Goode_by_Chuck_Berry_US_single_side-A.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Jailhouse Rock": {
    "url": "https://en.wikipedia.org/wiki/Jailhouse_Rock_(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/6a/Elvis_Presley_Jailhouse_Rock_Single_Cover.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Hey Jude": {
    "url": "https://en.wikipedia.org/wiki/Hey_Jude",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/d8/Heyjude1.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Let It Be": {
    "url": "https://en.wikipedia.org/wiki/Let_It_Be_(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/51/TheBeatles-LetItBe%282011VinylReissue%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Yesterday": {
    "url": "https://en.wikipedia.org/wiki/Yesterday_(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/e/e5/Beatles-singles-yesterday.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Come Together": {
    "url": "https://en.wikipedia.org/wiki/Come_Together",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/8c/Come_Together-Something_%28single_cover%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "(I Can't Get No) Satisfaction": {
    "url": "https://en.wikipedia.org/wiki/(I_Can't_Get_No)_Satisfaction",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/7f/Satisfaction-us.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Paint It Black": {
    "url": "https://en.wikipedia.org/wiki/Paint_It_Black",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/58/Paint_It_Black_UK_sleeve.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Like a Rolling Stone": {
    "url": "https://en.wikipedia.org/wiki/Like_a_Rolling_Stone",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Like_a_rolling_stone_by_bob_dylan_us_vinyl_side_a.png/330px-Like_a_rolling_stone_by_bob_dylan_us_vinyl_side_a.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Purple Haze": {
    "url": "https://en.wikipedia.org/wiki/Purple_Haze",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/64/PurpleHaze-GermanSingle.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Light My Fire": {
    "url": "https://en.wikipedia.org/wiki/Light_My_Fire",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/76/Light_My_Fire.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "California Dreamin'": {
    "url": "https://en.wikipedia.org/wiki/California_Dreamin'",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/54/%22California_Dreamin%27%22_picture_sleeve.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Stairway to Heaven": {
    "url": "https://en.wikipedia.org/wiki/Stairway_to_Heaven",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Stairway_to_Heaven_by_Led_Zeppelin_US_promotional_single.png/330px-Stairway_to_Heaven_by_Led_Zeppelin_US_promotional_single.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Whole Lotta Love": {
    "url": "https://en.wikipedia.org/wiki/Whole_Lotta_Love",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/66/Wllsingle.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Smoke on the Water": {
    "url": "https://en.wikipedia.org/wiki/Smoke_on_the_Water",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/ae/Smoke_on_the_Water_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Paranoid": {
    "url": "https://en.wikipedia.org/wiki/Paranoid_(Black_Sabbath_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/e/e1/Paranoid-The_Wizard_1970_7.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Bohemian Rhapsody": {
    "url": "https://en.wikipedia.org/wiki/Bohemian_Rhapsody",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/9f/Bohemian_Rhapsody.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "We Will Rock You": {
    "url": "https://en.wikipedia.org/wiki/We_Will_Rock_You",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/18/We_Will_Rock_You_by_Queen_%281977_French_single%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Don't Stop Me Now": {
    "url": "https://en.wikipedia.org/wiki/Don't_Stop_Me_Now",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/97/Queen-dont-stop-me-now-1979-6-s.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Another Brick in the Wall": {
    "url": "https://en.wikipedia.org/wiki/Another_Brick_in_the_Wall",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/cb/PinkFloydAnotherBrickCover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Wish You Were Here": {
    "url": "https://en.wikipedia.org/wiki/Wish_You_Were_Here_(Pink_Floyd_song)",
    "photo": null
  },
  "Born to Run": {
    "url": "https://en.wikipedia.org/wiki/Born_to_Run_(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/fc/Born_to_run_single_art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Heroes": {
    "url": "https://en.wikipedia.org/wiki/%22Heroes%22_(David_Bowie_song)",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Heroes_by_David_Bowie_UK_vinyl_single.jpg/330px-Heroes_by_David_Bowie_UK_vinyl_single.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Space Oddity": {
    "url": "https://en.wikipedia.org/wiki/Space_Oddity",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/79/Bowie_SpaceOdditySingle.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Highway to Hell": {
    "url": "https://en.wikipedia.org/wiki/Highway_to_Hell_(song)",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Highway_to_Hell_by_ACDC_US_single_side-A.png/330px-Highway_to_Hell_by_ACDC_US_single_side-A.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Back in Black": {
    "url": "https://en.wikipedia.org/wiki/Back_in_Black_(song)",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Back_in_black_by_acdc_US_7-inch_single_side-A.png/330px-Back_in_black_by_acdc_US_7-inch_single_side-A.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "London Calling": {
    "url": "https://en.wikipedia.org/wiki/London_Calling_(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/f7/The_Clash_-_London_Calling.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Anarchy in the U.K.": {
    "url": "https://en.wikipedia.org/wiki/Anarchy_in_the_U.K.",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Anarchy_in_the_UK_by_Sex_Pistols_UK_single_side-A.png/330px-Anarchy_in_the_UK_by_Sex_Pistols_UK_single_side-A.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Blitzkrieg Bop": {
    "url": "https://en.wikipedia.org/wiki/Blitzkrieg_Bop",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/0e/Ramones_-_Blitzkrieg_Bop_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Roxanne": {
    "url": "https://en.wikipedia.org/wiki/Roxanne_(The_Police_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/f9/Roxanne_-_The_Police_%28Original_UK_Release%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Every Breath You Take": {
    "url": "https://en.wikipedia.org/wiki/Every_Breath_You_Take",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/8c/The_police_-_every_breath_you_take.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Sultans of Swing": {
    "url": "https://en.wikipedia.org/wiki/Sultans_of_Swing",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/0f/Dire_Straits_-_Sultans_Of_Swing_picture_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Livin' on a Prayer": {
    "url": "https://en.wikipedia.org/wiki/Livin'_on_a_Prayer",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/c6/LivinOnAPrayer%28hq%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Sweet Child o' Mine": {
    "url": "https://en.wikipedia.org/wiki/Sweet_Child_o'_Mine",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/15/Guns_N%27_Roses_-_Sweet_Child_o%27_Mine.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "With or Without You": {
    "url": "https://en.wikipedia.org/wiki/With_or_Without_You",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/c1/With_or_Without_You_vinyl_single.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Sunday Bloody Sunday": {
    "url": "https://en.wikipedia.org/wiki/Sunday_Bloody_Sunday",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/9a/U2_Sunday_Bloody_Sunday.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Enter Sandman": {
    "url": "https://en.wikipedia.org/wiki/Enter_Sandman",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/c8/Metallica_-_Enter_Sandman_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Nothing Else Matters": {
    "url": "https://en.wikipedia.org/wiki/Nothing_Else_Matters",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/f5/Metallica_-_Nothing_Else_Matters_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Smells Like Teen Spirit": {
    "url": "https://en.wikipedia.org/wiki/Smells_Like_Teen_Spirit",
    "photo": "https://upload.wikimedia.org/wikipedia/en/3/3c/Smells_Like_Teen_Spirit.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Come as You Are": {
    "url": "https://en.wikipedia.org/wiki/Come_as_You_Are_(Nirvana_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/06/ComeAsYouAre.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Black Hole Sun": {
    "url": "https://en.wikipedia.org/wiki/Black_Hole_Sun",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/6b/Black_Hole_Sun.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Losing My Religion": {
    "url": "https://en.wikipedia.org/wiki/Losing_My_Religion",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/72/R.E.M._-_Losing_My_Religion.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Creep": {
    "url": "https://en.wikipedia.org/wiki/Creep_(Radiohead_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/9b/Creep_by_radiohead_reissue.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Karma Police": {
    "url": "https://en.wikipedia.org/wiki/Karma_Police",
    "photo": "https://upload.wikimedia.org/wikipedia/en/3/37/KarmaPolice.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Wonderwall": {
    "url": "https://en.wikipedia.org/wiki/Wonderwall",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/17/Wonderwall_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Don't Look Back in Anger": {
    "url": "https://en.wikipedia.org/wiki/Don't_Look_Back_in_Anger",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/7e/Dontlookbackinanger.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Song 2": {
    "url": "https://en.wikipedia.org/wiki/Song_2",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/78/Blur_-_Song_2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Zombie": {
    "url": "https://en.wikipedia.org/wiki/Zombie_(The_Cranberries_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/16/The_Cranberries_-_Zombie.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Under the Bridge": {
    "url": "https://en.wikipedia.org/wiki/Under_the_Bridge",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/41/UndertheBridge.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Californication": {
    "url": "https://en.wikipedia.org/wiki/Californication_(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/db/Californicationsingle.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Killing in the Name": {
    "url": "https://en.wikipedia.org/wiki/Killing_in_the_Name",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/55/Killinginthename.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Basket Case": {
    "url": "https://en.wikipedia.org/wiki/Basket_Case_(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/76/Green_Day_-_Basket_Case_%28UK_cover%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Bitter Sweet Symphony": {
    "url": "https://en.wikipedia.org/wiki/Bitter_Sweet_Symphony",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/0/04/The_Verve_-_Bitter_Sweet_Symphony_CD1.jpg/330px-The_Verve_-_Bitter_Sweet_Symphony_CD1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Seven Nation Army": {
    "url": "https://en.wikipedia.org/wiki/Seven_Nation_Army",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/62/7nationarmy.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Mr. Brightside": {
    "url": "https://en.wikipedia.org/wiki/Mr._Brightside",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/d1/Mr.-Brightside.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Last Nite": {
    "url": "https://en.wikipedia.org/wiki/Last_Nite",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/22/The_Strokes_-_Last_Nite_-_CD_single_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Clocks": {
    "url": "https://en.wikipedia.org/wiki/Clocks_(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/96/Clocks_single.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Viva la Vida": {
    "url": "https://en.wikipedia.org/wiki/Viva_la_Vida",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/84/Coldplay_-_Viva_la_Vida.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Yellow": {
    "url": "https://en.wikipedia.org/wiki/Yellow_(Coldplay_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/9b/Yellow_cover_art.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Plug In Baby": {
    "url": "https://en.wikipedia.org/wiki/Plug_In_Baby",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/4e/Muse_pluginbaby.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Do I Wanna Know?": {
    "url": "https://en.wikipedia.org/wiki/Do_I_Wanna_Know%3F",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/df/Arctic_Monkeys_-_Do_I_Wanna_Know.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Take Me Out": {
    "url": "https://en.wikipedia.org/wiki/Take_Me_Out_(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/52/Franz_Ferdinand_-_Take_Me_Out.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Chop Suey!": {
    "url": "https://en.wikipedia.org/wiki/Chop_Suey!",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/7b/ChopSueyEurope.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "In the End": {
    "url": "https://en.wikipedia.org/wiki/In_the_End",
    "photo": "https://upload.wikimedia.org/wikipedia/en/3/3f/LinkinParkIntheEnd.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Rolling in the Deep": {
    "url": "https://en.wikipedia.org/wiki/Rolling_in_the_Deep",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/74/Adele_-_Rolling_in_the_Deep.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Thriller": {
    "url": "https://en.wikipedia.org/wiki/Thriller_(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/89/Michael_jackson_thriller_12_inch_single_USA.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Billie Jean": {
    "url": "https://en.wikipedia.org/wiki/Billie_Jean",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/47/Billie_Jean_Single.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Beat It": {
    "url": "https://en.wikipedia.org/wiki/Beat_It",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/82/Beat_It.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Like a Prayer": {
    "url": "https://en.wikipedia.org/wiki/Like_a_Prayer_(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/d2/Madonna_-_Like_a_Prayer_%28single%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Like a Virgin": {
    "url": "https://en.wikipedia.org/wiki/Like_a_Virgin_(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/53/Like_a_Virgin_%28single%29_cover.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Purple Rain": {
    "url": "https://en.wikipedia.org/wiki/Purple_Rain_(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/86/Purple-rain-cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Dancing Queen": {
    "url": "https://en.wikipedia.org/wiki/Dancing_Queen",
    "photo": "https://upload.wikimedia.org/wikipedia/en/e/ef/ABBA_-_Dancing_Queen.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Waterloo": {
    "url": "https://en.wikipedia.org/wiki/Waterloo_(song)",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Waterloo_by_ABBA_US_single_side-A.png/330px-Waterloo_by_ABBA_US_single_side-A.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Imagine": {
    "url": "https://en.wikipedia.org/wiki/Imagine_(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/2a/Lennon_Imagine_Sleeve_1975.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Your Song": {
    "url": "https://en.wikipedia.org/wiki/Your_Song",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Your_song_by_elton_john_US_single_variant_A.png/330px-Your_song_by_elton_john_US_single_variant_A.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Rocket Man": {
    "url": "https://en.wikipedia.org/wiki/Rocket_Man_(song)",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Rocket_man_by_elton_john_US_single_variant_B.png/330px-Rocket_man_by_elton_john_US_single_variant_B.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Africa": {
    "url": "https://en.wikipedia.org/wiki/Africa_(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/1f/Toto_-_Africa.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Take On Me": {
    "url": "https://en.wikipedia.org/wiki/Take_On_Me",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/d5/A-ha_take_on_me-1stcover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Girls Just Want to Have Fun": {
    "url": "https://en.wikipedia.org/wiki/Girls_Just_Want_to_Have_Fun",
    "photo": "https://upload.wikimedia.org/wikipedia/en/3/37/Cyndi_lauper_girls_just_want_to_have_fun.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Sweet Dreams (Are Made of This)": {
    "url": "https://en.wikipedia.org/wiki/Sweet_Dreams_(Are_Made_of_This)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/00/Eurythmics_SDAMOT.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Tainted Love": {
    "url": "https://en.wikipedia.org/wiki/Tainted_Love",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Tainted_Love_by_Gloria_Jones_1965_official_US_vinyl_side-b.png/330px-Tainted_Love_by_Gloria_Jones_1965_official_US_vinyl_side-b.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Don't You (Forget About Me)": {
    "url": "https://en.wikipedia.org/wiki/Don't_You_(Forget_About_Me)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/94/Dont_You_Forget_About_Me_%28alternative_cover%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Just Can't Get Enough": {
    "url": "https://en.wikipedia.org/wiki/Just_Can't_Get_Enough_(Depeche_Mode_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/3/39/DepecheModeJustCantGetEnough.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Enjoy the Silence": {
    "url": "https://en.wikipedia.org/wiki/Enjoy_the_Silence",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/73/DepecheModeEnjoyTheSilence.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Personal Jesus": {
    "url": "https://en.wikipedia.org/wiki/Personal_Jesus",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/50/DepecheModePersonalJesus.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Blue Monday": {
    "url": "https://en.wikipedia.org/wiki/Blue_Monday_(New_Order_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/07/NewOrderBlueMonday.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Love Will Tear Us Apart": {
    "url": "https://en.wikipedia.org/wiki/Love_Will_Tear_Us_Apart",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/28/Love_Will_Tear_Us_Apart_song.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Boys Don't Cry": {
    "url": "https://en.wikipedia.org/wiki/Boys_Don't_Cry_(The_Cure_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/24/Boysdontcry_cov.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "There Is a Light That Never Goes Out": {
    "url": "https://en.wikipedia.org/wiki/There_Is_a_Light_That_Never_Goes_Out",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/bc/Thereisalight.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Careless Whisper": {
    "url": "https://en.wikipedia.org/wiki/Careless_Whisper",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/10/Careless_Whisper_UK_single.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Wake Me Up Before You Go-Go": {
    "url": "https://en.wikipedia.org/wiki/Wake_Me_Up_Before_You_Go-Go",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/9d/WakeMeUpBeforeYouGoGo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Last Christmas": {
    "url": "https://en.wikipedia.org/wiki/Last_Christmas",
    "photo": "https://upload.wikimedia.org/wikipedia/en/3/3a/Last_Christmas_by_Wham_original_1984_artwork_UK_variant.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Material Girl": {
    "url": "https://en.wikipedia.org/wiki/Material_Girl",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/5c/Madonna_-_Material_Girl_%28single%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "I Wanna Dance with Somebody (Who Loves Me)": {
    "url": "https://en.wikipedia.org/wiki/I_Wanna_Dance_with_Somebody_(Who_Loves_Me)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/84/Whitney_Houston_-_I_Wanna_Dance_with_Somebody.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "I Will Always Love You": {
    "url": "https://en.wikipedia.org/wiki/I_Will_Always_Love_You",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/I_will_always_love_you_by_Dolly_Parton_1974_US_single.png/330px-I_will_always_love_you_by_Dolly_Parton_1974_US_single.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "My Heart Will Go On": {
    "url": "https://en.wikipedia.org/wiki/My_Heart_Will_Go_On",
    "photo": "https://upload.wikimedia.org/wikipedia/en/3/3e/Celine_Dion_-_My_Heart_Will_Go_On_%28single_cover%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "...Baby One More Time": {
    "url": "https://en.wikipedia.org/wiki/...Baby_One_More_Time",
    "photo": "https://upload.wikimedia.org/wikipedia/en/e/ec/...Baby_One_More_Time_Single.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Toxic": {
    "url": "https://en.wikipedia.org/wiki/Toxic_(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/21/Britney_Spears_Toxic.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Wannabe": {
    "url": "https://en.wikipedia.org/wiki/Wannabe",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/63/Wannabe_Single.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Everybody (Backstreet's Back)": {
    "url": "https://en.wikipedia.org/wiki/Everybody_(Backstreet's_Back)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/07/Everybodyuscover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Bye Bye Bye": {
    "url": "https://en.wikipedia.org/wiki/Bye_Bye_Bye",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/14/Bye_Bye_Bye.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Genie in a Bottle": {
    "url": "https://en.wikipedia.org/wiki/Genie_in_a_Bottle",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/42/Genie_in_a_Bottle.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Can't Get You Out of My Head": {
    "url": "https://en.wikipedia.org/wiki/Can't_Get_You_Out_of_My_Head",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/60/Kylie_Minogue_-_Can%27t_Get_You_Out_of_My_Head.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Crazy in Love": {
    "url": "https://en.wikipedia.org/wiki/Crazy_in_Love",
    "photo": "https://upload.wikimedia.org/wikipedia/en/3/30/Beyonce_-_Crazy_in_Love_%28single%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Single Ladies (Put a Ring on It)": {
    "url": "https://en.wikipedia.org/wiki/Single_Ladies_(Put_a_Ring_on_It)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/44/Single_Ladies_%28Put_a_Ring_on_It%29_cover.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Umbrella": {
    "url": "https://en.wikipedia.org/wiki/Umbrella_(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/01/Rihanna_-_Umbrella.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Diamonds": {
    "url": "https://en.wikipedia.org/wiki/Diamonds_(Rihanna_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/e/e8/Diamonds_-_Rihanna.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Poker Face": {
    "url": "https://en.wikipedia.org/wiki/Poker_Face_(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/3/3a/Poker_Face_by_Lady_Gaga_alternative_cover.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Bad Romance": {
    "url": "https://en.wikipedia.org/wiki/Bad_Romance",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/cc/Lady_Gaga_-_Bad_Romance.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Hips Don't Lie": {
    "url": "https://en.wikipedia.org/wiki/Hips_Don't_Lie",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/c0/Shakira-HipsDon%27tLie.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Waka Waka (This Time for Africa)": {
    "url": "https://en.wikipedia.org/wiki/Waka_Waka_(This_Time_for_Africa)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/70/Shakirasinglewc.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Someone Like You": {
    "url": "https://en.wikipedia.org/wiki/Someone_like_You_(Adele_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/7a/Adele_-_Someone_Like_You.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Hello": {
    "url": "https://en.wikipedia.org/wiki/Hello_(Adele_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/85/Adele_-_Hello_%28Official_Single_Cover%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Shake It Off": {
    "url": "https://en.wikipedia.org/wiki/Shake_It_Off",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/c4/Taylor_Swift_-_Shake_It_Off.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Blank Space": {
    "url": "https://en.wikipedia.org/wiki/Blank_Space",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/7c/Taylor_Swift_-_Blank_Space_%28Official_Single_Cover%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Shape of You": {
    "url": "https://en.wikipedia.org/wiki/Shape_of_You",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/b4/Shape_Of_You_%28Official_Single_Cover%29_by_Ed_Sheeran.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Uptown Funk": {
    "url": "https://en.wikipedia.org/wiki/Uptown_Funk",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/a7/Mark_Ronson_-_Uptown_Funk_%28feat._Bruno_Mars%29_%28Official_Single_Cover%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Happy": {
    "url": "https://en.wikipedia.org/wiki/Happy_(Pharrell_Williams_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/23/Pharrell_Williams_-_Happy.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Blinding Lights": {
    "url": "https://en.wikipedia.org/wiki/Blinding_Lights",
    "photo": "https://upload.wikimedia.org/wikipedia/en/e/e6/The_Weeknd_-_Blinding_Lights.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Royals": {
    "url": "https://en.wikipedia.org/wiki/Royals_(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/d3/Lorde_-_Royals.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Bad Guy": {
    "url": "https://en.wikipedia.org/wiki/Bad_Guy_(Billie_Eilish_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/3/33/Billie_Eilish_-_Bad_Guy.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Levitating": {
    "url": "https://en.wikipedia.org/wiki/Levitating_(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/c6/Dua_Lipa_Levitating_Solo_Single_Cover.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "As It Was": {
    "url": "https://en.wikipedia.org/wiki/As_It_Was",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/ff/Harry_Styles_-_As_It_Was.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Flowers": {
    "url": "https://en.wikipedia.org/wiki/Flowers_(Miley_Cyrus_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/00/Miley_Cyrus_-_Flowers_%28digital_single%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Espresso": {
    "url": "https://en.wikipedia.org/wiki/Espresso_(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/71/Espresso_-_Sabrina_Carpenter.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "APT.": {
    "url": "https://en.wikipedia.org/wiki/APT._(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/52/Ros%C3%A9_and_Bruno_Mars_-_Apt..png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Gangnam Style": {
    "url": "https://en.wikipedia.org/wiki/Gangnam_Style",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/ad/Gangnam_Style_Official_Cover.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Dynamite": {
    "url": "https://en.wikipedia.org/wiki/Dynamite_(BTS_song)",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/BTS_Dynamite_%28NightTime_Version%29.svg/330px-BTS_Dynamite_%28NightTime_Version%29.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Despacito": {
    "url": "https://en.wikipedia.org/wiki/Despacito",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/c8/Luis_Fonsi_Feat._Daddy_Yankee_-_Despacito_%28Official_Single_Cover%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Gasolina": {
    "url": "https://en.wikipedia.org/wiki/Gasolina",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/16/Daddy_Yankee_Gasolina_cover_art.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Macarena": {
    "url": "https://en.wikipedia.org/wiki/Macarena",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Remix_of_Los_Del_Rio%27s_Macarena_by_The_Bayside_Boys_European_CD.jpeg/330px-Remix_of_Los_Del_Rio%27s_Macarena_by_The_Bayside_Boys_European_CD.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "La Bamba": {
    "url": "https://en.wikipedia.org/wiki/La_Bamba_(song)",
    "photo": null
  },
  "Livin' la Vida Loca": {
    "url": "https://en.wikipedia.org/wiki/Livin'_la_Vida_Loca",
    "photo": "https://upload.wikimedia.org/wikipedia/en/e/ed/Livin%27_la_vida_loca_cover.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Tití Me Preguntó": {
    "url": "https://en.wikipedia.org/wiki/Tit%C3%AD_Me_Pregunt%C3%B3",
    "photo": null
  },
  "Respect": {
    "url": "https://en.wikipedia.org/wiki/Respect_(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/71/Respect_Redding.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "What's Going On": {
    "url": "https://en.wikipedia.org/wiki/What's_Going_On_(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/42/Whatsgoingonsingle.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Sexual Healing": {
    "url": "https://en.wikipedia.org/wiki/Sexual_Healing",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/be/Marvin_Gaye_-_Sexual_Healing_7-inch_single.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Stand by Me": {
    "url": "https://en.wikipedia.org/wiki/Stand_by_Me_(Ben_E._King_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/55/%22Stand_by_Me%22_by_Ben_E_King_US_vinyl_Side-A.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "(Sittin' On) The Dock of the Bay": {
    "url": "https://en.wikipedia.org/wiki/(Sittin'_On)_The_Dock_of_the_Bay",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/b7/%28Sittin%27_On%29_The_Dock_of_the_Bay_by_Otis_Redding_US_vinyl.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "I Got You (I Feel Good)": {
    "url": "https://en.wikipedia.org/wiki/I_Got_You_(I_Feel_Good)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/e/e5/I_Got_You_%28I_Feel_Good%29_by_James_Brown_and_the_Famous_Flames_US_vinyl.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Superstition": {
    "url": "https://en.wikipedia.org/wiki/Superstition_(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/b1/Stevie_wonder-superstition_single.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Isn't She Lovely": {
    "url": "https://en.wikipedia.org/wiki/Isn't_She_Lovely",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/25/Isn%27t_She_Lovely_-_Stevie_Wonder.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Ain't No Mountain High Enough": {
    "url": "https://en.wikipedia.org/wiki/Ain't_No_Mountain_High_Enough",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/2c/Anhme1967.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "My Girl": {
    "url": "https://en.wikipedia.org/wiki/My_Girl_(The_Temptations_song)",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/My_Girl_by_the_Temptations_German_single_side-A.png/330px-My_Girl_by_the_Temptations_German_single_side-A.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "I Will Survive": {
    "url": "https://en.wikipedia.org/wiki/I_Will_Survive",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/I_Will_Survive_by_Gloria_Gaynor_US_vinyl.png/330px-I_Will_Survive_by_Gloria_Gaynor_US_vinyl.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Stayin' Alive": {
    "url": "https://en.wikipedia.org/wiki/Stayin'_Alive",
    "photo": "https://upload.wikimedia.org/wikipedia/en/3/36/Bee_Gees_Stayin_Alive.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Le Freak": {
    "url": "https://en.wikipedia.org/wiki/Le_Freak",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/89/Chicfreak.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Good Times": {
    "url": "https://en.wikipedia.org/wiki/Good_Times_(Chic_song)",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Good_Times_by_Chic_US_12-inch_Side-A.png/330px-Good_Times_by_Chic_US_12-inch_Side-A.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "September": {
    "url": "https://en.wikipedia.org/wiki/September_(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/18/EarthWindAndFireSeptember7InchSingleCover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "I Feel Love": {
    "url": "https://en.wikipedia.org/wiki/I_Feel_Love",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/29/I_Feel_Love_by_Donna_Summer_US_vinyl_A-side_1977_reissue.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Hot Stuff": {
    "url": "https://en.wikipedia.org/wiki/Hot_Stuff_(Donna_Summer_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/14/Hot_Stuff_%28Italy%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Y.M.C.A.": {
    "url": "https://en.wikipedia.org/wiki/Y.M.C.A._(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/24/YMCA_single.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Rapper's Delight": {
    "url": "https://en.wikipedia.org/wiki/Rapper's_Delight",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Rapper%27s_Delight_%28Long_version%29_by_Sugarhill_Gang_US_12-inch_vinyl_red_label.png/330px-Rapper%27s_Delight_%28Long_version%29_by_Sugarhill_Gang_US_12-inch_vinyl_red_label.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Give It Away": {
    "url": "https://en.wikipedia.org/wiki/Give_It_Away_(Red_Hot_Chili_Peppers_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/83/Give_It_Away_Single_Cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Kiss": {
    "url": "https://en.wikipedia.org/wiki/Kiss_(Prince_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/d8/Prince_kiss.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Get Lucky": {
    "url": "https://en.wikipedia.org/wiki/Get_Lucky_(Daft_Punk_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/71/Get_Lucky.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "No Scrubs": {
    "url": "https://en.wikipedia.org/wiki/No_Scrubs",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/ae/Tlc-noscubs2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Waterfalls": {
    "url": "https://en.wikipedia.org/wiki/Waterfalls_(TLC_song)",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/8/85/Waterfalls_by_TLC_US_CD_maxi-single.jpg/330px-Waterfalls_by_TLC_US_CD_maxi-single.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Doo Wop (That Thing)": {
    "url": "https://en.wikipedia.org/wiki/Doo_Wop_(That_Thing)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/59/Lauryn_Hill_-_Doo_Wop_%28That_Thing%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Killing Me Softly with His Song": {
    "url": "https://en.wikipedia.org/wiki/Killing_Me_Softly_with_His_Song",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Lieberman_-_Killing_Me_Softly_-_1972_single.jpg/330px-Lieberman_-_Killing_Me_Softly_-_1972_single.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Fallin'": {
    "url": "https://en.wikipedia.org/wiki/Fallin'_(Alicia_Keys_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/da/Alicia_Keys_-_Fallin.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Yeah!": {
    "url": "https://en.wikipedia.org/wiki/Yeah!_(Usher_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/e/ea/Usher_-_Yeah%21.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Crazy": {
    "url": "https://en.wikipedia.org/wiki/Crazy_(Gnarls_Barkley_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/24/GnarlsBarkleyCrazyCover.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Rehab": {
    "url": "https://en.wikipedia.org/wiki/Rehab_(Amy_Winehouse_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/71/Amy_Winehouse_-_Rehab.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Back to Black": {
    "url": "https://en.wikipedia.org/wiki/Back_to_Black_(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/b8/Amy_Winehouse_-_Back_To_Black.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Redbone": {
    "url": "https://en.wikipedia.org/wiki/Redbone_(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/e/e3/Childish_Gambino_Redbone.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Thinkin Bout You": {
    "url": "https://fr.wikipedia.org/wiki/Thinkin_Bout_You",
    "photo": null
  },
  "The Message": {
    "url": "https://en.wikipedia.org/wiki/The_Message_(Grandmaster_Flash_and_the_Furious_Five_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/fa/The_MessageGMF.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Walk This Way": {
    "url": "https://en.wikipedia.org/wiki/Walk_This_Way",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/93/Walkthisway_aero.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Fight the Power": {
    "url": "https://en.wikipedia.org/wiki/Fight_the_Power_(Public_Enemy_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/f4/Fightthepowersingle.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Nuthin' but a 'G' Thang": {
    "url": "https://en.wikipedia.org/wiki/Nuthin'_but_a_'G'_Thang",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/0/0d/G_thang.jpg/330px-G_thang.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Still D.R.E.": {
    "url": "https://en.wikipedia.org/wiki/Still_D.R.E.",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/42/Drdre2.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Gin and Juice": {
    "url": "https://en.wikipedia.org/wiki/Gin_and_Juice",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/f7/Gin%26juice.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Juicy": {
    "url": "https://en.wikipedia.org/wiki/Juicy_(The_Notorious_B.I.G._song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/13/The_Notorious_B.I.G._-_Juicy.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "California Love": {
    "url": "https://en.wikipedia.org/wiki/California_Love",
    "photo": "https://upload.wikimedia.org/wikipedia/commons/d/db/California_Love_%281995%29%2C_by_Tupac_Shakur.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Changes": {
    "url": "https://en.wikipedia.org/wiki/Changes_(Tupac_Shakur_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/b0/2Pac_-_Changes.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Gangsta's Paradise": {
    "url": "https://en.wikipedia.org/wiki/Gangsta's_Paradise",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/c6/Gangsta%27s_paradise.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "C.R.E.A.M.": {
    "url": "https://en.wikipedia.org/wiki/C.R.E.A.M.",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/d9/Wu-Tang-Cream-cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "N.Y. State of Mind": {
    "url": "https://en.wikipedia.org/wiki/N.Y._State_of_Mind",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/a6/Nas_-_N.Y._State_of_Mind.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Hey Ya!": {
    "url": "https://en.wikipedia.org/wiki/Hey_Ya!",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/d8/Hey_Ya_single_cover.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Ms. Jackson": {
    "url": "https://en.wikipedia.org/wiki/Ms._Jackson",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/c1/Ms._Jackson_%28OutKast_single_-_cover_art%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Lose Yourself": {
    "url": "https://en.wikipedia.org/wiki/Lose_Yourself",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/d/d6/Lose_Yourself.jpg/330px-Lose_Yourself.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "The Real Slim Shady": {
    "url": "https://en.wikipedia.org/wiki/The_Real_Slim_Shady",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/69/Eminem_-_The_Real_Slim_Shady_CD_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Stan": {
    "url": "https://en.wikipedia.org/wiki/Stan_(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/e/e8/Eminem_-_Stan_CD_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "In da Club": {
    "url": "https://en.wikipedia.org/wiki/In_da_Club",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/12/50_Cent_-_In_Da_Club_-_CD_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "99 Problems": {
    "url": "https://en.wikipedia.org/wiki/99_Problems",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/27/Jay-Z_-_99_Problems%2BDirt_Off_Your_Shoulder_%28CD2%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Empire State of Mind": {
    "url": "https://en.wikipedia.org/wiki/Empire_State_of_Mind",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/ba/Empire_State_of_Mind_single_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Gold Digger": {
    "url": "https://en.wikipedia.org/wiki/Gold_Digger_(Kanye_West_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/62/Gold_Digger.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Stronger": {
    "url": "https://en.wikipedia.org/wiki/Stronger_(Kanye_West_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/d7/KW-Stronger.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Hotline Bling": {
    "url": "https://en.wikipedia.org/wiki/Hotline_Bling",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Drake_-_Hotline_Bling.png/330px-Drake_-_Hotline_Bling.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "God's Plan": {
    "url": "https://en.wikipedia.org/wiki/God's_Plan_(song)",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Drake_Summer_Sixteen_Tour.jpg/330px-Drake_Summer_Sixteen_Tour.jpg?utm_source=fr.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "HUMBLE.": {
    "url": "https://en.wikipedia.org/wiki/Humble_(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/58/Humble_kendrick_lamar.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Alright": {
    "url": "https://en.wikipedia.org/wiki/Alright_(Kendrick_Lamar_song)",
    "photo": null
  },
  "Not Like Us": {
    "url": "https://fr.wikipedia.org/wiki/Not_Like_Us",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/61/Kendrick_Lamar_-_Not_Like_Us.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Sicko Mode": {
    "url": "https://en.wikipedia.org/wiki/Sicko_Mode",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/03/Sicko_Mode_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Old Town Road": {
    "url": "https://en.wikipedia.org/wiki/Old_Town_Road",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/1c/Old_Town_Road_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "This Is America": {
    "url": "https://en.wikipedia.org/wiki/This_Is_America",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/62/This_Is_America_%28single_cover%29_2018.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Je danse le Mia": {
    "url": "https://en.wikipedia.org/wiki/Je_danse_le_Mia",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/f/fb/Je_danse_le_mia.jpg/330px-Je_danse_le_mia.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Ma Benz": {
    "url": "https://fr.wikipedia.org/wiki/Ma_Benz",
    "photo": null
  },
  "Bouge de là": {
    "url": "https://en.wikipedia.org/wiki/Bouge_de_l%C3%A0",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/b3/Bouge_de_l%C3%A0.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Caroline": {
    "url": "https://en.wikipedia.org/wiki/Caroline_(MC_Solaar_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/e/e4/Caroline_-_MC_Solaar.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Tous les mêmes": {
    "url": "https://en.wikipedia.org/wiki/Tous_les_m%C3%AAmes",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/bb/Tous-les-memes-by-stromae.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Alors on danse": {
    "url": "https://en.wikipedia.org/wiki/Alors_on_danse",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/1d/Alors_on_danse.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Papaoutai": {
    "url": "https://en.wikipedia.org/wiki/Papaoutai",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/65/Stromae-Papaoutai.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Djadja": {
    "url": "https://fr.wikipedia.org/wiki/Djadja",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Aya_Nakamura_IMG_4756_%28cropped%29.jpg/330px-Aya_Nakamura_IMG_4756_%28cropped%29.jpg?utm_source=fr.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Basique": {
    "url": "https://en.wikipedia.org/wiki/Basique_(song)",
    "photo": null
  },
  "La Kiffance": {
    "url": "https://en.wikipedia.org/wiki/La_kiffance",
    "photo": null
  },
  "Bande organisée": {
    "url": "https://en.wikipedia.org/wiki/Bande_organis%C3%A9e",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/81/Jul_-_Bande_organis%C3%A9e.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Moulaga": {
    "url": "https://en.wikipedia.org/wiki/Moulaga",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/81/Heuss_l%27Enfoir%C3%A9_-_Moulaga.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Tchikita": {
    "url": "https://en.wikipedia.org/wiki/Tchikita",
    "photo": null
  },
  "Au DD": {
    "url": "https://en.wikipedia.org/wiki/Au_DD",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/95/PNL_-_Au_DD.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Sapés comme jamais": {
    "url": "https://en.wikipedia.org/wiki/Sap%C3%A9s_comme_jamais",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Maitre_Gims.jpg/330px-Maitre_Gims.jpg?utm_source=fr.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Bella": {
    "url": "https://en.wikipedia.org/wiki/Bella_(Ma%C3%AEtre_Gims_song)",
    "photo": null
  },
  "Oxygène (Part IV)": {
    "url": "https://en.wikipedia.org/wiki/Oxyg%C3%A8ne_(Part_IV)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/f3/OxygeneIV.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Trans-Europe Express": {
    "url": "https://en.wikipedia.org/wiki/Trans-Europe_Express_(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/c3/Kraftwerk_-_Trans-Europe_Express_single_cover_art.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "The Model": {
    "url": "https://en.wikipedia.org/wiki/Das_Model",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/f9/Kraftwerk_Das_Model_single_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Around the World": {
    "url": "https://en.wikipedia.org/wiki/Around_the_World_(Daft_Punk_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/cd/Aroundtheworld_DaftPunk.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "One More Time": {
    "url": "https://en.wikipedia.org/wiki/One_More_Time_(Daft_Punk_song)",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/9/99/DaftPunk_OneMoreTime.jpg/330px-DaftPunk_OneMoreTime.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Harder, Better, Faster, Stronger": {
    "url": "https://en.wikipedia.org/wiki/Harder%2C_Better%2C_Faster%2C_Stronger",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/d2/Hbfs_single.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Music Sounds Better with You": {
    "url": "https://en.wikipedia.org/wiki/Music_Sounds_Better_with_You",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/9/9f/Stardust%27s_Music_Sounds_Better_with_You%22.png/330px-Stardust%27s_Music_Sounds_Better_with_You%22.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Lady (Hear Me Tonight)": {
    "url": "https://en.wikipedia.org/wiki/Lady_(Hear_Me_Tonight)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/4f/Lady-modjo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "D.A.N.C.E.": {
    "url": "https://en.wikipedia.org/wiki/D.A.N.C.E.",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/1c/Justice_-_D.A.N.C.E._single_cover.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Nightcall": {
    "url": "https://en.wikipedia.org/wiki/Nightcall_(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/5b/Kavinsky_Nightcall_2010.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Love Is Gone": {
    "url": "https://fr.wikipedia.org/wiki/Love_Is_Gone",
    "photo": null
  },
  "Children": {
    "url": "https://fr.wikipedia.org/wiki/Children",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Robert_Miles_by_Salim_Lamrani_%28cropped%29_%28377x500%29.jpg/330px-Robert_Miles_by_Salim_Lamrani_%28cropped%29_%28377x500%29.jpg?utm_source=fr.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Blue (Da Ba Dee)": {
    "url": "https://en.wikipedia.org/wiki/Blue_(Da_Ba_Dee)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/63/Eiffel_65_blue_cover.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Rhythm Is a Dancer": {
    "url": "https://en.wikipedia.org/wiki/Rhythm_Is_a_Dancer",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/a4/Rhythm_Is_a_Dancer.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Born Slippy .NUXX": {
    "url": "https://en.wikipedia.org/wiki/Born_Slippy_(Nuxx)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/f2/Underworld_bornSlippyNuxxUS.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Firestarter": {
    "url": "https://en.wikipedia.org/wiki/Firestarter_(The_Prodigy_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/b1/Firestarter_Prodigy.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Block Rockin' Beats": {
    "url": "https://en.wikipedia.org/wiki/Block_Rockin'_Beats",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/6b/Blockrockinbeats.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Praise You": {
    "url": "https://en.wikipedia.org/wiki/Praise_You",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/78/Fatboy_Slim_-_Praise_You_single_cover.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Teardrop": {
    "url": "https://en.wikipedia.org/wiki/Teardrop_(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/10/Massive_Attack_-_Teardrop.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Glory Box": {
    "url": "https://fr.wikipedia.org/wiki/Glory_Box",
    "photo": null
  },
  "Windowlicker": {
    "url": "https://en.wikipedia.org/wiki/Windowlicker",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/9b/WAP105.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Porcelain": {
    "url": "https://en.wikipedia.org/wiki/Porcelain_(song)",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Moby_-_Porcelain_cover.jpg/330px-Moby_-_Porcelain_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Insomnia": {
    "url": "https://en.wikipedia.org/wiki/Insomnia_(Faithless_song)",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/3/34/Faithless_Insomnia1.jpg/330px-Faithless_Insomnia1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Levels": {
    "url": "https://en.wikipedia.org/wiki/Levels_(Avicii_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/2c/Levelssong.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Wake Me Up": {
    "url": "https://en.wikipedia.org/wiki/Wake_Me_Up_(Avicii_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/da/Avicii_Wake_Me_Up_Official_Single_Cover.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Strobe": {
    "url": "https://en.wikipedia.org/wiki/Strobe_(instrumental)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/52/Strobe.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Scary Monsters and Nice Sprites": {
    "url": "https://en.wikipedia.org/wiki/Scary_Monsters_and_Nice_Sprites_(song)",
    "photo": null
  },
  "Lean On": {
    "url": "https://fr.wikipedia.org/wiki/Lean_On",
    "photo": null
  },
  "Turn Down for What": {
    "url": "https://en.wikipedia.org/wiki/Turn_Down_for_What",
    "photo": "https://upload.wikimedia.org/wikipedia/commons/3/38/Turn_Down_For_What_-_Single.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Midnight City": {
    "url": "https://en.wikipedia.org/wiki/Midnight_City",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/1a/Midnight_city.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Pump Up the Jam": {
    "url": "https://fr.wikipedia.org/wiki/Pump_Up_the_Jam",
    "photo": null
  },
  "What Is Love": {
    "url": "https://en.wikipedia.org/wiki/What_Is_Love",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/a8/HaddawayWhatIsLoveMaxiCDCover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Barbie Girl": {
    "url": "https://en.wikipedia.org/wiki/Barbie_Girl",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/4c/Aquabarbie.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "No Woman, No Cry": {
    "url": "https://en.wikipedia.org/wiki/No_Woman%2C_No_Cry",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/c1/NoWomanNoCry.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "One Love": {
    "url": "https://en.wikipedia.org/wiki/One_Love%2FPeople_Get_Ready",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/6f/One_love_people_get_ready_bob_marley_wailers.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Redemption Song": {
    "url": "https://en.wikipedia.org/wiki/Redemption_Song",
    "photo": "https://upload.wikimedia.org/wikipedia/en/e/e5/Bob_Marley_and_the_Wailers_-_Redemption_Song.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Could You Be Loved": {
    "url": "https://en.wikipedia.org/wiki/Could_You_Be_Loved",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/9f/CouldYouBeLoved.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Israelites": {
    "url": "https://en.wikipedia.org/wiki/Israelites_(song)",
    "photo": null
  },
  "Pressure Drop": {
    "url": "https://en.wikipedia.org/wiki/Pressure_Drop_(song)",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/TATM_DMB_1998_-_picture_2.jpg/330px-TATM_DMB_1998_-_picture_2.jpg?utm_source=fr.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "It Wasn't Me": {
    "url": "https://en.wikipedia.org/wiki/It_Wasn't_Me",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/b1/Shaggy-wasn%27t-me.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Welcome to Jamrock": {
    "url": "https://en.wikipedia.org/wiki/Welcome_to_Jamrock_(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/15/WTJ_Damian_Marley.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Pon de Replay": {
    "url": "https://en.wikipedia.org/wiki/Pon_de_Replay",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/02/Pon_de_Replay_cover.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "La Vie en rose": {
    "url": "https://en.wikipedia.org/wiki/La_Vie_en_rose",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/67/Edith_Piaf_La_Vie_en_rose_7-inch_single.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Non, je ne regrette rien": {
    "url": "https://en.wikipedia.org/wiki/Non%2C_je_ne_regrette_rien",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Edith_Piaf_zingt_in_ons_land%2C_Bestanddeelnr_914-6439.jpg/330px-Edith_Piaf_zingt_in_ons_land%2C_Bestanddeelnr_914-6439.jpg?utm_source=fr.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Ne me quitte pas": {
    "url": "https://en.wikipedia.org/wiki/Ne_me_quitte_pas",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/94/Jacques_Brel-Ne_Me_Quitte_Pas_%281960%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Amsterdam": {
    "url": "https://en.wikipedia.org/wiki/Amsterdam_(Jacques_Brel_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/94/Jacques_Brel-Amsterdam_%281966_single_cover%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "La Mauvaise Réputation": {
    "url": "https://fr.wikipedia.org/wiki/La_Mauvaise_R%C3%A9putation",
    "photo": null
  },
  "Les Copains d'abord": {
    "url": "https://fr.wikipedia.org/wiki/Les_Copains_d'abord",
    "photo": null
  },
  "La Bohème": {
    "url": "https://en.wikipedia.org/wiki/La_Boh%C3%A8me_(Charles_Aznavour_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/b3/La_boheme_album_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Les Feuilles mortes": {
    "url": "https://en.wikipedia.org/wiki/Autumn_Leaves_(1945_song)",
    "photo": null
  },
  "Je t'aime... moi non plus": {
    "url": "https://en.wikipedia.org/wiki/Je_t'aime..._moi_non_plus",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/57/Je_t%27aime_moi_non_plus_by_Jane_Birkin_et_Serge_Gainsbourg_French_vinyl_Fontana_release.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "La Javanaise": {
    "url": "https://en.wikipedia.org/wiki/La_Javanaise",
    "photo": "https://upload.wikimedia.org/wikipedia/commons/4/49/Gainsboug-1965-Italie_%28cropped%29.png?utm_source=fr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Comic Strip": {
    "url": "https://fr.wikipedia.org/wiki/Comic_Strip_(chanson)",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Bardo-Sachs-1967-Italie.png/330px-Bardo-Sachs-1967-Italie.png?utm_source=fr.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Comme d'habitude": {
    "url": "https://en.wikipedia.org/wiki/Comme_d'habitude",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/95/Claude_Fran%C3%A7ois_%E2%80%93_Comme_D%27habitude.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Alexandrie Alexandra": {
    "url": "https://en.wikipedia.org/wiki/Alexandrie_Alexandra",
    "photo": "https://upload.wikimedia.org/wikipedia/commons/2/23/Claude_Fran%C3%A7ois_%281976%29_by_Erling_Mandelmann_-_3.jpg?utm_source=fr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Les Champs-Élysées": {
    "url": "https://en.wikipedia.org/wiki/Les_Champs-%C3%89lys%C3%A9es_(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/06/Joe_Dassin_Les_Champs-%C3%89lys%C3%A9es.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "L'Été indien": {
    "url": "https://en.wikipedia.org/wiki/L'%C3%89t%C3%A9_indien",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/41/L%27%C3%89t%C3%A9_indien.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Que je t'aime": {
    "url": "https://en.wikipedia.org/wiki/Que_je_t'aime",
    "photo": null
  },
  "Allumer le feu": {
    "url": "https://fr.wikipedia.org/wiki/Allumer_le_feu",
    "photo": null
  },
  "Poupée de cire, poupée de son": {
    "url": "https://en.wikipedia.org/wiki/Poup%C3%A9e_de_cire%2C_poup%C3%A9e_de_son",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/82/France_Gall_-_Poup%C3%A9e_de_cire%2C_poup%C3%A9e_de_son.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Ella, elle l'a": {
    "url": "https://en.wikipedia.org/wiki/Ella%2C_elle_l'a",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/0c/Ella_elle_l%27a.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Tous les garçons et les filles": {
    "url": "https://en.wikipedia.org/wiki/Tous_les_gar%C3%A7ons_et_les_filles",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/d4/F._Hardy%2C_1th_EP_Vogue_1962.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Foule sentimentale": {
    "url": "https://en.wikipedia.org/wiki/Foule_sentimentale",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/92/Foule_sentimentale.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Résiste": {
    "url": "https://en.wikipedia.org/wiki/R%C3%A9siste",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/09/R%C3%A9siste_-_France_Gall.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Envole-moi": {
    "url": "https://en.wikipedia.org/wiki/Envole-moi",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/49/Envole-moi-jean-jaques-goldman.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Week-end à Rome": {
    "url": "https://en.wikipedia.org/wiki/%C3%89tienne_Daho_discography",
    "photo": null
  },
  "Ces soirées-là": {
    "url": "https://en.wikipedia.org/wiki/Ces_soir%C3%A9es-l%C3%A0",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/fb/Ces_soir%C3%A9es_l%C3%A0.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Joe le taxi": {
    "url": "https://en.wikipedia.org/wiki/Joe_le_taxi",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/0b/Vanessa_Paradis_-_Joe_Le_Taxi_single_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Désenchantée": {
    "url": "https://en.wikipedia.org/wiki/D%C3%A9senchant%C3%A9e",
    "photo": "https://upload.wikimedia.org/wikipedia/en/e/ec/Mylene_Farmer_-_Desenchantee_%28cover%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "L'Aventurier": {
    "url": "https://en.wikipedia.org/wiki/L'Aventurier_(song)",
    "photo": null
  },
  "J'ai demandé à la lune": {
    "url": "https://en.wikipedia.org/wiki/J'ai_demand%C3%A9_%C3%A0_la_lune",
    "photo": "https://upload.wikimedia.org/wikipedia/en/3/34/J%27ai_demand%C3%A9_%C3%A0_la_lune.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Lemon Incest": {
    "url": "https://en.wikipedia.org/wiki/Lemon_Incest",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/cd/Lemon_incest.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Ça plane pour moi": {
    "url": "https://en.wikipedia.org/wiki/%C3%87a_plane_pour_moi",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/1b/Plastic_Bertrand_-_%C3%87a_plane_pour_moi.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Je veux": {
    "url": "https://en.wikipedia.org/wiki/Je_veux",
    "photo": null
  },
  "Tout oublier": {
    "url": "https://en.wikipedia.org/wiki/Tout_oublier",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/5f/Angele-Tout_Oublier_single_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Balance ton quoi": {
    "url": "https://en.wikipedia.org/wiki/Balance_ton_quoi",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/63/Angele-Balance_ton_quoi.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Dernière danse": {
    "url": "https://en.wikipedia.org/wiki/Derni%C3%A8re_danse",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/b1/Derniere_danse_cover.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Christine": {
    "url": "https://en.wikipedia.org/wiki/Christine_(Christine_and_the_Queens_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/22/Christine_%28Official_Single_Cover%29_by_Christine_And_The_Queens.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Les Démons de minuit": {
    "url": "https://en.wikipedia.org/wiki/Les_D%C3%A9mons_de_minuit",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/46/Les_d%C3%A9mons_de_minuit.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Voyage, voyage": {
    "url": "https://en.wikipedia.org/wiki/Voyage%2C_voyage",
    "photo": "https://upload.wikimedia.org/wikipedia/en/3/38/Voyage_Voyage_Desireless_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Mourir sur scène": {
    "url": "https://en.wikipedia.org/wiki/Mourir_sur_sc%C3%A8ne",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Disque_Mourir_sur_sc%C3%A8ne.jpg/330px-Disque_Mourir_sur_sc%C3%A8ne.jpg?utm_source=fr.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Paroles, paroles": {
    "url": "https://en.wikipedia.org/wiki/Paroles%2C_paroles",
    "photo": "https://upload.wikimedia.org/wikipedia/en/3/32/Paroles%2C_paroles.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Laisse tomber les filles": {
    "url": "https://en.wikipedia.org/wiki/Laisse_tomber_les_filles",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/5d/Laisse_tomber_les_filles.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Sous le vent": {
    "url": "https://en.wikipedia.org/wiki/Sous_le_vent",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/d9/Celine-Dion-Sous-Le-Vent.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Pour que tu m'aimes encore": {
    "url": "https://en.wikipedia.org/wiki/Pour_que_tu_m'aimes_encore",
    "photo": "https://upload.wikimedia.org/wikipedia/en/e/e8/Pour_que_tu_m%27aimes_encore_single.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Tomber la chemise": {
    "url": "https://en.wikipedia.org/wiki/Tomber_la_chemise",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/ba/Tomber_la_chemise.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Le Vent nous portera": {
    "url": "https://fr.wikipedia.org/wiki/Le_vent_nous_portera",
    "photo": null
  },
  "La Grenade": {
    "url": "https://fr.wikipedia.org/wiki/La_Grenade",
    "photo": null
  },
  "Love Story": {
    "url": "https://en.wikipedia.org/wiki/Love_Story_(Indila_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/26/Indila_-_Love_Story.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "My Generation": {
    "url": "https://en.wikipedia.org/wiki/My_Generation",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/ff/My_Generation.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Hotel California": {
    "url": "https://en.wikipedia.org/wiki/Hotel_California",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/20/Hotel_California_by_the_Eagles_US_vinyl_single.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Just Like Heaven": {
    "url": "https://en.wikipedia.org/wiki/Just_like_Heaven_(The_Cure_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/3/3c/Justlikeheaven.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Lambada": {
    "url": "https://en.wikipedia.org/wiki/Lambada_(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/c5/Lambada_%28cover%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Paper Planes": {
    "url": "https://en.wikipedia.org/wiki/Paper_Planes",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/aa/MIAPaperPlanesUKcover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Formidable": {
    "url": "https://en.wikipedia.org/wiki/Formidable_(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/3/38/Stromae-Formidable.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Sexy Boy": {
    "url": "https://en.wikipedia.org/wiki/Sexy_Boy_(Air_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/a8/SexyBoySingle.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Titanium": {
    "url": "https://en.wikipedia.org/wiki/Titanium_(David_Guetta_song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/1d/Titaniumsong.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Sandstorm": {
    "url": "https://en.wikipedia.org/wiki/Sandstorm_(instrumental)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/98/Sandstorm_single.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Murder She Wrote": {
    "url": "https://en.wikipedia.org/wiki/Murder_She_Wrote_(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/ca/Chaka_Demus_%26_Pliers-Murder_She_Wrote.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Mistral gagnant": {
    "url": "https://fr.wikipedia.org/wiki/Mistral_gagnant_(chanson)",
    "photo": null
  },
  "Je te donne": {
    "url": "https://en.wikipedia.org/wiki/Je_te_donne_(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/3/32/Je_te_donne.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Libertine": {
    "url": "https://en.wikipedia.org/wiki/Libertine_(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/b9/Libertine_%282nd_cover%29.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Toi + Moi": {
    "url": "https://en.wikipedia.org/wiki/Toi_%2B_Moi",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/89/Toi_%2B_Moi.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Saint Claude": {
    "url": "https://en.wikipedia.org/wiki/Saint_Claude_(song)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/50/Saint_Claude_by_Christine_and_the_Queens.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Tostaky": {
    "url": "https://fr.wikipedia.org/wiki/Tostaky_(le_continent)",
    "photo": null
  }
};
