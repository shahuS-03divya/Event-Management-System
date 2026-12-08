
function registerEvent() {

    let eventName =
    document.getElementById("eventName").value;

    let userName =
    document.getElementById("userName").value;

    if (eventName === "" || userName === "") {
        alert("Please enter all details");
        return;
    }

    let li = document.createElement("li");

    li.textContent = userName +
    " registered for " + eventName;

    document.getElementById("eventList")
    .appendChild(li);

    document.getElementById("eventName").value = "";
    document.getElementById("userName").value = "";
}
