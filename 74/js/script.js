function saveWeight() {
    let weightInput = document.getElementById("weightInput");
    let weight = weightInput.value;
    
    if (weight == ""){
        alert("値を入力してください");
        return;
    }

    let Mdata = {
        date: new Date().toLocaleDateString(),
        weight: Number(weight)
    };

    let data;
    let saved = localStorage.getItem("weights");

    if (saved == null || saved == "undefined"){
        data = [];
    }
    else {
        data = JSON.parse(saved);
    }

    data.push(Mdata);

    localStorage.setItem("weights", JSON.stringify(data));

    showWeights();
    weightInput.value = "";
}

function showWeights(deleteIndex = null) {
    let list = document.getElementById("weightList");
    list.innerHTML = "";
    let data = JSON.parse(localStorage.getItem("weights")) || [];

    if (deleteIndex !== null) {
        data.splice(deleteIndex, 1);
        localStorage.setItem("weights", JSON.stringify(data));
    }

    data.forEach((item, index) => {
        let li = document.createElement("li");
        li.textContent = item.date + "：" + item.weight + " kg";

        let Dbtn = document.createElement("button");
        Dbtn.textContent = "削除";
        Dbtn.className = "delete-btn";
        Dbtn.type = "button";
        Dbtn.onclick = () => showWeights(index);

        li.appendChild(Dbtn);
        list.appendChild(li);
    });
}

window.onload = function () {
    showWeights();
};