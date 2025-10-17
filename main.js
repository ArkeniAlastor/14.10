class Human
{
    #name
    #description
    #image
    constructor(name,descr,img)
    {
        this.#name=name;
        this.#description=descr;
        this.#image=img;
    }
    get Name()
    {
        return this.#name;
    }
    set Name(name)
    {
        this.#name = name;
    }
   get Description()
    {
        return this.#description;
    }
    set Description(descr)
    {
        this.#description = descr;
    }
    get Img()
    {
        return this.#image;
    }
}
let obj1 = new Human('Стив Джобс','Телевизор отупляет и убивает много времени. Выключите его, и вы сохраните несколько клеток вашего мозга. Однако будьте осторожны — отупеть можно и за компьютером Apple','/image/St.png')

let divSt = document.getElementById("div1");
divSt.insertAdjacentHTML("beforeend", `<p>${obj1.Name}</p>`);
divSt.insertAdjacentHTML("beforeend", `<div id="img"> <img src = ${obj1.Img}></img> </div>`);
divSt.insertAdjacentHTML("beforeend", `<p>${obj1.Description}</p>`);

