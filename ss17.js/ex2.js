let so_lan = localStorage.getItem("visitCount")
let the_p = document.getElementById("show")

if(so_lan == null){
  so_lan = 0
}

window.onload = function() {
  so_lan = Number(so_lan) + 1
  localStorage.setItem("visitCount", so_lan)

  the_p.innerHTML = "Ban da ke trang " + so_lan + " lan"
}