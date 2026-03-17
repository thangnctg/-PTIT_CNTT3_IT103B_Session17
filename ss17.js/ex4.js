let thongtin = localStorage.getItem("myProfile")
let thongbao = document.getElementById("flaseInfor")
let vung_chua = document.getElementById("showInfor")
let nut_luu = document.getElementById("submit")

let ten_input = document.getElementById("name")
let tuoi_input = document.getElementById("age")

let the_div = document.createElement("div")

if (thongtin) {
  let data = JSON.parse(thongtin)
  the_div.innerHTML = "Ten: [" + data.name + "] | Tuoi: [" + data.age + "]"
  thongbao.style.display = "none"
  vung_chua.appendChild(the_div)
} else {
  thongbao.style.display = "block"
}

nut_luu.onclick = function(e) {
  e.preventDefault()
  
  let t = ten_input.value
  let a = tuoi_input.value
  
  let doituong = {
    name: t,
    age: a
  }
  
  localStorage.setItem("myProfile", JSON.stringify(doituong))
  
  thongbao.style.display = "none"
  the_div.innerHTML = "Ten: [" + t + "] | Tuoi: [" + a + "]"
  vung_chua.appendChild(the_div)
}