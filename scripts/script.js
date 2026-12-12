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
    if (text.textContent !== "") {
        text.textContent = "";
    } 
    else {
        text.textContent = "The Giant Armadillo is the largest armadillo species. It's walks on it's giant front claw, which is the largest of any living mammal. Unlike other armadillos, it cannot roll into a ball, and instead relies on it's claws and deep burrows to stay safe";
    }

}

function jaguar() {
    var text = document.getElementById("jaguar");
    if (text.textContent !== "") {
        text.textContent = "";
    } 
    else {
        text.textContent = "Jaguar"
    }
}

function ants() {
    var text = document.getElementById("ants");
    if (text.textContent !== "") {
        text.textContent = "";
    } 
    else {
        text.textContent = "Leafcutter ants"
    }
}

function cocoa() {
    var text = document.getElementById("cocoa");
    if (text.textContent !== "") {
        text.textContent = "";
    } 
    else {
        text.textContent = "Cocoa Tree"
    }
}

function toucan() {
    var text = document.getElementById("toucan");
    if (text.textContent !== "") {
        text.textContent = "";
    } 
    else {
        text.textContent = "Toucan"
    }
}

function passion() {
    var text = document.getElementById("passion");
    if (text.textContent !== "") {
        text.textContent = "";
    } 
    else {
        text.textContent = "Passion Flower"
    }
}

function frog() {
    var text = document.getElementById("frog");
    if (text.textContent !== "") {
        text.textContent = "";
    } 
    else {
        text.textContent = "Blue Poison Dart Frog"
    }
}