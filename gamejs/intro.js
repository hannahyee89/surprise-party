let gui;
let p5canvas;

function Intro()
{

    this.setup = function(){
        p5canvas = createCanvas(width, height);
        gui = createGUI('my gui', p5canvas);



        gui.button('help_btn', width/2+100, height/2+100, 250, 100)
        .show()
        .textSize(20)
        .text("Help")
        .corners(10)
        .setAction(() => {
            buttonSound.play();
            mgr.showScene(Help);
            gui.$('help_btn').hide();
            gui.$('start_btn').hide();
            gui.$('back_btn').enable();
        });

        gui.button('start_btn', width/2+100, height/2-100, 250, 100)
        .show()
        .textSize(20)
        .text("Start")
        .corners(10)
        .setAction(() => {
            buttonSound.play();

            gui.$('help_btn').hide().disable();
           
            gui.$('start_btn').hide().disable();
            console.log("start_btn_isHidden");
            
            mgr.showScene(WakeUp);
        });

        

    }

    this.draw = function()
    {
        image(this.sceneManager.bkImage, 0, 0);

        drawIntroScreen();

    }

    function drawIntroScreen()
    {
        textSize(60);
        textFont("Times New Roman");
        textAlign(CENTER);
        fill("cornflowerblue");
        strokeWeight(5);
        stroke(255);
        text("Surprise Party!!!", bkImage.width / 2, 150);
        noStroke();
        rect(bkImage.width/6, bkImage.height/3, 300, 400);
        fill(0);
        textAlign(LEFT);
        textSize(22);
        text("It’s your friend’s birthday! Throw a surprise party for them and see if they like it. Maybe they won’t, who knows.\n\n[!] This has audio, but maybe turn down your volume somewhat.",
            bkImage.width/6+40, bkImage.height/3+50, 240);

        gui.draw();
    }

}
