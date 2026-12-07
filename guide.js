// House guide content, from the host's guest brochure (Gästemappe, translated by DeepL).
// Photos live in /guide. Secrets (door code, Wi-Fi password) are NOT kept here — they're in the database.
window.GUIDE = [
  { id: "kitchen", title: "Kitchen and meals", intro: "Crockery and kitchen equipment for group meals are in the kitchen and the lounge.", items: [
    { img: "p03-1", t: "Sideboard and microwave", d: "Eating and serving utensils are in the sideboard in the common room. The microwave sits on top of it." },
    { img: "p03-2", t: "Dishwasher on setting 3", d: "Please leave the programme selector on 3. It gives the best results." },
    { img: "p03-3", t: "Indirect lighting", d: "The small toggle switch is on the right-hand side, underneath the kitchen cupboard." },
    { img: "p03-4", t: "Solar lamps on the windowsill", d: "Switch them on at the top of the lamp housing." },
  ]},
  { id: "coffee", title: "Making coffee", intro: "There's a fully automatic coffee machine and a filter coffee machine in the kitchen.", items: [
    { img: "p04-1", t: "Two coffee machines", d: "Use the automatic machine for single cups, or the filter machine for a pot." },
    { img: "p04-2", t: "Filling the water tank", d: "The automatic machine's removable water tank is at the back." },
    { img: "p04-3", t: "Emptying the grounds container", d: "Pull the container out to empty it. When putting it back, make sure it sits properly in the tray before sliding the unit in." },
    { img: "p04-4", t: "Storing coffee", d: "There's room for your coffee in the cupboard above the machines." },
  ]},
  { id: "waste", title: "Waste and recycling", intro: "The bins are in the shed outside the front door. Pre-sort in the kitchen and utility room.", items: [
    { img: "p05-1", t: "Paper, general waste and glass", d: "Paper and cardboard go in the blue bin. Kitchen and general waste go in the black bins. Empty glass goes in the yellow box outside." },
    { img: "p05-2", t: "Packaging in the yellow bag", d: "Plastic and light packaging go in the yellow bag. Only put full yellow bags into the big yellow bin." },
    { img: "p05-3", t: "Collection point in the utility room", d: "There's a yellow bag for packaging here, with a bin for waste paper next to it." },
    { img: "p05-4", t: "Bin liners", d: "Spare bin liners and yellow bags are in the pull-out drawer in the kitchen." },
  ]},
  { id: "rooms", title: "Rooms and heating", intro: "Roller shutters, underfloor heating and a few special features in the rooms.", items: [
    { img: "p06-1", t: "Roller shutters", d: "Use the arrow buttons on the wall panel in each room to raise or lower them." },
    { img: "p06-2", t: "Heating", d: "The underfloor heating is set to 21 °C. Adjust it on the wall control, and give it some time to change." },
    { img: "p06-3", t: "Eichenwacht: support handle", d: "There's a fold-down support handle next to the toilet." },
    { img: "p06-4", t: "Buchenherz: adjustable bed", d: "The double bed's height adjusts electrically with the remote by the bed." },
    { img: "p06-5", t: "Kiefernlicht: skylight blackout", d: "Pull the blackout cloth over the bed to block the skylight." },
  ]},
  { id: "tv", title: "TV and sound", intro: "Separate remotes for the TV and the Fire TV Stick. Sound plays through the Teufel system.", items: [
    { img: "p07-1", t: "The three remotes", d: "Left: the LG TV. Middle: the Fire TV Stick. Right: the Teufel sound system." },
    { img: "p07-2", t: "Opening Fire TV", d: "An Amazon profile is set up. Pick it with the Fire TV remote." },
    { img: "p07-3", t: "Your own streaming accounts", d: "Log in to Netflix and other services with your own account, and log out again after use." },
    { img: "p07-4", t: "TV sound through the Teufel", d: "Press SRC on the Teufel receiver until it shows OPT1 IN (the optical input)." },
  ]},
  { id: "music", title: "Music from your phone", intro: "In the living room you can play music from your phone over Bluetooth.", items: [
    { img: "p08-1", t: "1. Find the Bluetooth adapter", d: "The small adapter sits with the sound system and the Wi-Fi hub. Press its button to pair." },
    { t: "2. Connect to SR-B7", d: "In your phone's Bluetooth settings, choose SR-B7. Only one phone can be connected at a time." },
    { img: "p08-2", t: "3. Switch the Teufel to AUX IN1", d: "Press SRC on the receiver until AUX IN1 shows, then play music on your phone." },
    { img: "p08-3", t: "4. Volume", d: "Use the Teufel remote (on the right). To go back to TV sound, switch to OPT1 IN." },
    { t: "If it won't connect", d: "Disconnect Bluetooth on the phone that was connected before, then choose SR-B7 on the new phone." },
  ]},
  { id: "laundry", title: "Laundry and kids", intro: "A washing machine and tumble dryer are in the utility room, included in the stay.", items: [
    { img: "p09-1", t: "Washing machine and tumble dryer", d: "Side by side in the utility room." },
    { img: "p09-2", t: "Things for little ones", d: "A high chair, a travel cot and a toilet seat." },
    { img: "p09-3", t: "Bed guard", d: "The safety rail for a bed is also in the utility room." },
    { img: "p09-4", t: "Everyday essentials", d: "Forgot something? The cupboard has a few small essentials. A voluntary contribution in the piggy bank is appreciated." },
  ]},
  { id: "hallway", title: "Hallway and entrance", intro: "Extra blankets and cushions, a spot for shoes, and leaflets about the area.", items: [
    { img: "p10-1", t: "Shoes", d: "The shoe rack is in the entrance by the green wall." },
    { img: "p10-2", t: "Hallway cupboard", d: "Extra blankets and cushions are in this cupboard." },
    { img: "p10-3", t: "Blankets", d: "Behind the cupboard door." },
    { img: "p10-4", t: "Cushions", d: "In the same cupboard." },
    { img: "p10-5", t: "Local brochures", d: "Leaflets in the hallway with day trips and events." },
  ]},
  { id: "toys", title: "Massage chairs and toys", intro: "Massage chairs in the hallway, and toys indoors and in the garden.", items: [
    { img: "p11-1", t: "Two massage chairs", d: "From the entrance, go into the hallway. The chairs are at the side." },
    { img: "p11-2", t: "Using the massage chairs", d: "Each chair has a wired remote." },
    { img: "p11-3", t: "Indoor toys", d: "The toy cupboard is opposite the guest toilet." },
    { img: "p11-4", t: "Garden toys", d: "In the play shed. Please put them back after use." },
  ]},
  { id: "garden", title: "Garden and terrace", intro: "Sit together under the old trees during the day.", items: [
    { img: "p12-1", t: "Terrace", d: "The terrace runs along the house." },
    { t: "Quiet hours from 10 PM", d: "After 10 PM please move inside, keep it down for sleepers and neighbours, and keep windows and outside doors closed when playing music." },
    { t: "Fire pit", d: "Keep an eye on the fire and make sure the embers are completely out before you leave it." },
    { t: "Pool (summer only)", d: "The above-ground pool is seasonal. Children must always be supervised near or in the pool." },
    { img: "p12-2", t: "Smoking outside", d: "No smoking inside the house. Outside, the ashtray is on the windowsill next to the bench." },
  ]},
  { id: "wellness", title: "Wellness", intro: "Talk to Valentina about a wellness day or a sauna barrel before you arrive.", items: [
    { t: "Augustiner Spa", d: "Through the host's partnership you can book a discounted wellness day at the Augustiner Hotel: pool, saunas and a relaxation area. Day visitors must book ahead." },
    { t: "Mobile sauna barrel", d: "Partner RelaxXL can deliver a wood-fired sauna barrel to the house. Ask well in advance to check availability." },
  ]},
  { id: "leaving", title: "Leaving the house", intro: "Check-out is by 10:00 AM unless agreed otherwise.", items: [
    { t: "Before you set off", d: "Check rooms, bathrooms, the fridge and sockets for belongings. Switch off the hob, oven and appliances. Close windows and outside doors. Put the house key back in the key box. Let the host know if anything got damaged or didn't work." },
    { t: "Rubbish", d: "Sort the rubbish and take it to the bins in the shed (see Waste and recycling)." },
  ]},
];

// Emergency and medical (guide page 15)
window.EMERGENCY = {
  address: "Haus der alten Bäume, Prümer Straße 6, 54576 Hillesheim",
  numbers: [
    ["112", "Ambulance and fire brigade", "Immediate danger to life, serious injury or fire."],
    ["110", "Police", "Immediate danger, crime, or urgent police help."],
    ["116117", "Out-of-hours doctor", "Urgent but not life-threatening, outside surgery hours."],
  ],
  places: [
    { n: "Dr D. Zeuß (GP)", a: "Augustinerstraße 8, 54576 Hillesheim", p: "06593 203" },
    { n: "Löwen Pharmacy", a: "Wallstraße 14, 54576 Hillesheim", p: "06593 217", d: "Outside opening hours, find the duty pharmacy at aponet.de (search 54576 Hillesheim)." },
  ],
};

// Nearby (guide pages 16–24)
window.NEARBY = [
  { title: "Shopping", note: "Shops close on Sundays and public holidays, so plan ahead.", places: [
    { n: "NORMA", tag: "Just around the corner", a: "Wallstraße 19, 54576 Hillesheim", d: "For a quick shop." },
    { n: "REWE Hundertmark", tag: "Supermarket", a: "Kölner Straße 57, 54576 Hillesheim", d: "Best for the group's big shop." },
    { n: "Lidl", tag: "Supermarket", a: "Kölner Straße 44, 54576 Hillesheim" },
    { n: "Landbäckerei Roden", tag: "Bakery", a: "Kölner Straße 40, 54576 Hillesheim", d: "For lots of bread rolls, check with the branch in advance." },
    { n: "Hillesheim weekly market", tag: "Market", a: "Hillesheim", d: "Usually the 1st and 3rd Thursday of the month, 7 AM–1 PM. Check dates before you go." },
  ]},
  { title: "Eating out", note: "Book ahead for a big group.", places: [
    { n: "Olivin Café Restaurant", tag: "The house's pick", a: "Koblenzer Straße 5, 54576 Hillesheim", d: "A great tip for a meal in town. Also has two skittles lanes for the group (book ahead)." },
    { n: "Ristorante Pizzeria Lo Stivale", tag: "Italian", a: "Graf-Mirbach-Straße 3, 54576 Hillesheim", p: "06593 9305", d: "Italian food and pizza." },
  ]},
  { title: "Walks in Hillesheim", note: "Morning idea: start at the town wall, stop at a café, then head to the Bolsdorfer Tälchen if it's dry.", places: [
    { n: "Town walls and centre", tag: "Old town", a: "Am Markt 1, 54576 Hillesheim", d: "The walking tour starts at the Tourist Information, where you can get a leaflet." },
    { n: "Bolsdorfer Tälchen and barefoot trail", tag: "Short trip with kids", a: "Bolsdorfer Tälchen, Hillesheim", d: "A valley walk. The barefoot trail is about 1.5 km with 22 stations. Bring shoes for the way back after rain." },
    { n: "Kriminalhaus and Café Sherlock", tag: "Crime fiction and coffee", a: "Am Markt 5, 54576 Hillesheim", d: "Café, bookshop and crime-novel archive. Different opening hours per area." },
    { n: "Tourist Information", tag: "Maps and tips", a: "Am Markt 1, 54576 Hillesheim", p: "06591 133300", d: "Walking maps, events and guided tours." },
  ]},
  { title: "Outings with kids", places: [
    { n: "Adler- und Wolfspark Kasselburg", tag: "Animals and a castle", a: "Kasselburg, 54570 Pelm", d: "Castle plus birds of prey and wolves. Check show and feeding times. No dogs." },
    { n: "Dreimühlen Waterfall", tag: "Waterfall walk", a: "Nohner Mühle, 54578 Nohn", d: "Walk from Nohner Mühle. Wear grippy shoes in the wet." },
    { n: "Schalkenmehrener Maar", tag: "Walk around a crater lake", a: "Maar parking, Schalkenmehren", d: "Signposted loop of about 3 km. Slower walkers can turn back the same way." },
    { n: "Wildpark Daun", tag: "Drive-through safari", a: "Wildpark Daun", d: "Self-drive safari. May close in snow or ice, so check before going." },
  ]},
  { title: "Walking and cycling", places: [
    { n: "Gerolstein rock trail (Felsenpfad)", tag: "Loop · 8.9 km", a: "Bahnhof Gerolstein", d: "From Gerolstein station up to Munterley, past rocks, viewpoints and the Buchenloch cave. Steep and rocky in places." },
    { n: "Eifelsteig: Hillesheim to Gerolstein", tag: "Day stage · 22.4 km", a: "Viehmarktplatz, 54576 Hillesheim", d: "Stage 9 starts at the bus station on Viehmarktplatz. Plan your way back from Gerolstein." },
    { n: "Kalkeifel cycle route", tag: "Bike · 21.7 km, easy", a: "Hillesheim-Bolsdorf", d: "Ahrdorf to Hillesheim-Bolsdorf, or a shorter stretch towards Kerpen and Niederehe." },
    { n: "Kyll cycle route", tag: "Bike · Kyll valley", a: "Hillesheim-Bolsdorf", d: "Join at Bolsdorf and pick a section that suits the group." },
  ]},
  { title: "Rainy days", places: [
    { n: "Eifel-Film-Bühne (cinema)", tag: "Cinema in town", a: "Aachener Straße 15, 54576 Hillesheim" },
    { n: "Hillesheim indoor pool", tag: "Small pool in town", a: "Lammersdorfer Straße 18a, 54576 Hillesheim", p: "06591 4538", d: "Public swimming Tue, Wed and Fri 4–8 PM, Thu 4–6 PM. Check holiday times." },
    { n: "Gerolstein indoor pool", tag: "Winter swimming", a: "Hallenbad Gerolstein", d: "Seasonal. Check public opening times." },
    { n: "Gerolsteiner Erlebniswelt", tag: "Mineral water centre", a: "Gerolsteiner Brunnen, Gerolstein", d: "Interactive stations. Book a guided tour in advance." },
    { n: "Vulkanhaus Strohn", tag: "Volcano exhibition", a: "Vulkanhaus Strohn", d: "How volcanoes shaped the Eifel. Group tours by arrangement." },
    { n: "ring°werk, Nürburgring", tag: "Motorsport museum", a: "ring°werk Nürburgring", d: "Interactive museum. Check times and tickets for your day." },
  ]},
  { title: "Volcanoes and history", note: "Half-day ideas: Vulkangarten + Eichholzmaar, or Kerpen + Niederehe.", places: [
    { n: "Vulkangarten Steffeln and Eichholzmaar", tag: "Outdoor geology", a: "Vulkangarten Steffeln", d: "Volcanic layers in a former quarry. The maar is about 300 m from the small car park on the road to Duppach." },
    { n: "Kerpen and Niederehe", tag: "Eifel villages", a: "Kerpen (Eifel)", d: "Kerpen castle (outside only) and the former monastery church in Niederehe." },
    { n: "Museumsbahnhof Ahütte", tag: "Railway history", a: "Bahnhofstraße 9, 54579 Üxheim-Ahütte", d: "Book guided tours in advance." },
    { n: "Manderscheid castles", tag: "Castle ruins", a: "Manderscheider Burgen", d: "Two ruins above the Lieser. Steep climb to the upper castle. The lower castle may close in bad weather." },
  ]},
  { title: "Sport and games", places: [
    { n: "Football pitch by the town wall", tag: "Free · on foot", a: "Stadtmauer Hillesheim", d: "Free to use. Bring a ball." },
    { n: "Skittles at Olivin", tag: "Two lanes · in town", a: "Koblenzer Straße 5, 54576 Hillesheim", d: "Room for the whole group. Booking recommended." },
    { n: "Hillesheim indoor tennis", tag: "All year", a: "Tennishalle Hillesheim", p: "+49 151 10751726", d: "Two courts. Book with Jojo Hildwein." },
    { n: "ring°bowling, Nürburgring", tag: "20–25 min by car", a: "ring°carré Nürburgring", d: "Eight lanes, opened March 2026. Book a lane online." },
  ]},
  { title: "Getting around", places: [
    { n: "Bus stop opposite the house", tag: "Bus", a: "Prümer Straße, 54576 Hillesheim", d: "Connects to Oberbettingen-Hillesheim station on the Eifel line (Trier and Cologne). Check the VRT journey planner." },
    { n: "VRT RufBus (on-demand bus)", tag: "Book ahead", a: "Hillesheim", p: "0651 99987899", d: "Book at least 1 hour before. Groups of 8+ need 24 hours' notice, by phone (Mon–Fri 8 AM–6 PM). Normal VRT fare." },
  ]},
];
