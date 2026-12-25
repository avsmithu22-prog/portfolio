
alert("Welcome to Sangamithra's Portfolio!");

let resumeButton = document.querySelector("button");

resumeButton.addEventListener("click", function() {
    let link = document.createElement("a");
    link.href = "resume.pdf";
    link.download = "Sangamithra_Resume.pdf";
    link.click();
});

let projectLink = document.querySelector("#home a");

projectLink.addEventListener("click", function() {
    console.log("Welcome to my Projects Section!");
});

let footer = document.querySelector("footer p");

let year = new Date().getFullYear();

footer.innerHTML = "© " + year + " Sangamithra. All Rights Reserved.";



