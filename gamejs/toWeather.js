let miniScene4 = 0;
let bkParty = 0; //0 if park, 1 if backyard
let isWeatherOk = false;

//for weather
let rainAmt = 0;
let windSpd = 0;
let temp = 0;

//for rain function
let drops = [];
let speed = 8;

function ToWeather() {

    this.setup = function(){ 

       gui.button('phone_btn', width/2-100, height/2+150,200, 80)
       .hide()
          .textSize(20)
          .text("Ok!")
          .corners(10)
          .setAction(() => {
            buttonSound.play();
            gui.$('phone_btn').hide().disable();
            miniScene4 = 2;
            gui.$('rain_sdr').show();
            gui.$('temp_sdr').show();
            gui.$('wind_sdr').show();
            gui.$('ok_btn').show();

        });

        gui.button('ok_btn', width/2-100, height/2+250,200, 80)
       .hide()
          .textSize(20)
          .text("Looks about right!")
          .corners(10)
          .setAction(() => {
            boingSound.play();
            gui.$('ok_btn').hide().disable();
            gui.$('rain_sdr').hide().disable();
            gui.$('temp_sdr').hide().disable();
            gui.$('wind_sdr').hide().disable();
            rainAmt = gui.$('rain_sdr').value();
            windSpd = gui.$('wind_sdr').value();
            temp = gui.$('temp_sdr').value();
            miniScene4 = 3;
            gui.$('ok_btn2').show();
            if(rainAmt>0){
                rainSound.play();
                rainSound.loop();
            }
            if(windSpd>0){
                windSound.play();
                windSound.loop();
            }

            calcWeather();

        });

        gui.button('ok_btn2', width/2-100, height/2+250,200, 80)
       .hide()
          .textSize(20)
          .text("Great weather")
          .scheme('cyan')
          .corners(10)
          .setAction(() => {
            buttonSound.play();
            calcWeatherOk();
            gui.$('ok_btn2').hide().disable();
            mgr.showScene(PartyTime);

        });

        gui.button('park_btn', width/2-400, height/2+150,200, 80)
          .textSize(20)
          .text("The Park 📍")
          .corners(10)
          .setAction(() => {
            buttonSound.play();
            miniScene4 = 1;
        });

        gui.button('bk_btn', width/2+300, height/2+150,200, 80)
          .textSize(10)
          .text("Some random person's backyard 📍")
          .corners(10)
          .setAction(() => {
            buttonSound.play();
            bkParty = 1;
            miniScene4 = 1;
        });
        
        gui.slider('temp_sdr', width/7+158, height/3-40, 150,30)
        .hide()
            .limits(0, 100)
            .value(0)
            .transparent()
            .weight(11)
            .scheme('red')
            .orient("north")
            .setAction(() => {
            gui.$('temp_sdr').value();
        });

        gui.slider('rain_sdr', width/2-100, height/2+140, 200,30)
        .hide()
            .limits(0, 100)
            .value(0)
            .opaque()
            .weight(11)
            .setAction(() => {
            gui.$('rain_sdr').value();
        });
        
        gui.slider('wind_sdr', width/2+200, height/2+140, 200,30)
        .hide()
            .limits(0, 100)
            .value(0)
            .opaque()
            .scheme('light')
            .weight(11)
            .setAction(() => {
            gui.$('wind_sdr').value();
        });

    }

    this.draw = function()
    {

        image(this.sceneManager.bkImage, 0, 0);
        
        if (miniScene4 == 0){
            drawGoToLoc();
        }else if (miniScene4 == 1){
            gui.$('park_btn').hide();
            gui.$('bk_btn').hide();
            gui.$('phone_btn').show();
            atLoc();
        }else if (miniScene4 == 2){
            setWeather();
        }else if (miniScene4 == 3){
            showWeather();

        }

    }

    }

    

    function drawGoToLoc()
    {
        image(bkToCafe,0,0);
        rectMode(CENTER);
        fill("cornflowerblue");
        rect(width/2, height/4, 500, 200);
        fill(0);
        textAlign(LEFT);
        textSize(20);
        textFont("Times New Roman");
        text("Now you’re mostly set. You can go to the location of the surprise party, which is…",
            width/2, height/4-50, 450);
        gui.draw();
    }

    function atLoc()
    {
        image(bkPark,0,0);
        if (bkParty==1){
            image(bkYard,0,0);
        }
        rectMode(CENTER);
        fill("cornflowerblue");
        rect(width/2, height/4, 500, 200);
        fill(0);
        textAlign(LEFT);
        textSize(20);
        textFont("Times New Roman");
        text("Well, hopefully the weather is still good. Look at the weather forecast on your phone.",
            width/2, height/4-50, 450);
        gui.draw();
    }

    function setWeather()
    {
        image(bkPark,0,0);
        if (bkParty==1){
            image(bkYard,0,0);
        }
        rectMode(CORNER);
        fill("cornflowerblue");
        rect(width/10, height/10, 275, 50);
        fill(0);
        textAlign(LEFT);
        textSize(20);
        text("What does the weather forecast say?", width/10+15, height/12+10, 250);
       
        textSize(50);
        image(phoneImg,100,-100,width-200,height+200);
        text(gui.$('rain_sdr').value().toFixed(0)+"%", width/2-50, height/2+100);
        text(gui.$('temp_sdr').value().toFixed(0)+"F°", width/4, height/2+100)
        text(gui.$('wind_sdr').value().toFixed(0)+" mph", width/2+220, height/2+100)
        gui.draw();
    }

    function calcWeather(){ //i didnt put this in setup because it needs the user input for var

        for (i=0; i < rainAmt*3; i++){
                drops.push({
                    x: i * (width / (rainAmt*3)),
                     y: random(0, height),
                     speed: speed * (Math.random() + 0.8)
                })
        }
    
    }

    function showWeather(){
        image(bkPark,0,0);
        if (bkParty==1){
            image(bkYard,0,0);
        }
        drops.forEach(drop => {
        fill(0, 0, 255, 255-(drop.y/4));
        noStroke();
        ellipse(drop.x, drop.y, 6,6+windSpd/8); //also add wind sound
    
        drop.y += drop.speed;
        drop.x += windSpd/10;
    
        if(drop.y > height) {
         drop.y = random(0, 50);
        }
        if(drop.x > width){
            drop.x = 0;
        }
        });

        //tints canvas blue or red based on temp
        if (temp > 72){ //above room temp range
            fill(255,0,0,temp-20);
            rect(0,0,width,height);
        } else if (temp < 68){ //below room temp range
            fill(0,0,255,100-temp);
            rect(0,0,width,height);
        }   
        
        gui.draw();

    }

    function calcWeatherOk(){
        if (rainAmt < 20 && temp > 65 && temp < 75 && windSpd < 15){
            isWeatherOk = true;
        }
        console.log(isWeatherOk);

    }


