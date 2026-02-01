let btnShow = document.querySelector('#btnShow')
let btnAdd = document.querySelector('#btnAdd')
let btnRemove = document.querySelector('#btnRemove')
let btnEdit = document.querySelector('#btnEdit')

let nameInput = document.querySelector('#nameInput')
let numberInput = document.querySelector('#numberInput')

let containerContacts = document.querySelector('.containerContacts')

let check = false

let rubrica = {
    listaContatti: [
        {name: 'Mario', number: 123456789},
        {name: 'Walter', number: 234567654}
    ],

    showContacts: function() {
        containerContacts.innerHTML = ''
        this.listaContatti.forEach(contatto => {
            let p = document.createElement('p')
            p.innerHTML = contatto.name + ': ' + contatto.number
            containerContacts.appendChild(p)
        })
    },

    addContact: function(n, num) {
        this.listaContatti.push({name: n, number: num})
    },

    removeContact: function(n) {
        this.listaContatti = this.listaContatti.filter(c => c.name != n)
    },

    editContact: function(n, newNum) {
        this.listaContatti.forEach(c => {
            if(c.name == n){
                c.number = newNum
            }
        })
    }
}

btnShow.addEventListener('click', () => {
    if(check == false){
        rubrica.showContacts()
        btnShow.innerHTML = 'Nascondi contatti'
        check = true
    } else {
        containerContacts.innerHTML = ''
        btnShow.innerHTML = 'Mostra contatti'
        check = false
    }
})

btnAdd.addEventListener('click', () => {
    if(nameInput.value != '' && numberInput.value != ''){
        rubrica.addContact(nameInput.value, numberInput.value)
        if(check) rubrica.showContacts()
    }
})

btnRemove.addEventListener('click', () => {
    if(nameInput.value != ''){
        rubrica.removeContact(nameInput.value)
        if(check) rubrica.showContacts()
    }
})

btnEdit.addEventListener('click', () => {
    if(nameInput.value != '' && numberInput.value != ''){
        rubrica.editContact(nameInput.value, numberInput.value)
        if(check) rubrica.showContacts()
    }
})
