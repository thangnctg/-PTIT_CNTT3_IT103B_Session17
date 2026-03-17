let mau_nen = localStorage.getItem("theme")
let nut_doi = document.getElementById("themeColor")

function doi_mau() {
  if (mau_nen == "dark") {
    document.body.style.backgroundColor = "black"
    document.body.style.color = "white"
  } else {
    document.body.style.backgroundColor = "white"
    document.body.style.color = "black"
  }
}

doi_mau()

nut_doi.onclick = function() {
  if (mau_nen == "light" || mau_nen == null) {
    mau_nen = "dark"
    localStorage.setItem("theme", "dark")
  } else {
    mau_nen = "light"
    localStorage.setItem("theme", "light")
  }
  doi_mau()
}