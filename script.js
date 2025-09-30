let curreexpression= '';

function appendNumber(number){
    curreexpression +=number;
    console.log("expression",curreexpression)
    let h =document.getElementById('result').value=curreexpression;
    console.log("h",h);


}

function appendOperator(operator){
    curreexpression += operator;
    console.log("hello world", curreexpression)
    let k= document.getElementById('result').value=curreexpression;
    console.log("hekkoi", k)
}

function calculateResult(){
    try{
        curreexpression =eval(curreexpression);
        console.log("hello", curreexpression);
       let r= document.getElementById('result').value=curreexpression;
       console.log("result", r)
    }
    catch{

        document.getElementById('result').value="Error";

    }
}

    function clearResult() {
        curreexpression='';
        document.getElementById('result').value='';
    }




