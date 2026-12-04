//Budget Tracker local storage 

        // function to save user budget data to local storage
        function saveBudgetToLocal(userBudget){
            localStorage.setItem('userBudget', JSON.stringify(userBudget));
        }
         // function to retrieve user budget data from local storage
        function getBudgetFromLocal(){
            const saveBudget = localStorage.getItem('userBudget');
            return saveBudget ? JSON.parse(saveBudget) : null;
        }
        // function to clear user budget data from local storage
        function clearBudgetFromLocal(){
            localStorage.removeItem('userBudget');
            console.log("Budget data cleared from local storage.");
        }

        // function to get user input 
        function getUserInput(promtMessage, isNumber = false) {
            const userInput = prompt(promtMessage);
            return isNumber ? parseFloat(userInput) : userInput;
            
        }

        function getExpenses(expenseNumber) {
            const expenses = [];
            for(let i = 1; i <= expenseNumber; i++){
                let expenseValue = getUserInput(`Enter Expense ${i}: `, true);
                if (isNaN(expenseValue) || expenseValue < 0) {
                    console.log(`Invalid expense value in iteration ${i}. setting expense to 0 for this iteration.`);
                    expenseValue = 0;
                }
                expenses.push(expenseValue);
            }
            return expenses;
        }

        function calculateTotalExpenses(expenses) {
            let totalExpense = 0;
            for (let j = 0; j < expenses.length; j++) {
                totalExpense += expenses[j];
            }
            return totalExpense;
        }
        function calculateTax(income,taxRate)
        {
            return income * taxRate;
        }
        function calculateNetIncome(income,tax)
        {
            return income - tax;
        }
         function calculateBalance(netIncome,expense)
        {
            return netIncome - expense;;
        }
        function calculateSavings(remaining,savingPercentage)
        {
            return remaining * savingPercentage;
        }
        function getFinancialStatus(savings)
        {
            let finalStatus = '';
            if(savings >= 1000)
            finalStatus ='Excelent';
        else if(savings >= 500)
            finalStatus ='Good';
        else if(savings >= 100)
           finalStatus ='Needs Improvement';
        else 
            finalStatus ='Critical';

            return finalStatus;
        }
        function display(userBudget)
        {
            console.log("Personal Budget Tracker\n");
            console.log("User : " + userBudget.userName + '\n');
            console.log("Total Income : $" + userBudget.income +'\n');
            console.log("Total Expenses : $" + userBudget.expense +'\n');
            console.log("Tax Deducted (10%) : $" + userBudget.tax +'\n');
            console.log("Net Income After Tax : $" + userBudget.netIncome +'\n');
            console.log("Remaining Balance : $" + userBudget.remaining +'\n');
            console.log("Savings (20% of balance) : $" + userBudget.savings +'\n');
            console.log(userBudget.finalStatus);

            if(userBudget.income < userBudget.expense)
                console.log('Warning : You are spending more than your income'); 
            
        }

        //function to calculate financial Details
        function calculateBudget(userBudget) {
            userBudget.expenses = getExpenses(userBudget.expenseNumber);
            userBudget.expense = calculateTotalExpenses(userBudget.expenses); 
            userBudget.tax = calculateTax(userBudget.income, 0.1);
            userBudget.netIncome = calculateNetIncome(userBudget.income,userBudget.tax);
            userBudget.remaining = calculateBalance(userBudget.netIncome,userBudget.expense);
            userBudget.savings = calculateSavings(userBudget.remaining, 0.2);
            userBudget.finalStatus = getFinancialStatus(userBudget.savings);
            saveBudgetToLocal(userBudget); // save the budget data to local storage after calculations
        
        }

        // main function to run the budget tracker
        function runBudgetTracker() { 
            let userBudget = getBudgetFromLocal();

            if (userBudget) {
                console.log("Retrieved budget data from local storage.");
                display(userBudget);
                return; // exit the function if data is retrieved from local storage
            }
            else{
                userBudget = {
                userName: '',
                income: 0,
                expenses : [] ,
                expenseNumber : 0,
                expense : 0,
                tax : 0,
                netIncome : 0,
                remaining : 0,
                savings : 0,
                finalStatus : 0, 
            }; 
                    userBudget.userName = getUserInput("Enter user name : ");
                    userBudget.income = getUserInput("Enter Income : ", true);
                    userBudget.expenseNumber = getUserInput("How many expenses do you want to enter? ", true);

                
                // validate inputs to ensure they are numbers and not negative- isNaN checks if the value is not a number
                if (isNaN(userBudget.income) || isNaN(userBudget.expenseNumber) || userBudget.income <= 0 || userBudget.expenseNumber < 0) {
                    console.log("Invalid income or expense number. Please enter positive numbers.");
                    return; // exit the function if inputs are invalid
                }
                else { 
                    calculateBudget(userBudget);
                    display(userBudget);
                }

        }
             
    }
         
        runBudgetTracker();