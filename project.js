let balance = 2000;
while (true) {
  let choice = prompt("enter your choice: [1-deposit, 2-withdraw, 3-check balance, 4-exit]");
  if (choice == 1) {
    let amount = Number(prompt("enter amount to deposit: "));
    balance += amount;
    console.log("current balance:", balance);
  }
  else if (choice == 2) {
    let amount = Number(prompt("enter amount to withdraw"));
    if (amount <= balance) {
      balance -= amount;
      console.log("remaining balance:", balance);
    }
    else {
      console.log("insufficient balance");
    }
  }
  else if (choice == 3) {
    console.log("your current balance", balance);
  }
  else if (choice == 4) {
    console.log("thankyou");
    break;
  }
  else {
    console.log("invalid choice");
  }
}