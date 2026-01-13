class Book{
    #title;
    #numOfChapters;
    #author;
    #numOfPages;
    #publisher;
    #numOfCopies;
    constructor(t,chapters,a,pages,p,copies){
        if(arguments.length !== 6){
            throw("Extra Information");
        }
        if(typeof t !== "string" || typeof chapters !== "number" || typeof a !== "string" || typeof pages !== "number"
           || typeof p !=="string" ||  typeof copies !== "number"
        ){
            throw("Invalid data");
        }
        this.#title = t;
        this.#numOfChapters = chapters;
        this.#author = a;
        this.#numOfPages=pages;
        this.#publisher=p;
        this.#numOfCopies=copies;
    }
    toString(){
        return `The book title is ${this.#title} written by ${this.#author} with ${this.#numOfChapters} chapters and ${this.#numOfPages} pages`;
    };
    getTitle(){
        return this.#title;
    }
}

class Box{
    #height;
    #width;
    #length;
    #numOfBooks;
    #volume;
    #material;
    #content;
    constructor(h,w,l,books,v,m){
        if(arguments.length !== 6){
            throw("Extra Information");
        }
        if(typeof h !== "number" || typeof w !== "number" || typeof l !== "number" || typeof books !== "number"
           || typeof v !=="number" ||  typeof m !== "string"
        ){
            throw("Invalid data");
        }
        this.#height = h;
        this.#width = w;
        this.#length = l;
        this.#numOfBooks = books;
        this.#volume = v;
        this.#material = m;
        this.#content = [];
    }
    getNumberOfBooks(){
        return this.#content.length;
    }
    addBook(b){
        if(this.getNumberOfBooks() >= this.#numOfBooks){
            throw("Box is filled");
        }
        //console.log(b instanceof Book);
        if(!(b instanceof Book)){
            throw("Only books can be added");
        }
        this.#content.push(b);
    }

    deleteBook(title){
        for(let i=0;i<this.#content.length;i++){
            if(this.#content[i].getTitle() == title){
                this.#content.splice(i,1);
                return;
            }
        }
        throw("There is no book with this title");
    }
    displayBooks(){
    let result = "";
    for(let i=0; i<this.#content.length; i++){
        result += this.#content[i].toString() + "\n";
    }
    return result;
    }
    toString(){
    return `The box dimensions is ${this.#height},${this.#length},${this.#width} and its books:\n${this.displayBooks()}`;
    }

    valueOf(){
        return this.getNumberOfBooks();
    }

}
let b1 = new Book("kora",25,"muhanad",150,"medhat",50);
let b2 = new Book("kitchen",10,"ahmed",150,"tt",50);
let b3 = new Book("media",5,"moataz",150,"mm",50);
let b4 = new Book("gym",15,"g",150,"medhat",50);
console.log(b1.toString());
console.log(b2.toString());
console.log(b3.toString());
console.log(b4.toString());

let b = new Box(2,3,4,2,20,"plastic");
//console.log(b.toString());
b.addBook(b1);
//console.log(b.toString());
b.addBook(b2);
console.log(b.toString());
console.log("########################################")
//b.displayBooks();
//b.addBook(b3);
b.deleteBook("kitchen");
console.log("########################################")
console.log(b.toString());
console.log("########################################")
b.addBook(b3);
console.log(b.toString());
console.log(b.valueOf() + 6);


