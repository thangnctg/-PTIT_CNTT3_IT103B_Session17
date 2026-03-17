let input_ten = document.querySelector("#name")
let nut_gui = document.getElementById("butonSubmit")

nut_gui.onclick = function() {
  let ten = input_ten.value
  localStorage.setItem("userName", ten)
  
  let the_moi = document.createElement("div")
  the_moi.innerHTML = "Hello " + ten
  
  document.body.append(the_moi)
}