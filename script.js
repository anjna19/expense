
displayExpense()


// Add Expense

function addAmount() {

    let name = document.getElementById('ename').value
    let amount = document.getElementById('eamount').value
    let category = document.getElementById('ecat').value
    let date = document.getElementById('edate').value

    if (name == "" || amount == "" || category == "" || date == "") {
        alert("Please fill all fields")
    }
    else if (Number(amount) <= 0) {
        alert("Please enter a valid amount")
    }
    else {

        let expense = {
            name: name,
            amount: amount,
            category: category,
            date: date
        }

        if (localStorage.getItem("expense")) {
            let expenses = JSON.parse(localStorage.getItem("expense"))
            expenses.push(expense)
            localStorage.setItem("expense", JSON.stringify(expenses))

        }
        else {
            let expenses = []
            expenses.push(expense)
            localStorage.setItem("expense", JSON.stringify(expenses))

        }

        alert("Expense Added Successfully")

        document.getElementById('ename').value = ""
        document.getElementById('eamount').value = ""
        document.getElementById('ecat').value = ""
        document.getElementById('edate').value = ""

        displayExpense()

    }

}



// Display Expense

function displayExpense() {

    let expenses = JSON.parse(localStorage.getItem("expense"))
    let total = 0

    let htmlData = `
    <div class="container mt-5">
        <h3 class="text-center text-info mb-4">Expense Details</h3>
        <div class="table-responsive">
        <table class="table table-bordered table-striped text-center">
            <thead class="table-info">
                <tr>
                    <th>Expense Name</th>
                    <th>Amount</th>
                    <th>Category</th>
                    <th>Date</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
    `
    if (expenses.length == 0) {
        htmlData += `
            <tr>
                <td colspan="5" class="text-center">No Expenses Added</td>
            </tr>
        `
    }

    for (let i = 0; i < expenses.length; i++) {
        total = total + Number(expenses[i].amount)
        htmlData += `
            <tr>
                <td>${expenses[i].name}</td>
                <td>₹${expenses[i].amount}</td>
                <td>${expenses[i].category}</td>
                <td>${expenses[i].date}</td>
                <td>
                    <button type="button" class="" onclick="editTask(this)">
                    <img style="height: 30px; width:30px;"src="https://cdn-icons-png.flaticon.com/512/5935/5935145.png" alt="">
                     </button>
                    <button type="button" class="" onclick="deleteTask(this)">
                   <img style="height: 30px; width: 30px;"
         src="https://cdn-icons-png.flaticon.com/512/6543/6543488.png" alt="">
            </button>
                </td>
            </tr>
        `
    }
    htmlData += `
            </tbody>
        </table>
        </div>
        <h4 class="text-end text-danger mb-5">
            Total Expense: ₹${total}
        </h4>
    </div>
    `
    document.getElementById('result').innerHTML = htmlData

}

// Delete Expense

function deleteExpense(index) {


}
