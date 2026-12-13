
let storeDropdown, op1, op2, op3, op0;
let chosenItem = "nothing";

function AtStore() {

    this.setup = function(){ 
        op0="nothing yet";

        op1 = "Auto Parts"; //will reference later so i made these variables for it to be easier
        op2 = "Grocery";
        op3 = "Art Supply";

        storeDropdown = createSelect();
        storeDropdown.size(200,150);
        storeDropdown.position(width/2-80, height/3-20);
        storeDropdown.option(op1);
        storeDropdown.option(op2);
        storeDropdown.option(op3);


       gui.button('enter_btn', width/2-100, height/2+150,200, 80)
          .textSize(20)
          .text("Enter!")
          .corners(10)
          .setAction(() => {
            doorSound.play();
            gui.$('enter_btn').hide().disable();

            storeDropdown.hide().disable();
            op0 = storeDropdown.selected();

        });

        gui.button('ok_btn2',width/2+350,250,80,20)
           .hide()
           .textSize(15)
           .text("Ok!")
           .corners(10)
           .setAction(() => {
            if (chosenItem!="nothing"){
            gui.$('ok_btn2').hide().disable();
            console.log(chosenItem);
            
            gui.$('bumper').hide().disable();
            gui.$('dipstick').hide().disable();
            gui.$('radiator').hide().disable();
            gui.$('lettuce').hide().disable();
            gui.$('sketchbook').hide().disable();
            gui.$('watercolors').hide().disable();
            gui.$('gellyroll pens').hide().disable();
            
            mgr.showScene(Trivia);
            }
           });

    
    //auto parts options
         gui.option('bumper', width/2+300, 130, 210, 22)
         .hide()
        .group('car')
        .text("Bumper")
        .setAction((info) =>{chosenItem=info.source.id;
                        console.log(chosenItem);

        });

         gui.option('dipstick', width/2+300, 160, 210, 22)
         .hide()
        .group('car')
        .text("Oil dipstick")
        .setAction((info) => {chosenItem=info.source.id;
                        console.log(chosenItem);

        });

          gui.option('radiator', width/2+300, 190, 210, 22)
          .hide()
        .group('car')
        .text("Radiator")
        .setAction((info) => {chosenItem=info.source.id;
                        console.log(chosenItem);

        });

    //art supply option
    gui.option('sketchbook', width/2+300, 130, 210, 22)
         .hide()
        .group('art')
        .text("Sketchbook")
        .setAction((info) =>{chosenItem=info.source.id;
            console.log(chosenItem);
        });

         gui.option('gellyroll pens', width/2+300, 160, 210, 22)
         .hide()
        .group('art')
        .text("Gellyroll Pens")
        .setAction((info) => {chosenItem=info.source.id;
            console.log(chosenItem);
        });

          gui.option('watercolors', width/2+300, 190, 210, 22)
          .hide()
        .group('art')
        .text("Watercolors")
        .setAction((info) => {chosenItem=info.source.id;
            console.log(chosenItem);
        });
    
        //grocery
    gui.option('lettuce', width/2+300, 130, 210, 22)
         .hide()
        .group('grocery')
        .text("Lettuce")
        .setAction((info) =>{chosenItem=info.source.id;
            console.log(chosenItem);
        });



    }

    this.draw = function()
    {

        image(this.sceneManager.bkImage, 0, 0);
        drawStoreScreen();
        if (op0!="nothing yet"){
            drawInTheStore();
        }
    }

    }

    

    function drawStoreScreen()
    {
        rectMode(CORNER);
        image(bkStoreFront, 0,0);
        textFont("Times New Roman"); 
        fill("cornflowerblue");
        rect(width/12, height/12, 275, 50);
        fill(0);
        textAlign(LEFT);
        textSize(20);
        text("(What store are you going to?)", width/12+15, height/12+10, 250);
        gui.draw();
    }

    function drawInTheStore(){
        image(bkStoreInside, 0, 0);
        if (op0==op1){ //auto
            image(storeItems["bumper"],width/6,height/2-100,300,150);
            image(storeItems["dipstick"],width/3,height/2-50,300,280);
            image(storeItems["radiator"],width/2+100,height/2,200,200);

            buyChart(width/2+280,80);

            gui.$('bumper').show();
            gui.$('dipstick').show();
            gui.$('radiator').show();
        }
        if (op0==op2){ //grocery
            image(storeItems["lettuce"],width/6,height/3-20,200,200);
            image(storeItems["lettuce"],width/2-100,height/3-20,200,200);
            image(storeItems["lettuce"],width/2+150,height/3-20,200,200);

            buyChart(width/2+280,80);
            text("it's just lettuce sorry",1000,180);

            gui.$('lettuce').show();

        }
        if (op0==op3){ //art
            image(storeItems["sketchbook"],width/6,height/2,200,240);
            image(storeItems["gellyroll pens"],width/2,height/2-100,100,150);
            image(storeItems["watercolors"],width/2+100,height/3+50,150,100);
            
            buyChart(width/2+280,80);

            gui.$('sketchbook').show();
            gui.$('gellyroll pens').show();
            gui.$('watercolors').show();


        }
        gui.draw();


    }

    function buyChart(lx,ly){
        rectMode(CORNER);
        fill("cornflowerblue");
        rect(lx, ly, 250, 200);
        fill(0);
        textAlign(LEFT);
        textSize(20);
        textFont("Times New Roman");
        text("Buy the:",lx+30,ly+30);
        gui.$('ok_btn2').show();
    }


