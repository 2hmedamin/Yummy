let rowData = document.getElementById("rowData");
let searchDiv = document.getElementById("searchDiv");
let SubBtn;
let nameInput = false;
let emailInput = false;
let phoneInput = false;
let ageInput = false;
let passInput = false;
let repassInput = false;


$(document).ready(() => {
  searchName("").then(() => {
    $(".loading-screen").fadeOut(500)
    $("body").css("overflow", "visible")

  })
})

function openSideBar() {
  $(".SideBar").animate({
    left: 0
  }, 500)


  $(".close-icon").removeClass("fa-align-justify");
  $(".close-icon").addClass("fa-x");


  for (let i = 0; i < 5; i++) {
    $(".links li").eq(i).animate({
      top: 0
    }, (i + 5) * 100)
  }
}

function closeSideNav() {
  let boxWidth = $(".SideBar .nav-tab").outerWidth()
  $(".SideBar").animate({
    left: -boxWidth
  }, 500)

  $(".close-icon").addClass("fa-align-justify");
  $(".close-icon").removeClass("fa-x");


  $(".links li").animate({
    top: 300
  }, 500)
}

closeSideNav()
$(".SideBar .close-icon").click(() => {
  if ($(".SideBar").css("left") == "0px") {
    closeSideNav()
  } else {
    openSideBar()
  }
})




function DisplayMeals(array) {
  let cartoona = "";

  for (let i = 0; i < array.length; i++) {
    cartoona += `
        <div class="col-md-3">
                <div onclick="getDetails('${array[i].idMeal}')" class="meal position-relative overflow-hidden rounded-2 cursor-pointer">
                    <img class="w-100" src="${array[i].strMealThumb}" alt="" srcset="">
                    <div class="meal-layer position-absolute d-flex align-items-center text-black p-2">
                        <h3>${array[i].strMeal}</h3>
                    </div>
                </div>
        </div>
        `
  }

  rowData.innerHTML = cartoona
}



async function getCategories() {
  rowData.innerHTML = ""
  $(".inner-loading-Card")
  searchDiv.innerHTML = "";

  let response = await fetch(`https://www.themealdb.com/api/json/v1/1/categories.php`)
  response = await response.json()

  displayCategories(response.categories)
  $(".inner-loading-Card").fadeOut(100)

}

function displayCategories(array) {
  let cartoona = "";

  for (let i = 0; i < array.length; i++) {
    cartoona += `
        <div class="col-md-3">
                <div onclick="getCategoryMeals('${array[i].strCategory}')" class="meal position-relative overflow-hidden rounded-2 cursor-pointer">
                    <img class="w-100" src="${array[i].strCategoryThumb}" alt="" srcset="">
                    <div class="meal-layer position-absolute text-center text-black p-2">
                        <h3>${array[i].strCategory}</h3>
                        <p>${array[i].strCategoryDescription.split(" ").slice(0, 20).join(" ")}</p>
                    </div>
                </div>
        </div>
        `
  }

  rowData.innerHTML = cartoona
}


async function getArea() {
  rowData.innerHTML = ""
  $(".inner-loading-Card")

  searchDiv.innerHTML = "";

  let respone = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?a=list`)
  respone = await respone.json()


  displayArea(respone.meals)
  $(".inner-loading-Card").fadeOut(100)

}


function displayArea(array) {
  let cartoona = "";

  for (let i = 0; i < array.length; i++) {
    cartoona += `
        <div class="col-md-3">
                <div onclick="getAreaMeals('${array[i].strArea}')" class="rounded-2 text-center cursor-pointer">
                        <i class="fa-solid fa-house-laptop fa-4x"></i>
                        <h3>${array[i].strArea}</h3>
                </div>
        </div>
        `
  }

  rowData.innerHTML = cartoona
}


async function getIngredients() {
  rowData.innerHTML = ""
  $(".inner-loading-Card")

  searchDiv.innerHTML = "";

  let respone = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?i=list`)
  respone = await respone.json()


  displayIngredients(respone.meals.slice(0, 20))
  $(".inner-loading-Card").fadeOut(100)

}


function displayIngredients(array) {
  let cartoona = "";

  for (let i = 0; i < array.length; i++) {
    cartoona += `
        <div class="col-md-3">
                <div onclick="getIngredientsMeals('${array[i].strIngredient}')" class="rounded-2 text-center cursor-pointer">
                        <i class="fa-solid fa-drumstick-bite fa-4x"></i>
                        <h3>${array[i].strIngredient}</h3>
                        <p>${array[i].strDescription.split(" ").slice(0, 20).join(" ")}</p>
                </div>
        </div>
        `
  }

  rowData.innerHTML = cartoona
}


async function getCategoryMeals(category) {
  rowData.innerHTML = ""
  $(".inner-loading-Card")

  let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`)
  response = await response.json()


  DisplayMeals(response.meals.slice(0, 20))
  $(".inner-loading-Card").fadeOut(100)

}



async function getAreaMeals(area) {
  rowData.innerHTML = ""
  $(".inner-loading-Card")

  let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`)
  response = await response.json()


  DisplayMeals(response.meals.slice(0, 20))
  $(".inner-loading-Card").fadeOut(100)

}


async function getIngredientsMeals(ingredients) {
  rowData.innerHTML = ""
  $(".inner-loading-Card")

  let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredients}`)
  response = await response.json()


  DisplayMeals(response.meals.slice(0, 20))
  $(".inner-loading-Card").fadeOut(100)

}

async function getDetails(mealID) {
  closeSideNav()
  rowData.innerHTML = ""
  $(".inner-loading-Card")

  searchDiv.innerHTML = "";
  let respone = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealID}`);
  respone = await respone.json();

  displayMealDetails(respone.meals[0])
  $(".inner-loading-Card").fadeOut(100)

}


function displayMealDetails(meal) {

  searchDiv.innerHTML = "";


  let ingredients = ``

  for (let i = 1; i <= 20; i++) {
    if (meal[`strIngredient${i}`]) {
      ingredients += `<li class="alert alert-info m-2 p-1">${meal[`strMeasure${i}`]} ${meal[`strIngredient${i}`]}</li>`
    }
  }

  let tags = meal.strTags?.split(",")
  if (!tags) tags = []

  let tagsStr = ''
  for (let i = 0; i < tags.length; i++) {
    tagsStr += `
        <li class="alert alert-danger m-2 p-1">${tags[i]}</li>`
  }



  let cartoona = `
    <div class="col-md-4">
                <img class="w-100 rounded-3" src="${meal.strMealThumb}"
                    alt="">
                    <h2>${meal.strMeal}</h2>
            </div>
            <div class="col-md-8">
                <h2>Instructions</h2>
                <p>${meal.strInstructions}</p>
                <h3><span class="fw-bolder">Area : </span>${meal.strArea}</h3>
                <h3><span class="fw-bolder">Category : </span>${meal.strCategory}</h3>
                <h3>Recipes :</h3>
                <ul class="list-unstyled d-flex g-3 flex-wrap">
                    ${ingredients}
                </ul>

                <h3>Tags :</h3>
                <ul class="list-unstyled d-flex g-3 flex-wrap">
                    ${tagsStr}
                </ul>

                <a target="_blank" href="${meal.strSource}" class="btn btn-success">Source</a>
                <a target="_blank" href="${meal.strYoutube}" class="btn btn-danger">Youtube</a>
            </div>`

  rowData.innerHTML = cartoona
}


function SearchInputs() {
  searchDiv.innerHTML = `
    <div class="row py-4 ">
        <div class="col-md-6 ">
            <input onkeyup="searchName(this.value)" class="form-control bg-transparent text-white" type="text" placeholder="Search By Name">
        </div>
        <div class="col-md-6">
            <input onkeyup="searchFilter(this.value)" maxlength="1" class="form-control bg-transparent text-white" type="text" placeholder="Search By First Letter">
        </div>
    </div>`

  rowData.innerHTML = ""
}

async function searchName(term) {
  closeSideNav()
  rowData.innerHTML = ""
  $(".inner-loading-Card")

  let response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${term}`)
  response = await response.json()

  response.meals ? DisplayMeals(response.meals) : DisplayMeals([])
  $(".inner-loading-Card").fadeOut(100)

}

async function searchFilter(term) {
  closeSideNav()
  rowData.innerHTML = ""
  $(".inner-loading-Card")

  term == "" ? term = "a" : "";
  let response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${term}`)
  response = await response.json()

  response.meals ? DisplayMeals(response.meals) : DisplayMeals([])
  $(".inner-loading-Card").fadeOut(100)

}


function Contacts() {
  rowData.innerHTML = `<div class="contact min-vh-100 d-flex justify-content-center align-items-center">
    <div class="container w-75 text-center">
        <div class="row g-4">
            <div class="col-md-6">
                <input id="nameInput" onkeyup="inputsValidat()" type="text" class="form-control" placeholder="Enter Your Name">
                <div id="nameAlert" class="alert alert-danger w-100 mt-2 d-none">
                    Special characters and numbers not allowed
                </div>
            </div>
            <div class="col-md-6">
                <input id="emailInput" onkeyup="inputsValidat()" type="email" class="form-control " placeholder="Enter Your Email">
                <div id="emailAlert" class="alert alert-danger w-100 mt-2 d-none">
                    Email not validation *exemple@yyy.zzz
                </div>
            </div>
            <div class="col-md-6">
                <input id="phoneInput" onkeyup="inputsValidat()" type="text" class="form-control " placeholder="Enter Your Phone">
                <div id="phoneAlert" class="alert alert-danger w-100 mt-2 d-none">
                    Enter validation Phone Number
                </div>
            </div>
            <div class="col-md-6">
                <input id="ageInput" onkeyup="inputsValidat()" type="number" class="form-control " placeholder="Enter Your Age">
                <div id="ageAlert" class="alert alert-danger w-100 mt-2 d-none">
                    Enter validation age
                </div>
            </div>
            <div class="col-md-6">
                <input  id="passInput" onkeyup="inputsValidat()" type="pass" class="form-control " placeholder="Enter Your Pass">
                <div id="passAlert" class="alert alert-danger w-100 mt-2 d-none">
                    Enter validation pass *Minimum eight characters, at least one letter and one number:*
                </div>
            </div>
            <div class="col-md-6">
                <input  id="repassInput" onkeyup="inputsValidat()" type="pass" class="form-control " placeholder="Repass">
                <div id="repassAlert" class="alert alert-danger w-100 mt-2 d-none">
                    Enter validation repass 
                </div>
            </div>
        </div>
        <button id="SubBtn" disabled class="btn btn-outline-danger px-2 mt-3">Submit</button>
    </div>
</div> `
  SubBtn = document.getElementById("SubBtn")


  document.getElementById("nameInput").addEventListener("focus", () => {
    nameInput = true
  })

  document.getElementById("emailInput").addEventListener("focus", () => {
    emailInput = true
  })

  document.getElementById("phoneInput").addEventListener("focus", () => {
    phoneInput = true
  })

  document.getElementById("ageInput").addEventListener("focus", () => {
    ageInput = true
  })

  document.getElementById("passInput").addEventListener("focus", () => {
    passInput = true
  })

  document.getElementById("repassInput").addEventListener("focus", () => {
    repassInput = true
  })
}





function inputsValidat() {
  if (nameInput) {
    if (nameValidat()) {
      document.getElementById("nameAlert").classList.replace("d-block", "d-none")

    } else {
      document.getElementById("nameAlert").classList.replace("d-none", "d-block")

    }
  }
  if (emailInput) {

    if (emailValidat()) {
      document.getElementById("emailAlert").classList.replace("d-block", "d-none")
    } else {
      document.getElementById("emailAlert").classList.replace("d-none", "d-block")

    }
  }

  if (phoneInput) {
    if (phoneValidat()) {
      document.getElementById("phoneAlert").classList.replace("d-block", "d-none")
    } else {
      document.getElementById("phoneAlert").classList.replace("d-none", "d-block")

    }
  }

  if (ageInput) {
    if (ageValidat()) {
      document.getElementById("ageAlert").classList.replace("d-block", "d-none")
    } else {
      document.getElementById("ageAlert").classList.replace("d-none", "d-block")

    }
  }

  if (passInput) {
    if (passValidat()) {
      document.getElementById("passAlert").classList.replace("d-block", "d-none")
    } else {
      document.getElementById("passAlert").classList.replace("d-none", "d-block")

    }
  }
  if (repassInput) {
    if (repassValidat()) {
      document.getElementById("repassAlert").classList.replace("d-block", "d-none")
    } else {
      document.getElementById("repassAlert").classList.replace("d-none", "d-block")

    }
  }


  if (nameValidat() &&
    emailValidat() &&
    phoneValidat() &&
    ageValidat() &&
    passValidat() &&
    repassValidat()) {
    SubBtn.removeAttribute("disabled")
  } else {
    SubBtn.setAttribute("disabled", true)
  }
}

function nameValidat() {
  return (/^[a-zA-Z ]+$/.test(document.getElementById("nameInput").value))
}

function emailValidat() {
  return (/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(document.getElementById("emailInput").value))
}

function phoneValidat() {
  return (/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/.test(document.getElementById("phoneInput").value))
}

function ageValidat() {
  return (/^(0?[1-9]|[1-9][0-9]|[1][1-9][1-9]|200)$/.test(document.getElementById("ageInput").value))
}

function passValidat() {
  return (/^(?=.*\d)(?=.*[a-z])[0-9a-zA-Z]{8,}$/.test(document.getElementById("passInput").value))
}

function repassValidat() {
  return document.getElementById("repassInput").value == document.getElementById("passInput").value
}