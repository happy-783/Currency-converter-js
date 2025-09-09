const BASE_URL="https://latest.currency-api.pages.dev/v1/currencies";
const dropdowns=document.querySelectorAll(".drop-down select");
const btn=document.querySelector("form button");
const fromcurr=document.querySelector(".from select");
const tocurr=document.querySelector(".to select");
const msg=document.querySelector(".msg");


for(let select of dropdowns){
    for (let currcode in countryList)
{
    let newoption=document.createElement("option");
    newoption.innerText=currcode;
    newoption.value=currcode;
    if(select.name==="from" && currcode==="INR"){
        newoption.selected=true;
    }else if(select.name==="to" && currcode==="EUR"){
        newoption.selected=true;
    }
    select.append(newoption);
    
}
select.addEventListener("change",(evt)=>{
    updateflag(evt.target);
});

}



const updateflag=(element)=>{
    let currcode=element.value;
    let wholecode=countryList[currcode];
    let newsrc=`https://flagsapi.com/${wholecode}/flat/64.png`;
    let img=element.parentElement.querySelector("img");
    img.src=newsrc;
}



btn.addEventListener("click",async(evt)=>{
    evt.preventDefault();
    let amount=document.querySelector(".amount input");
    let amtval=amount.value;
    if(amtval==="" || amtval<0){
        amtval=1;
        amount.value="1";
    }
    const URL=`${BASE_URL}/${fromcurr.value.toLowerCase()}.json`;
    let responce=await fetch (URL);
    let data=await responce.json();
    let rate = data[fromcurr.value.toLowerCase()][tocurr.value.toLowerCase()];

    let finalamount=amtval*rate;
    msg.innerText=`${amtval} ${fromcurr.value}=${finalamount} ${tocurr.value}`;
    console.log(rate);
});