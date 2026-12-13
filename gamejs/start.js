
var bkImage;
var mgr = new SceneManager();

let storeItems = {}; //some related images are in arrays bc i needed to retrieve them with a string

let foodItems = {};

let bkGoToStore, bkStoreFront, bkStoreInside, bkToCafe, bkCafeInside, bkPark, bkYard; //backgrounds

let bumper, dipstick, gellyroll, lettuce, radiator, sketchbook, watercolor; //store items

let pupil; //for the toggle button. the library i used doesnt have toggle button

let menu, phoneImg, geese, cashier, car;

let rainSound, boomSound, buttonSound, glassSound, boingSound, carSound, doorSound, windSound, partySound;

async function setup()
{
    //background img
    bkImage = await loadImage("img/confetti_bk.jpg");  
    bkGoToStore = await loadImage("img/bkToStore.png");
    bkStoreFront = await loadImage("img/bkStoreFront.png");
    bkStoreInside = await loadImage("img/shelf.png");
    bkToCafe = await loadImage("img/bkToCafe.png");
    bkCafeInside = await loadImage("img/bkCafeInside.png");
    bkPark = await loadImage("img/bkPark.png");
    bkYard = await loadImage("img/bkYard.png");

    //store item img. i assigned each image string keys so i can access them with a string id name
    storeItems["bumper"] = await loadImage("img/bumper.png");
    storeItems["dipstick"] = await loadImage("img/dipstick.png");
    storeItems["gellyroll pens"] = await loadImage("img/gellyroll.png");
    storeItems["lettuce"] = await loadImage("img/lettuce.png");
    storeItems["radiator"] = await loadImage("img/radiator.png");
    storeItems["sketchbook"] = await loadImage("img/sketchbook.png");
    storeItems["watercolors"] = await loadImage("img/watercolor.png");

    //food items
    foodItems["food1"] = await loadImage("img/sandwich.png");
    foodItems["food2"] = await loadImage("img/soup.png");
    foodItems["food3"] = await loadImage("img/fancyThing.png");

    pupilR = await loadImage("img/eyeTest3.png");
    pupilL = await loadImage("img/eyeTest2.png");

    menu = await loadImage("img/menu.png");
    phoneImg = await loadImage("img/phoneImg.png");
    geeseImg = await loadImage("img/geese.png");
    cashier = await loadImage("img/cashier.png");
    car = await loadImage("img/car.png");
    friendImg = await loadImage("img/friendImg.png");

    //sounds
    rainSound = await loadSound("sounds/rainfall.mp3");
    boomSound = await loadSound("sounds/boom.mp3");
    buttonSound = await loadSound("sounds/buttonClick.mp3");
    carSound = await loadSound("sounds/carSound.mp3");
    boingSound = await loadSound("sounds/spaceBoingSound.mp3");
    glassSound = await loadSound("sounds/glassbreaking.mp3");
    doorSound = await loadSound("sounds/doorClose.mp3");
    windSound = await loadSound("sounds/wind.mp3");
    partySound = await loadSound("sounds/partyhorn.mp3");

    createCanvas(1280, 720);  

    
    mgr.bkImage = bkImage; // inject bkImage property
    mgr.wire();
    mgr.showScene(Intro);
}
