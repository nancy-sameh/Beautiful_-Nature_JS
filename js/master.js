// Check If There's Local Storage Color Option
let mainColors = localStorage.getItem("color_option");


// If There's Color Item In Local Storage
if (mainColors !== null) {

  // console.log('Local Storage Is Not Empty You Can Set It On Root Now');
  // console.log(localStorage.getItem("color_option"));

  document.documentElement.style.setProperty("--main-color", mainColors);

  // Remove Active Class From All Colors List Item
  document.querySelectorAll(".colors-list li").forEach(element => {

    element.classList.remove("active");

    // Add Active Class On Element With Data-Color === Local Storage Item
    if (element.dataset.color === mainColors) {

      // add active class
      element.classList.add("active"); 


    }

  });
  
}

//random background option
let backgroundOption = true;

//variable to control the background interval
let backgroundInterval;

//check if there's local storage random background item
let backgroundLocalItem = localStorage.getItem("background-option");

//check if random backgrond local storage is not empty
if (backgroundLocalItem !== null) {

  if (backgroundLocalItem === 'true') {

    backgroundOption = true

  }else {

    backgroundOption = false

  }
 

  //remove active class from all spans
  document.querySelectorAll(".random-backgrounds span").forEach(element => {

    element.classList.remove("active");

  });

  if (backgroundLocalItem === 'true') {

    document.querySelector(".random-backgrounds .yes").classList.add("active")

  }else {

   document.querySelector(".random-backgrounds .no").classList.add("active")
  }
}


//Click on toggle settings gear
document.querySelector(".toggle-settings .fa-gear").onclick = function () {

  // Toggle Class Fa-spin For Rotation on Self
  this.classList.toggle("fa-spin");

  // Toggle Class Open On Main Settings Box
  document.querySelector(".settings-box").classList.toggle("open");
  
};

//switch color
const colorsLi = document.querySelectorAll(".colors-list li");

// Loop On All List Items
colorsLi.forEach(li => {

  // Click On Every List Items
  li.addEventListener("click", (e) => {

    // Set Color On Root
    document.documentElement.style.setProperty('--main-color', e.target.dataset.color)
    
     // Set Color On Local Storage
    localStorage.setItem("color_option", e.target.dataset.color);
    
    handleActive(e);

  });
});

//switch random background option
const randomBackEl = document.querySelectorAll(".random-backgrounds span");

// Loop On All spans
randomBackEl.forEach(span => {

  // Click On Every span
  span.addEventListener("click", (e) => {
    
     handleActive(e);
    

     if (e.target.dataset.background === 'yes') {

      backgroundOption = true;

      randomizeImg();

      localStorage.setItem("background-option", true);

     } else {

      backgroundOption = false;

      clearInterval(backgroundInterval);

      localStorage.setItem("background-option", false);

     }

  });
});


//Select Landing Page
let landingPage = document.querySelector(".landing-page");

//Get Array OF Imgs
let imgsArray = ["01.jpg.jpg", "02.jpg.jpg", "03.jpg.jpg", "04.jpg.jpg", "05.jpg.jpg"]

//function to randomize imgs 
function randomizeImg() {
  if (backgroundOption === true)

   backgroundInterval = setInterval(() => {

    //Get Rondom Number
    let randomNumber = Math.floor(Math.random() * imgsArray.length);


    //Change Background image url
    landingPage.style.backgroundImage = 'url("iamges/' + imgsArray[randomNumber] + '")'

}, 1000);

}

randomizeImg();



//select highlights selector
let natureHighlights = document.querySelector(".highlights");

window.onscroll = function () {
  
  //highlights offest top
  let highlightsOffsetTop = natureHighlights.offsetTop;

  //highlights outer height
  let highlightsOuterHeight = natureHighlights.offsetHeight;

  //window height
  let windowHeight = this.innerHeight;

  //window scrolltop
  let windowScrollTop = this.pageYOffset;

  if (windowScrollTop > (highlightsOffsetTop + highlightsOuterHeight - windowHeight)) {

    let allHighlights = document.querySelectorAll(".highlight-box .highlight-progress span");

    allHighlights.forEach(highlight => {

      highlight.style.width = highlight.dataset.progress;
    });


  }

};


//creat popup with the image
let natureGallery = document.querySelectorAll(".gallery img");

natureGallery.forEach(img => {

  img.addEventListener('click', (e) => {

    //creat overlay ele
    let overlay = document.createElement("div");

    //add class to overlay
    overlay.className = 'popup-overlay';

    //append overlay to the body
    document.body.appendChild(overlay);

    //create popup box
    let popupBox = document.createElement("div");

    //add class to popup box
    popupBox.className = 'popup-box';

    
    if (img.alt !== null) {

      // create heading
      let imgHeading = document.createElement("h3");
 
      //create text for heading 
      let imgText = document.createTextNode(img.alt);

      //append the text to the heading
      imgHeading.appendChild(imgText);

      //appand the heading to the popup box
       popupBox.appendChild(imgHeading);
    }


    //create the image
    let popupImage = document.createElement("img");

    //set image source
    popupImage.src = img.src;

    //add image to popup box
    popupBox.appendChild(popupImage);

    //append the popup box to body
    document.body.appendChild(popupBox);

    //create the close span
    let closeButton = document.createElement("span");

    //create the close button text
    let closeButtonText = document.createTextNode("x");

    //append text to close button
    closeButton.appendChild(closeButtonText);

    //add class to close button
    closeButton.className = 'close-button';

    //add close button to the popup box
    popupBox.appendChild(closeButton);
    
  });

});

//close popup
document.addEventListener("click", function (e) {

  if (e.target.className == 'close-button') {

    e.target.parentNode.remove();

    document.querySelector(".popup-overlay").remove();
  }


});


//select all bullets
const allBullets = document.querySelectorAll(".nav-bullets .bullet");

// allBullets.forEach(bullet => {

//   bullet.addEventListener("click", (e) => {

//     document.querySelector(e.target.dataset.section).scrollIntoView({

//       behavior: 'smooth'


//     });


//   });

// });


//select all Links
const allLinks = document.querySelectorAll(".links a");

// allLinks.forEach(link => {

//   link.addEventListener("click", (e) => {

//     e.preventDefault();

//     document.querySelector(e.target.dataset.section).scrollIntoView({

//       behavior: 'smooth'


//     });


//   });

// });

function scrollToSomewhere(elements) {

  elements.forEach(ele => {

  ele.addEventListener("click", (e) => {

    e.preventDefault();

    document.querySelector(e.target.dataset.section).scrollIntoView({

      behavior: 'smooth'


    });


  });


});

}

scrollToSomewhere(allBullets);
scrollToSomewhere(allLinks);

//handle active state
function handleActive(ev) {

  //remove all active from all childrens
     ev.target.parentElement.querySelectorAll(".active").forEach(element => {
      
      element.classList.remove("active");

     });

     //add active class on self
     ev.target.classList.add("active");



}

//reset
document.querySelector(".reset-option").onclick = function () {

  localStorage.clear();

  window.location.reload();


};

//menu
let toggleBtn = document.querySelector(".toggle-menu");
let tLinks = document.querySelector(".links");


toggleBtn.onclick = function (e) {

  e.stopPropagation();

  this.classList.toggle("menu-active");
  tLinks.classList.toggle("open");

};

//click anywhere outside menu and togg button
document.addEventListener("click", (e) => {

  if (e.target !== toggleBtn && e.target !==tLinks) {
    

    // Check If Menu Is Open
    if (tLinks.classList.contains("open")) {

      // Toggle Class "menu-active" On Button
      toggleBtn.classList.toggle("menu-active");

      // Toggle Class "open" On Links
      tLinks.classList.toggle("open");
    }
  }

});


//stop propag
tLinks.onclick = function (e) {

  e.stopPropagation();

}