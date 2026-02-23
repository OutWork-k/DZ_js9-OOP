// честно я задание не особо понял я сначало хотел сделать все в одном кроме наследство а других животных не трогать но я подумал 
// и на всякий написал для других тоже 

class Animal {
    #name; 

    constructor(name, age, color) {
        this.#name = name;
        this.age = age;
        this.color = color;
    }

    getName() {
        return this.#name;
    }

    setName(newName) {
        this.#name = newName;
    } // я забыл как сокращять

    grow() { 
        this.age += 1;
        console.log(`${this.getName()} стал старше. Теперь возраст: ${this.age}`)}

    changeColor(newColor) { 
        this.color = newColor;
        console.log(`${this.getName()} теперь ${this.color} цвета`)}

makeSound() {console.log("Животное издает звук")}
}
class Dog extends Animal {
    constructor(name, age, color, breed) {
        super(name, age, color);
        this.breed = breed;
    }
bark() {console.log(`${this.getName()} лает: Гав!`)}
makeSound() {console.log(`${this.getName()} говорит: Гав-гав!`)}}

class Cat extends Animal {
    constructor(name, age, color, isIndoor) {
        super(name, age, color);
        this.isIndoor = isIndoor;
    }

meow() {console.log(`${this.getName()} мяукает: Мяу!`);}
makeSound(){console.log(`${this.getName()} говорит: Мяу-мяу!`)}}

const dog1 = new Dog("Honey", 3, "brown", "Labrador");
const dog2 = new Dog("Rex", 5, "black", "Shepherd");
const cat1 = new Cat("Murka", 2, "white", true);

dog1.bark();
dog1.grow();
dog1.changeColor("golden");
dog1.makeSound();
dog2.makeSound();
dog2.grow();
cat1.meow();
cat1.makeSound();
cat1.setName("Barsik");
console.log("Новое имя кота:", cat1.getName());