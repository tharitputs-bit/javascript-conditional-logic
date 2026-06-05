//Exercise 4
// Switch Statement
let lightBulbStatus = "On";

//Start coding here
function checkLightBulbStatus(status){
    switch (status) {
        case "On" :
            console.log("Lightbulb is On.");
        break;
        case "Off" :
            console.log("Lightbulb is Off.");
        break;
        case "Broken" :
            console.log("Lightbulb is Broken.");
        break;
        default:
            console.log("Please choose the correct input (On/Off/Broken)")
        break;
    }
}

checkLightBulbStatus(lightBulbStatus)