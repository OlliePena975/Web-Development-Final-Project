const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

hamburger.addEventListener('click', () => {
    const isActive = hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Update aria-expanded for accessibility
    hamburger.setAttribute('aria-expanded', isActive);
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
    });
});

document.addEventListener('click', (event) => {
    const isClickInside = hamburger.contains(event.target) || navMenu.contains(event.target);
    
    if (!isClickInside && navMenu.classList.contains('active')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
    }
});




function armadillo() {
    var text = document.getElementById("armadillo");
    if (text.textContent !== "") {
        text.textContent = "";
    } 
    else {
        text.textContent = "The Giant Armadillo are the largest armadillo species. They walks on their giant front claw, which is the largest of any living mammal. Unlike other armadillos, they cannot roll into a ball, and instead relies on their claws and deep burrows to stay safe. These creature are vulnerable to extinction from humans due to their slow reproduction and illegal hunting and trade. They are vital to The Amazon's ecosystem as their burrows provide shelter to dozens of other species.";
    }

}

function jaguar() {
    var text = document.getElementById("jaguar");
    if (text.textContent !== "") {
        text.textContent = "";
    } 
    else {
        text.textContent = "Jaguars are the largest big cats in the Americas and the apex predators of the Amazon rainforest. They are recognized by their muscular build and golden coats patterned with dark inner spots. Jaguars are strong, eager swimmers that hunt along rivers and flooded forests for caimans, capybaras, turtles, and fish. Jaguars are considered an endangered species and have already lost half of their historic hunting due to habitat loss, illegall hunting, prey depletion and other factors."
    }
}

function ants() {
    var text = document.getElementById("ants");
    if (text.textContent !== "") {
        text.textContent = "";
    } 
    else {
        text.textContent = " leafcutter ants are some of the Amazon rainforest's most industrious farmers, slicing pieces of leaves up to 50 times their own body weight and marching them back to massive underground nests. They live in highly organized societies of millions with distinct worker castes. Leafcutter ants are essential for shaping plant growth across the forest floor. Deforestation, pesticides and climate change threaten local populations."
    }
}

function cocoa() {
    var text = document.getElementById("cocoa");
    if (text.textContent !== "") {
        text.textContent = "";
    } 
    else {
        text.textContent = "The cocoa tree is the evergreen source of the world's chocolate. Unlike most fruit trees, its football-shaped pods grow directly out of the trunk and thick lower branches. Planting cacao on degraded cattle pastures restores soil nutrients, stores carbon, and generates higher income per acre than cattle ranching without requiring new forest clearing. Mass farming of this plant has displaced other biodiversity in the amazon forest, while also causing certain cocoa tree species to go extinct."
    }
}

function toucan() {
    var text = document.getElementById("toucan");
    if (text.textContent !== "") {
        text.textContent = "";
    } 
    else {
        text.textContent = "Toucans are iconic canopy birds of the Amazon rainforest, instantly recognizable by their oversized, brightly colored bills. A toucan's bill is built from a lightweight honeycomb of keratin that reaches distant fruit branches and regulates body heat by flushing blood to the surface to release warmth. Toucans face dangers from hunting and exotic pet trade, in which they face many problems in captivity. They are important for seed dispersal and keeping local populations of insects, reptiles and small prey in check."
    }
}

function passion() {
    var text = document.getElementById("passion");
    if (text.textContent !== "") {
        text.textContent = "";
    } 
    else {
        text.textContent = "Passion flowers are fast-growing climbing vines native to the Amazon rainforest, celebrated for their intricate, radial blooms featuring filaments and vivid reds, purples, and whites. Many passion vines produce sweet nectar outside their flowers to attract aggressive ants and wasps. These insects patrol the vine and attack hungry caterpillars which threaten the passion flower. These flowers are important to local populations for herbal and medicicanal effects, and are the source of the passion fruit."
    }
}

function frog() {
    var text = document.getElementById("frog");
    if (text.textContent !== "") {
        text.textContent = "";
    } 
    else {
        text.textContent = "The blue poison dart frog gets its name from its electric-blue skin and the fact that indigenous tribes historically used its toxic secretions to coat blowgun darts. Each frog has a unique pattern of black spots that acts like a human fingerprint. Interestingly, they are not born poisonous; they synthesize their toxins from a wild diet of ants, mites, and beetles, meaning frogs raised in captivity are completely harmless. Today, this frog is endangered by deforestation and the illegal pet trade, yet protecting it is vital because it controls insect populations and serves as an indicator of overall rainforest health."
    }
}
