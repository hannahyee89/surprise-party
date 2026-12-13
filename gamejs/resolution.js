
let stringLoc;
let stringWeather;
let stringGeese;

function Resolution()
{

    this.setup = function(){
        if (foodArr.length == 0){
            selectFood = "nothing";
        }
        if (bkParty == 0){
            stringLoc = "the park";
        }else if (bkParty == 1){
            stringLoc = "some random person's backyard";
        }
        if (isWeatherOk){
            stringWeather = "was ok.";
        }else if (!isWeatherOk){
            stringWeather = "could've been better.";
        }
       if (geesePresent){
            stringGeese = "was";
        }else if (!geesePresent){
            stringGeese = "wasn't";
        } 

    }

    this.draw = function()
    {

        image(this.sceneManager.bkImage, 0, 0);

        drawEndScreen();

    }

    function drawEndScreen()
    {
        textSize(40);
        textFont("Times New Roman");
        textAlign(CENTER);
        fill("cornflowerblue");
        strokeWeight(5);
        stroke(255);
        text("How did you do?", bkImage.width / 2, 150);
        noStroke();
        rectMode(CORNER);
        rect(bkImage.width/2-500, bkImage.height/4, width-300, height-300);
        fill(0);
        textAlign(LEFT);
        textSize(22);
        text("For "+friendName+"'s surprise party, you went to the "+op0+" store and bought a "+chosenItem+". Then, you went to the restaurant and bought "+selectFood+". Then you went to "+stringLoc+", where the weather "+stringWeather+" Also, there "+stringGeese+" a flock of geese flying around.\n Refresh this page to try again (if you want).",
            bkImage.width/4+40, bkImage.height/4+50, 600);
        if (chosenItem!="nothing"){
            image(storeItems[chosenItem], width/4,450,150,150);
        }
        for (i = 0; i < foodArr.length; i++){
            image(foodItems[foodArr[i]], width/2+100+(150*i), 450,150,150);
        }
        gui.draw();
    }

}
