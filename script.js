let light=false;
let fan=false;

function toggleLight(){
    light=!light;
    document.getElementById("light").innerText =
    "Light: "+(light?"ON":"OFF");
}

function toggleFan(){
    fan=!fan;
    document.getElementById("fan").innerText =
    "Fan: "+(fan?"ON":"OFF");
}
