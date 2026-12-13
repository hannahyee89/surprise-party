let friendName;
let nameInput;
let miniScene;


function WakeUp() {

    this.setup = function(){ 

        miniScene = 0;
        
        //input
       nameInput = createInput('');

       nameInput.size(520,100);
       nameInput.style('font-size',50);
       nameInput.attribute('placeholder','Write it here!');

       nameInput.position(width/2-250, height/2+50);


       gui.button('ok_btn', width/2-100, height/2+150,200, 80)
          .textSize(20)
          .text("Ok!")
          .corners(10)
          .setAction(() => {
            if (nameInput.value()!=''){
            miniScene=1;
            gui.$('ok_btn').hide().disable();
            buttonSound.play();
            gui.$('car_sdr').show();

            
            friendName = nameInput.value();
            nameInput.hide();
            }

        });
        gui.slider('car_sdr', width/7, height/2+150, 850,30)
            .limits(0, 100)
            .value(0)
            .opaque()
            .scheme('green')
            .weight(11)
            .setAction(() => {
            gui.$('car_sdr').value();
            carSound.play();
            if (gui.$('car_sdr').value()==100){
                gui.$('car_sdr').hide().disable();

                mgr.showScene(AtStore);
        }
        });


    }

    this.draw = function()
    {

        image(this.sceneManager.bkImage, 0, 0);
        if (miniScene == 0){
            drawWakeUpScreen();
        }
        if (miniScene == 1){
            drawGoToStore();
        }
    }

    }

    

    function drawWakeUpScreen()
    {
        gui.$('car_sdr').hide();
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
        text("Enter the name of the person whose birthday it is!",
            width/2, height/4-30, 350);
        gui.draw();
    }

    
    function drawGoToStore(){
        image(bkGoToStore, 0,0);
        rectMode(CENTER);
        fill("cornflowerblue");
        rect(width/2, height/4, 500, 200);
        fill(0);
        textAlign(LEFT);
        textSize(20);
        textFont("Times New Roman");
        text("Just to recap, it's "+friendName+"'s birthday and you are making a (very last minute) plan for a surprise birthday party. \n Go to the store to get a gift!",
            width/2, height/4-50, 450);
        image(car,gui.$('car_sdr').value()*8+100,height/2+40,150,150);
        gui.draw();
    }


