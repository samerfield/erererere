




function queso(event){
    const elimino = document.querySelectorAll('.linea');
    elimino.forEach(eli=>{
        eli.remove();
    })
    const centro = document.getElementById("centro");
    const control = centro.getBoundingClientRect();
    let x_1 = control.left;
    let x_2 = control.top;
    x_1 =  x_1 + 5;
    x_2 =  x_2 + 5;
    let x = event.clientX;
    let y = event.clientY;

    let a = x - x_1;
    let b = y - x_2;
    
    if (a<0){
        a = a * -1;
    }
    if (b<0){
        b = b * -1;
    }
    
    let op_1 = a * a;
    let op_2 = b * b;
    let op_3 = Math.sqrt(op_1 + op_2);
    c = op_3;
    if (c<0){
        c = c * -1;
    }
    console.log(a,b,c)

    const linea_1 = document.createElement("div");
    linea_1.classList.add("linea");
    linea_1.style.width = a + "px";
    linea_1.style.height = 5 + "px";
    
    linea_1.style.top = x_2;
    document.body.appendChild(linea_1);
    if (x<x_1 && x_2 > y ){
        linea_1.style.left = x;
    }
    if (x>x_1 && y< x_2 ){
        linea_1.style.left = x_1;
    }
    if (x<x_1 && y> x_2 ){
        linea_1.style.left = x;
        linea_1.style.backgroundColor  = "red";
    }
    if (x>x_1 && y> x_2 ){
        linea_1.style.left = x_1;
        linea_1.style.backgroundColor  = "red";
    }
    const linea_2 = document.createElement("div");
    linea_2.classList.add("linea");
    linea_2.style.width = b + "px";
    linea_2.style.height = 5 + "px";
    linea_2.style.left = x - b/2;
    linea_2.style.top = x_2 - b/2;
    linea_2.style.transform = "rotate(90deg)";
    document.body.appendChild(linea_2);
    if (x<x_1 && y> x_2 ){
        linea_2.style.transform = "rotate(90deg)";
        linea_2.style.top = x_2 + b/2;
        linea_2.style.backgroundColor = "green";
    }
    if (x>x_1 && y> x_2 ){
        linea_2.style.transform = "rotate(90deg)";
        linea_2.style.top = x_2 + b/2;
        linea_2.style.backgroundColor = "green";
    }
    
    const cateto_opuesto = b;  
    const hipotenusa =  c;
    const grados = cateto_opuesto / hipotenusa;
    radianes = Math.asin(grados);
    const grado = radianes * (180 / Math.PI);
    console.log(grado);
    
    const linea_3 = document.createElement("div");
    linea_3.classList.add("linea");
    linea_3.style.width = c + "px";
    linea_3.style.height = 5 + "px";


    if (x<x_1 && x_2 > y ){
        
        linea_3.style.left = x_1 - c;
        linea_3.style.transformOrigin = "bottom right";
        linea_3.style.top = x_2;
        linea_3.style.transform = `rotate(${grado}deg)`;

    }
    if (x<x_1 && y > x_2 ){
        
        linea_3.style.left = x_1 - c;
        linea_3.style.transformOrigin = "bottom right";
        linea_3.style.top = x_2;
        linea_3.style.transform = `rotate(${-grado}deg)`;

    }
    if(x_1<x && x_2 > y){
        
        linea_3.style.left = x_1;
        linea_3.style.transformOrigin = "top left";
        linea_3.style.top = x_2;
        linea_3.style.transform = `rotate(${-grado}deg)`;

    }
    if(x_1<x && y > x_2){
        
        linea_3.style.left = x_1;
        linea_3.style.transformOrigin = "top left";
        linea_3.style.top = x_2;
        linea_3.style.transform = `rotate(${grado}deg)`;

    }

    
    document.body.appendChild(linea_3);



}



function queso_1(event){
    const elimino = document.querySelectorAll('.linea');
    elimino.forEach(eli=>{
        eli.remove();
    })
    const linea_3 = document.getElementById("barra"); 
    const hipo = document.getElementById("hipo");
    const centro = document.getElementById("centro");
    const control = centro.getBoundingClientRect();
    let x_1 = control.left;
    let x_2 = control.top;
    x_1 =  x_1 + 10;
    x_2 =  x_2 + 10;
    let x = event.clientX;
    let y = event.clientY;

    let a = x - x_1;
    let b = y - x_2;
    
    if (a<0){
        a = a * -1;
    }
    if (b<0){
        b = b * -1;
    }
    
    let op_1 = a * a;
    let op_2 = b * b;
    let op_3 = Math.sqrt(op_1 + op_2);
    c = op_3;
    if (c<0){
        c = c * -1;
    }

    linea_3.style.left = x_1;
    linea_3.style.top = x_2;
    const cateto_opuesto = b;  
    const hipotenusa =  c;
    const grados = cateto_opuesto / hipotenusa;
    radianes = Math.asin(grados);
    const grado = radianes * (180 / Math.PI);
    console.log(grado);
    
    
    //linea_3.classList.add("linea");
    linea_3.style.width = c + "px";
    linea_3.style.height = 1 + "px";
    let muestro_c = Math.round(c);
    let muestro_a = Math.round(a);
    let muestro_b = Math.round(b);

    if (x<x_1 && x_2 > y ){
        
        linea_3.style.left = x_1;
        linea_3.style.transformOrigin = "center left";
        linea_3.style.top = x_2;
        linea_3.style.transform = `rotate(${grado + 180}deg)`;
        hipo.style.transform = "scaleY(-1) scaleX(-1)";
        hipo.textContent = "C= " + muestro_c;
    }
    if (x<x_1 && y > x_2 ){
        
        linea_3.style.left = x_1;
        linea_3.style.transformOrigin = "center left";
        linea_3.style.top = x_2;
        linea_3.style.transform = `rotate(${-grado + 180}deg)`;
        hipo.style.transform = "scaleY(-1) scaleX(-1)";
        hipo.textContent = "C= " + muestro_c;
    }
    if(x_1<x && x_2 > y){
        
        linea_3.style.left = x_1;
        linea_3.style.transformOrigin = "center left";
        linea_3.style.top = x_2;
        linea_3.style.transform = `rotate(${-grado}deg)`;
        hipo.style.transform = "scaleY(1) scaleX(1)";
        hipo.textContent = "C= " + muestro_c;
    }
    if(x_1<x && y > x_2){
        
        linea_3.style.left = x_1;
        linea_3.style.transformOrigin = "center left";
        linea_3.style.top = x_2;
        linea_3.style.transform = `rotate(${grado}deg)`;
        hipo.style.transform = "scaleY(1) scaleX(1)";
        hipo.textContent = "C= " + muestro_c;
    }

    const linea_1 = document.createElement("div");
    linea_1.classList.add("linea");
    linea_1.style.width = a + "px";
    linea_1.style.height = 1 + "px";
    
    linea_1.style.top = x_2;
    document.body.appendChild(linea_1);
    if (x<x_1 && x_2 > y ){
        linea_1.style.left = x;
        linea_1.textContent = "A= " + muestro_a;
    }
    if (x>x_1 && y< x_2 ){
        linea_1.style.left = x_1;
        linea_1.textContent = "A= " + muestro_a;
    }
    if (x<x_1 && y> x_2 ){
        linea_1.style.left = x;
        linea_1.textContent = "A= " + muestro_a;
    }
    if (x>x_1 && y> x_2 ){
        linea_1.style.left = x_1;
        linea_1.textContent = "A= " + muestro_a;
    }
    const linea_2 = document.createElement("div");
    linea_2.classList.add("linea");
    linea_2.style.width = b + "px";
    linea_2.style.height = 1 + "px";
    linea_2.style.left = x - b/2;
    linea_2.style.top = x_2 - b/2;
    linea_2.style.transform = "rotate(90deg)";
    document.body.appendChild(linea_2);
    if (x<x_1 && y> x_2 ){
        linea_2.style.transform = "rotate(90deg)";
        linea_2.style.top = x_2 + b/2;
        linea_2.textContent = "B= " + muestro_b;
    }
    if (x>x_1 && y> x_2 ){
        linea_2.style.transform = "rotate(90deg)";
        linea_2.style.top = x_2 + b/2;
        linea_2.textContent = "B= " + muestro_b;
    }
    if (x<x_1 && y<x_2){
        linea_2.textContent = "B= " + muestro_b;
    }
    if (x>x_1 && y<x_2){
        linea_2.textContent = "B= " + muestro_b;
    }
    
}


//document.addEventListener("mousemove",queso)
document.addEventListener("mousemove",queso_1)