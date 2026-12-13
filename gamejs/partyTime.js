
let geesePresent = false;
let geeseXLoc = 0;
let friendXLoc = -20;
let miniScene5 = 0;


function PartyTime() {

    this.setup = function(){ 

       gui.button('call_btn', width/2-100, height/2+150,200, 80)
          .textSize(20)
          .text("Call "+friendName+"!")
          .corners(10)
          .setAction(() => {
            buttonSound.play();
            gui.$('call_btn').hide().disable();
            gui.$('yes_btn').show();
            gui.$('no_btn').show();
            miniScene5 = 1;

        });

        gui.button('yes_btn', width/2-400, height/2+250,200, 80)
       .hide()
          .textSize(20)
          .text("Yeah!")
          .corners(10)
          .setAction(() => {
            partySound.play();
            geesePresent = true;
            gui.$('yes_btn').hide().disable();
            gui.$('no_btn').hide().disable();
            gui.$('end_btn').show();

            miniScene5 = 2;

        });

        gui.button('no_btn', width/2+200, height/2+250,200, 80)
       .hide()
          .textSize(20)
          .text("no im ok")
          .corners(10)
          .setAction(() => {
            partySound.play();
            gui.$('yes_btn').hide().disable();
            gui.$('no_btn').hide().disable();
            gui.$('end_btn').show();
            miniScene5 = 2;
        });

        gui.button('end_btn', width/2+100, height/2+250,200, 80)
       .hide()
          .textSize(20)
          .text("See how you did!")
          .corners(10)
          .setAction(() => {
            boomSound.play();
            glassSound.play();
            gui.$('end_btn').hide().disable();
            mgr.showScene(Resolution);
        });

    }

    this.draw = function()
    {

        image(this.sceneManager.bkImage, 0, 0);
        
        inviteFriend();
        
   

    }

    }

    

    function inviteFriend()
    {
        rectMode(CORNER);
        showWeather();
        if (chosenItem!="nothing"){
            image(storeItems[chosenItem], width/2,height/2,150,150);
        }
        for (i = 0; i < foodArr.length; i++){
            image(foodItems[foodArr[i]], width/2+50+(150*i), height/2+100,150,150);
        }
        rectMode(CENTER);
        fill("cornflowerblue");
        rect(width/2, height/4, 500, 200);
        fill(0);
        textAlign(LEFT);
        textSize(20);
        textFont("Times New Roman");
        if (miniScene5==0){
            text("Looks like everything's set! Now it's time to call "+friendName+ " over.", width/2, height/5, 400);
        }
        if (miniScene5==1){
            text(friendName+" is on the way! Additionally, you have the option of inviting a flock of geese to join you both in this surprise party.",width/2, height/5, 400);
        }
        if (miniScene5==2){
            if (geesePresent){
                geeseFly();
            }
            friendEnter();
            if (isWeatherOk && foodArr.length>0 && chosenItem != "nothing" && bkParty == 0 && !geesePresent){
                  text(friendName+": Thank you so much! This is the best birthday party anyone has ever thrown for me!",width/2, height/5, 400);
            }else if (!isWeatherOk && foodArr.length==0 && chosenItem == "nothing" && bkParty == 1 && geesePresent){
                  text(friendName+": You have a hidden talent for planning parties that you should keep hidden. This is truly the least pleasant thing I have ever experienced.",width/2, height/5, 400);
            }else{
                  text(friendName+": This is certainly one of the parties of all time.",width/2, height/5, 400);

            }

        }
        gui.draw();
    }

    function geeseFly(){
        image(geeseImg, geeseXLoc, 0, 400,300);
        geeseXLoc+=5;
        if (geeseXLoc > (width + 250)){
            geeseXLoc = 0;
        }
    }

    function friendEnter(){
        image(friendImg, friendXLoc, 300);
        if (friendXLoc < 350){
            friendXLoc += 20;
        }
    }