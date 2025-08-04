
class  bookShop {
    constructor(name,id,price) {
        this.id= id;
        this.name = name;  
        this.price = price;
      }    
      getDetails(){
        return ` ${this.id}  ${this.name} $ ${this.price} `;
    }
}
class user {
    constructor(userName,){
        this.userName = userName;
        this.books = [];
    }  
      buy(book){
       this.books.push(book);
       console.log(`${this.userName} bought "${this.id}"`);
    }   
     showBooks() {
        console.log(`${this.userName}'s purchases:`);
        this.books.forEach((book,i)=> {
            console.log(`${i+1}.${book.getDetails()}`);
        });
    }
}
    