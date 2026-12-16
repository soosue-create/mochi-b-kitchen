/* Mochi B. Kitchen: all posts, hacks and guides live here.
   Recipes are in POSTS, kitchen hacks in TIPS, longer Kitchen Hacks guides in GUIDES, product links in PRODUCTS.
   After editing, Vercel runs build.mjs, which makes one real page per post for Google. */
(function(G){
"use strict";
const P = "https://www.golaa.com.my/product-page/";
const W = id=>`https://static.wixstatic.com/media/${id}/v1/fit/w_500,h_500,q_90/file.jpg`;
const PRODUCTS = {
 hagensP810:{brand:"Hagen's",name:"P810 PFAS-Free 3D Embossed Parchment Paper",url:P+"hagen-s-p810-parchment-paper-3d-embossed-non-stick-parchment-paper-6-boxes",img:W("49b93d_482caf0e8afb46ed8910f6aabd832357~mv2.jpg")},
 hagensP450:{brand:"Hagen's",name:"P450 Parchment Paper",url:P+"6-rolls-hagen-s-p450-parchment-paper",img:W("ff1b7d_dd7db9ec591c46eda74c4b6f75f5f9fa~mv2.jpg")},
 hagensVG7:{brand:"Hagen's",name:"VG7 Powder-Free Vinyl Gloves",url:P+"10-boxes-hagen-s-vg7-powder-free-vinyl-gloves",img:W("ff1b7d_c74e39bcdea543c2ada1eedda8e83717~mv2.jpg")},
 hagensV101:{brand:"Hagen's",name:"V101 Kitchen Cloth",url:P+"hagen-s-v101-kitchen-cloth-10-boxes",img:W("ff1b7d_2f94a66559ac4bd39d6803d224b3f96e~mv2.jpg")},
 kobensFZ:{brand:"KoBens",name:"FZ4510 Freezer Paper",url:P+"kobens-fz4510-freezerpaper-carton-deal",img:W("ff1b7d_64af5f32d93c4e1badc587ab848bf758~mv2.jpg")},
 kobensB533:{brand:"KoBens",name:"B533 Pink Butcher Paper",url:P+"kobens-b533-pink-butcher-paper-6-rolls",img:W("49b93d_f389863e8e1c485d9c1f4718c5000309~mv2.jpg")},
 kobensHG110:{brand:"KoBens",name:"HG110 HDPE Gloves",url:P+"carton-deal-5000pcs-kobens-hg110-hdpe-gloves",img:W("ff1b7d_a5a0e7b1cfc5439cabb2d5e9222499ff~mv2.jpg")},
 kobensV101:{brand:"KoBens",name:"V101 3rd Generation Kitchen Cloth",url:P+"kobens-v101-3rd-generation-kitchen-cloth-10-boxes-x-24pcs",img:W("49b93d_dec5443e9d0a42fda069df1d622cde2c~mv2.jpg")},
 jishinsLiner:{brand:"Jishins",name:"Tempura Paper Liner",url:P+"2000-pcs-jishins-tempura-paper-liner",img:W("ff1b7d_2a359df07d3b43c6a89a44cc2e701cf5~mv2.jpg")},
 jishinsOil:{brand:"Jishins",name:"Oil-Absorbent Gourmet Paper",url:P+"jishins-oil-absorbent-gourmet-paper-cartondealdeal",img:W("ff1b7d_cbe8493fb6034a56ba1ba548f3ff4048~mv2.jpg")},
 nagaawaM75:{brand:"Nagaawa",name:"M75 Aluminium Foil",url:P+"nagaawa-m75-aluminium-foil-6-rolls",img:W("49b93d_0a01188bc04d4d1d9cb9e5b00ec4cfd1~mv2.jpg")},
 nagaawaF300:{brand:"Nagaawa",name:"F300 Cling Film",url:P+"nagaawa-f300-cling-film-6-rolls",img:W("49b93d_7a310a1d6ae44645a4681745a02e72f2~mv2.jpg")},
 hagensP500:{brand:"Hagen's",name:"P500 Parchment Paper (Jumbo Roll)",url:P+"6-rolls-hagens-p500-parchment-paper-jumbo-roll",img:W("ff1b7d_693327c46e6340038f3652a9893e4ca6~mv2.jpg")},
 hagensP6040:{brand:"Hagen's",name:"P6040 Parchment Sheets",url:P+"hagens-pp6040-parchment-sheet-cartondeal",img:W("49b93d_175f240eaee7468cacb0c75794917651~mv2.jpg")},
 hagensVG8K:{brand:"Hagen's",name:"VG8K Powder-Free Vinyl Gloves",url:P+"10-boxes-hagen-s-vg8k-powder-free-vinyl-gloves",img:W("ff1b7d_0d3a78f36fd041b18bbc8a8485b4567d~mv2.jpg")},
 blueskyHDPE:{brand:"BlueSky",name:"Disposable HDPE Plastic Gloves",url:P+"bluesky-hdpe-gloves",img:W("ff1b7d_590de9e96d164573985af91afee441b2~mv2.jpg")},
 kobensF1300:{brand:"KoBens",name:"F1300 Cling Film",url:P+"kobensf3030-clingfilm-carton-deal",img:W("ff1b7d_9c750aadf5e1472d97a581739e5d8ad2~mv2.jpg")},
 classiwipesCW501:{brand:"Classiwipes",name:"CW501 Wet Wipes (3X thick)",url:P+"960pcs-classiwipes-501-restaurant-individually-wrapped-wet-wipes",img:W("ff1b7d_309f780d0d0d4cb5b655a431cccbd848~mv2.jpg")},
 nagaawaF600:{brand:"Nagaawa",name:"F600 Cling Film",url:P+"nagaawa-f600-cling-film-6-rolls",img:W("49b93d_05dd7fef8b4041be92ba93083ccba9b0~mv2.jpg")},
 classiwipesCW308:{brand:"Classiwipes",name:"CW308 Wet Wipes (2X thick)",url:P+"1-008-classiwipes-308-restaurant-individually-wrapped-wet-wipes",img:W("ff1b7d_2834c934a9c14b1bab2dd323acc420a2~mv2.jpg")},
 kobensP300:{brand:"KoBens",name:"P300 Parchment Paper",url:P+"kobens-p300-parchmentpaper",img:W("ff1b7d_715e56ebf01c400c96455b09b84e477a~mv2.jpg")},
 classiwipesCW301:{brand:"Classiwipes",name:"CW301 Wet Wipes (1X thick)",url:P+"2000-pcs-classiwipes-301-restaurant-individually-wrapped-wet-wipes",img:W("ff1b7d_f0431109758c4e65812639e50d59c643~mv2.jpg")}
};
const POSTS = [
 {id:"herbal-chicken-essence-parcel",title:"Steamed herbal chicken parcel with chicken essence",date:"16 Dec 2026",cat:"Festive",col:"#c0392b",icon:"boat",img:"herbal-chicken-parcel.webp",alt:"Steamed half chicken with red dates, goji, longan and Chinese herbs in golden broth, in an opened parchment and foil parcel on a blue and white plate",
  intro:"A warming, nourishing dish for the Chinese New Year table, or any day you need a little pick-me-up. Half a chicken is wrapped with red dates, longan, goji and Chinese herbs, a whole bottle of chicken essence goes in, and the parcel steams for about an hour. Parchment inside and foil outside keep every drop of that rich herbal broth around the chicken, so the meat comes out silky and falls off the bone. Spoon the soup over rice and it's pure comfort.",
  facts:["Serves 3 to 4","Marinate 1 hour","Steam 50 to 60 min"],
  ingredients:["Hagen's parchment paper and Nagaawa aluminium foil","½ chicken (about 700 to 800 g)","1 tsp salt, plus extra for cleaning","1 bottle chicken essence (about 70 ml)","6 red dates, pitted","8 to 10 dried longan","1 tbsp goji berries","15 g yu zhu (Solomon's seal)","2 sticks dang shen (codonopsis root)","2 to 3 thin slices dang gui (angelica root)","1 small cup of water (about 150 ml)"],
  steps:[["Clean the chicken","Rub the chicken all over with a little salt, then rinse it well under running water. Pat it completely dry with kitchen paper."],["Marinate","Rub 1 tsp salt over the chicken, inside and out. Cover the bowl with cling film and leave it in the fridge for 1 hour."],["Soften the herbs","Put the red dates, longan, goji, yu zhu, dang shen and dang gui in a small pot with the cup of water. Simmer for a few minutes until the herbs soften a little. Keep the liquid, it's full of flavour."],["Set up the parcel","Lay a large sheet of Nagaawa aluminium foil on the counter and put a sheet of Hagen's parchment paper on top. Spread some of the herbs in the middle of the parchment as a bed for the chicken."],["Add the chicken and essence","Put the chicken on the herbs, then pile the rest of the herbs on top and pour over the herbal liquid. Pour the whole bottle of chicken essence over the chicken."],["Wrap it up","Bring the parchment up around the chicken, then fold and crimp the foil tightly all the way round so no steam or juice can escape."],["Steam","Bring the water in your steamer to a rolling boil, then put the parcel in. Steam over medium heat for 50 to 60 minutes. Top up the steamer with boiling water if it runs low."],["Check and serve","Carefully open the parcel, mind the hot steam! The chicken is done when the juices run clear and the meat near the bone is no longer pink. If it isn't, close it up and steam a little longer. Serve straight from the parcel with the herbal soup and plenty of rice."]],
  tip:"The parchment and foil layers mean the chicken takes a bit longer to steam than usual, so judge the time by the size of your chicken and always check near the bone before serving. Dang gui isn't recommended during pregnancy, so if you're expecting or taking medication, check with your doctor first.",
  tools:[["hagensP500","The jumbo roll is wide enough to cradle half a chicken and all its broth."],["hagensP450","Another Hagen's roll that works just as well for steaming parcels."],["hagensP810","PFAS-free, with a 3D embossed non-stick surface."],["hagensP6040","Pre-cut 60 × 40 cm sheets, handy when you're steaming a few parcels at once."],["nagaawaM75","Thick foil that seals tight around the parchment so no steam or broth escapes."]],
  tags:["chinesenewyear","herbalchicken","steamedchicken","chickenessence","Hagens","Nagaawa"]},
 {id:"salmon-broccoli-casserole",title:"Cheesy salmon and broccoli egg bake that lifts right out",date:"16 Dec 2026",cat:"Easy meals",col:"#f0a400",icon:"cake",img:"salmon-broccoli-casserole.webp",alt:"Golden cheesy salmon and broccoli egg bake with cherry tomatoes, lifted out of the tin on Hagen's parchment paper, with one thick slice cut on a wooden board",
  intro:"Salmon, broccoli and cherry tomatoes in a parchment-lined tin, an easy egg and cream mix poured over, then a thick layer of mozzarella on top. Bake until golden and bubbly, and you get soft, custardy egg with big chunks of salmon in every slice. One tin, dinner done. And because the tin is lined with Hagen's parchment, you just lift the whole bake out and slice. No scraping baked-on egg and cheese off the tin!",
  facts:["Serves 3 to 4","Prep 15 min","Oven 190°C","Bake 25 to 30 min"],
  ingredients:["Hagen's P500 Parchment Paper","250 g salmon fillet, skin removed","200 g broccoli","100 g cherry tomatoes","150 g grated mozzarella","4 eggs","100 to 120 ml cooking cream","Salt, black pepper and dried oregano, to taste"],
  steps:[["Line the tin","Preheat the oven to 190°C. Line a loaf tin or small baking dish with a sheet of Hagen's P500 Parchment Paper, leaving the paper hanging over the two long sides. These are your handles for lifting the bake out later."],["Prep the salmon and tomatoes","Cut the salmon into bite-sized cubes and halve the cherry tomatoes."],["Blanch the broccoli","Cut the broccoli into small florets and cook them in boiling salted water for 3 to 4 minutes. Drain well, then spread them in the tin with the salmon cubes."],["Add the egg mix","Crack the eggs into a bowl and whisk with salt, black pepper and dried oregano, then stir in the cream. Pour it evenly over the salmon and broccoli. (You can also crack the eggs straight into the tin and stir them through gently with a spoon.)"],["Top with tomatoes and cheese","Dot the cherry tomatoes over the top and cover everything with the grated mozzarella."],["Bake","Bake for 25 to 30 minutes, until the egg in the middle is set, the salmon is cooked through and the cheese is golden. Give the tin a little shake: if the centre still wobbles, bake a few minutes more."],["Lift out and slice","Let it rest for a few minutes, then hold the parchment handles and lift the whole bake out onto a board. Peel the paper down the sides and cut into thick slices. Enjoy it hot!"]],
  tip:"Leftovers make a great lunchbox. Wrap cooled slices in a piece of parchment and keep them in the fridge for up to 2 days, then warm them in the air fryer at 160°C for 5 minutes. Keep the paper inside the basket, away from the heating element.",
  tools:[["hagensP500","Lines the tin so the melted cheese and baked egg never stick, and the overhanging paper lets you lift the whole bake out in one go."]],
  tags:["salmon","eggbake","casserole","easydinner","Hagens","parchmentpaper"]},
 {id:"sea-bass-papillote",title:"French sea bass en papillote with silky beurre blanc",date:"16 Dec 2026",cat:"French",col:"#2f8a3a",icon:"boat",img:"sea-bass-papillote.webp",alt:"Sea bass fillet with diced zucchini, sauce, lemon zest and dill in an opened parchment parcel on a green plate, with a box of Hagen's P500 Parchment Paper behind",
  intro:"Want to make an impressive French dish at home? Sea bass en papillote sounds fancy, but it's really just fish steamed inside a sealed parchment parcel. The fillets cook gently in their own juices with green tomato, zucchini and kohlrabi, then you tear the parcel open at the table and pour over a silky beurre blanc made from the fish bones. Restaurant-quality, and only parchment to throw away afterwards.",
  facts:["Serves 2","Prep 30 min","Stock 30 min","Bake 18 to 20 min"],
  ingredients:["Hagen's P500 Parchment Paper","1 whole sea bass (about 600 to 700 g), or 2 skin-on sea bass fillets plus 300 ml fish stock","1 small green tomato, diced","½ zucchini, diced","½ small kohlrabi, peeled and diced","A pinch of salt","1 tbsp olive oil","A few sprigs of fresh dill","Fish stock: the head and bones, 1 celery stalk, 2 tbsp rice wine and about 600 ml water","Beurre blanc: 1 tbsp rice vinegar, 60 g cold unsalted butter (cubed), 1 tbsp finely chopped chives and a pinch of salt"],
  steps:[["Fillet the sea bass","Cut along the backbone and lift off one fillet, then turn the fish and do the other side. Keep the skin on, it holds the fillet together in the parcel. Keep the head and bones for the stock."],["Make the fish stock","Rinse the head and bones well and pull out the gills. Put them in a pot with the celery, rice wine and water, bring to a gentle simmer and cook for 20 minutes, skimming off any foam. Strain, then reduce the stock in a small saucepan by half."],["Prep the vegetables and butter","Dice the green tomato, zucchini and kohlrabi into small, even cubes so they cook at the same speed as the fish. Cube the butter and keep it in the fridge until the sauce, and finely chop the chives."],["Heat the oven and cut the parchment","Preheat the oven to 200°C. Cut two large sheets of Hagen's P500 Parchment Paper, each big enough to leave a wide border around the fish."],["Build the parcel","Pile the diced vegetables in the middle of the first sheet and lay the two sea bass fillets on top, skin side up. Sprinkle with a pinch of salt and drizzle with the olive oil."],["Seal it completely","Lay the second sheet on top and line up the edges. Starting at one side, fold the two edges over together in small overlapping pleats, pressing each fold firmly, all the way round until you have a sealed round parcel. Any gap lets the steam escape."],["Bake until it puffs","Lift the parcel onto a baking tray and bake for 18 to 20 minutes, depending on the thickness of the fillets. The parcel will puff up like a pillow as the steam builds inside."],["Make the beurre blanc","While the fish bakes, warm the reduced stock over low heat and add the rice vinegar. Whisk in the cold butter a few cubes at a time, letting each lot melt before adding more. Don't let it boil, or the sauce will split. Stir in the chives and a pinch of salt. It's ready when it coats the back of a spoon."],["Open and serve","Slide the parcel onto a plate and carefully tear it open at the table. Mind the hot steam! Check the fish is opaque and flakes easily, then spoon over the beurre blanc and finish with fresh dill."]],
  tip:"Puffing up doesn't always mean the fish is cooked, so peek before serving: the flesh should be white all the way through and flake with a fork. If it's still glassy in the middle, fold the parcel shut again and give it a few more minutes. Hagen's P500 is siliconised on both sides and heat resistant up to 230°C, so it's perfectly happy at 200°C.",
  tools:[["hagensP500","The one I used here. Two sheets fold into a tightly sealed parcel that traps the steam, and the fish never sticks. Both sides siliconised, heat resistant up to 230°C."],["hagensP450","Another Hagen's roll that works just as well for en papillote parcels."],["hagensP810","PFAS-free, with a 3D embossed non-stick surface."],["hagensP6040","Pre-cut parchment sheets, handy when you make lots of parcels at once."],["kobensP300","KoBens parchment roll, great for everyday baking and lining trays."]],
  tags:["enpapillote","seabass","frenchcooking","beurreblanc","Hagens","parchmentpaper"]},
 {id:"salmon-boats",title:"Honey mustard salmon parchment boats for the week",date:"8 Dec 2026",cat:"Food prep",col:"#ff7a45",icon:"boat",img:"salmon-boats.webp",alt:"Four honey mustard salmon boats with asparagus and mushroom in Hagen's parchment paper tied with string, on a baking tray",
  intro:"Bake four salmon boats in one go, keep them in the fridge and you have a healthy lunch or dinner ready in minutes. Each portion of salmon, asparagus and mushroom cooks in its own little parchment boat, so the juices stay in, nothing sticks and there's no tray to scrub. When you're hungry, just pop a boat in the microwave or air fryer.",
  facts:["Makes 4 boats","Prep 20 min","Bake 20 min","Fridge up to 3 days"],
  ingredients:["Hagen's parchment paper and kitchen string","4 pieces salmon fillet","1 bunch asparagus, hard ends trimmed","6 to 8 mushrooms, sliced","2 stalks spring onion, chopped","4 tbsp olive oil","A little salt","Honey mustard sauce: ¼ cup olive oil, 2 cloves garlic (crushed), 3 tbsp honey, 1 tsp Dijon mustard, a pinch of salt and a little black pepper"],
  steps:[["Open up the salmon","Wearing BlueSky HDPE gloves, cut each salmon piece lengthwise down the middle without cutting through the bottom, then press it open like a book. It cooks faster and more evenly, and soaks up more sauce."],["Heat the oven","Preheat the oven to 180°C."],["Fold the parchment boats","Cut a sheet of Hagen's parchment paper in half. Fold the two long sides in towards the middle a few times to make firm edges, then gather each short end and tie it tightly with kitchen string, like a sweet wrapper. Gently open up the middle to form a boat. Make 4 boats."],["Fill the boats","Lay asparagus and mushroom slices in each boat. Drizzle with a little of the 4 tbsp olive oil and sprinkle with salt, then place a salmon piece on top."],["Make the sauce","Mix the ¼ cup olive oil, crushed garlic, honey, Dijon mustard, salt and black pepper in a small bowl. Spoon it generously over each salmon piece."],["Bake","Put the boats on a baking tray and bake for 20 minutes, until the salmon flakes easily. Scatter chopped spring onion on top."],["Cool and store","Let the boats cool for no more than 1 hour, then put them in airtight containers (boat and all) and keep in the fridge for up to 3 days."],["Reheat anytime","Microwave: cover loosely and heat on medium for 1½ to 2 minutes until hot in the middle. Air fryer: 160°C for 5 to 6 minutes, with the paper kept inside the basket and away from the heating element."]],
  tip:"Want it extra fresh? Assemble the raw boats with the sauce, cover and keep them in the fridge for up to 1 day, then air fry at 180°C for 12 to 15 minutes. A squeeze of lime before eating makes it taste just-cooked.",
  tools:[["hagensP500","Folds into sturdy boats that hold the juices in, and goes from oven to fridge to microwave or air fryer."],["blueskyHDPE","Keeps hands clean and fish smell-free while handling raw salmon, and swaps easily between tasks."]],
  tags:["salmon","mealprep","foodprep","airfryer","Hagens","BlueSky"]},
 {id:"gingerbread-men",featured:"Christmas special",title:"Christmas gingerbread men that lift right off the tray",date:"8 Dec 2026",cat:"Baking",col:"#b5651d",icon:"cake",img:"gingerbread-men-kitchen.webp",imgPos:"50% 45%",alt:"Smiling baker holding a gingerbread man beside a gift box of decorated gingerbread men and a roll of Hagen's P500 Parchment Paper in a Christmas kitchen",
  video:{id:"OBEWrQ80h0U",poster:"gingerbread-men.webp",title:"Christmas Gingerbread Men Recipe | Hagen's P500 Parchment Paper",uploaded:"2026-12-03T22:02:52-08:00",duration:"PT1M9S"},
  intro:"Bake, gift and share the joy this Christmas! These cute gingerbread men are rolled between two sheets of parchment, baked with no greasing and lifted straight off the tray. Then I decorate them on the same sheet, so cleanup is easy.",
  facts:["Oven 175°C","Bake 8 to 10 min"],
  ingredients:["125 g unsalted butter","100 g brown sugar","60 g honey","1 egg","350 g plain flour","2 tsp ground ginger","1 tsp cinnamon","¼ tsp each nutmeg and cloves","½ tsp baking soda","¼ tsp salt","Royal icing: 150 g icing sugar, 30 g pasteurised egg white, ½ tsp lemon juice","Decoration: red fondant"],
  steps:[["Make the dough","Beat the butter, brown sugar and honey until creamy, then beat in the egg."],["Add the dry ingredients","Sift in the flour, ginger, cinnamon, nutmeg, cloves, baking soda and salt, and mix into a soft dough."],["Roll between parchment","Roll the dough between two sheets of Hagen's P500 Parchment Paper. Nothing sticks to the rolling pin and there's no flour mess. If the dough feels soft, chill the rolled sheet until firm."],["Cut and bake","Heat the oven to 175°C. Cut out gingerbread men and lay them on a tray lined with Hagen's P500, no greasing needed. Bake 8 to 10 minutes."],["Lift off and cool","Let the cookies cool for a few minutes, then lift them right off the parchment."],["Decorate","Mix the icing sugar, pasteurised egg white and lemon juice into a thick royal icing. Pipe faces and buttons and add little red fondant bows. Decorate on the same parchment sheet for easy cleanup."]],
  tip:"Pack the decorated cookies in a gift box lined with parchment. They make the cutest Christmas gifts for friends and family.",
  tools:[["hagensP500","Roll, bake and decorate on it. No greasing, and the cookies lift right off."]],
  tags:["gingerbread","christmasbaking","christmascookies","Hagens","parchmentpaper"]},
 {id:"prawn-tempura",title:"Crispy prawn tempura at home, light and not oily",date:"7 Dec 2026",cat:"Japanese",col:"#ff5a4e",icon:"tempura",img:"prawn-tempura.webp",alt:"Golden prawn tempura and vegetable tempura on paper in a bamboo basket, with dipping sauce and grated radish",
  intro:"Restaurant-style prawn tempura with a thin, crackly batter. The two tricks are ice-cold batter and draining the prawns on oil-absorbent paper, so they stay crisp instead of soggy. Serve them on a tempura liner and it feels like a proper Japanese set.",
  facts:["Serves 3 to 4","Prep 20 min","Cook 15 min"],
  ingredients:["12 large prawns, peeled and deveined, tails on","100 g cake flour (or tempura flour), plus extra for dusting","1 egg yolk","180 ml ice-cold sparkling water","Oil for deep frying","Dipping sauce: 3 tbsp light soy sauce, 3 tbsp mirin, 120 ml water, grated radish"],
  steps:[["Prep the prawns","Make three shallow cuts on the belly of each prawn and press gently to straighten. Pat dry and dust lightly with flour."],["Mix a cold batter","Whisk the egg yolk and ice-cold sparkling water, then add the flour and stir just a few times. Lumps are fine. Overmixing makes it heavy."],["Fry in small batches","Heat the oil to 175°C. Dip each prawn in batter and fry 2 to 3 minutes until pale golden and crisp."],["Drain properly","Lift the prawns onto Jishins Oil-Absorbent Gourmet Paper to soak up the excess oil."],["Serve","Line each plate or basket with a Jishins Tempura Paper Liner, arrange the tempura and serve right away with the dipping sauce."]],
  tip:"Keep the batter bowl sitting in a bigger bowl of ice. In a warm kitchen the batter heats up fast, and warm batter means greasy tempura.",
  tools:[["jishinsOil","Drains fried prawns so they stay crisp, not oily."],["jishinsLiner","Makes the plate look like a Japanese restaurant set."]],
  tags:["tempura","japanesefood","prawn","Jishins","homecooking"]},
 {id:"honey-garlic-wings",title:"Honey garlic oven chicken wings (no messy tray!)",date:"30 Nov 2026",cat:"Easy meals",col:"#f0a400",icon:"wing",img:"honey-garlic-wings.webp",alt:"Sticky honey garlic chicken wings topped with sesame and spring onion, with a foil-lined tray behind",
  intro:"Sticky, sweet and garlicky wings from the oven, no frying and no scrubbing. Lining the tray with foil means cleanup takes ten seconds, so this is my go-to for busy nights and makan sessions with friends.",
  facts:["Serves 4","Prep 15 min","Marinate 30 min","Bake 35 min"],
  ingredients:["1 kg chicken wings, mid joints and drumettes","3 tbsp honey","2 tbsp light soy sauce","1 tbsp oyster sauce","6 cloves garlic, finely chopped","1 tsp black pepper","1 tbsp sesame oil","Toasted sesame seeds and spring onion to finish"],
  steps:[["Mix the marinade","Stir the honey, soy sauce, oyster sauce, garlic, pepper and sesame oil together in a bowl."],["Marinate","Wear Hagen's vinyl gloves and rub the marinade well into the wings. Cover the bowl with Nagaawa cling film and chill for at least 30 minutes, or overnight."],["Line the tray","Heat the oven to 200°C. Line a baking tray with Nagaawa aluminium foil, shiny side up, and lightly grease it."],["Bake","Spread the wings in one layer and bake 20 minutes. Flip, brush with leftover marinade and bake 15 minutes more until sticky and golden."],["Finish","Sprinkle with sesame seeds and spring onion. Serve hot with rice or on their own."]],
  tip:"Marinate in the fridge, not on the counter. In Malaysian weather raw chicken shouldn't sit out for more than an hour.",
  tools:[["nagaawaM75","Lines the tray so the sticky glaze doesn't burn on."],["nagaawaF300","Covers the marinating bowl in the fridge."],["hagensVG7","Keeps garlic smell and raw chicken off your hands."]],
  tags:["chickenwings","ovenrecipe","Nagaawa","Hagens","easyrecipe"]},
 {id:"burger-patties",title:"Homemade beef burger patties to freeze for busy days",date:"22 Nov 2026",cat:"Food prep",col:"#c0392b",icon:"burger",img:"burger-patties.webp",alt:"Cheeseburger with homemade beef patty, and raw patties stacked between paper sheets ready to freeze",
  intro:"Make a batch of juicy beef patties once and you have burgers ready whenever you want them. Separating each patty with freezer paper stops them sticking together, so you can take out exactly how many you need.",
  facts:["Makes 8 patties","Prep 25 min","Freezes up to 3 months"],
  ingredients:["1 kg minced beef (about 20% fat)","1 small onion, very finely chopped","1 egg","40 g breadcrumbs","1 tbsp Worcestershire sauce","1½ tsp salt","1 tsp black pepper"],
  steps:[["Mix gently","Wearing KoBens HDPE gloves, mix all the ingredients in a big bowl until just combined. Don't overwork the meat or the patties turn tough."],["Shape","Divide into 8 balls and press each into a patty about 1.5 cm thick. Press a small dent in the middle so it stays flat while cooking."],["Stack with freezer paper","Cut squares of KoBens FZ4510 Freezer Paper and place one between each patty, plastic-coated side touching the meat."],["Wrap and freeze","Wrap each stack in KoBens Pink Butcher Paper, label with the date and freeze."],["Cook from frozen","Pan-fry or grill on medium heat for 5 to 6 minutes a side, until cooked through."]],
  tip:"Freeze the patties flat on a tray for an hour before stacking. They hold their shape better and peel off the paper easily.",
  tools:[["kobensFZ","Separates each patty so none stick together in the freezer."],["kobensB533","Wraps the stack and lets you write the date on it."],["kobensHG110","Hygienic hands while mixing raw meat."]],
  tags:["burger","mealprep","freezerfriendly","KoBens","homemade"]},
 {id:"pandan-sponge",title:"Fluffy pandan sponge cake that won't stick",date:"15 Nov 2026",cat:"Baking",col:"#2f8a3a",icon:"cake",img:"pandan-sponge.webp",alt:"Pandan sponge cake in a parchment-lined square tin, with sliced pieces on a plate beside Hagen's P810 parchment paper and V101 kitchen cloth",
  intro:"A light, fragrant pandan sponge that comes out of the tin clean every time. The secret is lining the tin properly, so the cake releases without tearing its soft sides.",
  facts:["Serves 8","Prep 25 min","Bake 35 min"],
  ingredients:["5 eggs, separated, at room temperature","100 g caster sugar, divided","60 ml corn oil","80 ml pandan juice (blend 10 pandan leaves with water, then strain)","110 g cake flour","1 tsp baking powder","¼ tsp cream of tartar"],
  steps:[["Prep the tin","Heat the oven to 170°C. Line the base and sides of a 20 cm square tin with Hagen's P810 parchment paper, leaving some hanging over the edges."],["Make the yolk batter","Whisk the yolks with half the sugar, then mix in the oil and pandan juice. Sift in the flour and baking powder and whisk until smooth."],["Whip the whites","Beat the egg whites with the cream of tartar until foamy, then add the rest of the sugar slowly and beat to stiff peaks."],["Fold gently","Fold the whites into the yolk batter in three parts, keeping as much air as you can."],["Bake and cool","Bake 30 to 35 minutes until springy. Cool completely on a rack, lift the cake out by the parchment, then slice. Wipe the counter with a Hagen's kitchen cloth."]],
  tip:"Leave the parchment hanging over the sides of the tin. Once the cake is cool you can lift it straight out by the paper, with no flipping and no torn edges.",
  tools:[["hagensP810","PFAS-free, non-stick base lining for clean release."],["hagensV101","Wipes up batter spills fast."]],
  tags:["pandancake","baking","Hagens","parchmentpaper","homebaker"]}
];
// ================================
// ===== Edit your kitchen hacks here =====
const TIPS = [
 {id:"hack-piping-bag",product:"hagensP810",title:"Roll parchment paper into a piping bag",pic:"hack-piping-bag.webp?v=2",picAlt:"Step-by-step drawing: cut parchment into a triangle, curl it into a cone, tuck the top, fill with chocolate, snip the tip and pipe onto a cookie",usual:"Lining baking trays and cake tins.",clever:"A quick, disposable piping bag for icing, melted chocolate or whipped cream.",
  steps:["Cut a large triangle of parchment.","Roll it into a tight cone and fold the top edge in to lock it.","Fill it halfway, fold the top down, then snip a tiny hole at the tip."],safe:""},
 {id:"hack-blot-curry",product:"jishinsOil",title:"Lift excess oil off curry and soup",pic:"hack-curry-oil.webp?v=2",picAlt:"Step-by-step drawing: let the curry settle, lay oil-absorbent paper on the surface, lift it off with tongs, repeat and serve",usual:"Draining fried food like tempura and fritters.",clever:"Skimming the oily layer off the top of curry, rendang or soup so it tastes lighter.",
  steps:["Let the curry rest off the heat for a minute so the oil rises.","Lay a sheet of oil-absorbent paper flat on the surface for 2 seconds.","Lift it off and repeat with a fresh sheet if needed."],safe:"Let the pot cool slightly first and keep your fingers away from the hot surface."},
 {id:"hack-foil-grill",product:"nagaawaM75",title:"Scrub your BBQ grill with a ball of foil",pic:"hack-foil-grill.webp",picAlt:"Step-by-step drawing: Mochi B. scrunches foil into a ball, scrubs the warm grill grates holding it with tongs, then throws the dirty foil away",usual:"Wrapping and baking food.",clever:"A free grill brush for burnt-on bits after a barbecue.",
  steps:["Scrunch a sheet of foil into a firm ball.","Hold it with tongs and scrub the warm (not hot) grill grates.","Throw the foil away when it gets dirty."],safe:"Always hold the foil with long tongs, never your bare hand."},
 {id:"hack-banana",product:"nagaawaF300",title:"Wrap banana stems to slow down ripening",pic:"hack-banana.webp",picAlt:"Step-by-step drawing: Mochi B. wraps the banana stems tightly with cling film and stores the bunch at room temperature away from other fruit",usual:"Covering bowls and leftovers.",clever:"Keeping a bunch of bananas fresh for a few extra days.",
  steps:["Separate the bananas or keep the bunch whole.","Wrap the stem ends tightly with a small piece of cling film.","Store at room temperature, away from other fruit."],safe:""},
 {id:"hack-craft-mat",product:"kobensFZ",title:"Use freezer paper as a mess-free craft mat",pic:"hack-craft-mat.webp",picAlt:"Step-by-step drawing: Mochi B. rolls out freezer paper shiny side up, tapes the corners to the table, then rolls up the painted paper and throws it away",usual:"Wrapping meat and separating patties for the freezer.",clever:"A wipe-clean table cover for kids' painting, clay and baking-decorating sessions.",
  steps:["Roll out freezer paper with the shiny, coated side facing up.","Tape the corners to the table.","When you're done, roll it up and throw it away."],safe:""}
];
// ================================
// ===== Edit your kitchen guides here (longer Kitchen Hacks posts) =====
const GUIDES = [
 {id:"golaa-store",path:"/golaa-store/",label:"Guide",title:"Kitchen supplies by the carton for small food businesses, caterers and events",date:"8 Dec 2026",img:"golaa-same-day-delivery.webp",showCover:true,alt:"Golaa banner: same day delivery within Klang Valley for orders placed before 11 am, with Mochi B. driving a Golaa delivery truck",
  intro:"Running a café, a catering job or a weekend event means you can't run out of gloves, parchment or cloths halfway through service. That's when I order from Golaa Store, usually just one or two cartons at a time. Full disclosure: Golaa Mochi is the home-cooking blog of Golaa Store, so yes, I'm biased. Here's exactly how it works, so you can decide for yourself.",
  facts:["Carton deals","Same-day delivery in Klang Valley","Ready stock in PJ"],
  perks:[["icon-delivery.webp","Same-day delivery"],["icon-carton.webp","Carton or small"],["icon-pickup.webp","Self pick-up"],["icon-certified.webp","Food safety"],["icon-exchange.webp","1-to-1 exchange"],["icon-whatsapp.webp","WhatsApp support"],["icon-secure-payment.webp","Secure payment"]],
  items:[
   {title:"Carton deals sized for small businesses",
    text:"You don't need to be a big restaurant chain to buy by the carton. Most small cafés, caterers and event teams I know order one or two cartons at a time: enough for a busy week or one big event, with a better price per piece than buying small packs."},
   {title:"Catering a job or running an event?",
    text:"Work out what you'll go through per service, then order a carton of each essential a day or two ahead. Gloves, parchment, oil-absorbent paper and cloths are the four I never let run out.",
    why:["Gloves for food prep and serving lines","Parchment for trays and baking","Oil-absorbent paper for fried food","Colour-coded cloths for clean-up between stations"]},
   {title:"Same-day delivery in Klang Valley",
    text:"Order before 11 am on a working day and it's delivered the same day within Klang Valley. Orders placed after 11 am, or on Saturdays, Sundays and public holidays, go out on the next working day. For a weekend event, order by Friday morning.",
    why:["Order in the morning, restock by the afternoon","Delivered to your doorstep","Outside Klang Valley? WhatsApp Golaa before ordering to check delivery options"]},
   {title:"Ready stock in Petaling Jaya",
    text:"Everything ships from stock held in PJ, so you're not waiting weeks for an overseas shipment when an order comes in at short notice."},
   {title:"Self pick-up in PJ for last-minute top-ups",
    text:"Prefer to collect? Self pick-up orders are ready within 24 hours. Pick-up is Monday to Friday, 10 am to 4 pm (not on weekends or public holidays), at No. 69G, Jalan PJS 1/50, Petaling Utama Avenue, 46150 Petaling Jaya, Selangor.",
    why:["You're notified by email or WhatsApp when your order is received","Need it urgently? WhatsApp before you order"]},
   {title:"Want to test a product first?",img:"golaa-buy-small-quantity.webp",wide:true,alt:"Golaa banner: buy small quantity, no minimum order. Buy small quantity to try, buy by carton for businesses",
    text:"There's no minimum order, so you can buy a small quantity to try a product in your kitchen before you commit to a carton."},
   {title:"Food-safe products for food you serve",
    text:"When you're feeding customers or guests, what touches the food matters. These are the brands I use in my own recipes and hacks: PFAS-free Hagen's parchment, KoBens V101 kitchen cloths that are HACCP & GMP ready, and food-contact safe Jishins oil-absorbent paper."},
   {title:"Quick help on WhatsApp",
    text:"Questions, a big event order or a delivery outside the usual zone? Message Golaa on WhatsApp at +6011-11 318 328. Golaa also offers a 1-to-1 exchange, with details on the Golaa Store website."},
   {title:"Pay the way your business already does",img:"golaa-secure-checkout.webp",wide:true,alt:"Golaa Store secure checkout: FPX online banking, Mastercard, Visa, UnionPay and JCB cards, and e-wallets including Touch 'n Go, GrabPay, DuitNow, ShopeePay, Boost, Alipay and WeChat Pay",
    text:"Checkout takes FPX online banking, credit and debit cards (Mastercard, Visa, UnionPay, JCB) and e-wallets like Touch 'n Go, GrabPay, DuitNow, ShopeePay and Boost."},
   {title:"Just cooking at home?",
    text:"If you only need a pack or two for your own kitchen, you'll also find Golaa's brands on Shopee and Lazada."}
  ],
  toolsHeading:"What I order by the carton",photoCards:true,
  tools:[["hagensVG7","Powder-free vinyl gloves for prep and serving."],["hagensP500","PFAS-free parchment for trays and baking."],["jishinsOil","Food-contact safe oil-absorbent paper."],["kobensV101","Colour-coded, HACCP & GMP ready kitchen cloths."],["blueskyHDPE","Disposable HDPE gloves for fast food assembly and buffets."],["nagaawaF300","Cling film for covering trays and prepped food."],["kobensF1300","Cling film for wrapping and food storage."],["nagaawaM75","Aluminium foil for wrapping, baking and lining trays."],["jishinsLiner","Tempura paper liners for plating fried food."],["classiwipesCW501","Individually wrapped wet wipes, 960 pcs per carton."],["kobensB533","Unbleached, unwaxed pink butcher paper for BBQ and wrapping meat."],["kobensFZ","Freezer paper for portioning and freezing meat and seafood."]],
  links:[["Shop carton deals on Golaa Store","https://www.golaa.com.my/product"],["Delivery and pick-up details","https://www.golaa.com.my/delivery"],["6 kitchen must-haves for pro and home kitchens","/kitchen-hacks/kitchen-must-haves/"],["9 ways to use oil-absorbent paper with meat and seafood","/kitchen-hacks/jishins-meat-seafood-hacks/"]],
  tags:["GolaaStore","cartondeal","catering","smallbusiness","Malaysia"]},
 {id:"food-prep-wrap-store",title:"Food prep 101: a week of lunchboxes in about 2 hours",date:"16 Dec 2026",img:"food-prep-cover-2.webp",showCover:true,alt:"Raw salmon and parcels wrapped in freezer paper on a wooden board, herbs under cling film, lettuce rolled in kitchen paper and cling film, and a glass box of sliced vegetables sealed with cling film",
  intro:"One Sunday session, five ready lunchboxes in the freezer, and no more \"what do I eat today?\" every morning. The secret is doing things in the right order: rice and oven first, cut everything once, use one pot of water for all the veggies, then cook the meat in batches. Foil does the oven work, cling film keeps everything fresh while you go, and freezer paper takes care of the extra meat for next week. Here's my timeline, minute by minute.",
  facts:["5 lunchboxes","About 2 hours","Freeze & reheat"],
  items:[
   {title:"Plan the week: 5 mains, 5 veggies",img:"food-prep-lunchboxes.webp",wide:true,alt:"Five glass lunchboxes of rice with teriyaki chicken, curry chicken, miso salmon and two kinds of minced beef, each with a veggie side",
    text:"Pick two kinds of meat you can cook two ways each, plus one fish, and four or five easy veggie sides. Shopping one list for the whole week means one trip and less waste.",
    why:["Mains: teriyaki chicken, curry chicken, baked miso salmon, ginger miso beef, tomato mushroom beef","Veggies: sesame broccoli, spinach with corn, carrot and long beans, cabbage with mushroom, roasted pumpkin","Shopping: chicken thigh, minced beef, a salmon fillet, a small pumpkin, plus the veggies above","Buy meat last and bring a cooler bag. In our heat, it should be in the fridge within an hour"]},
   {title:"0 to 10 min: rice on, oven on, sauces ready",img:"food-prep-rice-sauces.webp",wide:true,alt:"Rice cooker with rice soaking, beside small bowls of teriyaki, curry and miso sauce and a toaster oven",
    text:"Start the slowest things first. Put the rice on, heat the oven to 200°C, then mix your three sauces in small bowls: teriyaki, curry and miso. Now everything is waiting for you instead of the other way round."},
   {title:"10 to 25 min: cut all the veg, then the meat",img:"food-prep-cling-veg.webp",wide:true,alt:"Hands stretching cling film over a glass bowl of broccoli florets, with bowls of carrot and long beans, spinach and cut pumpkin nearby",
    text:"Cut every vegetable first while the board is clean, and cover each bowl with cling film so nothing dries out. Then cut the chicken, beef and salmon. When the raw meat is done, wash the knife, board and counter properly before you touch anything else.",
    why:["Veg first, raw meat last: one board, no cross-contamination","Cling film over the cut veg keeps them crisp until you cook them"]},
   {title:"25 to 45 min: salmon and pumpkin in the oven, greens in one pot",img:"food-prep-foil-salmon.webp",wide:true,alt:"Glazed miso salmon fillets and roasted pumpkin wedges on foil-lined baking trays",
    text:"Line two trays with aluminium foil, fold up the edges to catch the juices, and lay the salmon brushed with miso sauce on one and the pumpkin slices on the other. Bake about 15 to 20 minutes. Meanwhile, bring one big pot of water to the boil and blanch the veggies one after another, cleanest first: long beans, then broccoli, then spinach.",
    why:["Foil trays mean no scrubbing baked-on miso glaze","Folded foil edges stop the juices running onto the oven floor","One pot of water for every veg saves time and gas"]},
   {title:"40 to 60 min: finish the veggie sides",
    text:"Dress and stir-fry the blanched veg into four quick sides: broccoli with sesame, spinach with sweet corn, carrot and long beans, and cabbage with mushroom. Spread them out on plates to cool while you cook the meat."},
   {title:"60 to 85 min: chicken thigh, two ways",img:"food-prep-chicken.webp",wide:true,alt:"Teriyaki chicken pieces glazing in a frying pan, with chicken curry simmering in a pot behind",
    text:"Pan-fry the chicken thigh in batches so it browns instead of steaming. Split it in half: toss one half in the teriyaki sauce and simmer the other half with onion and the curry sauce."},
   {title:"85 to 105 min: minced beef, two ways",
    text:"Cook all the minced beef in one go, then split it. Make the ginger miso beef first, then the tomato and mushroom beef in the same pan. Lighter flavour first means you don't need to wash the pan in between."},
   {title:"After 105 min: cool and pack",img:"food-prep-packing.webp",wide:true,alt:"Spooning sesame broccoli into a glass lunchbox of miso salmon and rice, next to a teriyaki chicken box and a curry box sealed with cling film",
    text:"Spread the rice, mains and sides in shallow trays so they cool quickly. Once they stop steaming, pack each box with about 180 g of rice, one main and one veg.",
    why:["Don't fill the boxes to the brim, food expands as it freezes","Keep saucy mains to one side so the rice doesn't go soggy","Cooked food should go in the fridge or freezer within 2 hours, or 1 hour on a hot day"]},
   {title:"Seal, label and freeze",
    img:"food-prep-storage-mochi.webp",alt:"Watercolour storage map with Mochi B. waving beside an open fridge: meal preps and leftovers on the top shelf, cut veg and sauces in the middle, raw meat and fish on a tray at the bottom, wrapped greens in the drawer, and labelled freezer-paper packs filed upright in the freezer with the oldest at the front",
    text:"Press a sheet of cling film over the food before you put the lid on, write the dish and date on the lid, and get the boxes into the freezer the same day. Line them up so the oldest box is always at the front.",
    why:["Cling film pressed on the food means less ice and freezer burn","Wipe away any water drops under the lid before freezing","Frozen lunchboxes are best eaten within about a month"]},
   {title:"Bonus: wrap the extra meat for next week",
    img:"food-prep-wrap-mochi.webp",alt:"Watercolour drawing of Mochi B. wrapping chicken in KoBens freezer paper in 4 steps: shiny side up, fold the long edges down, fold the ends like a present, then tape and label Chicken 500 g 16 Dec",
    text:"Bought a family pack? Don't freeze it in one block. Portion the raw meat or fish you won't use this week and wrap each piece in freezer paper, coated (shiny) side against the food. Fold it tight like a butcher, tape it and write what, how much and the date on the paper side. Next Sunday, your prep is already half done.",
    safe:"Freezer paper is for the fridge and freezer only. Never put it in the oven, microwave or air fryer, because the coating will melt."},
   {title:"Take it to work the right way",img:"food-prep-freezer-drawer.webp",wide:true,alt:"A hand taking a frozen lunchbox of miso salmon, rice and broccoli from a freezer drawer of five lunchboxes",
    text:"In the morning, take a box straight from the freezer and pack it in a cooler bag with ice packs. When you get to the office, put it in the fridge or freezer right away.",
    why:["Don't leave it to thaw in your normal bag all morning","A frozen box doubles as an extra ice pack on the way"]},
   {title:"Reheat in the microwave",
    text:"Open the lid or leave a gap for steam. Heat on high for about 5 minutes, take it out and stir the rice and main, then heat another 1 to 2 minutes. Times depend on your box, the food and your microwave, so always check that the rice, meat and fish are steaming hot right through the middle.",
    safe:"Take off any foil or freezer paper before microwaving. Foil sparks in the microwave and freezer paper's coating melts. Only leave cling film on if the box says it's microwave-safe, and don't let it touch the food."}
  ],
  match:[["Baking salmon and veg","Aluminium foil"],["Covering cut veg while you prep","Cling film"],["Sealing lunchboxes before freezing","Cling film under the lid"],["Freezing raw meat for next week","Freezer paper"],["Labelling","Write on freezer paper"]],
  tools:[["nagaawaM75","Thick foil for lining trays and baking salmon and veggies with no scrubbing."],["nagaawaF300","Thick, food contact safe cling film with a slide cutter. Perfect for home kitchens."],["nagaawaF600","The bigger Nagaawa roll, even thicker and stronger cling. Great for big prep days."],["kobensF1300","120 m roll with a slide cutter, microwave-safe and BPA-free."],["kobensFZ","Coated on one side to lock moisture in and help stop freezer burn. Write labels right on the paper."]],
  tags:["foodprep","mealprep","lunchbox","freezertips","Nagaawa","KoBens","clingfilm","freezerpaper","aluminiumfoil"]},
 {id:"jishins-everyday-kitchen-hacks",title:"10 everyday kitchen jobs for oil-absorbent paper (Part 2)",date:"9 Dec 2026",img:"jishins-part2-main.webp",showCover:true,alt:"Packing fried chicken into a lunchbox lined with Jishins Oil-Absorbent Gourmet Paper, with a pack of Jishins rolls behind",
  video:{id:"iJxe1N8iW5c",title:"19 Clever Kitchen Hacks with Jishins Gourmet Paper (Part 2)",uploaded:"2026-10-16T01:00:28-07:00",duration:"PT1M40S",poster:"jishins-10-jobs-poster.webp",heading:"Watch all 10 hacks"},
  intro:"Part 1 was all about meat and seafood. In Part 2, Jishins Gourmet Paper moves around the rest of the kitchen: the stove, the chopping board, the fridge and the lunchbox. Here are 10 everyday jobs it does for me, so 19 hacks in total across both parts.",
  facts:["10 hacks","Kitchen, fridge & lunchbox","2 min read"],
  items:[
   {title:"Drain fried food",img:"jishins-drain-fried.webp",alt:"Lifting fried fish with tongs onto a sheet of oil-absorbent paper",
    text:"Start with what it does best. Rest fried food on a sheet straight out of the wok. It soaks up the extra oil, so everything stays crisp instead of sitting in a puddle."},
   {title:"Strain oil and stock",img:"jishins-strain-oil.webp",alt:"Pouring used frying oil through a strainer lined with oil-absorbent paper into a jug",
    text:"Line a strainer with a sheet and pour cooled frying oil through it. The crumbs and bits stay behind, so you can reuse the oil. It works for clearing stock too.",
    safe:"Let frying oil cool down completely before you strain it."},
   {title:"Draw out water",img:"jishins-draw-water.webp",alt:"Pressing a sheet of paper over salted cucumber pieces on a chopping board",
    text:"Salt cucumber or eggplant, then press a sheet on top to pull the water out. Your salad or stir-fry won't go watery. You can also line a sieve with it to hang yogurt until thick."},
   {title:"Stop the board slipping",img:"jishins-board-slip.webp",alt:"Smoothing a damp sheet of paper flat on a kitchen counter",
    text:"Put a damp sheet under your cutting board. It grips the counter and stops the board sliding while you chop."},
   {title:"Wrap greens and herbs",img:"jishins-wrap-greens.webp",alt:"Leafy greens and spring onions wrapped in oil-absorbent paper on a wooden board",
    text:"A Japanese kitchen habit: wrap leafy greens, herbs and spring onions in a sheet before they go into the fridge. The paper takes the extra moisture, so they stay fresh and crisp for longer."},
   {title:"Line your containers",img:"jishins-line-containers.webp",alt:"Lining a glass food container with a sheet of oil-absorbent paper",
    text:"Line containers for salad, berries and cut fruit to catch the condensation. No more soggy bottom layer when you open the box."},
   {title:"Dry washed fruit",img:"jishins-dry-fruit.webp",alt:"Patting rinsed grapes and cherry tomatoes dry with oil-absorbent paper",
    text:"After rinsing, roll grapes, cherry tomatoes and berries gently in a sheet. Platters look neater and the fruit keeps better in the fridge."},
   {title:"Keep stored fruit dry",img:"jishins-fruit-box.webp",alt:"Lifting a damp sheet of paper off a box of strawberries and blueberries",
    text:"Lay a sheet on top of soft fruit like berries to absorb condensation. When it's damp, swap it for a fresh one. Your berries last longer before going mushy."},
   {title:"Line baskets and bentos",img:"jishins-line-basket.webp",alt:"Tempura served in a bamboo basket lined with oil-absorbent paper",
    text:"Line serving baskets and bento boxes with a sheet. Tempura and fried snacks look like a restaurant platter and the basket stays clean. It's tested for food contact, so it's safe to serve on."},
   {title:"No more soggy lunchbox",img:"jishins-bento.webp",alt:"Packing fried chicken on a sheet of paper in a lunchbox with vegetables",
    text:"Pack fried food on a sheet, and keep it between the fried pieces and wetter food like salad or rice. The lunch doesn't go soggy by the time you eat."}
  ],
  tools:[["jishinsOil","Food-contact safe oil-absorbent paper. 80 sheets per roll, 2 rolls per pack."]],
  tags:["kitchenhacks","Jishins","oilabsorbentpaper","foodstorage","lunchbox"]},
 {id:"jishins-meat-seafood-hacks",title:"9 ways to use oil-absorbent paper with meat and seafood (Part 1)",date:"8 Dec 2026",img:"jishins-gourmet-paper.webp",showCover:true,alt:"A pack of Jishins Oil-Absorbent Gourmet Paper with an unrolled roll on a wooden kitchen counter",
  video:{id:"EG69yoOo5Lo",title:"Clever Kitchen Hacks with Jishins Gourmet Paper (Part 1)",uploaded:"2026-10-14T22:24:23-07:00",duration:"PT1M28S",poster:"jishins-9-ways-poster.webp",heading:"Watch all 9 hacks"},
  intro:"Oil-absorbent paper isn't just for draining fried food. I keep a roll of Jishins Gourmet Paper next to my chopping board for raw meat and seafood too. Here are 9 ways I use it, from the fridge to the freezer to the soup pot.",
  facts:["9 hacks","Meat & seafood","2 min read"],
  items:[
   {title:"Blot and wrap raw meat",img:"jishins-blot-wrap-meat.webp",alt:"Hands pressing a sheet of oil-absorbent paper onto a raw steak on a tray",
    text:"Pat steaks and chops dry, then wrap them in a fresh sheet before they go into the fridge box. Less liquid means a better sear later and a cleaner fridge."},
   {title:"Reduce surface ice on fish",img:"jishins-surface-ice.webp",alt:"Wrapping a fish fillet in oil-absorbent paper before freezing",
    text:"Wrap fish fillets in a sheet before they go into the freezer box. The paper takes up the extra moisture, so you get less ice on the surface."},
   {title:"Freeze patties without sticking",img:"jishins-freeze-patties.webp",alt:"Stacking burger patties with a sheet of paper between each one",
    text:"Put a sheet between each burger patty before freezing. They come apart easily, so you only take out what you need."},
   {title:"Catch the thaw drip",img:"jishins-thaw-drip.webp",alt:"A raw steak thawing on a sheet of oil-absorbent paper on a steel tray",
    text:"Thaw meat on a sheet laid on a tray. It catches the drips, so the juice doesn't pool around the meat or run through your fridge."},
   {title:"Pat seafood dry before cooking",img:"jishins-pat-seafood-dry.webp",alt:"Patting raw prawns dry with oil-absorbent paper on a chopping board",
    text:"Dry prawns and fish on a sheet before they hit the pan. Dry seafood sears instead of steaming, and you get less oil splatter."},
   {title:"Marinate with less",img:"jishins-marinate.webp",alt:"Laying a sheet of paper over chicken pieces in a tray of marinade",
    text:"Lay a sheet over the meat in its marinade. It keeps the marinade against the meat, so you can use less."},
   {title:"One wipe, then bin it",img:"jishins-one-wipe.webp",alt:"Wiping a kitchen counter with a sheet of oil-absorbent paper",
    text:"Wipe raw meat juice off the counter with a sheet, then throw it away. No dirty cloth spreading raw juices around the kitchen."},
   {title:"Wipe between raw and cooked",img:"jishins-wipe-raw-cooked.webp",alt:"Wiping a wooden chopping board with oil-absorbent paper",
    text:"When you switch from raw to cooked food, wipe the board with a fresh sheet, then wash it as usual before you cut anything cooked."},
   {title:"Skim fat off soup",img:"jishins-skim-fat.webp",alt:"Laying a sheet of oil-absorbent paper on the surface of a chicken stew to lift off the fat",
    text:"Lay a sheet flat on the surface of a stew or soup for a moment, then lift it off with tongs. It takes the oily layer with it.",
    safe:"The pot is hot. Always lift the paper with tongs, never your fingers."}
  ],
  tools:[["jishinsOil","Food-contact safe oil-absorbent paper. 80 sheets per pack of 2 rolls."]],
  tags:["kitchenhacks","Jishins","oilabsorbentpaper","foodprep","seafood"]},
 {id:"kitchen-must-haves",pinned:true,title:"6 kitchen must-haves for pro and home kitchens",date:"8 Dec 2026",img:"guide-parchment.webp",alt:"Hagen's parchment paper range",
  intro:"Café, cloud kitchen, food truck or just dinner for the family, every good kitchen has the same secret: the small essentials are always within reach. These are the six I keep stocked, and they work just as hard on a restaurant line as on my home counter.",
  facts:["6 must-haves","Pro & home tips","5 min read"],
  items:[
   {products:["hagensP500","hagensP6040"],title:"Line every tray with PFAS-free parchment",img:"guide-parchment.webp",alt:"Hagen's parchment paper range: P6040 sheets and P310, P450 and P500 rolls",
    text:"Parchment is the quiet hero of my kitchen. Hagen's is silicone-coated on both sides, so either side is non-stick, and it's PFAS-free, which I care about when paper touches hot food.",
    why:["Cakes, tarts and macarons lift off cleanly, no greasing","Tray lined means clean-up takes seconds","Perfect for steaming fish or veg in a parcel","Comes as rolls or pre-cut 60 × 40 cm sheets"],
    pro:"The P500 jumbo roll cuts to any tray size. Too busy to cut? P6040 sheets fit standard 60 × 40 cm trays.",
    home:"One roll lasts ages. I use it for weekend cakes, air-fryer liners and lunchbox wraps."},
   {products:["kobensV101"],title:"Give every job its own colour of cloth",img:"guide-kobens-v101.webp",alt:"KoBens V101 3rd Generation kitchen cloth in red, blue and green",
    text:"One cloth for everything is how cross-contamination starts. KoBens V101 comes in red, blue and green, so each colour gets its own job. The 3rd generation is versatile, low-lint and, according to the box, 3X more absorbent.",
    why:["HACCP & GMP ready, colour-coded by zone","Low-lint, so glasses and cutlery shine","One cloth for wiping, scrubbing and drying","24 pieces per box"],
    pro:"Make colours part of staff training, like blue for front of house and red for raw meat, and keep a box at every station.",
    home:"I use one colour for dishes and another for counters and the stove. Easy habit, cleaner kitchen."},
   {products:["hagensVG7","hagensVG8K"],title:"Plate like a pro with vinyl gloves",img:"guide-vinyl-gloves.webp",alt:"Hagen's VG7 powder-free vinyl gloves on a steel counter",
    text:"For plating, garnishing and anything ready-to-eat. A comfortable fit, reliable protection and no powder left on the food.",
    why:["Powder-free: nothing ends up on the plate","Latex-free, kinder for anyone with allergies","Snug enough for fiddly plating","Quick to swap between tasks"],
    pro:"Keep a box at the pass and at every prep station so changing gloves is effortless.",
    home:"My go-to for marinating meat, chopping chillies and shaping burger patties."},
   {products:["kobensB533"],title:"Wrap BBQ in pink butcher paper, not foil",img:"guide-butcher-paper.webp",alt:"KoBens B533 pink butcher paper roll and box",
    text:"Ask any pitmaster. Unbleached and unwaxed, pink butcher paper breathes: smoke and steam escape while the meat stays juicy. Foil traps the steam and softens that beautiful crust.",
    why:["Keeps brisket and ribs bark crisp","Unbleached and unwaxed","Doubles as a rustic liner for boards and trays","Great for wrapping fresh meat"],
    pro:"A must for BBQ joints, butcheries and burger bars, in the smoker and on the serving tray.",
    home:"It makes a weekend BBQ platter look restaurant-ready."},
   {products:["kobensFZ"],title:"Say bye to freezer burn",img:"guide-freezer-paper.webp",alt:"KoBens freezer paper boxes in front of a food truck",
    text:"Freezer burn wastes good food and money. The coated side locks moisture in and air out, and I can write on the paper side.",
    why:["Protects meat, seafood and patties","Portions stay separate, thaw only what you need","Label it for first in, first out","Less plastic than bags and cling wrap"],
    pro:"Pre-portion patties, steaks and fillets. Food trucks love the neat, stackable packs.",
    home:"Perfect for bulk-buy meat and batch cooking. Wrap, label, freeze, done."},
   {products:["blueskyHDPE"],title:"Slip-on gloves for sandwiches and buffets",img:"guide-bluesky-gloves.webp",alt:"BlueSky disposable plastic gloves beside a grilled chicken sandwich",
    text:"For quick, high-turnover jobs like sandwiches, buffets and bread. Slip on, slip off. Thicker HDPE means they last longer than flimsy ones.",
    why:["Food-contact safe and non-toxic","Thicker HDPE resists tearing","Free size fits most hands","Budget-friendly for frequent changes"],
    pro:"A must for sandwich bars, buffets, hawker stalls and food trucks, where gloves change constantly.",
    home:"I keep a pack by the counter for tossing salad, shaping rice balls and handling raw chicken."}
  ],
  match:[["Baking & tray lining","Hagen's Parchment Paper"],["Wiping & zone cleaning","KoBens V101 Kitchen Cloth"],["Plating ready-to-eat food","Hagen's Vinyl Gloves"],["Smoking & grilling","KoBens Pink Butcher Paper"],["Portioning & freezing","KoBens Freezer Paper"],["Sandwiches & buffets","BlueSky Plastic Gloves"]],
  tags:["kitchenhacks","Hagens","KoBens","BlueSky","homecooking"]}
];
// ================================


const SITE = "https://mochi-b.vercel.app";
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const A=s=>"/"+String(s).replace(/^\//,"");
const postUrl=p=>`/recipes/${p.id}/`;
const hackUrl=t=>`/kitchen-hacks/${t.id}/`;
const guideUrl=g=>g.path||hackUrl(g);
const ICONS={
 boat:`<ellipse cx="50" cy="84" rx="40" ry="7" fill="#000" opacity=".15"/><path d="M8 50q42 10 84 0q-8 30-42 30t-42-30z" fill="#f4e3c3"/><path d="M8 50l-6-10M8 50l-8 2M92 50l6-10M92 50l8 2" stroke="#f4e3c3" stroke-width="4" stroke-linecap="round"/><path d="M24 54q26-20 52 0q-26 14-52 0z" fill="#ff8a5c"/><path d="M34 54h32M38 49l6 10M52 47l5 12" stroke="#ffd2bf" stroke-width="3" stroke-linecap="round"/><path d="M22 60q10 6 20 4M60 64q10 0 18-5" stroke="#6bbf59" stroke-width="5" stroke-linecap="round" fill="none"/>`,
 wing:`<path d="M30 70q-10-30 20-45q30-10 40 15q8 25-20 35q-20 8-40-5z" fill="#c9692b"/><path d="M40 62q10-20 30-22" stroke="#f3b04a" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="70" y="72" width="22" height="8" rx="4" fill="#fff" transform="rotate(30 80 76)"/>`,
 tempura:`<ellipse cx="50" cy="82" rx="40" ry="8" fill="#000" opacity=".15"/><path d="M14 74l36-56 36 56z" fill="#fff"/><path d="M30 70q0-30 14-40q10 10 6 40z" fill="#f3b04a"/><path d="M48 70q4-34 18-42q8 14 0 42z" fill="#e9a23b"/><path d="M44 30l-6-12M66 28l2-12" stroke="#ff5a4e" stroke-width="4" stroke-linecap="round"/>`,
 burger:`<ellipse cx="50" cy="84" rx="40" ry="7" fill="#000" opacity=".15"/><path d="M14 46q0-26 36-26t36 26z" fill="#f3b04a"/><rect x="12" y="48" width="76" height="8" rx="4" fill="#6bbf59"/><rect x="14" y="56" width="72" height="12" rx="6" fill="#7a3e1d"/><path d="M14 70h72q0 10-36 10t-36-10z" fill="#f3b04a"/>`,
 jar:`<rect x="22" y="20" width="56" height="70" rx="12" fill="#fff"/><rect x="26" y="12" width="48" height="12" rx="5" fill="#ffc93c"/><rect x="26" y="50" width="48" height="36" rx="8" fill="#f4e3c3"/><circle cx="40" cy="48" r="6" fill="#ff5a4e"/><circle cx="58" cy="46" r="5" fill="#ffc93c"/>`,
 cake:`<ellipse cx="50" cy="84" rx="40" ry="8" fill="#000" opacity=".15"/><path d="M14 46h72v34q-36 10-72 0z" fill="#9ed36a"/><ellipse cx="50" cy="46" rx="36" ry="10" fill="#c7ec9a"/><path d="M50 18q6 10 0 18q-6-8 0-18z" fill="#ffc93c"/>`};
const cover=p=>p.img?`<div class="cv ph"><img src="${A(p.img)}" alt="${esc(p.alt||p.title)}" loading="lazy"${p.imgPos?` style="object-position:${esc(p.imgPos)}"`:""}></div>`:`<div class="cv" style="background:linear-gradient(135deg,${p.col},${p.col}aa)"><svg viewBox="0 0 100 100" aria-hidden="true">${ICONS[p.icon]||""}</svg></div>`;
const first=t=>{const f=t.split(/(?<=[.!?])\s/)[0];return /[.!?]$/.test(f)?f:f+"."};
const FEAT=()=>POSTS.find(p=>p.featured)||POSTS[0];
const mfeatCard=p=>`<a class="mfeat" href="${postUrl(p)}"><div class="ph">${p.img?`<img src="${A(p.img)}" alt="${esc(p.alt||p.title)}">`:""}</div><div class="in"><small><b class="flab">★ ${esc(p.featured||"New recipe")}</b> · ${esc(p.cat)} · ${esc(p.date)}</small><h2>${esc(p.title)}</h2><p>${esc(first(p.intro))}</p><span class="go">Read the recipe →</span></div></a>`;
const card=p=>`<a class="post" href="${postUrl(p)}">${cover(p)}<div class="in"><small>${esc(p.cat)} · ${esc(p.date)}</small><h3>${esc(p.title)}</h3><p>${esc(first(p.intro))}</p></div></a>`;
const cats=["All",...new Set(POSTS.map(p=>p.cat))];
const catLinks=()=>cats.slice(1).map(c=>`<a class="cat" href="/recipes/?cat=${encodeURIComponent(c)}">${esc(c)}</a>`).join("");
const catChips=cur=>cats.map(c=>`<button class="chip" aria-pressed="${c===cur}" data-c="${esc(c)}">${esc(c)}</button>`).join("");
const listPosts=(cur,q)=>POSTS.filter(p=>(cur==="All"||p.cat===cur)&&(!q||(p.title+p.intro+p.tags.join(" ")).toLowerCase().includes(q)));
const avatar=`<img src="/mons-bee-face.webp" alt="Mochi B." width="54" height="54" style="border-radius:50%;flex:none;background:#fff">`;
const photoCard=(k,d)=>{const x=PRODUCTS[k];return `<a class="pcard" href="${x.url}">${x.img?`<img src="${x.img}" alt="${esc(x.brand+" "+x.name)}" loading="lazy" width="250" height="250">`:""}<small>${esc(x.brand)}</small><b>${esc(x.name)}</b>${d?`<span>${esc(d)}</span>`:""}</a>`};
const toolCard=k=>{const x=PRODUCTS[k];return `<div class="tool${x.img?" haspic":""}">${x.img?`<a class="tpic" href="${x.url}" tabindex="-1" aria-hidden="true"><img src="${x.img}" alt="" loading="lazy"></a>`:""}<div class="tbody"><div><small style="color:var(--blue);font-weight:800">${esc(x.brand)}</small><b>${esc(x.name)}</b></div><a class="buy" href="${x.url}" aria-label="Buy ${esc(x.brand)} ${esc(x.name)} on Golaa" title="Buy on Golaa"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M3 4h2.2l2.2 10.2a1.5 1.5 0 0 0 1.5 1.2h8.4a1.5 1.5 0 0 0 1.4-1.1L21 8H6.3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9.5" cy="19.5" r="1.5" fill="currentColor"/><circle cx="17" cy="19.5" r="1.5" fill="currentColor"/></svg></a></div></div>`};
const videoBlock=p=>{const v=p.video;return `<h2>${esc(v.heading||"Watch me make it")}</h2><div class="yt" data-yt="${esc(v.id)}" data-title="${esc(v.title)}"><button class="yt-play" type="button" aria-label="Play video: ${esc(v.title)}"><img src="${A(v.poster||p.img)}" alt="" loading="lazy"><span class="yt-btn" aria-hidden="true"><svg viewBox="0 0 68 48" width="68" height="48"><path d="M66.5 7.7a8.5 8.5 0 0 0-6-6C55.3.3 34 .3 34 .3s-21.3 0-26.5 1.4a8.5 8.5 0 0 0-6 6C.1 12.9.1 24 .1 24s0 11.1 1.4 16.3a8.5 8.5 0 0 0 6 6C12.7 47.7 34 47.7 34 47.7s21.3 0 26.5-1.4a8.5 8.5 0 0 0 6-6C67.9 35.1 67.9 24 67.9 24s0-11.1-1.4-16.3z" fill="#ff0000"/><path d="M45 24 27 14v20z" fill="#fff"/></svg></span></button></div><p class="ytlink"><a href="https://www.youtube.com/shorts/${esc(v.id)}">Watch on YouTube</a></p>`};
const article=p=>`${cover(p)}<div class="meta">${esc(p.cat)} · ${esc(p.date)} · by Mochi B.</div><h1>${esc(p.title)}</h1><p>${esc(p.intro)}</p>
<div class="facts">${p.facts.map(f=>`<span>${esc(f)}</span>`).join("")}</div>
<h2>Ingredients</h2><ul>${p.ingredients.map(i=>`<li>${esc(i)}</li>`).join("")}</ul>
${p.video?videoBlock(p):""}
<h2>Method</h2><ol class="steps">${p.steps.map(([h,t])=>`<li><b>${esc(h)}</b>${esc(t)}</li>`).join("")}</ol>
<div class="tip"><strong>Mochi B.'s tip:</strong> ${esc(p.tip)}</div>
<h2>What I used</h2><div class="used">${p.tools.map(([k,d])=>toolCard(k,d)).join("")}</div>
<div class="tags">${p.tags.map(t=>`<span>#${esc(t)}</span>`).join("")}</div>
<div class="byline">${avatar}<div><strong>Mochi B.</strong><br>One of the Friends of Golaa, sharing easy recipes and kitchen hacks from Malaysia. <a href="/about/">More about me</a></div></div>
<p><a href="/recipes/">← All recipes</a></p>`;
const tcols=["#ff5a4e","#2f5be0","#2f8a3a","#f0a400","#7a4bd6"];
const tipCard=(t,i)=>{const x=PRODUCTS[t.product];return `<a class="tipc" href="${hackUrl(t)}"><span class="num" style="background:${tcols[i%5]}">${i+1}</span><small>${esc(x.brand)} · ${esc(x.name)}</small><h3>${esc(t.title)}</h3><p>${esc(t.clever)}</p></a>`};
const tipBrands=["All",...new Set(TIPS.map(t=>PRODUCTS[t.product].brand))];
const brandChips=cur=>tipBrands.map(b=>`<button class="chip" aria-pressed="${b===cur}" data-b="${esc(b)}">${esc(b)}</button>`).join("");
const tipCards=cur=>TIPS.map((t,i)=>[t,i]).filter(([t])=>cur==="All"||PRODUCTS[t.product].brand===cur).map(([t,i])=>tipCard(t,i)).join("");
const tipPage=t=>{const x=PRODUCTS[t.product];return `<div class="meta">Kitchen hack · ${esc(x.brand)} · by Mochi B.</div><h1>${esc(t.title)}</h1>
<div class="vs"><div class="u"><b>Usual use</b>${esc(t.usual)}</div><div class="c"><b>Clever use</b>${esc(t.clever)}</div></div>
<h2>How to do it</h2>${t.pic?`<figure class="howpic"><img src="${A(t.pic)}" alt="${esc(t.picAlt||t.title)}" loading="lazy"></figure>`:""}<ol class="steps">${t.steps.map(s=>`<li>${esc(s)}</li>`).join("")}</ol>
${t.safe?`<div class="safe"><strong>Safety first:</strong> ${esc(t.safe)}</div>`:""}
<h2>What I used</h2><div class="used">${toolCard(t.product)}</div>
<div class="byline">${avatar}<div><strong>Mochi B.</strong><br>Got your own kitchen hack? Share it with me on <a href="https://www.facebook.com/profile.php?id=61590637085526">Facebook</a>.</div></div>
<p><a href="/kitchen-hacks/">← All kitchen hacks</a></p>`};
const gcols=["#ff5a4e","#2f5be0","#2f8a3a"];
const featCard=g=>`<a class="feat${g.pinned?" pinned":""}" href="${guideUrl(g)}"><img src="${A(g.img)}" alt="${esc(g.alt)}" loading="lazy"><div>${g.pinned?`<span class="pin"><svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M14 2l8 8-3 1-4 4 1 5-2 2-5-5-5 5-1-1 5-5-5-5 2-2 5 1 4-4z"/></svg>Pinned</span>`:""}<small>Kitchen guide · ${esc(g.date)}</small><h3>${esc(g.title)}</h3><p>${esc(g.intro.split(". ")[0])}.</p></div></a>`;
const LISTED=GUIDES.filter(g=>g.listed!==false);
const guidesOrdered=()=>[...LISTED.filter(g=>g.pinned),...LISTED.filter(g=>!g.pinned)];
const guidePage=g=>`${g.showCover?`<img class="gpic gcover" src="${A(g.img)}" alt="${esc(g.alt)}">`:""}<div class="meta">${esc(g.label||"Kitchen Hacks")} · ${esc(g.date)} · by Mochi B.</div><h1>${esc(g.title)}</h1><p>${esc(g.intro)}</p>
<div class="facts">${g.facts.map(f=>`<span>${esc(f)}</span>`).join("")}</div>
${g.perks?`<ul class="perks">${g.perks.map(([i,t])=>`<li><img src="${A(i)}" alt="" width="52" height="44" loading="lazy"><span>${esc(t)}</span></li>`).join("")}</ul>`:""}
${g.video?videoBlock(g):""}
${g.items.some(it=>it.pro)?`<div class="modes" role="group" aria-label="Show tips for"><b>Show my tips for a…</b><button class="chip" data-m="pro" aria-pressed="true">Commercial kitchen</button><button class="chip" data-m="home" aria-pressed="false">Home kitchen</button></div>`:""}
${g.items.map((it,i)=>`<h2><span class="gnum" style="background:${gcols[i%3]}">${i+1}</span>${esc(it.title)}</h2>
${it.products?`<div class="meta">${esc([...new Set(it.products.map(k=>PRODUCTS[k].brand))].join(" & "))}</div>`:""}
${it.img?`<img class="gpic${it.wide?" wide":""}" src="${A(it.img)}" alt="${esc(it.alt)}" loading="lazy">`:""}<p>${esc(it.text)}</p>
${it.why?`<ul>${it.why.map(w=>`<li>${esc(w)}</li>`).join("")}</ul>`:""}
${it.pro?`<div class="tip"><span class="m-pro"><strong>Mochi B.'s tip (commercial):</strong> ${esc(it.pro)}</span><span class="m-home"><strong>Mochi B.'s tip (home):</strong> ${esc(it.home)}</span></div>`:""}
${it.safe?`<div class="safe"><strong>Safety first:</strong> ${esc(it.safe)}</div>`:""}
${it.products?`<div class="used">${it.products.map(k=>toolCard(k)).join("")}</div>`:""}`).join("")}
${g.tools?`<h2>${esc(g.toolsHeading||"What I used")}</h2><div class="${g.photoCards?"pcards":"used"}">${g.tools.map(([k,d])=>g.photoCards?photoCard(k):toolCard(k,d)).join("")}</div>`:""}
${g.match?`<h2>Quick match: which one for which job?</h2><div class="match">${g.match.map(([j,n])=>`<div><small>${esc(j)}</small><b>${esc(n)}</b></div>`).join("")}</div>`:""}
${g.links?`<h2>Useful links</h2><ul>${g.links.map(([t,u])=>`<li><a href="${esc(u)}">${esc(t)}</a></li>`).join("")}</ul>`:`<p>Everything here is on <a href="https://www.golaa.com.my/product">Golaa Store</a>, with carton deals for businesses and <a href="https://www.golaa.com.my/small-quantity">smaller packs</a> for home cooks.</p>`}
<div class="tags">${g.tags.map(t=>`<span>#${esc(t)}</span>`).join("")}</div>
<div class="byline">${avatar}<div><strong>Mochi B.</strong><br>One of the Friends of Golaa, sharing easy recipes and kitchen hacks from Malaysia. <a href="/about/">More about me</a></div></div>
<p>${g.path?`<a href="/">← Back to home</a>`:`<a href="/kitchen-hacks/">← All kitchen hacks</a>`}</p>`;
const VIEWS={"":"home","recipes":"recipes","kitchen-hacks":"hacks","about":"about","contact":"contact"};
const route=path=>{
 const parts=String(path||"/").split(/[?#]/)[0].split("/").filter(Boolean);
 const r={view:VIEWS[parts[0]||""]||null,nav:null,post:null,tip:null,guide:null};
 if(parts[0]==="recipes"&&parts[1]){r.post=POSTS.find(p=>p.id===parts[1])||null;r.view=r.post?"post":null;}
 if(parts[0]==="kitchen-hacks"&&parts[1]){r.tip=TIPS.find(t=>t.id===parts[1])||null;r.guide=GUIDES.find(g=>g.id===parts[1])||null;r.view=(r.tip||r.guide)?"post":null;}
 if(parts[0]&&!VIEWS.hasOwnProperty(parts[0])&&!parts[1]){r.guide=GUIDES.find(g=>g.path===`/${parts[0]}/`)||null;r.view=r.guide?"post":null;}
 if(parts.length>2)r.view=null;
 r.nav=r.post?"recipes":(r.guide&&r.guide.path)?null:(r.tip||r.guide)?"hacks":r.view;
 return r;};
// Fills each container for a route: [container id, html]
const fills=r=>{
 if(r.view==="home")return [["home-mfeat",mfeatCard(FEAT())],["home-posts",[FEAT(),...POSTS.filter(p=>p!==FEAT())].slice(0,4).map(card).join("")],["home-cats",catLinks()],["home-feat",(LISTED.some(g=>g.pinned)?LISTED.filter(g=>g.pinned):LISTED.slice(0,1)).map(featCard).join("")],["home-tips",TIPS.slice(0,3).map(tipCard).join("")]];
 if(r.view==="recipes")return [["filters",catChips("All")],["all-posts",POSTS.map(card).join("")]];
 if(r.view==="hacks")return [["feat-guides",guidesOrdered().map(featCard).join("")],["tip-filters",brandChips("All")],["all-tips",tipCards("All")]];
 if(r.post)return [["article",article(r.post)]];
 if(r.tip)return [["article",tipPage(r.tip)]];
 if(r.guide)return [["article",guidePage(r.guide)]];
 return [];};
G.MB={SITE,PRODUCTS,POSTS,TIPS,GUIDES,esc,A,postUrl,hackUrl,guideUrl,route,fills};

if(typeof document==="undefined")return;
const $=s=>document.querySelector(s);
// Old #links (shared before real pages existed) go to the new pages
const h=location.hash.slice(1);
if(h){const m={home:"/",recipes:"/recipes/",hacks:"/kitchen-hacks/",about:"/about/",contact:"/contact/"};let to=m[h];
 if(!to&&POSTS.some(p=>p.id===h))to="/recipes/"+h+"/";
 if(!to&&(TIPS.some(t=>t.id===h)||GUIDES.some(g=>g.id===h)))to="/kitchen-hacks/"+h+"/";
 if(to){location.replace(to);return;}}
const r=route(location.pathname);
const v=r.view||"home";
document.querySelectorAll(".view").forEach(s=>s.classList.toggle("on",s.id==="v-"+v));
document.querySelectorAll(".nav a.l").forEach(a=>{if(a.dataset.k===r.nav)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");});
if(v==="recipes"){
 let cur=new URLSearchParams(location.search).get("cat")||"All";if(!cats.includes(cur))cur="All";
 const drawList=()=>{const q=$("#q").value.trim().toLowerCase();$("#filters").innerHTML=catChips(cur);const list=listPosts(cur,q);$("#all-posts").innerHTML=list.map(card).join("");$("#empty").hidden=list.length>0;};
 $("#filters").addEventListener("click",e=>{const b=e.target.closest(".chip");if(b){cur=b.dataset.c;drawList();}});
 $("#q").addEventListener("input",drawList);drawList();
}
if(v==="hacks"){
 let tcur="All";
 const drawTips=()=>{$("#tip-filters").innerHTML=brandChips(tcur);$("#all-tips").innerHTML=tipCards(tcur);};
 $("#tip-filters").addEventListener("click",e=>{const b=e.target.closest(".chip");if(b){tcur=b.dataset.b;drawTips();}});
}
if(r.guide){$("#article").addEventListener("click",e=>{const b=e.target.closest(".modes .chip");if(!b)return;$("#article").dataset.mode=b.dataset.m;b.parentNode.querySelectorAll(".chip").forEach(c=>c.setAttribute("aria-pressed",c===b));});}
document.addEventListener("click",e=>{const b=e.target.closest(".yt-play");if(!b)return;const box=b.parentNode;const f=document.createElement("iframe");f.src=`https://www.youtube-nocookie.com/embed/${encodeURIComponent(box.dataset.yt)}?autoplay=1&playsinline=1&rel=0`;f.title=box.dataset.title||"YouTube video";f.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";f.allowFullscreen=true;box.replaceChildren(f);});
const nav=$(".nav"),mb=$(".menu-btn");
const setMenu=o=>{nav.classList.toggle("open",o);mb.setAttribute("aria-expanded",o);};
mb.addEventListener("click",()=>setMenu(!nav.classList.contains("open")));
document.addEventListener("click",e=>{if(nav.classList.contains("open")&&!nav.contains(e.target))setMenu(false);});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&nav.classList.contains("open")){setMenu(false);mb.focus();}});
const cf=$("#cf");
if(cf)cf.addEventListener("submit",async e=>{e.preventDefault();const t=`Hi Mochi B., I'm ${$("#cf-name").value}. ${$("#cf-msg").value}`;
 try{await navigator.clipboard.writeText(t);$("#cf-out").textContent="Copied! Paste it into a Facebook message to Mochi B.";}catch(err){$("#cf-out").textContent="Couldn't copy automatically. Select your message and copy it yourself.";}});
$("#yr").textContent=new Date().getFullYear();

})(globalThis);
