const HEROES_DATA = [
  {
    "id": "spider-man",
    "name": "Spider-Man",
    "emoji": "\ud83e\uddb8",
    "img": "heroes/spider-man.jpg"
  },
  {
    "id": "batman",
    "name": "Batman",
    "emoji": "\ud83e\uddb8",
    "img": "heroes/batman.jpg"
  },
  {
    "id": "superman",
    "name": "Superman",
    "emoji": "\ud83e\uddb8",
    "img": "heroes/superman.jpg"
  },
  {
    "id": "wonder-woman",
    "name": "Wonder Woman",
    "emoji": "\ud83e\uddb8",
    "img": "heroes/wonder-woman.jpg"
  },
  {
    "id": "iron-man",
    "name": "Iron Man",
    "emoji": "\ud83e\uddb8",
    "img": "heroes/iron-man.jpg"
  },
  {
    "id": "captain-america",
    "name": "Captain America",
    "emoji": "\ud83e\uddb8",
    "img": "heroes/captain-america.jpg"
  },
  {
    "id": "thor",
    "name": "Thor",
    "emoji": "\ud83e\uddb8",
    "img": "heroes/thor.jpg"
  },
  {
    "id": "hulk",
    "name": "Hulk",
    "emoji": "\ud83e\uddb8",
    "img": "heroes/hulk.jpg"
  },
  {
    "id": "black-panther",
    "name": "Black Panther",
    "emoji": "\ud83e\uddb8",
    "img": null
  },
  {
    "id": "flash",
    "name": "Flash",
    "emoji": "\ud83e\uddb8",
    "img": "heroes/flash.jpg"
  },
  {
    "id": "aquaman",
    "name": "Aquaman",
    "emoji": "\ud83e\uddb8",
    "img": "heroes/aquaman.jpg"
  },
  {
    "id": "green-lantern",
    "name": "Green Lantern",
    "emoji": "\ud83e\uddb8",
    "img": "heroes/green-lantern.jpg"
  },
  {
    "id": "wolverine",
    "name": "Wolverine",
    "emoji": "\ud83e\uddb8",
    "img": "heroes/wolverine.jpg"
  },
  {
    "id": "deadpool",
    "name": "Deadpool",
    "emoji": "\ud83e\uddb8",
    "img": "heroes/deadpool.jpg"
  },
  {
    "id": "doctor-strange",
    "name": "Doctor Strange",
    "emoji": "\ud83e\uddb8",
    "img": "heroes/doctor-strange.jpg"
  },
  {
    "id": "black-widow",
    "name": "Black Widow",
    "emoji": "\ud83e\uddb8",
    "img": "heroes/black-widow.jpg"
  },
  {
    "id": "hawkeye",
    "name": "Hawkeye",
    "emoji": "\ud83e\uddb8",
    "img": null
  },
  {
    "id": "scarlet-witch",
    "name": "Scarlet Witch",
    "emoji": "\ud83e\uddb8",
    "img": "heroes/scarlet-witch.jpg"
  },
  {
    "id": "vision",
    "name": "Vision",
    "emoji": "\ud83e\uddb8",
    "img": "heroes/vision.jpg"
  },
  {
    "id": "ant-man",
    "name": "Ant-Man",
    "emoji": "\ud83e\uddb8",
    "img": null
  },
  {
    "id": "wasp",
    "name": "Wasp",
    "emoji": "\ud83e\uddb8",
    "img": null
  },
  {
    "id": "captain-marvel",
    "name": "Captain Marvel",
    "emoji": "\ud83e\uddb8",
    "img": null
  },
  {
    "id": "star-lord",
    "name": "Star-Lord",
    "emoji": "\ud83e\uddb8",
    "img": "heroes/star-lord.jpg"
  },
  {
    "id": "groot",
    "name": "Groot",
    "emoji": "\ud83e\uddb8",
    "img": null
  },
  {
    "id": "rocket-raccoon",
    "name": "Rocket Raccoon",
    "emoji": "\ud83e\uddb8",
    "img": null
  },
  {
    "id": "gamora",
    "name": "Gamora",
    "emoji": "\ud83e\uddb8",
    "img": null
  },
  {
    "id": "drax",
    "name": "Drax",
    "emoji": "\ud83e\uddb8",
    "img": null
  },
  {
    "id": "shang-chi",
    "name": "Shang-Chi",
    "emoji": "\ud83e\uddb8",
    "img": null
  },
  {
    "id": "miles-morales",
    "name": "Miles Morales",
    "emoji": "\ud83e\uddb8",
    "img": "heroes/miles-morales.jpg"
  },
  {
    "id": "spider-gwen",
    "name": "Spider-Gwen",
    "emoji": "\ud83e\uddb8",
    "img": "heroes/spider-gwen.jpg"
  },
  {
    "id": "supergirl",
    "name": "Supergirl",
    "emoji": "\ud83e\uddb8",
    "img": "heroes/supergirl.jpg"
  },
  {
    "id": "batgirl",
    "name": "Batgirl",
    "emoji": "\ud83e\uddb8",
    "img": "heroes/batgirl.jpg"
  },
  {
    "id": "robin",
    "name": "Robin",
    "emoji": "\ud83e\uddb8",
    "img": "heroes/robin.jpg"
  },
  {
    "id": "nightwing",
    "name": "Nightwing",
    "emoji": "\ud83e\uddb8",
    "img": null
  },
  {
    "id": "cyborg",
    "name": "Cyborg",
    "emoji": "\ud83e\uddb8",
    "img": null
  },
  {
    "id": "shazam",
    "name": "Shazam",
    "emoji": "\ud83e\uddb8",
    "img": null
  },
  {
    "id": "green-arrow",
    "name": "Green Arrow",
    "emoji": "\ud83e\uddb8",
    "img": null
  },
  {
    "id": "hawkgirl",
    "name": "Hawkgirl",
    "emoji": "\ud83e\uddb8",
    "img": null
  },
  {
    "id": "martian-manhunter",
    "name": "Martian Manhunter",
    "emoji": "\ud83e\uddb8",
    "img": null
  },
  {
    "id": "falcon",
    "name": "Falcon",
    "emoji": "\ud83e\uddb8",
    "img": null
  },
  {
    "id": "winter-soldier",
    "name": "Winter Soldier",
    "emoji": "\ud83e\uddb8",
    "img": null
  },
  {
    "id": "war-machine",
    "name": "War Machine",
    "emoji": "\ud83e\uddb8",
    "img": "heroes/war-machine.jpg"
  },
  {
    "id": "daredevil",
    "name": "Daredevil",
    "emoji": "\ud83e\uddb8",
    "img": null
  },
  {
    "id": "luke-cage",
    "name": "Luke Cage",
    "emoji": "\ud83e\uddb8",
    "img": "heroes/luke-cage.jpg"
  },
  {
    "id": "iron-fist",
    "name": "Iron Fist",
    "emoji": "\ud83e\uddb8",
    "img": "heroes/iron-fist.jpg"
  },
  {
    "id": "jessica-jones",
    "name": "Jessica Jones",
    "emoji": "\ud83e\uddb8",
    "img": "heroes/jessica-jones.jpg"
  },
  {
    "id": "punisher",
    "name": "Punisher",
    "emoji": "\ud83e\uddb8",
    "img": "heroes/punisher.jpg"
  },
  {
    "id": "silver-surfer",
    "name": "Silver Surfer",
    "emoji": "\ud83e\uddb8",
    "img": null
  },
  {
    "id": "mister-fantastic",
    "name": "Mister Fantastic",
    "emoji": "\ud83e\uddb8",
    "img": null
  },
  {
    "id": "invisible-woman",
    "name": "Invisible Woman",
    "emoji": "\ud83e\uddb8",
    "img": null
  },
  {
    "id": "human-torch",
    "name": "Human Torch",
    "emoji": "\ud83e\uddb8",
    "img": null
  },
  {
    "id": "thing",
    "name": "Thing",
    "emoji": "\ud83e\uddb8",
    "img": "heroes/thing.jpg"
  },
  {
    "id": "professor-x",
    "name": "Professor X",
    "emoji": "\ud83e\uddb8",
    "img": null
  },
  {
    "id": "cyclops",
    "name": "Cyclops",
    "emoji": "\ud83e\uddb8",
    "img": "heroes/cyclops.jpg"
  },
  {
    "id": "storm",
    "name": "Storm",
    "emoji": "\ud83e\uddb8",
    "img": "heroes/storm.jpg"
  }
];
