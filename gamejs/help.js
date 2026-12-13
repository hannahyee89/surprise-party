

function Help()
{

    this.setup = function(){

        gui.button('back_btn', width/2+100, height/2, 250, 100)
        .textSize(20)
        .text("Go Back")
        .corners(10)
        .setAction(() => {
            buttonSound.play();
            mgr.showScene(Intro);
            gui.$('back_btn').hide().disable();
            gui.$('help_btn').show();
            gui.$('start_btn').show();
        });


    }
    this.draw = function()
    {
        image(this.sceneManager.bkImage, 0, 0);

        drawHelpScreen(); 

        

    }

    /*
    this.keyPressed = function()
    {
        if ( key == '1' || key == '2' )
        {
            // Invoke the Game scene passing as argument the string '1' or '2'
            this.sceneManager.showScene( Game, key );
        }
    }
        */

    function drawHelpScreen()
    {
        gui.$('back_btn').show();
        push();
        textSize(60);
        textFont("Times New Roman");
        textAlign(CENTER);
        fill("cornflowerblue");
        strokeWeight(5);
        stroke(255);
        text("Help | Instructions", bkImage.width / 2, 150);
        noStroke();
        rect(bkImage.width/6, bkImage.height/3, 350, 400);
        fill(0);
        textAlign(LEFT);
        textSize(22);
        text("To progress through this short story, you will interact with GUI elements to make choices that impacts what your friend says about your party. There will usually be an 'ok' button to confirm any choices/changes you make.",
            bkImage.width/6+40, bkImage.height/3+50, 275);
        pop();
        gui.draw();

    }

}
