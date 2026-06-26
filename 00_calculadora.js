class Calculadora{
    constructor(num1, num2, operacion){
        this.num1 = num1;
        this.num2 = num2;
        this.operacion = operacion;
    }

    operaciones(){
        switch(this.operacion){
            case "+":
                alert("La suma entre " + this.num1 + " y " + this.num2 + " es: " + (this.num1 + this.num2));
                break;
            case "-":
                alert("La resta entre " + this.num1 + " y " + this.num2 + " es: " + (this.num1 - this.num2));
                break;
            case "*":
                alert("La multiplicación entre " + this.num1 + " y " + this.num2 + " es: " + (this.num1 * this.num2));
                break;
            case "/":
                if (this.num2 === 0) {
                    alert("Error: no se puede dividir entre cero");
                } else {
                    alert("La división entre " + this.num1 + " y " + this.num2 + " es: " + (this.num1 / this.num2));
             }
             break; 
            default:
                alert("Operación no válida");
                break;
        }
    }
}

let num1 = parseFloat(prompt("Ingrese el primer número:"));
let num2 = parseFloat(prompt("Ingrese el segundo número:"));
let operacion = prompt("Ingrese la operación (+, -, *, /):");
let calculadora = new Calculadora(num1, num2, operacion);
calculadora.operaciones();
