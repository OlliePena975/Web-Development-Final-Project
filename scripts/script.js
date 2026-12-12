// Function for global variables

function global() {
    var figElement = document.getElementById("placeholder");  
    var imgSource = document.getElementById("image");  
    var figCap = document.querySelector("figcaption");
}

//Function to display the first picture
function pic1() {
    imgSource.src = "images/trunk-bay.jpg";
    imgSource.alt = "Elevated view of Trunk Bay beach on St. John";
    figElement.style.display = "block";
    figCap.textContent = "Trunk Bay in St. John";
}

// Function for the second picture
function pic2() {
    imgSource.src = "images/sanjuan.jpg";
    imgSource.alt = "Elevated view of San Juan coast";
    figElement.style.display = "block";
    figCap.textContent = "Coast of San Juan";
}

// Function for the third picture
function pic3() {
    imgSource.src = "images/curacoa.jpg";
    imgSource.alt = "The blue waters of Curacao";
    figElement.style.display = "block";
    figCap.textContent = "Curacao";
}


function armadillo() {
    var text = document.getElementById("armadillo");

    if (text.textContent === "Giant Armadillo") {
    text.textContent = "";
    } 
    else {
    text.textContent = "Giant Armadillo";
    }
}

function jaguar() {
    var text = document.getElementById("jaguar");
    text.textContent = "Giant Armadillo";
}

function ants() {
    var text = document.getElementById("ants");
    text.textContent = "Leafcutter ants";
}