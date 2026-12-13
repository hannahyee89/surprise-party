
let answer = "none";
let miniScene2 = 0;

function Trivia() {

    this.setup = function(){ 


       gui.button('ok_btn3', width/2-100, height/2+150,200, 80)
        .hide()
          .textSize(20)
          .text("ok???")
          .corners(10)
          .setAction(() => {
            glassSound.play();
            gui.$('ok_btn3').hide().disable();
            miniScene2 = 2;
            gui.$('wrong1').show();
             gui.$('wrong2').show();
             gui.$('right').show();
             gui.$('ok_btn4').show();

        });

        gui.button('ok_btn4', width/2-100, height/2+150,200, 80)
        .hide()
          .textSize(20)
          .text("Yeah")
          .corners(10)
          .setAction(() => {
            buttonSound.play();
            if (answer != "none"){
            gui.$('ok_btn4').hide().disable();
            gui.$('wrong1').hide().disable();
             gui.$('wrong2').hide().disable();
             gui.$('right').hide().disable();
            miniScene2 = 3;
            }

        });

        gui.button('ok_btn5', width/2-100, height/2+150,200, 80)
        .hide()
          .textSize(20)
          .text("Ok")
          .corners(10)
          .setAction(() => {
            if (answer=="wrong"){
                boomSound.play();
                chosenItem = "nothing";
            }else{
                buttonSound.play();
            }
            gui.$('ok_btn5').hide();
            mgr.showScene(ToCafe);

        });
  
        gui.checkbox('left_eye',width/2+300,height/2+20,50,25)
        .setSelected(false)
        .corners(20)
        .iconSize(20)
        .scheme('light')
        .icons([pupilR,pupilL],CENTER,TOP);


        gui.checkbox('right_eye',width/2+360,height/2+20,50,25)
        .setSelected(false)
        .corners(20)
        .iconSize(20)
        .scheme('light')
        .icons([pupilR,pupilL],CENTER,TOP);

         gui.option('wrong1', width/2-100, 230, 210, 22)
         .hide()
        .group('q')
        .text("1,389")
        .setAction(() =>{
            answer = "wrong";
        });

         gui.option('wrong2', width/2-100, 260, 210, 22)
         .hide()
        .group('q')
        .text("1,435")
        .setAction(() => {
            answer = "wrong";
        });

          gui.option('right', width/2-100, 290, 210, 22)
          .hide()
        .group('q')
        .text("1,545")
        .setAction(() => {
            answer = "right";
        });




    }

    this.draw = function()
    {

        image(this.sceneManager.bkImage, 0, 0); 

        if (miniScene2 == 0){
            drawCashierScreen();
            if (gui.$('right_eye').isSelected() && gui.$('left_eye').isSelected()){
                gui.$('ok_btn3').show();
                gui.$('left_eye').hide().disable();
                gui.$('right_eye').hide().disable();
                miniScene2 = 1;
            }
        }else if (miniScene2 == 1){
            drawChat();
        }else if (miniScene2 == 2){
            drawTrivia();
        }else if (miniScene2 == 3){
            drawTriviaEnd();
        }
        
    }

    }

    

    function drawCashierScreen()
    {
        image(bkStoreInside,0,0);
        textFont("Times New Roman");
        fill("cornflowerblue");
        noStroke();
        rectMode(CENTER);
        rect(width/2, height/4, 500, 200);
        fill(0);
        textAlign(LEFT);
        textSize(22);
        image(storeItems[chosenItem], width/3,height/2-80,200,200);

        text("Make the cashier notice the "+chosenItem+" so you can buy it!",width/2, height/4-30, 350);
        image(cashier, width/2+150,height/2-75,445,545);
        gui.draw();
    }

    
    function drawChat(){
        image(bkStoreInside, 0,0);
        rectMode(CENTER);
        fill("cornflowerblue");
        rect(width/2, height/4, 500, 200);
        fill(0);
        textAlign(LEFT);
        textSize(20);
        textFont("Times New Roman");
        text("Cashier: Hi, I'm the "+op0+" store cashier and you can only buy that "+chosenItem+" if you solve my trivia question.", width/2, height/5, 400);
        image(storeItems[chosenItem], width/2-100,height/2-100,200,200);
        image(cashier, width/2+150,height/2-75,445,545);

        gui.draw();
    }

    function drawTrivia(){
        image(bkStoreInside, 0,0);
        rectMode(CENTER);
        fill("cornflowerblue");
        rect(width/2, height/4, 500, 600);
        fill(0);
        textAlign(LEFT);
        textSize(20);
        textFont("Times New Roman");
        text("In square miles, how big is Rhode Island (land + water)?", width/2, height/5, 400);
        image(cashier, width/2+150,height/2-75,445,545);

        gui.draw();
    }

    function drawTriviaEnd(){
        image(bkStoreInside, 0,0);
        rectMode(CENTER);
        fill("cornflowerblue");
        rect(width/2, height/4, 500, 200);
        fill(0);
        textAlign(LEFT);
        textSize(20);
        textFont("Times New Roman");
        image(cashier, width/2+150,height/2-75,445,545);

        if (answer == "right"){
            text("Cashier: That was right! You can have the "+chosenItem+".", width/2, height/5, 400);
            gui.$('ok_btn5').show();
        }
        if (answer == "wrong"){
            text("Cashier: That was wrong. You are forbidden from ever stepping foot in this "+op0+" store again and you can't buy the "+chosenItem+".", width/2, height/5, 400);
            gui.$('ok_btn5').show();
        }
        gui.draw();
    }




