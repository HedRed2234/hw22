let contacts=[];

if(localStorage.getItem("contacts")){
  contacts=JSON.parse(
    localStorage.getItem("contacts")
  );

  renderContacts();
}

function showMessage(text,color){
  let message=
    document.getElementById("message");
  message.textContent=text;
  message.style.background=color;
  message.style.opacity="1";
  setTimeout(function(){
    message.style.opacity="0";
  },5000);
}


document.getElementById("addBtn")
.addEventListener("click",function(){

  let name=document.getElementById("name").value;

  let phone=document.getElementById("phone").value;

  let id=document.getElementById("id").value;

  if(name==="" || phone==="" || id===""){

    showMessage(
      "Заповніть всі поля",
      "red"
    );

    return;
  }

  let duplicate=contacts.find(function(contact){
    return contact.id===id;
  });

  if(duplicate){

    showMessage(
      "Такий ID вже існує",
      "red"
    );

    return;
  }

  let samePhone=contacts.find(function(contact){
    return contact.phone===phone;
  });

  if(samePhone){

    showMessage(
      "Такий номер вже існує",
      "red"
    );

    return;
  }


  let contact={
    name:name,
    phone:phone,
    id:id
  };

  contacts.push(contact);

  localStorage.setItem(
    "contacts",
    JSON.stringify(contacts)
  );

  renderContacts();

  showMessage(
    "Контакт успішно додано",
    "green"
  );

  document.getElementById("name").value="";

  document.getElementById("phone").value="";

  document.getElementById("id").value="";
});



function renderContacts(){
  let contactsDiv=
    document.getElementById("contacts");

  contactsDiv.innerHTML="";
  contacts.forEach(function(contact,index){
    contactsDiv.innerHTML+=`
      <div class="contact">

        <p>Ім'я: ${contact.name}</p>

        <p>Телефон: ${contact.phone}</p>

        <p>ID: ${contact.id}</p>

        <button class="deleteBtn"
          onclick="deleteContact(${index})">

          Видалити

        </button>

      </div>
    `;
  });
}



function deleteContact(index){
  contacts.splice(index,1);
  localStorage.setItem(
    "contacts",
    JSON.stringify(contacts)
  );

  renderContacts();

  showMessage(
    "Контакт видалено",
    "green"
  );
}