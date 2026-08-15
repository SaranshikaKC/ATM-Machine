let balance =3400;
while(true){
  let choice= Number(prompt("Enter your choice: [1-deposit, 2-withdraw, 3-exit"));
  if(choice==1){
    let amount= Number(prompt("Enter your deposit: "))
    balance +=amount;
    console.log("The current balance is: ", balance);
  }

  else if(choice==2){
    let amount= Number(prompt("Enter your amount to Withdraw"))
    if(amount<=balance){
      balance-=amount;
      console.log("The Remaining balance is: ", balance)
      
    }
    else{
      console.log("Insufficient Balance");
    }

  }
  else if(choice==3){
    console.log("Exit");
    break;
  }
  else{
    console.log("Invalid choice")
  }
  
}