let miniScene3 = 0;
let money;
let totalOwe = 0;
let canBuy = "can't"

let selectFood = ""; //for the sentence
let foodArr = []; //store bought items to be drawn in final scene

function ToCafe() {

    this.setup = function(){ 



       gui.button('ok_btn', width/2-100, height/2+150,200, 80)
          .hide()
          .textSize(20)
          .text("Done!")
          .corners(10)
          .setAction(() => {
            buttonSound.play();
            miniScene3=2;
            money = gui.$('mon_sdr').value().toFixed(2);
            console.log(money);
            gui.$('ok_btn').hide().disable();
            gui.$('mon_sdr').hide().disable();
            gui.$('ok_btn2').show();
            gui.$('food1').show();
            gui.$('food2').show();
            gui.$('food3').show();


        });

        gui.button('ok_btn2', width/2-100, height/2+150,200, 80)
          .hide()
          .textSize(20)
          .text("Ok!")
          .corners(10)
          .setAction(() => {
            if (gui.$('food1').isSelected() || gui.$('food2').isSelected() || gui.$('food3').isSelected()){ //calc total owe
                buttonSound.play();

                if (gui.$('food1').isSelected()){
                    totalOwe+=20;
                    selectFood += "sandwich, "
                }
                if (gui.$('food2').isSelected()){
                    totalOwe+=20;
                    selectFood += "soup, "
                }
                if (gui.$('food3').isSelected()){
                    totalOwe+=60;
                    selectFood += "champignons et haricots servis sur cinq feuilles de roquette"
                }
                if (money>=totalOwe){
                    canBuy = "can";
                    if (gui.$('food1').isSelected()){ //add id names to an array so i can call images with same names later
                        foodArr.push("food1");
                    }
                    if (gui.$('food2').isSelected()){
                        foodArr.push("food2");
                    }
                    if (gui.$('food3').isSelected()){
                        foodArr.push("food3");
                    }
                }
            gui.$('ok_btn2').hide().disable();
            gui.$('ok_btn3').show();
            gui.$('food1').hide().disable();
            gui.$('food2').hide().disable();
            gui.$('food3').hide().disable();
            miniScene3 = 3;
            console.log(totalOwe);
            console.log(foodArr);
            }
        });

        gui.button('ok_btn3', width/2-100, height/2+150,200, 80)
          .hide()
          .textSize(20)
          .text("Wow!")
          .corners(10)
          .setAction(() => {
            boingSound.play();
            miniScene3=4;
            gui.$('ok_btn3').hide().disable();   
            gui.$('ok_btn4').show();
        });

        gui.button('ok_btn4', width/2-100, height/2+150,200, 80)
          .hide()
          .textSize(20)
          .text("Ok")
          .corners(10)
          .setAction(() => {
            buttonSound.play();
            gui.$('ok_btn4').hide().disable();
            mgr.showScene(ToWeather);

        });

        gui.slider('car_sdr', width/7, height/2+160, 850,30)
            .limits(0, 100)
            .value(100)
            .opaque()
            .scheme('yellow')
            .weight(11)
            .setAction(() => {
            gui.$('car_sdr').value();
            carSound.play();

            if (gui.$('car_sdr').value()==0){
                gui.$('car_sdr').hide().disable();
                miniScene3 = 1;
                gui.$('mon_sdr').show();
                gui.$('ok_btn').show()
                
        }
        });

        gui.slider('mon_sdr', width/3, height/4+20, 400,30)
            .hide()
            .limits(0, 100)
            .value(50)
            .opaque()
            .scheme('green')
            .weight(11)
            .setAction(() => {
            gui.$('mon_sdr').value();
            
        });

        gui.checkbox('food1',width/2+150,height/3+10,50,25)
        .hide()
        .setSelected(false)
        .corners(20)
        .iconSize(20)
        .scheme('cyan');

        gui.checkbox('food2',width/2+150,height/2-20,50,25)
        .hide()
        .setSelected(false)
        .corners(20)
        .iconSize(20)
        .scheme('cyan');

        gui.checkbox('food3',width/2+150,height/2+70,50,25)
        .hide()
        .setSelected(false)
        .corners(20)
        .iconSize(20)
        .scheme('cyan');



    }

    this.draw = function()
    {

        image(this.sceneManager.bkImage, 0, 0);
        if (miniScene3 == 0){
            drawGoToCafe();
        } else if (miniScene3 == 1){
            drawInCafe();
        } else if (miniScene3 == 2){
            orderCafe();
        } else if (miniScene3 == 3){
            determineBuy();
        } else if (miniScene3 == 4){
            canBuyOrNot();
        }
    }

    }

    

    function drawGoToCafe()
    {
        image(bkToCafe,0,0);
        textSize(60);
        textFont("Times New Roman");
        textAlign(CENTER);
        fill("cornflowerblue");
        noStroke();
        rectMode(CENTER);
        rect(width/2, height/4, 500, 200);
        fill(0);
        textAlign(LEFT);
        textSize(22);
        text("Go to a restaurant to pick up food for the surprise party!",
            width/2, height/4-30, 350);
        push();
        translate(width,0);
        scale(-1,1);
        image(car,width-300-(gui.$('car_sdr').value()*8),height/2+50,150,150);
        pop();
        gui.draw();
    }

    
    function drawInCafe(){
        image(bkCafeInside,0,0);
        rectMode(CENTER);
        fill("cornflowerblue");
        rect(width/2, height/4, 500, 200);
        fill(0);
        textAlign(LEFT);
        textSize(20);
        textFont("Times New Roman");
        text("Before you decide what to get, choose a value on this mysterious slider for no particular reason.",
            width/2, height/4-50, 450);
        gui.draw();
    }

    function orderCafe(){
        image(bkCafeInside, 0,0);
        image(menu, width/9, height/6,1000,500);
        rectMode(CORNER);
        fill("cornflowerblue");
        rect(width/10, height/10, 275, 50);
        fill(0);
        textAlign(LEFT);
        textSize(20);
        text("(You can order multiple things if you want)", width/10+15, height/12+10, 250);

        gui.draw();
    }

    function determineBuy(){
        image(bkCafeInside,0,0);
        rectMode(CENTER);
        fill("cornflowerblue");
        rect(width/2, height/4, 500, 200);
        fill(0);
        textAlign(LEFT);
        textSize(20);
        textFont("Times New Roman");
        text("The slider from before was actually a measure of the amount of money you had with you.\n\nbug flying from wallet <-------------> $$$$$",
            width/2, height/4-50, 450);
        gui.draw();
    }

    function canBuyOrNot(){
        image(bkCafeInside,0,0);
        rectMode(CENTER);
        fill("cornflowerblue");
        rect(width/2, height/4, 500, 200);
        fill(0);
        textAlign(LEFT);
        textSize(20);
        textFont("Times New Roman");
        text("You had $"+money+" with you, so you "+canBuy+" buy the "+selectFood+" which costs $"+totalOwe+" in total.",
            width/2, height/4-50, 450);
        gui.draw();
    }


