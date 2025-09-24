document.writeln ("Ejercicio 1", "<br>")
for(let c=0;c<15;c++){
document.writeln ("Colegio Peruano Chino J23","<br>")
}
document.writeln("<br>","Ejercicio 2","<br>")
for(let p=0;p<10;p++){
document.writeln ("Rojos ")
}
document.writeln("<br>")
document.writeln("<br>","Ejercicio 3","<br>")
for(let i=1;i<42;i++){
if(i%2==1){
    document.writeln(i,", ")
}
}
document.writeln("<br>")
document.writeln("<br>","Ejercicio 4","<br>")
let o=11
for(let m=1;m<12;m++){
document.writeln(o*m,"-")
}
document.writeln("<br>")
document.writeln("<br>","Ejercicio 5","<br>")
let n=9
for(let l=1;l<13;l++){
document.writeln(n," por ",l,":",n*l,"<br>")
}
document.writeln("<br>","Ejercicio 6","<br>")
let liminf = prompt("Elige el límite inferior")
let limsup = prompt("Elige el límite superior")
for(z=liminf;z<limsup;z++)
    document.writeln(z,"<br>")
document.writeln("<br>","Ejercicio 7","<br>")
let limin = prompt("Elige el límite inferior")
let limsu = prompt("Elige la cantidad de múltiplos a hayar")
let mul = prompt("Elige el múltiplo a hayar")
for(x=limin;x<limsu;x++)
    document.writeln(x*mul)