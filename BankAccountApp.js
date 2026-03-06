// localStorage.clear();
class BankAccount{
    constructor(accountNumber,holderName){
        this.accountNumber = accountNumber;
        this.holderName = holderName;
        this.balance = 0;
    }
    deposit(amount){
        this.balance += amount;
    }
    withdraw(amount){
        if(this.balance < amount && amount > 0){
            return false;
        }
        this.balance -= amount;
        return true;
    }
}

class BankSystem{
    constructor(){
        let data =JSON.parse(localStorage.getItem("bank_accounts")) || [];
        this.accounts = [];

        for(let i=0;i<data.length;i++){
            let old = data[i];
            let acc = new BankAccount(old.accountNumber,old.holderName);
            acc.balance = old.balance;
            this.accounts.push(acc);
        }
    }

    save(){
        localStorage.setItem("bank_accounts",JSON.stringify(this.accounts));
        console.log("Hii");
    }

    createAccount(holderName){
        const accNo = this.accounts.length+1234568;
        const acc = new BankAccount(accNo,holderName);
        this.accounts.push(acc);
        this.save();
        return accNo;
    }

    getAccount(num){
        return this.accounts.find(a => a.accountNumber == num);
    }
}

const bank = new BankSystem();

let tabButtons = document.getElementsByClassName("tabBtn");
let screens = document.getElementsByClassName("screen");

for(let i=0;i<tabButtons.length;i++){
    tabButtons[i].addEventListener("click",function(){
        let name = this.textContent.toLowerCase();
        for(let s of screens){
            s.style.display = "none";
        }
        document.getElementById(name).style.display = "block";
        for(let b of tabButtons){
            b.className = "tabBtn";
        }
        this.className = "tabBtn active";
    })
}

function show(msg){
    document.getElementById("output").innerHTML = msg;
}

function createAccount(){
    let name = document.getElementById("holderName").value;
    if(!name){
        return show("Please Enter Name!");
    }

    let acc=bank.createAccount(name);
    show(`Account Created!<br>Account Number : <br> ${acc}<br>`);
}

function depositMoney(){
    let acc = bank.getAccount(document.getElementById("accNumber1").value);
    let amt = Number(document.getElementById("amount1").value);

    if(!acc){
        return show("Account not found!");
    }
    acc.deposit(amt);
    bank.save();
    show(`${amt} Deposited!<br>New Balance : ${acc.balance}`);
}

function withdrawMoney(){
    let acc = bank.getAccount(document.getElementById("accNumber2").value);
    let amt = Number(document.getElementById("amount2").value);

    if(!acc){
        return show("Account not found!");
    }

    if(!acc.withdraw(amt)){
        return show("Insufficient Balance!");
    }

    bank.save();
    show(`${amt} Withdrawn!<br>New Balance : ${acc.balance}`);
}

function showBalance(){
    let acc = bank.getAccount(document.getElementById("accNumber3").value);
    if(!acc){
        return show("Account not found!");
    }
    show(`Holder Name : ${acc.holderName}<br>Balance : ${acc.balance}`);
}