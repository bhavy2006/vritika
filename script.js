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
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function nl(s){return esc(s).replace(/\n/g,"<br>")}
function wa(t){return "https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(t)}
function catName(id){for(var i=0;i<CATS.length;i++)if(CATS[i].id===id)return CATS[i].name;return id}
function code(i){var p=PRODUCTS[i];return p.folder?p.folder.toUpperCase():"VR"+(101+i)}
function pkey(i){var p=PRODUCTS[i];return p.folder?p.folder:String(i+1)}
function findP(k){if(!k)return -1;for(var i=0;i<PRODUCTS.length;i++)if(PRODUCTS[i].folder===k)return i;var n=parseInt(k,10);return n&&PRODUCTS[n-1]?n-1:-1}
function baseUrl(){var b=SITE_URL||(/^https?:/.test(location.protocol)?location.href.split("#")[0].split("?")[0].replace(/[^\/]*$/,""):"");if(b&&b.slice(-1)!=="/")b+="/";return b}
function pageLink(i){var b=baseUrl();return b?b+"product.html?p="+encodeURIComponent(pkey(i)):""}
function imgsOf(p){var a=[],j;if(p.folder){for(j=1;j<=(p.count===undefined?1:p.count);j++)a.push("img/"+p.folder+"/"+j+".jpg")}else if(p.imgs)a=p.imgs;else if(p.img)a=[p.img];return a}
function imgTag(p,src){return '<img alt="'+esc(p.n)+'" loading="lazy" src="'+esc(src)+'" onerror="this.parentNode.textContent=this.alt.charAt(0)">'}
function pic(p){var a=imgsOf(p);return a.length?imgTag(p,a[0]):esc(p.n.charAt(0))}
function orderMsg(i){var p=PRODUCTS[i],b=baseUrl(),im=imgsOf(p),m="Hello Vritika, I want to order:\n"+p.n+"\nCategory: "+catName(p.c)+"\nPrice: "+p.p+"\nProduct code: "+code(i);
  if(b){m+="\nProduct page: "+pageLink(i);if(im.length)m+="\nPhoto: "+b+im[0]}
  return m+"\nPlease confirm availability."}
function askMsg(i){var p=PRODUCTS[i],l=pageLink(i);return "Hello Vritika, I have a question about: "+p.n+" ("+code(i)+")"+(l?"\n"+l:"")}
function param(k){var m=new RegExp("[?&]"+k+"=([^&]*)").exec(location.search);return m?decodeURIComponent(m[1].replace(/\+/g," ")):""}

// Generic WhatsApp buttons
var links=document.querySelectorAll("[data-wa]");
for(var k=0;k<links.length;k++){links[k].href=wa(links[k].getAttribute("data-wa"));links[k].target="_blank";links[k].rel="noopener"}
// Floating WhatsApp button (not on the admin page)
if(!document.body.getAttribute("data-admin")){
  var fab=document.createElement("a");fab.className="fab";fab.target="_blank";fab.rel="noopener";fab.href=wa("Hello Vritika, I need some help.");fab.textContent="Chat on WhatsApp";document.body.appendChild(fab);
}

// Home: category tiles
if($("cats")){$("cats").innerHTML=CATS.map(function(c){return '<a class="cat" href="product.html?cat='+c.id+'"><h3>'+c.name+'</h3><p>'+c.d+'</p></a>'}).join("")}

// Product page: list or single product
if($("grid")){
  var pid=findP(param("p")), cur=param("cat")||"all", q="";
  function card(i){var p=PRODUCTS[i],h="product.html?p="+encodeURIComponent(pkey(i));
    return '<div class="card"><a class="ph" href="'+h+'" aria-label="'+esc(p.n)+'">'+pic(p)+'</a><div class="info"><a class="nm" href="'+h+'">'+esc(p.n)+'</a>'+(p.d?'<span class="ds">'+esc(p.d.split("\n")[0])+'</span>':'')+'<span class="price">'+esc(p.p)+'</span><a class="btn wa" target="_blank" rel="noopener" href="'+wa(orderMsg(i))+'">Order now</a></div></div>'}
  function draw(){
    $("filters").innerHTML='<button data-f="all" class="'+(cur==="all"?"on":"")+'">All</button>'+CATS.map(function(c){return '<button data-f="'+c.id+'" class="'+(cur===c.id?"on":"")+'">'+c.name+'</button>'}).join("");
    var h="",n=0,t=q.toLowerCase();
    PRODUCTS.forEach(function(p,i){if((cur==="all"||p.c===cur)&&(!t||(p.n+" "+(p.d||"")+" "+catName(p.c)).toLowerCase().indexOf(t)>-1)){h+=card(i);n++}});
    $("grid").innerHTML=h||'<div class="empty"><p>No products found.</p><a class="btn wa" target="_blank" rel="noopener" href="'+wa("Hello Vritika, I am looking for: "+(q||"a product"))+'">Ask us on WhatsApp</a></div>';
    $("total").textContent=n+(n===1?" product":" products");
  }
  function goBack(){var r=document.referrer;if(history.length>1&&r&&r.indexOf("product.html")>-1)history.back();else location.href="product.html"}
  if(param("p")){
    $("list").style.display="none";$("detail").style.display="block";document.body.className+=" detail-page";
    if(pid<0){
      $("detail").innerHTML='<p><button type="button" class="btn line" id="backbtn">← Back</button></p><h1>Product not found</h1><p>This product may have been removed. Please see all our products.</p><p><a class="btn" href="product.html">See all products</a></p>';
      $("backbtn").onclick=goBack;
    } else {
      var i=pid,p=PRODUCTS[i],im=imgsOf(p),k=0,th="",rel="";
      document.title=p.n+" – Vritika";
      im.forEach(function(src,x){th+='<button type="button" class="th'+(x?'':' on')+'" data-k="'+x+'" aria-label="Photo '+(x+1)+'"><img alt="" src="'+esc(src)+'" onerror="this.parentNode.style.display=\'none\'"></button>'});
      PRODUCTS.forEach(function(r,x){if(x!==i&&r.c===p.c&&rel.split("class=\"card\"").length<5)rel+=card(x)});
      var ord=wa(orderMsg(i));
      $("detail").innerHTML='<div class="crumbs"><button type="button" class="btn line" id="backbtn">← Back</button><span><a href="index.html">Home</a> / <a href="product.html">Products</a> / <a href="product.html?cat='+esc(p.c)+'">'+esc(catName(p.c))+'</a></span></div>'+
        '<div class="pd"><div class="gal"><div class="big"><div class="ph" id="mainph" title="Tap to enlarge">'+pic(p)+'</div>'+(im.length>1?'<button type="button" class="nav prev" aria-label="Previous photo">‹</button><button type="button" class="nav next" aria-label="Next photo">›</button><span class="cnt" id="cnt">1 / '+im.length+'</span>':'')+'</div><div class="thumbs" id="thumbs">'+th+'</div></div>'+
        '<div class="pi"><h1>'+esc(p.n)+'</h1><p class="meta">'+esc(catName(p.c))+' · Code '+esc(code(i))+'</p><p class="pr">'+esc(p.p)+'</p>'+
        '<div class="desc"><h3>About this product</h3><p>'+(p.d?nl(p.d):'Message us on WhatsApp for more details.')+'</p></div>'+
        '<ul class="trust"><li>We confirm your order on WhatsApp first</li><li>You pay on WhatsApp after confirmation</li><li>We deliver it to you ourselves</li></ul>'+
        '<p class="inl"><a class="btn wa o" target="_blank" rel="noopener" href="'+ord+'">Order on WhatsApp</a> <a class="btn line" target="_blank" rel="noopener" href="'+wa(askMsg(i))+'">Ask a question</a></p></div></div>'+
        (rel?'<h2 style="margin-top:36px">More in '+esc(catName(p.c))+'</h2><div class="grid">'+rel+'</div>':'')+
        '<div class="stick"><a class="btn wa" target="_blank" rel="noopener" href="'+ord+'">Order on WhatsApp</a></div>';
      $("backbtn").onclick=goBack;
      var show=function(n){k=(n+im.length)%im.length;$("mainph").innerHTML=imgTag(p,im[k]);if($("cnt"))$("cnt").textContent=(k+1)+" / "+im.length;var t=document.querySelectorAll("#thumbs .th");for(var j=0;j<t.length;j++)t[j].className="th"+(j===k?" on":"")};
      var zoom=function(){if(!im.length)return;var lb=document.createElement("div");lb.className="lb";lb.innerHTML='<img alt="'+esc(p.n)+'" src="'+esc(im[k])+'"><button type="button" aria-label="Close">×</button>';var close=function(){lb.remove();document.removeEventListener("keydown",esc2)};var esc2=function(e){if(e.key==="Escape")close()};lb.onclick=close;document.addEventListener("keydown",esc2);document.body.appendChild(lb)};
      $("detail").addEventListener("click",function(e){
        var b=e.target.closest(".th,.nav");
        if(b){if(b.classList.contains("prev"))show(k-1);else if(b.classList.contains("next"))show(k+1);else show(parseInt(b.getAttribute("data-k"),10));return}
        if(e.target.closest("#mainph"))zoom();
      });
      if(im.length>1){var sx=0;$("mainph").addEventListener("touchstart",function(e){sx=e.touches[0].clientX},{passive:true});
        $("mainph").addEventListener("touchend",function(e){var d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>40)show(d<0?k+1:k-1)})}
    }
  } else {
    draw();
    $("filters").addEventListener("click",function(e){var b=e.target.closest("[data-f]");if(b){cur=b.getAttribute("data-f");draw()}});
    $("q").addEventListener("input",function(){q=this.value;draw()});
  }
}

// Contact form
if($("c")){
  $("c").innerHTML=CATS.map(function(c){return "<option>"+c.name+"</option>"}).join("");
  $("send").onclick=function(){
    if(!$("m").value.replace(/\s/g,"")){$("m").focus();$("m").placeholder="Please write your message first";return}
    window.open(wa("Hello Vritika, my name is "+($("n").value||"(name)")+". Category: "+$("c").value+". "+$("m").value),"_blank","noopener")};
}
