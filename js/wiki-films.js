// Généré par scripts/sync-wiki.mjs depuis Wikipedia / Wikidata (2026-11-28).
// Ne pas modifier à la main : relancer le script.
const WIKI_FILMS = {
  "1917": {
    "url": "https://en.wikipedia.org/wiki/1917_(2019_film)",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/f/fe/1917_%282019%29_Film_Poster.jpeg/330px-1917_%282019%29_Film_Poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Les Temps modernes": {
    "url": "https://en.wikipedia.org/wiki/Modern_Times_(film)",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Modern_Times_poster.jpg/330px-Modern_Times_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Le Magicien d'Oz": {
    "url": "https://en.wikipedia.org/wiki/The_Wizard_of_Oz",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Wizard_of_oz_movie_poster.jpg/330px-Wizard_of_oz_movie_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Autant en emporte le vent": {
    "url": "https://en.wikipedia.org/wiki/Gone_with_the_Wind_(film)",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Poster_-_Gone_With_the_Wind_01.jpg/330px-Poster_-_Gone_With_the_Wind_01.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Citizen Kane": {
    "url": "https://en.wikipedia.org/wiki/Citizen_Kane",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Citizen_Kane_poster%2C_1941_%28Style_B%2C_unrestored%29.jpg/330px-Citizen_Kane_poster%2C_1941_%28Style_B%2C_unrestored%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Casablanca": {
    "url": "https://en.wikipedia.org/wiki/Casablanca_(film)",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/CasablancaPoster-Gold.jpg/330px-CasablancaPoster-Gold.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "La Belle et la Bête": {
    "url": "https://en.wikipedia.org/wiki/Beauty_and_the_Beast_(1946_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/a4/La_Belle_et_la_B%C3%AAte_film.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Le Voleur de bicyclette": {
    "url": "https://en.wikipedia.org/wiki/Bicycle_Thieves",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/20/Ladri3.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Chantons sous la pluie": {
    "url": "https://en.wikipedia.org/wiki/Singin'_in_the_Rain",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Singin%27_in_the_Rain_%281952_poster%29.jpg/330px-Singin%27_in_the_Rain_%281952_poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Les Sept Samouraïs": {
    "url": "https://en.wikipedia.org/wiki/Seven_Samurai",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/c8/Seven_Samurai_Poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Fenêtre sur cour": {
    "url": "https://en.wikipedia.org/wiki/Rear_Window",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Rear_Window_film_poster.jpg/330px-Rear_Window_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Sueurs froides": {
    "url": "https://en.wikipedia.org/wiki/Vertigo_(film)",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Vertigomovie_restoration.jpg/330px-Vertigomovie_restoration.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "La Mort aux trousses": {
    "url": "https://en.wikipedia.org/wiki/North_by_Northwest",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Northbynorthwest1.jpg/330px-Northbynorthwest1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Psychose": {
    "url": "https://en.wikipedia.org/wiki/Psycho_(1960_film)",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Psycho_%281960%29_theatrical_poster_%28retouched%29.jpg/330px-Psycho_%281960%29_theatrical_poster_%28retouched%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Certains l'aiment chaud": {
    "url": "https://en.wikipedia.org/wiki/Some_Like_It_Hot",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Some_Like_It_Hot_%281959_poster%29.png/330px-Some_Like_It_Hot_%281959_poster%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Ben-Hur": {
    "url": "https://en.wikipedia.org/wiki/Ben-Hur_(1959_film)",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Ben_Hur_1959_film_Poster.jpg/330px-Ben_Hur_1959_film_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Les Quatre Cents Coups": {
    "url": "https://en.wikipedia.org/wiki/The_400_Blows",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/f9/Quatre_coups2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "À bout de souffle": {
    "url": "https://en.wikipedia.org/wiki/Breathless_(1960_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/3/3f/%C3%80_bout_de_souffle_%28movie_poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "La dolce vita": {
    "url": "https://en.wikipedia.org/wiki/La_Dolce_Vita",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/c1/La_Dolce_Vita_%281960_film%29_coverart.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Diamants sur canapé": {
    "url": "https://en.wikipedia.org/wiki/Breakfast_at_Tiffany's_(film)",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Breakfast_at_Tiffany%27s_%281961_poster%29.jpg/330px-Breakfast_at_Tiffany%27s_%281961_poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Lawrence d'Arabie": {
    "url": "https://en.wikipedia.org/wiki/Lawrence_of_Arabia_(film)",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Lawrence_of_arabia_ver3_xxlg.jpg/330px-Lawrence_of_arabia_ver3_xxlg.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Le Guépard": {
    "url": "https://en.wikipedia.org/wiki/The_Leopard_(1963_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/28/OLeopardo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Les Parapluies de Cherbourg": {
    "url": "https://en.wikipedia.org/wiki/The_Umbrellas_of_Cherbourg",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/cc/The_Umbrellas_of_Cherbourg_%281964_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Docteur Folamour": {
    "url": "https://en.wikipedia.org/wiki/Dr._Strangelove",
    "photo": "https://upload.wikimedia.org/wikipedia/en/e/e6/Dr._Strangelove_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Mary Poppins": {
    "url": "https://en.wikipedia.org/wiki/Mary_Poppins_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/78/Marypoppins.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Le Bon, la Brute et le Truand": {
    "url": "https://en.wikipedia.org/wiki/The_Good%2C_the_Bad_and_the_Ugly",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/45/Good_the_bad_and_the_ugly_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "La Grande Vadrouille": {
    "url": "https://en.wikipedia.org/wiki/La_Grande_Vadrouille",
    "photo": "https://upload.wikimedia.org/wikipedia/en/e/e8/La_Grande_Vadrouille_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Le Lauréat": {
    "url": "https://en.wikipedia.org/wiki/The_Graduate",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/8b/Graduateposter67.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "2001 : L'Odyssée de l'espace": {
    "url": "https://en.wikipedia.org/wiki/2001%3A_A_Space_Odyssey",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/11/2001_A_Space_Odyssey_%281968%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Il était une fois dans l'Ouest": {
    "url": "https://en.wikipedia.org/wiki/Once_Upon_a_Time_in_the_West",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/a2/Once_upon_a_Time_in_the_West.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "La Nuit des morts-vivants": {
    "url": "https://en.wikipedia.org/wiki/Night_of_the_Living_Dead",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/91/Night_of_the_Living_Dead_%281968%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Le Cercle rouge": {
    "url": "https://en.wikipedia.org/wiki/Le_Cercle_Rouge",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/a3/Lecerclerouge.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Orange mécanique": {
    "url": "https://en.wikipedia.org/wiki/A_Clockwork_Orange_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/73/A_Clockwork_Orange_%281971%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Le Parrain": {
    "url": "https://en.wikipedia.org/wiki/The_Godfather",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/1c/Godfather_ver1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Le Parrain, 2e partie": {
    "url": "https://en.wikipedia.org/wiki/The_Godfather_Part_II",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/03/Godfather_part_ii.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "L'Exorciste": {
    "url": "https://en.wikipedia.org/wiki/The_Exorcist",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/7b/Exorcist_ver2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Les Aventures de Rabbi Jacob": {
    "url": "https://en.wikipedia.org/wiki/The_Mad_Adventures_of_Rabbi_Jacob",
    "photo": "https://upload.wikimedia.org/wikipedia/en/3/38/The_Mad_Adventures_of_Rabbi_Jacob.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Les Valseuses": {
    "url": "https://en.wikipedia.org/wiki/Going_Places_(1974_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/0d/Les_Valseuses.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Les Dents de la mer": {
    "url": "https://en.wikipedia.org/wiki/Jaws_(film)",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Jaws_movie_poster.jpg/330px-Jaws_movie_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Vol au-dessus d'un nid de coucou": {
    "url": "https://en.wikipedia.org/wiki/One_Flew_Over_the_Cuckoo's_Nest_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/26/One_Flew_Over_the_Cuckoo%27s_Nest_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Monty Python : Sacré Graal !": {
    "url": "https://en.wikipedia.org/wiki/Monty_Python_and_the_Holy_Grail",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/0/08/Monty-Python-1975-poster.png/330px-Monty-Python-1975-poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Taxi Driver": {
    "url": "https://en.wikipedia.org/wiki/Taxi_Driver",
    "photo": "https://upload.wikimedia.org/wikipedia/en/3/33/Taxi_Driver_%281976_film_poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Rocky": {
    "url": "https://en.wikipedia.org/wiki/Rocky",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/18/Rocky_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Star Wars": {
    "url": "https://en.wikipedia.org/wiki/Star_Wars_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/87/StarWarsMoviePoster1977.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "L'Empire contre-attaque": {
    "url": "https://en.wikipedia.org/wiki/The_Empire_Strikes_Back",
    "photo": "https://upload.wikimedia.org/wikipedia/en/3/3f/The_Empire_Strikes_Back_%281980_film%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Rencontres du troisième type": {
    "url": "https://en.wikipedia.org/wiki/Close_Encounters_of_the_Third_Kind",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/ba/Close_Encounters_of_the_Third_Kind_%281977%29_theatrical_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Annie Hall": {
    "url": "https://en.wikipedia.org/wiki/Annie_Hall",
    "photo": "https://upload.wikimedia.org/wikipedia/en/e/e6/Anniehallposter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Grease": {
    "url": "https://en.wikipedia.org/wiki/Grease_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/e/e2/Grease_ver2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Halloween": {
    "url": "https://en.wikipedia.org/wiki/Halloween_(1978_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/af/Halloween_%281978%29_theatrical_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Alien": {
    "url": "https://en.wikipedia.org/wiki/Alien_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/c3/Alien_movie_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Apocalypse Now": {
    "url": "https://en.wikipedia.org/wiki/Apocalypse_Now",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/c2/Apocalypse_Now_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Mad Max": {
    "url": "https://en.wikipedia.org/wiki/Mad_Max_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/5a/MadMazAus.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "La Cage aux folles": {
    "url": "https://en.wikipedia.org/wiki/La_Cage_aux_Folles_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/e/ea/Cage-aux-folles-la-french-movie-poster-md.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Les Bronzés font du ski": {
    "url": "https://en.wikipedia.org/wiki/French_Fried_Vacation_2",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/8f/Les_bronz%C3%A9s_font_du_ski.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Shining": {
    "url": "https://en.wikipedia.org/wiki/The_Shining_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/1d/The_Shining_%281980%29_U.K._release_poster_-_The_tide_of_terror_that_swept_America_IS_HERE.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Raging Bull": {
    "url": "https://en.wikipedia.org/wiki/Raging_Bull",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/5f/Raging_Bull_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "The Blues Brothers": {
    "url": "https://en.wikipedia.org/wiki/The_Blues_Brothers_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/ae/Bluesbrothersmovieposter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Les Aventuriers de l'arche perdue": {
    "url": "https://en.wikipedia.org/wiki/Raiders_of_the_Lost_Ark",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/4c/Raiders_of_the_Lost_Ark.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "E.T. l'extra-terrestre": {
    "url": "https://en.wikipedia.org/wiki/E.T._the_Extra-Terrestrial",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/66/E_t_the_extra_terrestrial_ver3.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Blade Runner": {
    "url": "https://en.wikipedia.org/wiki/Blade_Runner",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/9f/Blade_Runner_%281982_poster%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "The Thing": {
    "url": "https://en.wikipedia.org/wiki/The_Thing_(1982_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/e/e3/The_Thing_%281982_film%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Rambo": {
    "url": "https://en.wikipedia.org/wiki/First_Blood",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/d6/First_blood_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Le père Noël est une ordure": {
    "url": "https://en.wikipedia.org/wiki/Santa_Claus_Is_a_Stinker",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/27/Le_p%C3%A8re_No%C3%ABl_est_une_ordure.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "La Boum": {
    "url": "https://en.wikipedia.org/wiki/La_Boum",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/25/La_Boum_1982_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Scarface": {
    "url": "https://en.wikipedia.org/wiki/Scarface_(1983_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/71/Scarface_-_1983_film.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Terminator": {
    "url": "https://en.wikipedia.org/wiki/The_Terminator",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/6d/The_Terminator.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "SOS Fantômes": {
    "url": "https://en.wikipedia.org/wiki/Ghostbusters",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/2f/Ghostbusters_%281984%29_theatrical_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Les Griffes de la nuit": {
    "url": "https://en.wikipedia.org/wiki/A_Nightmare_on_Elm_Street",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/fa/A_Nightmare_on_Elm_Street_%281984%29_theatrical_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Gremlins": {
    "url": "https://en.wikipedia.org/wiki/Gremlins",
    "photo": "https://upload.wikimedia.org/wikipedia/en/3/3d/Gremlins1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Amadeus": {
    "url": "https://en.wikipedia.org/wiki/Amadeus_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/2f/Amadeusmov.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Retour vers le futur": {
    "url": "https://en.wikipedia.org/wiki/Back_to_the_Future",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/d2/Back_to_the_Future.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Les Goonies": {
    "url": "https://en.wikipedia.org/wiki/The_Goonies",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/c6/The_Goonies.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Breakfast Club": {
    "url": "https://en.wikipedia.org/wiki/The_Breakfast_Club",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/d1/The_Breakfast_Club_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Subway": {
    "url": "https://en.wikipedia.org/wiki/Subway_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/22/Subway_affiche.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Top Gun": {
    "url": "https://en.wikipedia.org/wiki/Top_Gun",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/46/Top_Gun_Movie.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Aliens, le retour": {
    "url": "https://en.wikipedia.org/wiki/Aliens_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/fb/Aliens_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Platoon": {
    "url": "https://fr.wikipedia.org/wiki/Platoon",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Platoon_1986_logo.png/330px-Platoon_1986_logo.png?utm_source=fr.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "37°2 le matin": {
    "url": "https://en.wikipedia.org/wiki/Betty_Blue",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/9d/Betty_blue_ver2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Full Metal Jacket": {
    "url": "https://en.wikipedia.org/wiki/Full_Metal_Jacket",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/99/Full_Metal_Jacket_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Predator": {
    "url": "https://en.wikipedia.org/wiki/Predator_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/95/Predator_Movie.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "RoboCop": {
    "url": "https://en.wikipedia.org/wiki/RoboCop",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/16/RoboCop_%281987%29_theatrical_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Dirty Dancing": {
    "url": "https://en.wikipedia.org/wiki/Dirty_Dancing",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/00/Dirty_Dancing.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Au revoir les enfants": {
    "url": "https://en.wikipedia.org/wiki/Au_revoir_les_enfants",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/90/Goodbye%2C_children_film.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Piège de cristal": {
    "url": "https://en.wikipedia.org/wiki/Die_Hard",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/ca/Die_Hard_%281988_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Rain Man": {
    "url": "https://en.wikipedia.org/wiki/Rain_Man",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/b2/Rain_Man_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Akira": {
    "url": "https://en.wikipedia.org/wiki/Akira_(1988_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/5d/AKIRA_%281988_poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Mon voisin Totoro": {
    "url": "https://en.wikipedia.org/wiki/My_Neighbor_Totoro",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/02/My_Neighbor_Totoro_-_Tonari_no_Totoro_%28Movie_Poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Le Grand Bleu": {
    "url": "https://en.wikipedia.org/wiki/The_Big_Blue",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/93/The_Big_Blue_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Qui veut la peau de Roger Rabbit": {
    "url": "https://en.wikipedia.org/wiki/Who_Framed_Roger_Rabbit",
    "photo": "https://upload.wikimedia.org/wikipedia/en/3/32/Movie_poster_who_framed_roger_rabbit.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Le Cercle des poètes disparus": {
    "url": "https://en.wikipedia.org/wiki/Dead_Poets_Society",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/86/Dead_poets_society.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Quand Harry rencontre Sally": {
    "url": "https://en.wikipedia.org/wiki/When_Harry_Met_Sally...",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/1c/WhenHarryMetSallyPoster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Batman": {
    "url": "https://en.wikipedia.org/wiki/Batman_(1989_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/5a/Batman_%281989%29_theatrical_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Les Affranchis": {
    "url": "https://en.wikipedia.org/wiki/Goodfellas",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/7b/Goodfellas.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Edward aux mains d'argent": {
    "url": "https://en.wikipedia.org/wiki/Edward_Scissorhands",
    "photo": "https://upload.wikimedia.org/wikipedia/en/3/3b/Edwardscissorhandsposter.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Pretty Woman": {
    "url": "https://en.wikipedia.org/wiki/Pretty_Woman",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/b6/Pretty_woman_movie.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Maman, j'ai raté l'avion": {
    "url": "https://en.wikipedia.org/wiki/Home_Alone",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/76/Home_alone_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Cyrano de Bergerac": {
    "url": "https://en.wikipedia.org/wiki/Cyrano_de_Bergerac_(1990_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/4f/Cyrano1990.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Le Silence des agneaux": {
    "url": "https://en.wikipedia.org/wiki/The_Silence_of_the_Lambs_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/86/The_Silence_of_the_Lambs_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Terminator 2 : Le Jugement dernier": {
    "url": "https://en.wikipedia.org/wiki/Terminator_2%3A_Judgment_Day",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/5e/Terminator_2-Judgment_Day.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Thelma et Louise": {
    "url": "https://en.wikipedia.org/wiki/Thelma_%26_Louise",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/8f/Thelma_%26_Louise_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Reservoir Dogs": {
    "url": "https://en.wikipedia.org/wiki/Reservoir_Dogs",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/01/Reservoir_Dogs.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Impitoyable": {
    "url": "https://en.wikipedia.org/wiki/Unforgiven",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/4e/Unforgiven_2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Les Visiteurs": {
    "url": "https://en.wikipedia.org/wiki/Les_Visiteurs",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/c3/PosterVisituers.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Jurassic Park": {
    "url": "https://en.wikipedia.org/wiki/Jurassic_Park",
    "photo": "https://upload.wikimedia.org/wikipedia/en/e/e7/Jurassic_Park_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "La Liste de Schindler": {
    "url": "https://en.wikipedia.org/wiki/Schindler's_List",
    "photo": "https://upload.wikimedia.org/wikipedia/en/3/38/Schindler%27s_List_movie.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Un jour sans fin": {
    "url": "https://en.wikipedia.org/wiki/Groundhog_Day_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/b1/Groundhog_Day_%28movie_poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "L'Étrange Noël de monsieur Jack": {
    "url": "https://en.wikipedia.org/wiki/The_Nightmare_Before_Christmas",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/9a/The_nightmare_before_christmas_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Pulp Fiction": {
    "url": "https://en.wikipedia.org/wiki/Pulp_Fiction",
    "photo": "https://upload.wikimedia.org/wikipedia/en/3/3b/Pulp_Fiction_%281994%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Forrest Gump": {
    "url": "https://en.wikipedia.org/wiki/Forrest_Gump",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/67/Forrest_Gump_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Les Évadés": {
    "url": "https://en.wikipedia.org/wiki/The_Shawshank_Redemption",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/81/ShawshankRedemptionMoviePoster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Léon": {
    "url": "https://en.wikipedia.org/wiki/L%C3%A9on%3A_The_Professional",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/03/Leon-poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Le Roi lion": {
    "url": "https://en.wikipedia.org/wiki/The_Lion_King",
    "photo": "https://upload.wikimedia.org/wikipedia/en/3/3d/The_Lion_King_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Heat": {
    "url": "https://en.wikipedia.org/wiki/Heat_(1995_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/6c/Heatposter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Seven": {
    "url": "https://en.wikipedia.org/wiki/Seven_(1995_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/68/Seven_%28movie%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Usual Suspects": {
    "url": "https://en.wikipedia.org/wiki/The_Usual_Suspects",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/9c/Usual_suspects_ver1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Toy Story": {
    "url": "https://en.wikipedia.org/wiki/Toy_Story",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/13/Toy_Story.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "La Haine": {
    "url": "https://en.wikipedia.org/wiki/La_Haine",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/01/La_Haine_%281995_movie_poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Braveheart": {
    "url": "https://en.wikipedia.org/wiki/Braveheart",
    "photo": "https://upload.wikimedia.org/wikipedia/en/e/e1/Braveheart_film_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Ghost in the Shell": {
    "url": "https://en.wikipedia.org/wiki/Ghost_in_the_Shell_(1995_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/ca/Ghostintheshellposter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Trainspotting": {
    "url": "https://en.wikipedia.org/wiki/Trainspotting_(film)",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/7/71/Trainspotting_ver2.jpg/330px-Trainspotting_ver2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Fargo": {
    "url": "https://en.wikipedia.org/wiki/Fargo_(1996_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/3/33/Fargo_%281996_movie_poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Scream": {
    "url": "https://en.wikipedia.org/wiki/Scream_(1996_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/86/Scream_%281996_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Titanic": {
    "url": "https://en.wikipedia.org/wiki/Titanic_(1997_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/18/Titanic_%281997_film%29_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Le Cinquième Élément": {
    "url": "https://en.wikipedia.org/wiki/The_Fifth_Element",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/65/Fifth_element_poster_%281997%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Princesse Mononoké": {
    "url": "https://en.wikipedia.org/wiki/Princess_Mononoke",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/8c/Princess_Mononoke_Japanese_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "La vie est belle": {
    "url": "https://en.wikipedia.org/wiki/Life_Is_Beautiful",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/7c/Vitaebella.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Le Dîner de cons": {
    "url": "https://en.wikipedia.org/wiki/The_Dinner_Game",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/25/Le_d%C3%AEner_de_cons_%28Poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Taxi": {
    "url": "https://en.wikipedia.org/wiki/Taxi_(1998_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/7e/TaxiPoster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "The Big Lebowski": {
    "url": "https://en.wikipedia.org/wiki/The_Big_Lebowski",
    "photo": "https://upload.wikimedia.org/wikipedia/en/3/35/Biglebowskiposter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Il faut sauver le soldat Ryan": {
    "url": "https://en.wikipedia.org/wiki/Saving_Private_Ryan",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/ac/Saving_Private_Ryan_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Matrix": {
    "url": "https://en.wikipedia.org/wiki/The_Matrix",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/db/The_Matrix.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Fight Club": {
    "url": "https://en.wikipedia.org/wiki/Fight_Club",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/fc/Fight_Club_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Sixième Sens": {
    "url": "https://en.wikipedia.org/wiki/The_Sixth_Sense",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/a4/The_Sixth_Sense_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "American Beauty": {
    "url": "https://fr.wikipedia.org/wiki/American_Beauty",
    "photo": null
  },
  "Astérix et Obélix : Mission Cléopâtre": {
    "url": "https://en.wikipedia.org/wiki/Asterix_%26_Obelix%3A_Mission_Cleopatra",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/18/Mission_cleopatre_affiche.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Gladiator": {
    "url": "https://en.wikipedia.org/wiki/Gladiator_(2000_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/fb/Gladiator_%282000_film_poster%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Memento": {
    "url": "https://en.wikipedia.org/wiki/Memento_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/c7/Memento_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "In the Mood for Love": {
    "url": "https://en.wikipedia.org/wiki/In_the_Mood_for_Love",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/45/In_the_Mood_for_Love_movie.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Tigre et Dragon": {
    "url": "https://en.wikipedia.org/wiki/Crouching_Tiger%2C_Hidden_Dragon",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/27/Crouching_Tiger%2C_Hidden_Dragon_%28Chinese_poster%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Le Fabuleux Destin d'Amélie Poulain": {
    "url": "https://en.wikipedia.org/wiki/Am%C3%A9lie",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/53/Amelie_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Le Voyage de Chihiro": {
    "url": "https://en.wikipedia.org/wiki/Spirited_Away",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/db/Spirited_Away_Japanese_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Le Seigneur des anneaux : La Communauté de l'anneau": {
    "url": "https://en.wikipedia.org/wiki/The_Lord_of_the_Rings%3A_The_Fellowship_of_the_Ring",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/fb/Lord_Rings_Fellowship_Ring.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Le Seigneur des anneaux : Le Retour du roi": {
    "url": "https://en.wikipedia.org/wiki/The_Lord_of_the_Rings%3A_The_Return_of_the_King",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/48/Lord_Rings_Return_King.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Harry Potter à l'école des sorciers": {
    "url": "https://en.wikipedia.org/wiki/Harry_Potter_and_the_Philosopher's_Stone_(film)",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/7/7a/Harry_Potter_and_the_Philosopher%27s_Stone_banner.jpg/330px-Harry_Potter_and_the_Philosopher%27s_Stone_banner.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Shrek": {
    "url": "https://en.wikipedia.org/wiki/Shrek",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/7b/Shrek_%282001_animated_feature_film%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Monstres et Cie": {
    "url": "https://en.wikipedia.org/wiki/Monsters%2C_Inc.",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/63/Monsters_Inc.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Ocean's Eleven": {
    "url": "https://en.wikipedia.org/wiki/Ocean's_Eleven",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/68/Ocean%27s_Eleven_2001_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Mulholland Drive": {
    "url": "https://en.wikipedia.org/wiki/Mulholland_Drive_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/0f/Mulholland.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "La Cité de Dieu": {
    "url": "https://en.wikipedia.org/wiki/City_of_God_(2002_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/10/CidadedeDeus.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Le Pianiste": {
    "url": "https://fr.wikipedia.org/wiki/Le_Pianiste",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Stroop_Report_-_Warsaw_Ghetto_Uprising_03.jpg/330px-Stroop_Report_-_Warsaw_Ghetto_Uprising_03.jpg?utm_source=fr.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "28 jours plus tard": {
    "url": "https://en.wikipedia.org/wiki/28_Days_Later",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/e/e4/28_days_later.jpg/330px-28_days_later.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Spider-Man": {
    "url": "https://en.wikipedia.org/wiki/Spider-Man_(2002_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/6c/Spider-Man_%282002_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Old Boy": {
    "url": "https://en.wikipedia.org/wiki/Oldboy_(2003_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/67/Oldboykoreanposter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Kill Bill : Volume 1": {
    "url": "https://en.wikipedia.org/wiki/Kill_Bill%3A_Volume_1",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/2c/Kill_Bill_Volume_1.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Pirates des Caraïbes : La Malédiction du Black Pearl": {
    "url": "https://en.wikipedia.org/wiki/Pirates_of_the_Caribbean%3A_The_Curse_of_the_Black_Pearl",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/89/Pirates_of_the_Caribbean_-_The_Curse_of_the_Black_Pearl.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Le Monde de Nemo": {
    "url": "https://en.wikipedia.org/wiki/Finding_Nemo",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/29/Finding_Nemo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Lost in Translation": {
    "url": "https://en.wikipedia.org/wiki/Lost_in_Translation",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/4c/Lost_in_Translation_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Eternal Sunshine of the Spotless Mind": {
    "url": "https://en.wikipedia.org/wiki/Eternal_Sunshine_of_the_Spotless_Mind",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/a4/Eternal_Sunshine_of_the_Spotless_Mind.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Les Choristes": {
    "url": "https://en.wikipedia.org/wiki/The_Chorus_(2004_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/9c/LesChoristes.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Les Indestructibles": {
    "url": "https://en.wikipedia.org/wiki/The_Incredibles",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/27/The_Incredibles_%282004_animated_feature_film%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Shaun of the Dead": {
    "url": "https://en.wikipedia.org/wiki/Shaun_of_the_Dead",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/8/8d/Shaun_of_the_Dead_film_poster.jpg/330px-Shaun_of_the_Dead_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Batman Begins": {
    "url": "https://en.wikipedia.org/wiki/Batman_Begins",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/af/Batman_Begins_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Brice de Nice": {
    "url": "https://en.wikipedia.org/wiki/Brice_de_Nice",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/51/Brice_de_Nice_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Le Labyrinthe de Pan": {
    "url": "https://en.wikipedia.org/wiki/Pan's_Labyrinth",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/67/Pan%27s_Labyrinth.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Les Infiltrés": {
    "url": "https://en.wikipedia.org/wiki/The_Departed",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/50/Departed234.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Casino Royale": {
    "url": "https://en.wikipedia.org/wiki/Casino_Royale_(2006_film)",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/8/82/Casino_Royale_%282006_film_poster%29.jpg/330px-Casino_Royale_%282006_film_poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Le Prestige": {
    "url": "https://en.wikipedia.org/wiki/The_Prestige",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/d2/Prestige_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "OSS 117 : Le Caire, nid d'espions": {
    "url": "https://en.wikipedia.org/wiki/OSS_117%3A_Cairo%2C_Nest_of_Spies",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/85/OSS_117%2C_Le_Caire_nid_d%27espions_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Little Miss Sunshine": {
    "url": "https://en.wikipedia.org/wiki/Little_Miss_Sunshine",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/16/Little_miss_sunshine_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "No Country for Old Men": {
    "url": "https://en.wikipedia.org/wiki/No_Country_for_Old_Men",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/8b/No_Country_for_Old_Men_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "There Will Be Blood": {
    "url": "https://en.wikipedia.org/wiki/There_Will_Be_Blood",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/da/There_Will_Be_Blood_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Ratatouille": {
    "url": "https://en.wikipedia.org/wiki/Ratatouille_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/50/RatatouillePoster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "La Môme": {
    "url": "https://en.wikipedia.org/wiki/La_Vie_en_Rose_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/1c/La_Vie_en_Rose_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Persepolis": {
    "url": "https://en.wikipedia.org/wiki/Persepolis_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/0b/Persepolis_film.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "The Dark Knight": {
    "url": "https://en.wikipedia.org/wiki/The_Dark_Knight",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/1c/The_Dark_Knight_%282008_film%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "WALL-E": {
    "url": "https://en.wikipedia.org/wiki/WALL-E",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/4c/WALL-E_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Bienvenue chez les Ch'tis": {
    "url": "https://en.wikipedia.org/wiki/Welcome_to_the_Sticks",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/55/Bienvenue_chez_les_CH%27TIS.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Slumdog Millionaire": {
    "url": "https://en.wikipedia.org/wiki/Slumdog_Millionaire",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/92/Slumdog_Millionaire_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Entre les murs": {
    "url": "https://en.wikipedia.org/wiki/The_Class_(2008_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/5a/Entrelesmurs.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Iron Man": {
    "url": "https://en.wikipedia.org/wiki/Iron_Man_(2008_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/02/Iron_Man_%282008_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Avatar": {
    "url": "https://en.wikipedia.org/wiki/Avatar_(2009_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/d6/Avatar_%282009_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Inglourious Basterds": {
    "url": "https://en.wikipedia.org/wiki/Inglourious_Basterds",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/c3/Inglourious_Basterds_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Là-haut": {
    "url": "https://en.wikipedia.org/wiki/Up_(2009_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/05/Up_%282009_film%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Un prophète": {
    "url": "https://en.wikipedia.org/wiki/A_Prophet",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/d1/A_Prophet.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Very Bad Trip": {
    "url": "https://en.wikipedia.org/wiki/The_Hangover",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/b9/Hangoverposter09.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Inception": {
    "url": "https://en.wikipedia.org/wiki/Inception",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/2e/Inception_%282010%29_theatrical_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "The Social Network": {
    "url": "https://en.wikipedia.org/wiki/The_Social_Network",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/8c/The_Social_Network_film_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Black Swan": {
    "url": "https://en.wikipedia.org/wiki/Black_Swan_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/68/Black_Swan_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Des hommes et des dieux": {
    "url": "https://en.wikipedia.org/wiki/Of_Gods_and_Men_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/58/Hommes-dieux-poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Intouchables": {
    "url": "https://en.wikipedia.org/wiki/The_Intouchables",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/93/The_Intouchables.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "The Artist": {
    "url": "https://en.wikipedia.org/wiki/The_Artist_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/a4/The_Artist_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Drive": {
    "url": "https://en.wikipedia.org/wiki/Drive_(2011_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/13/Drive2011Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Une séparation": {
    "url": "https://en.wikipedia.org/wiki/A_Separation",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/41/A_Separation_%282011_film_poster%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Django Unchained": {
    "url": "https://en.wikipedia.org/wiki/Django_Unchained",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/8b/Django_Unchained_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Avengers": {
    "url": "https://en.wikipedia.org/wiki/The_Avengers_(2012_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/8a/The_Avengers_%282012_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Skyfall": {
    "url": "https://en.wikipedia.org/wiki/Skyfall",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/a/a7/Skyfall_poster.jpg/330px-Skyfall_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Amour": {
    "url": "https://en.wikipedia.org/wiki/Amour_(2012_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/95/Amour-poster-french.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Le Loup de Wall Street": {
    "url": "https://en.wikipedia.org/wiki/The_Wolf_of_Wall_Street_(2013_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/d8/The_Wolf_of_Wall_Street_%282013%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "La Vie d'Adèle": {
    "url": "https://en.wikipedia.org/wiki/Blue_Is_the_Warmest_Colour",
    "photo": "https://upload.wikimedia.org/wikipedia/en/3/3e/La_Vie_d%27Ad%C3%A8le_film_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "La Reine des neiges": {
    "url": "https://en.wikipedia.org/wiki/Frozen_(2013_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/05/Frozen_%282013_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Interstellar": {
    "url": "https://en.wikipedia.org/wiki/Interstellar_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "The Grand Budapest Hotel": {
    "url": "https://en.wikipedia.org/wiki/The_Grand_Budapest_Hotel",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/1c/The_Grand_Budapest_Hotel.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Whiplash": {
    "url": "https://en.wikipedia.org/wiki/Whiplash_(2014_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/01/Whiplash_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Qu'est-ce qu'on a fait au Bon Dieu ?": {
    "url": "https://en.wikipedia.org/wiki/Serial_(Bad)_Weddings",
    "photo": "https://upload.wikimedia.org/wikipedia/en/e/e0/Qu%27est-ce_qu%27on_a_fait_au_bon_dieu%3F_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Mad Max: Fury Road": {
    "url": "https://en.wikipedia.org/wiki/Mad_Max%3A_Fury_Road",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/6e/Mad_Max_Fury_Road.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Vice-Versa": {
    "url": "https://en.wikipedia.org/wiki/Inside_Out",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/0a/Inside_Out_%282015_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Spotlight": {
    "url": "https://en.wikipedia.org/wiki/Spotlight_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/f3/Spotlight_%28film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "The Revenant": {
    "url": "https://en.wikipedia.org/wiki/The_Revenant_(2015_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/b6/The_Revenant_2015_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "La La Land": {
    "url": "https://en.wikipedia.org/wiki/La_La_Land",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/ab/La_La_Land_%28film%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Moonlight": {
    "url": "https://en.wikipedia.org/wiki/Moonlight_(2016_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/84/Moonlight_%282016_film%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Your Name": {
    "url": "https://en.wikipedia.org/wiki/Your_Name",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/0b/Your_Name_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Get Out": {
    "url": "https://en.wikipedia.org/wiki/Get_Out",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/a3/Get_Out_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Blade Runner 2049": {
    "url": "https://en.wikipedia.org/wiki/Blade_Runner_2049",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/9b/Blade_Runner_2049_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Call Me by Your Name": {
    "url": "https://en.wikipedia.org/wiki/Call_Me_by_Your_Name_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/c9/CallMeByYourName2017.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "120 battements par minute": {
    "url": "https://en.wikipedia.org/wiki/BPM_(Beats_per_Minute)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/af/120_battements_par_minute.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Spider-Man : New Generation": {
    "url": "https://en.wikipedia.org/wiki/Spider-Man%3A_Into_the_Spider-Verse",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/fa/Spider-Man_Into_the_Spider-Verse_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Roma": {
    "url": "https://en.wikipedia.org/wiki/Roma_(2018_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/85/Roma_theatrical_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Parasite": {
    "url": "https://en.wikipedia.org/wiki/Parasite_(2019_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/53/Parasite_%282019_film%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Joker": {
    "url": "https://en.wikipedia.org/wiki/Joker_(2019_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/e/e1/Joker_%282019_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Avengers: Endgame": {
    "url": "https://en.wikipedia.org/wiki/Avengers%3A_Endgame",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/0d/Avengers_Endgame_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Once Upon a Time… in Hollywood": {
    "url": "https://en.wikipedia.org/wiki/Once_Upon_a_Time_in_Hollywood",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/a6/Once_Upon_a_Time_in_Hollywood_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Les Misérables": {
    "url": "https://en.wikipedia.org/wiki/Les_Mis%C3%A9rables_(2019_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/05/Les_Mis%C3%A9rables_2019_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Portrait de la jeune fille en feu": {
    "url": "https://en.wikipedia.org/wiki/Portrait_of_a_Lady_on_Fire",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/cb/Portrait_of_a_Lady_on_Fire.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Dune": {
    "url": "https://en.wikipedia.org/wiki/Dune_(2021_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/8e/Dune_%282021_film%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Titane": {
    "url": "https://en.wikipedia.org/wiki/Titane",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/01/Titane_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Everything Everywhere All at Once": {
    "url": "https://en.wikipedia.org/wiki/Everything_Everywhere_All_at_Once",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/1e/Everything_Everywhere_All_at_Once.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Top Gun: Maverick": {
    "url": "https://en.wikipedia.org/wiki/Top_Gun%3A_Maverick",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/13/Top_Gun_Maverick_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Oppenheimer": {
    "url": "https://en.wikipedia.org/wiki/Oppenheimer_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/4a/Oppenheimer_%28film%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Barbie": {
    "url": "https://en.wikipedia.org/wiki/Barbie_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/0b/Barbie_2023_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Anatomie d'une chute": {
    "url": "https://en.wikipedia.org/wiki/Anatomy_of_a_Fall",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/88/Anatomy_of_a_Fall_%282023%29_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Le Garçon et le Héron": {
    "url": "https://en.wikipedia.org/wiki/The_Boy_and_the_Heron",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/41/How_Do_You_Live_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Le Comte de Monte-Cristo": {
    "url": "https://en.wikipedia.org/wiki/The_Count_of_Monte_Cristo_(2024_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/d0/Le_Comte_de_Monte-Cristo_2024_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Anora": {
    "url": "https://en.wikipedia.org/wiki/Anora",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/2b/Anora_%282024_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Dune, deuxième partie": {
    "url": "https://en.wikipedia.org/wiki/Dune%3A_Part_Two",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/52/Dune_Part_Two_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Emilia Pérez": {
    "url": "https://en.wikipedia.org/wiki/Emilia_P%C3%A9rez",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/29/Emilia_P%C3%A9rez_film_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "L'Amour ouf": {
    "url": "https://fr.wikipedia.org/wiki/L'Amour_ouf",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/L%27Amour_ouf_%282024_film%29_-_logo.png/330px-L%27Amour_ouf_%282024_film%29_-_logo.png?utm_source=fr.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Le Bonheur est dans le pré": {
    "url": "https://en.wikipedia.org/wiki/Happiness_Is_in_the_Field",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/0f/Happiness_Is_in_the_Field_French_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "La Vie est un long fleuve tranquille": {
    "url": "https://en.wikipedia.org/wiki/Life_Is_a_Long_Quiet_River",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/5b/La_Vie_est_un_long_fleuve_tranquille.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Jean de Florette": {
    "url": "https://en.wikipedia.org/wiki/Jean_de_Florette",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/8f/Jean_de_Florette.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Les Tontons flingueurs": {
    "url": "https://fr.wikipedia.org/wiki/Les_Tontons_flingueurs",
    "photo": null
  },
  "Le Corniaud": {
    "url": "https://en.wikipedia.org/wiki/The_Sucker",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/7b/Le_Corniaud_%28movie_poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Les Demoiselles de Rochefort": {
    "url": "https://en.wikipedia.org/wiki/The_Young_Girls_of_Rochefort",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/06/The_Young_Girls_of_Rochefort.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Le Mépris": {
    "url": "https://en.wikipedia.org/wiki/Contempt_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/15/1963_Le_mepris_1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Jules et Jim": {
    "url": "https://en.wikipedia.org/wiki/Jules_and_Jim",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/2e/Jules_et_jim_affiche.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "La Grande Illusion": {
    "url": "https://en.wikipedia.org/wiki/La_Grande_Illusion",
    "photo": "https://upload.wikimedia.org/wikipedia/en/3/33/GrandeIllusion.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Les Enfants du paradis": {
    "url": "https://en.wikipedia.org/wiki/Children_of_Paradise",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/1/12/Childrenofparadise.png/330px-Childrenofparadise.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Le Salaire de la peur": {
    "url": "https://en.wikipedia.org/wiki/The_Wages_of_Fear",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/f4/SalairedelapeurR350.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Mon oncle": {
    "url": "https://en.wikipedia.org/wiki/Mon_Oncle",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/cc/Mononcle_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "La Planète des singes": {
    "url": "https://en.wikipedia.org/wiki/Planet_of_the_Apes_(1968_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/fd/PlanetoftheapesPoster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Bonnie et Clyde": {
    "url": "https://en.wikipedia.org/wiki/Bonnie_and_Clyde_(film)",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Bonnie_and_Clyde_%281967_teaser_poster%29.jpg/330px-Bonnie_and_Clyde_%281967_teaser_poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Easy Rider": {
    "url": "https://en.wikipedia.org/wiki/Easy_Rider",
    "photo": "https://upload.wikimedia.org/wikipedia/en/3/32/EasyRider.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Voyage au bout de l'enfer": {
    "url": "https://en.wikipedia.org/wiki/The_Deer_Hunter",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/57/The_Deer_Hunter_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Mission impossible": {
    "url": "https://en.wikipedia.org/wiki/Mission%3A_Impossible_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/e/e1/MissionImpossiblePoster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Jackie Brown": {
    "url": "https://en.wikipedia.org/wiki/Jackie_Brown",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/89/Jackie_Brown_%281997%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Le Projet Blair Witch": {
    "url": "https://en.wikipedia.org/wiki/The_Blair_Witch_Project",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/26/Blair_Witch_Project.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Requiem for a Dream": {
    "url": "https://en.wikipedia.org/wiki/Requiem_for_a_Dream",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/92/Requiem_for_a_dream.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Le Dernier Samouraï": {
    "url": "https://en.wikipedia.org/wiki/The_Last_Samurai",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/c6/The_Last_Samurai.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Million Dollar Baby": {
    "url": "https://en.wikipedia.org/wiki/Million_Dollar_Baby",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/d3/Million_Dollar_Baby_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Saw": {
    "url": "https://en.wikipedia.org/wiki/Saw_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/56/Saw_official_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "V pour Vendetta": {
    "url": "https://en.wikipedia.org/wiki/V_for_Vendetta_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/9f/Vforvendettamov.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Le Secret de Brokeback Mountain": {
    "url": "https://en.wikipedia.org/wiki/Brokeback_Mountain",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/a1/Brokeback_mountain.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Les Fils de l'homme": {
    "url": "https://en.wikipedia.org/wiki/Children_of_Men",
    "photo": "https://thumb.wikimedia.org/wikipedia/en/thumb/f/fc/Children_of_men_ver4.jpg/330px-Children_of_men_ver4.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Into the Wild": {
    "url": "https://en.wikipedia.org/wiki/Into_the_Wild_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/dc/Into_the_Wild_%282007_film_poster%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "District 9": {
    "url": "https://en.wikipedia.org/wiki/District_9",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/d7/District_nine_ver2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Shutter Island": {
    "url": "https://en.wikipedia.org/wiki/Shutter_Island_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/76/Shutterislandposter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Le Discours d'un roi": {
    "url": "https://en.wikipedia.org/wiki/The_King's_Speech",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/4a/The_King%27s_Speech_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Gone Girl": {
    "url": "https://en.wikipedia.org/wiki/Gone_Girl_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/05/Gone_Girl_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Birdman": {
    "url": "https://en.wikipedia.org/wiki/Birdman_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/63/Birdman_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Premier Contact": {
    "url": "https://en.wikipedia.org/wiki/Arrival_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/df/Arrival%2C_Movie_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Dunkerque": {
    "url": "https://en.wikipedia.org/wiki/Dunkirk_(2017_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/15/Dunkirk_Film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Coco": {
    "url": "https://en.wikipedia.org/wiki/Coco_(2017_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/98/Coco_%282017_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Black Panther": {
    "url": "https://en.wikipedia.org/wiki/Black_Panther_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/d6/Black_Panther_%28film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Mission impossible : Fallout": {
    "url": "https://en.wikipedia.org/wiki/Mission%3A_Impossible_%E2%80%93_Fallout",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/ff/MI_%E2%80%93_Fallout.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "John Wick": {
    "url": "https://en.wikipedia.org/wiki/John_Wick_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/98/John_Wick_TeaserPoster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Conjuring : Les Dossiers Warren": {
    "url": "https://en.wikipedia.org/wiki/The_Conjuring",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/8c/The_Conjuring_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "It Follows": {
    "url": "https://en.wikipedia.org/wiki/It_Follows",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/9e/It_Follows_%28poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Grave": {
    "url": "https://en.wikipedia.org/wiki/Raw_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/d2/Raw_%28film%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Rosemary's Baby": {
    "url": "https://en.wikipedia.org/wiki/Rosemary's_Baby_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/e/ef/Rosemarys_baby_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Massacre à la tronçonneuse": {
    "url": "https://en.wikipedia.org/wiki/The_Texas_Chain_Saw_Massacre",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/a0/The_Texas_Chain_Saw_Massacre_%281974%29_theatrical_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Evil Dead": {
    "url": "https://en.wikipedia.org/wiki/The_Evil_Dead",
    "photo": "https://upload.wikimedia.org/wikipedia/en/7/7d/Evil_dead_ver1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Retour vers le futur II": {
    "url": "https://en.wikipedia.org/wiki/Back_to_the_Future_Part_II",
    "photo": "https://upload.wikimedia.org/wikipedia/en/c/c2/Back_to_the_Future_Part_II.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Indiana Jones et la Dernière Croisade": {
    "url": "https://en.wikipedia.org/wiki/Indiana_Jones_and_the_Last_Crusade",
    "photo": "https://upload.wikimedia.org/wikipedia/en/8/8c/Indiana_Jones_and_the_Last_Crusade.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Le Sens de la fête": {
    "url": "https://en.wikipedia.org/wiki/C'est_la_vie!_(2017_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/be/Le_sens_de_la_f%C3%AAte_C%27est_la_vie%21.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Le Prénom": {
    "url": "https://en.wikipedia.org/wiki/What's_in_a_Name%3F_(2012_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/07/WhatsInANamePoster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "OSS 117 : Rio ne répond plus": {
    "url": "https://en.wikipedia.org/wiki/OSS_117%3A_Lost_in_Rio",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/dd/OSS_117Rio.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Le Grand Blond avec une chaussure noire": {
    "url": "https://en.wikipedia.org/wiki/The_Tall_Blond_Man_with_One_Black_Shoe",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/53/The_Tall_Blond_Man_with_One_Black_Shoe.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Les Bronzés": {
    "url": "https://en.wikipedia.org/wiki/French_Fried_Vacation",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/9e/Les_bronzes.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "La Cité de la peur": {
    "url": "https://en.wikipedia.org/wiki/La_Cit%C3%A9_de_la_peur",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/ac/La_Cit%C3%A9_de_la_peur.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Kaamelott : Premier Volet": {
    "url": "https://en.wikipedia.org/wiki/Kaamelott%3A_The_First_Chapter",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/60/Kaamelott_-_Premier_Volet_%28poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Astérix et Obélix contre César": {
    "url": "https://en.wikipedia.org/wiki/Asterix_and_Obelix_vs._Caesar",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/d3/Asterix_obelix_cesar.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Kirikou et la Sorcière": {
    "url": "https://en.wikipedia.org/wiki/Kirikou_and_the_Sorceress",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/bc/Kirikou_et_la_sorci%C3%A8re.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Les Triplettes de Belleville": {
    "url": "https://en.wikipedia.org/wiki/The_Triplets_of_Belleville",
    "photo": "https://upload.wikimedia.org/wikipedia/en/9/9e/Triplets_of_Belleville-Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Le Château dans le ciel": {
    "url": "https://en.wikipedia.org/wiki/Castle_in_the_Sky",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/f5/Castle_in_the_Sky_%281986%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Le Château ambulant": {
    "url": "https://en.wikipedia.org/wiki/Howl's_Moving_Castle_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/a/a0/Howls-moving-castleposter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Blanche-Neige et les Sept Nains": {
    "url": "https://en.wikipedia.org/wiki/Snow_White_and_the_Seven_Dwarfs_(film)",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Snow_White_and_the_Seven_Dwarfs_%28Style_B%29_poster.jpg/330px-Snow_White_and_the_Seven_Dwarfs_%28Style_B%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  },
  "Le Livre de la jungle": {
    "url": "https://en.wikipedia.org/wiki/The_Jungle_Book_(1967_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/1/1d/Thejunglebook_movieposter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Aladdin": {
    "url": "https://en.wikipedia.org/wiki/Aladdin_(1992_Disney_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/b/bd/Aladdin_%281992_Disney_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "La Belle et la Bête (Disney)": {
    "url": "https://en.wikipedia.org/wiki/Beauty_and_the_Beast_(1991_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/5/5e/Beauty_and_the_Beast_%281991_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Toy Story 3": {
    "url": "https://en.wikipedia.org/wiki/Toy_Story_3",
    "photo": "https://upload.wikimedia.org/wikipedia/en/6/69/Toy_Story_3_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Chinatown": {
    "url": "https://en.wikipedia.org/wiki/Chinatown_(1974_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/3/38/Chinatownposter1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Delicatessen": {
    "url": "https://en.wikipedia.org/wiki/Delicatessen_(1991_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/0/04/Delicatessen2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Gravity": {
    "url": "https://en.wikipedia.org/wiki/Gravity_(2013_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/f/f6/Gravity_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Her": {
    "url": "https://en.wikipedia.org/wiki/Her_(2013_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/4/44/Her2013Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Elephant Man": {
    "url": "https://en.wikipedia.org/wiki/The_Elephant_Man_(1980_film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/2/27/TheElephantManposter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },
  "Hérédité": {
    "url": "https://en.wikipedia.org/wiki/Hereditary_(film)",
    "photo": "https://upload.wikimedia.org/wikipedia/en/d/d9/Hereditary.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  }
};
