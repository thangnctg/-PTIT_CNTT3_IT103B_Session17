let thongtin = localStorage.getItem("myProfile")
let thongbao_trong = document.getElementById("emptyNotify")
let o_hienthi = document.getElementById("displayArea")

let nut_luu = document.getElementById("saveTrigger")
let nut_xoa = document.getElementById("deleteTrigger")

let ten_input = document.getElementById("userName")
let tuoi_input = document.getElementById("userAge")

let dong_moi = document.createElement("div")

if (thongtin) {
  let profile = JSON.parse(thongtin)
  dong_moi.innerHTML = "Ten: [" + profile.name + "] | Tuoi: [" + profile.age + "]"
  thongbao_trong.style.display = "none"
  o_hienthi.appendChild(dong_moi)
} else {
  thongbao_trong.style.display = "block"
}

nut_luu.onclick = function(e) {
  e.preventDefault()
  
  let ten = ten_input.value
  let tuoi = tuoi_input.value
  
  let user_obj = {
    name: ten,
    age: tuoi
  }
  
  localStorage.setItem("myProfile", JSON.stringify(user_obj))
  
  thongbao_trong.style.display = "none"
  dong_moi.innerHTML = "Ten: [" + ten + "] | Tuoi: [" + tuoi + "]"
  o_hienthi.appendChild(dong_moi)
}

nut_xoa.onclick = function(e) {
  e.preventDefault()
  
  localStorage.removeItem("myProfile")
  thongbao_trong.style.display = "block"
  dong_moi.innerHTML = ""
  
  ten_input.value = ""
  tuoi_input.value = ""
}