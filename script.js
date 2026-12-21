(function(){
"use strict";
var EMAIL="katchisolar@gmail.com";   // <- change to your real email
var WA="27833223966";              // WhatsApp number (country code, no + or spaces)

var wa=document.getElementById("wa");
if(wa)wa.href="https://wa.me/"+WA+"?text="+encodeURIComponent("Hello Katchi Solar, I would like to enquire about solar.");

var ddb=document.getElementById("ddb"),ddm=document.getElementById("ddm");
var nav=document.getElementById("nav"),mb=document.getElementById("mb");
function closeDD(){if(!ddm)return;ddm.classList.remove("open");ddb.setAttribute("aria-expanded","false")}
function closeMenu(){if(!nav)return;nav.classList.remove("open");mb.setAttribute("aria-expanded","false");mb.setAttribute("aria-label","Open menu")}
if(ddb){
  ddb.addEventListener("click",function(e){e.stopPropagation();var o=ddm.classList.toggle("open");ddb.setAttribute("aria-expanded",o)});
  document.addEventListener("click",function(e){if(!ddm.contains(e.target))closeDD()});
  document.addEventListener("keydown",function(e){if(e.key==="Escape")closeDD()});
}
if(mb){
  mb.addEventListener("click",function(){var o=nav.classList.toggle("open");mb.setAttribute("aria-expanded",o);mb.setAttribute("aria-label",o?"Close menu":"Open menu")});
}
// when returning with the Back/Forward buttons (bfcache), make sure menus are closed
window.addEventListener("pageshow",function(){closeMenu();closeDD()});

var em=document.getElementById("em");
if(em)em.innerHTML='<a href="mailto:'+EMAIL+'">'+EMAIL+'</a>';

var f=document.getElementById("f");
if(f)f.addEventListener("submit",function(e){
  e.preventDefault();
  var d=new FormData(f);
  var b="Name: "+d.get("n")+"\nContact: "+d.get("c")+"\nInterested in: "+d.get("s")+"\n\n"+d.get("m");
  location.href="mailto:"+EMAIL+"?subject="+encodeURIComponent("Enquiry: "+d.get("s"))+"&body="+encodeURIComponent(b);
  document.getElementById("fn").textContent="Your email app should open. If it doesn\u2019t, write to "+EMAIL+".";
});
})();
