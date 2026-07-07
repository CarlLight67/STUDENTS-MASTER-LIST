let masterList = [];
const addBtn = document.querySelector('.addUser');
const userList = document.querySelector('.userList');
const inputField = document.querySelector('.inputName');
// Create new elements
let newline = () => {
    const inputValue = inputField.value.trim();
    
    const userDiv = document.createElement('div');
    userDiv.classList.add('userItem');
    
    const nameOfUser = document.createElement('h2');
    nameOfUser.classList.add('userText');
    nameOfUser.textContent = inputValue;
    
    const removeBtn = document.createElement('button');
    removeBtn.classList.add('removeBtn');
    removeBtn.textContent = "REMOVE";
    
    // Add event listener to remove item
    removeBtn.addEventListener('click', () => {
        userDiv.remove(); // Removes the UI element
        // Bonus: remove from masterList as well
    });

    userDiv.append(nameOfUser);
    userDiv.append(removeBtn);
    userList.append(userDiv);
}

addBtn.addEventListener('click', () => {
    const inputValue = inputField.value.trim();
    
    if (inputValue === "") { // Fix: Check if the string is empty
        alert('You did not put anything');
    } else {
        masterList.push(inputValue);
        console.log(masterList);
        newline();
        inputField.value = ""; // Fix: Clear the input after adding
    }
});
