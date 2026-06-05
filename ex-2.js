//Exercise 2
let lightBulbStatus = "On";

// Start coding here.

function checkLightBulbStatus(status){
    if (status === "On") {
        return console.log("Lightbulb is On.");
    } else if (status === "Off") {
        return console.log("Light bulb is Off.");
    } else if (status === "Broken") {
        return console.log("Light bulb is Broken.");
    } else {
        return console.log("Please choose the correct input (On/Off/Broken)");
    }
}

checkLightBulbStatus(lightBulbStatus)

