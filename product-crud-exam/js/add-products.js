
const $ = (ele) => {
    return document.getElementById(ele);
}

let formControl = $('form');

let objArr = JSON.parse(localStorage.getItem("productDetail"))|| [];


const validation = (title, category, price,discount,description) => {

    console.log("hello")

    title = title.trim();

    console.log(title)

    if (title == "") {
        $('title-err-msg').innerHTML = "Product Title is requied..."
        $('pro-title').classList = "border border-danger form-control";
        $('title-err-msg').classList = "err-msg text-danger";
        return 0;
    }

    if (title.length <= 2) {
        $('title-err-msg').innerHTML = "Product Title must be greater than 2 characters..."
        $('pro-title').classList = "border border-danger form-control";
        $('title-err-msg').classList = "err-msg text-danger";
        return 0;
    }

    $('title-err-msg').innerHTML = ""
    $('pro-title').classList = "border border-success form-control";

    category = category.trim();


    if (category == "") {
        $('category-err-msg').innerHTML = "Product category is requied..."
        $('pro-category').classList = "border border-danger form-control";
        $('category-err-msg').classList = "err-msg text-danger";
        return 0;
    }

    if (category.length <= 2) {
        $('category-err-msg').innerHTML = "Product category must be greater than 2 characters..."
        $('pro-category').classList = "border border-danger form-control";
        $('category-err-msg').classList = "err-msg text-danger";
        return 0;
    }

    $('category-err-msg').innerHTML = ""
    $('pro-category').classList = "border border-success form-control";

    price = price.trim();


    if (price == "") {
        $('price-err-msg').innerHTML = "Product price is requied..."
        $('pro-price').classList = "border border-danger form-control";
        $('price-err-msg').classList = "err-msg text-danger";
        return 0;
    }

    // let digit = "^[a-zA-Z]+$";

    // if (!digit.test()) {
    //     $('price-err-msg').innerHTML = "Product price is requied..."
    //     $('pro-price').classList = "border border-danger form-control";
    //     $('price-err-msg').classList = "err-msg text-danger";
    //     return 0;
    // }

    $('price-err-msg').innerHTML = ""
    $('pro-price').classList = "border border-success form-control";

    discount = discount.trim();


    if (discount == "") {
        $('discount-err-msg').innerHTML = "Product discount is requied..."
        $('pro-discount').classList = "border border-danger form-control";
        $('discount-err-msg').classList = "err-msg text-danger";
        return 0;
    }

    $('discount-err-msg').innerHTML = ""
    $('pro-discount').classList = "border border-success form-control";

    description = description.trim();


    if (description == "") {
        $('description-err-msg').innerHTML = "Product description is requied..."
        $('pro-description').classList = "border border-danger form-control";
        $('description-err-msg').classList = "err-msg text-danger";
        return 0;
    }

    $('description-err-msg').innerHTML = ""
    $('pro-description').classList = "border border-success form-control";
}

const formValidation = (submit) => {

    submit.preventDefault();
    let title = $('pro-title').value;
    let category = $('pro-category').value;
    let price = $('pro-price').value;
    let discount = $('pro-discount').value;
    let description = $('pro-description').value;

    console.log(title)
    let error = validation(title, category, price,discount,description);

    if(error == 0){
        return;
    }

    const Obj = {
        id : Date.now(),
        title,
        category,
        price,
        discount,
        description
    }

    console.log(Obj)

    objArr.push(Obj);

    localStorage.setItem("productDetail",JSON.stringify(objArr));

}

formControl.addEventListener("submit", formValidation)