// ===== EDIT THESE =====
var WHATSAPP = "919925082783"; // country code + number, digits only
// After you put the website online, write its address here, for example "https://vritika.netlify.app/"
// Order messages then always contain a link that opens the product photos on your phone.
var SITE_URL = "";
var CATS = [
  {id:"ethnic", name:"Ethnic wear", d:"Kurtis, suits and festive sets"},
  {id:"western", name:"Western wear", d:"Tops, dresses and everyday looks"},
  {id:"sarees", name:"Sarees", d:"Silk, cotton and designer sarees"},
  {id:"premium", name:"Premium wear", d:"Special occasion outfits"}
];
// Products live in products.js (edit them with admin.html)
// ======================
function $(id){return document.getElementById(id)}
function wa(t){return "https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(t)}
function catName(id){for(var i=0;i<CATS.length;i++)if(CATS[i].id===id)return CATS[i].name;return id}
function code(i){var p=PRODUCTS[i];return p.folder?p.folder.toUpperCase():"VR"+(101+i)}
function pkey(i){var p=PRODUCTS[i];return p.folder?p.folder:String(i+1)}
function findP(k){for(var i=0;i<PRODUCTS.length;i++)if(PRODUCTS[i].folder===k)return i;var n=parseInt(k,10);return n&&PRODUCTS[n-1]?n-1:-1}
function baseUrl(){var b=SITE_URL||(/^https?:/.test(location.protocol)?location.href.split("#")[0].split("?")[0].replace(/[^\/]*$/,""):"");if(b&&b.slice(-1)!=="/")b+="/";return b}
function pageLink(i){var b=baseUrl();return b?b+"product.html?p="+encodeURIComponent(pkey(i)):""}
function imgsOf(p){var a=[],j;if(p.folder){for(j=1;j<=(p.count===undefined?1:p.count);j++)a.push("img/"+p.folder+"/"+j+".jpg")}else if(p.imgs)a=p.imgs;else if(p.img)a=[p.img];return a}
function imgTag(p,src){return '<img alt="'+p.n+'" src="'+src+'" onerror="this.replaceWith(document.createTextNode(\''+p.n.charAt(0)+'\'))">'}
function pic(p){var a=imgsOf(p);return a.length?imgTag(p,a[0]):p.n.charAt(0)}
function orderMsg(i){var p=PRODUCTS[i],b=baseUrl(),im=imgsOf(p),m="Hello Vritika, I want to order:\n"+p.n+"\nCategory: "+catName(p.c)+"\nPrice: "+p.p+"\nProduct code: "+code(i);
  if(b){m+="\nProduct page: "+pageLink(i);if(im.length)m+="\nPhoto: "+b+im[0]}
  return m+"\nPlease confirm availability."}
function param(k){var m=new RegExp("[?&]"+k+"=([^&]*)").exec(location.search);return m?decodeURIComponent(m[1]):""}

// Home: category tiles + generic WhatsApp buttons
if($("cats")){$("cats").innerHTML=CATS.map(function(c){return '<a class="cat" href="product.html?cat='+c.id+'"><h3>'+c.name+'</h3><p>'+c.d+'</p></a>'}).join("")}
var links=document.querySelectorAll("[data-wa]");
for(var k=0;k<links.length;k++){links[k].href=wa(links[k].getAttribute("data-wa"));links[k].target="_blank";links[k].rel="noopener"}

// Product page: grid or single product
if($("grid")){
  var pid=findP(param("p")), cur=param("cat")||"all";
  function card(i){var p=PRODUCTS[i],h="product.html?p="+encodeURIComponent(pkey(i));
    return '<div class="card"><a class="ph" href="'+h+'" aria-label="'+p.n+'">'+pic(p)+'</a><div class="info"><a class="nm" href="'+h+'">'+p.n+'</a><span class="price">'+p.p+'</span><a class="btn wa" target="_blank" rel="noopener" href="'+wa(orderMsg(i))+'">Order now</a></div></div>'}
  function draw(){
    $("filters").innerHTML='<button data-f="all" class="'+(cur==="all"?"on":"")+'">All</button>'+CATS.map(function(c){return '<button data-f="'+c.id+'" class="'+(cur===c.id?"on":"")+'">'+c.name+'</button>'}).join("");
    var h="";PRODUCTS.forEach(function(p,i){if(cur==="all"||p.c===cur)h+=card(i)});$("grid").innerHTML=h;
  }
  if(pid>=0){
    var i=pid,p=PRODUCTS[i];$("list").style.display="none";$("detail").style.display="block";
    document.title=p.n+" – Vritika";
    var im=imgsOf(p),k=0,th="";
    im.forEach(function(src,x){th+='<button type="button" class="th'+(x?'':' on')+'" data-k="'+x+'" aria-label="Photo '+(x+1)+'"><img alt="" src="'+src+'" onerror="this.parentNode.style.display=\'none\'"></button>'});
    $("detail").innerHTML='<a class="back" href="product.html">Back to products</a><div class="gal"><div class="big"><div class="ph" id="mainph">'+pic(p)+'</div>'+(im.length>1?'<button type="button" class="nav prev" aria-label="Previous photo">‹</button><button type="button" class="nav next" aria-label="Next photo">›</button><span class="cnt" id="cnt">1 / '+im.length+'</span>':'')+'</div><div class="thumbs" id="thumbs">'+th+'</div></div><h1 style="font-size:34px">'+p.n+'</h1><p>'+catName(p.c)+' · Code '+code(i)+'</p><h2>'+p.p+'</h2><p><a class="btn wa" target="_blank" rel="noopener" href="'+wa(orderMsg(i))+'">Order on WhatsApp</a></p>';
    function show(n){k=(n+im.length)%im.length;$("mainph").innerHTML=imgTag(p,im[k]);if($("cnt"))$("cnt").textContent=(k+1)+" / "+im.length;var t=document.querySelectorAll("#thumbs .th");for(var q=0;q<t.length;q++)t[q].className="th"+(q===k?" on":"")}
    if(im.length>1){
      $("detail").addEventListener("click",function(e){var b=e.target.closest(".th,.nav");if(!b)return;if(b.classList.contains("prev"))show(k-1);else if(b.classList.contains("next"))show(k+1);else show(parseInt(b.getAttribute("data-k"),10))});
      var sx=0;$("mainph").addEventListener("touchstart",function(e){sx=e.touches[0].clientX},{passive:true});
      $("mainph").addEventListener("touchend",function(e){var d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>40)show(d<0?k+1:k-1)});
    }
  } else {
    draw();
    $("filters").addEventListener("click",function(e){var b=e.target.closest("[data-f]");if(b){cur=b.getAttribute("data-f");draw()}});
  }
}

// Contact form
if($("c")){
  $("c").innerHTML=CATS.map(function(c){return "<option>"+c.name+"</option>"}).join("");
  $("send").onclick=function(){window.open(wa("Hello Vritika, my name is "+($("n").value||"(name)")+". Category: "+$("c").value+". "+$("m").value),"_blank","noopener")};
}
