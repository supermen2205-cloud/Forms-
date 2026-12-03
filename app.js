const form = document.querySelector("#registration");
const result = document.querySelector("#result");

form.addEventListener('submit', (event)=>{
    event.preventDefault();

    const name = form.elements.name.value;
    const isAgree = form.elements.agree.checked;

    if(!name){
        result.textContent = "Ошибка в имени";
        return;
    }

    if(!isAgree){
        result.textContent = "Ошибка";
        return;
    }

    
    const group = form.elements.group.value;
    const roleSelect = form.elements.role;
    
    const mode = form.elements.mode.value;
    const about = form.elements.about.value;


    result.className = "";
    result.textContent = 
    `
        ${name} - согласие (${isAgree})
        Группа - ${group}
        Категория - ${roleSelect.value}  
        Режим - ${mode === 'online' ? "Онлайн" : "В классе"}
        О себе - ${about}               
    `;
});




