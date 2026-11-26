// ===== Paws & Whiskers Pet Shop - JavaScript =====
// One script file is used by all pages.
// Each feature first checks that its element exists on the current page.


// ---------- Feature 1: Show the current date and time (footer, all pages) ----------
function showDateTime() {
  var now = new Date();
  var dateBox = document.getElementById("dateTime");
  if (dateBox) {
    dateBox.innerHTML = "Today is " + now.toDateString() + " - " + now.toLocaleTimeString();
  }
}
showDateTime();
setInterval(showDateTime, 1000); // update every second


// ---------- Feature 2: Dark mode button (changes CSS styles, all pages) ----------
var themeBtn = document.getElementById("themeBtn");

// Keep the same theme when moving between pages
if (localStorage.getItem("theme") == "dark") {
  document.body.classList.add("dark");
  if (themeBtn) {
    themeBtn.innerHTML = "Light Mode";
  }
}

if (themeBtn) {
  themeBtn.onclick = function () {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
      themeBtn.innerHTML = "Light Mode";
      localStorage.setItem("theme", "dark");
    } else {
      themeBtn.innerHTML = "Dark Mode";
      localStorage.setItem("theme", "light");
    }
  };
}


// ---------- Feature 3: Greeting based on the time of day (home page) ----------
var greeting = document.getElementById("greeting");
if (greeting) {
  var hour = new Date().getHours();
  if (hour < 12) {
    greeting.innerHTML = "Good Morning, Pet Lover!";
  } else if (hour < 18) {
    greeting.innerHTML = "Good Afternoon, Pet Lover!";
  } else {
    greeting.innerHTML = "Good Evening, Pet Lover!";
  }
}


// ---------- Feature 4: Show / hide pet care tips (home page) ----------
var tipsBtn = document.getElementById("tipsBtn");
if (tipsBtn) {
  tipsBtn.onclick = function () {
    var tips = document.getElementById("tips");
    if (tips.style.display == "block") {
      tips.style.display = "none";
      tipsBtn.innerHTML = "Show Pet Care Tips";
    } else {
      tips.style.display = "block";
      tipsBtn.innerHTML = "Hide Pet Care Tips";
    }
  };
}


// ---------- Feature 5: Change the "Pet of the Day" image (home page) ----------
var pets = [
  { name: "Max the Beagle", info: "Friendly, playful and great with kids.", img: "images/beagle.jpg" },
  { name: "Luna the Corgi", info: "Small legs, big heart. Loves to play fetch.", img: "images/corgi.jpg" },
  { name: "Shadow the Black Cat", info: "Quiet, sweet and loves sunny windows.", img: "images/black-cat.jpg" },
  { name: "Snow the Husky", info: "Full of energy and loves long walks.", img: "images/husky.jpg" },
  { name: "Misty the Grey Cat", info: "Calm and gentle, perfect for apartments.", img: "images/grey-cat.jpg" }
];
var petIndex = 0;

var nextPetBtn = document.getElementById("nextPetBtn");
if (nextPetBtn) {
  nextPetBtn.onclick = function () {
    petIndex = petIndex + 1;
    if (petIndex >= pets.length) {
      petIndex = 0; // go back to the first pet
    }
    document.getElementById("petImage").src = pets[petIndex].img;
    document.getElementById("petName").innerHTML = pets[petIndex].name;
    document.getElementById("petInfo").innerHTML = pets[petIndex].info;
  };
}


// ---------- Feature 6: Filter pets by type (products page) ----------
var filterButtons = document.querySelectorAll(".filter-btn");
var cards = document.querySelectorAll(".card");

for (var i = 0; i < filterButtons.length; i++) {
  filterButtons[i].onclick = function () {
    var type = this.getAttribute("data-type");

    // highlight the clicked button
    for (var b = 0; b < filterButtons.length; b++) {
      filterButtons[b].classList.remove("selected");
    }
    this.classList.add("selected");

    // show or hide each card
    for (var c = 0; c < cards.length; c++) {
      var t = cards[c].getAttribute("data-type");
      if (type == "all" || t == type) {
        cards[c].style.display = "block";
      } else {
        cards[c].style.display = "none";
      }
    }
  };
}


// ---------- Feature 7: "Are we open now?" message (about page) ----------
var openStatus = document.getElementById("openStatus");
if (openStatus) {
  var nowHour = new Date().getHours();
  if (nowHour >= 9 && nowHour < 22) {
    openStatus.innerHTML = "We are OPEN now. Come visit us!";
    openStatus.style.color = "green";
  } else {
    openStatus.innerHTML = "We are CLOSED now. See you tomorrow!";
    openStatus.style.color = "red";
  }
  openStatus.style.fontWeight = "bold";
}


// ---------- Feature 8: Calculate the total price (order page) ----------
function calculateTotal() {
  var total = 0;
  var petPrice = document.getElementById("pet").value;
  if (petPrice != "") {
    total = total + Number(petPrice);
  }

  var extras = document.querySelectorAll(".extra");
  for (var i = 0; i < extras.length; i++) {
    if (extras[i].checked) {
      total = total + Number(extras[i].value);
    }
  }

  document.getElementById("totalPrice").innerHTML = total;
  return total;
}

var orderForm = document.getElementById("orderForm");
if (orderForm) {
  document.getElementById("pet").onchange = calculateTotal;
  var extraBoxes = document.querySelectorAll(".extra");
  for (var e = 0; e < extraBoxes.length; e++) {
    extraBoxes[e].onchange = calculateTotal;
  }
  document.getElementById("resetBtn").onclick = function () {
    document.getElementById("totalPrice").innerHTML = 0;
  };
}


// ---------- Feature 9: Form validation + alert (order page) ----------
// ---------- Feature 10: Send the data to the confirmation page ----------
if (orderForm) {
  orderForm.onsubmit = function (event) {
    event.preventDefault(); // stop the page from reloading

    var name = document.getElementById("fullName").value.trim();
    var email = document.getElementById("email").value.trim();
    var phone = document.getElementById("phone").value.trim();
    var petSelect = document.getElementById("pet");
    var pickupDate = document.getElementById("pickupDate").value;
    var notes = document.getElementById("notes").value.trim();

    // clear old error messages
    document.getElementById("nameError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("phoneError").innerHTML = "";
    document.getElementById("petError").innerHTML = "";
    document.getElementById("dateError").innerHTML = "";

    var valid = true;

    if (name.length < 3) {
      document.getElementById("nameError").innerHTML = "Please enter your full name (at least 3 letters).";
      valid = false;
    }
    if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
      document.getElementById("emailError").innerHTML = "Please enter a valid email.";
      valid = false;
    }
    if (phone.length != 10 || isNaN(phone) || phone.substring(0, 2) != "05") {
      document.getElementById("phoneError").innerHTML = "Phone must be 10 digits and start with 05.";
      valid = false;
    }
    if (petSelect.value == "") {
      document.getElementById("petError").innerHTML = "Please choose a pet.";
      valid = false;
    }
    if (pickupDate == "") {
      document.getElementById("dateError").innerHTML = "Please choose a pickup date.";
      valid = false;
    }

    if (valid == false) {
      alert("Please fix the errors in the form.");
      return;
    }

    // collect the chosen extras
    var extrasList = "";
    var extras = document.querySelectorAll(".extra");
    for (var i = 0; i < extras.length; i++) {
      if (extras[i].checked) {
        extrasList = extrasList + document.querySelector("label[for='" + extras[i].id + "']").innerHTML + ", ";
      }
    }
    if (extrasList == "") {
      extrasList = "None";
    } else {
      extrasList = extrasList.substring(0, extrasList.length - 2); // remove the last ", "
    }

    // save the data so the next page can read it
    localStorage.setItem("name", name);
    localStorage.setItem("email", email);
    localStorage.setItem("phone", phone);
    localStorage.setItem("pet", petSelect.options[petSelect.selectedIndex].text);
    localStorage.setItem("extras", extrasList);
    localStorage.setItem("date", pickupDate);
    localStorage.setItem("notes", notes == "" ? "None" : notes);
    localStorage.setItem("total", calculateTotal());

    alert("Thank you " + name + "! Your order has been received.");
    window.location.href = "confirmation.html";
  };
}

// Display the saved data (confirmation page)
var showName = document.getElementById("showName");
if (showName) {
  showName.innerHTML = localStorage.getItem("name");
  document.getElementById("showEmail").innerHTML = localStorage.getItem("email");
  document.getElementById("showPhone").innerHTML = localStorage.getItem("phone");
  document.getElementById("showPet").innerHTML = localStorage.getItem("pet");
  document.getElementById("showExtras").innerHTML = localStorage.getItem("extras");
  document.getElementById("showDate").innerHTML = localStorage.getItem("date");
  document.getElementById("showNotes").innerHTML = localStorage.getItem("notes");
  document.getElementById("showTotal").innerHTML = localStorage.getItem("total") + " SAR";
}
