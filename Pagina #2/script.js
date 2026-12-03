function E(selector, parent){
    if(selector instanceof HTMLAnchorElement) 
         return selector;

    return (parent || document).querySelectorAll(selector);
}


function haaClass(element, clasName){
    return element.classList.contains(clasName)
}

function radioClass(element, clasName){
    E("." + clasName).forEach((elem)=> 
    elem.classList.remove(clasName));
    element.classList.toggle(clasName);
}

function tabs(nav){
    let navElem = E(nav)[0];

    navElem.addEventListener("click", (e) =>{
           let target = E.target;
    
    if(hasClass(target, "tab"))
        radioClass(target, "active");

    let linkedTab = E("." + target.id[0]);

    radioClass(linkedTab, "visible");
   
    });

    let active = E(".tab.active")[0];
    if(active){
        radioClass(E("." + active.id[0], "visible"));
    }
}

tabs(".menu-nav")