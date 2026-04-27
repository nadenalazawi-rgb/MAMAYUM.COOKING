function openOrder(foodName) {
    document.getElementById('order-page').style.display = 'block';
    document.getElementById('food-name').innerText = 'طلبك لـ : ' + foodName;
    let groups = document.getElementsByClassName('options-group');
    for (let i = 0; i < groups.length; i++) {
        groups[i].style.display = 'none';
    }
    if (foodName === 'دولمة' || foodName === 'dolma') {
        document.getElementById('dolma-options').style.display = 'block';
    } 
    else if (foodName === 'برياني' || foodName === 'beriany') {
        document.getElementById('beriany-options').style.display = 'block';
     
    } 
    else if (foodName === 'فاصوليا' || foodName === 'FASOLIA') {
        document.getElementById('FASOLIA-options').style.display = 'block';
    } 

    else if (foodName === ' تبسي باذنجان ملفوف' || foodName === 'MALFOOF_TAPSI') {
        document.getElementById('MALFOOF_TAPSI-options').style.display = 'block';
    } 
    else if (foodName === 'تشريب' || foodName === 'TASHREEB') {
        document.getElementById('TASHREEB-options').style.display = 'block';
    } 
     else if (foodName === 'كرات اللحم' || foodName === 'MEATBALLS') {
        document.getElementById('MEATBALLS-options').style.display = 'block';
    } 

    window.location.href = "#order-page";
}

function hideOrder() {
    document.getElementById('order-page').style.display = 'none';
}
function confirmOrder() {
    alert("عاشت إيدك! تم استلام طلبك من ماما يوم.. Enjoy! 🍽️");
    hideOrder();
}

function hideOrder() {
    document.getElementById('order-page').style.display = 'none';
}