export const oopData = {
  id: "cpp-oop-section",
  title: "C++ OOP",
  subsections: [
    {
      id: "cpp-oop-intro",
      title: "What is OOP?",
      category: "C++ OOP",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ What is OOP?" 
        },
        { 
          type: "paragraph", 
          text: "OOP stands for Object-Oriented Programming." 
        },
        { 
          type: "paragraph", 
          text: "Object-oriented programming is about creating \"objects\", which can hold data and functions that work on that data." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Advantages of OOP" 
        },
        {
          type: "list",
          items: [
            "OOP provides a clear structure to programs",
            "Makes code easier to maintain, reuse, and debug",
            "Helps keep your code DRY (Don't Repeat Yourself)",
            "Makes it possible to create full reusable applications with less code and shorter development time"
          ]
        },
        { 
          type: "note", 
          text: "Tip: The DRY principle means you should avoid writing the same code more than once. Move repeated code into functions or classes and reuse it." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "What are Classes and Objects?" 
        },
        { 
          type: "paragraph", 
          text: "Classes and objects are the two main aspects of object-oriented programming." 
        },
        { 
          type: "paragraph", 
          text: "A class defines what an object should look like, and an object is created based on that class. For example:" 
        },
        {
          type: "table",
          headers: ["Class", "Objects"],
          rows: [
            ["Fruit", "Apple, Banana, Mango"],
            ["Car", "Volvo, Audi, Toyota"]
          ]
        },
        { 
          type: "paragraph", 
          text: "When you create an object from a class, it inherits all the variables and functions defined inside that class." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Procedural vs Object-Oriented Programming" 
        },
        { 
          type: "paragraph", 
          text: "Procedural programming is about writing functions that operate on data." 
        },
        { 
          type: "paragraph", 
          text: "Object-oriented programming (OOP) is about creating objects that contain both the data and the functions." 
        },
        {
          type: "list",
          items: [
            "In procedural programming, the code is organized around functions.",
            "In object-oriented programming, the code is organized around objects."
          ]
        }
      ]
    },
    {
      id: "cpp-classes-objects",
      title: "Classes and Objects",
      category: "C++ OOP",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ Classes/Objects" 
        },
        { 
          type: "paragraph", 
          text: "C++ is an object-oriented programming language. Everything in C++ is associated with classes and objects, along with its attributes and methods. For example: in real life, a car is an object. The car has attributes, such as weight and color, and methods, such as drive and brake." 
        },
        { 
          type: "paragraph", 
          text: "Attributes and methods are basically variables and functions that belong to the class. These are often referred to as \"class members\"." 
        },
        { 
          type: "paragraph", 
          text: "A class is a user-defined data type that we can use in our program, and it works as an object constructor, or a \"blueprint\" for creating objects." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Create a Class" 
        },
        { 
          type: "paragraph", 
          text: "To create a class, use the class keyword:" 
        },
        {
          type: "code",
          filename: "class_syntax.cpp",
          code: `class MyClass {       // The class\n  public:             // Access specifier\n    int myNum;        // Attribute (int variable)\n    string myString;  // Attribute (string variable)\n};`
        },
        { 
          type: "heading", 
          level: 3, 
          text: "Example explained" 
        },
        {
          type: "list",
          items: [
            "The class keyword is used to create a class called MyClass.",
            "The public keyword is an access specifier, which specifies that members (attributes and methods) of the class are accessible from outside the class.",
            "Inside the class, there is an integer variable myNum and a string variable myString. When variables are declared within a class, they are called attributes.",
            "At last, end the class definition with a semicolon ;."
          ]
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Create an Object" 
        },
        { 
          type: "paragraph", 
          text: "In C++, an object is created from a class. We have already created the class named MyClass, so now we can use this to create objects. To create an object of MyClass, specify the class name, followed by the object name. To access the class attributes, use the dot syntax (.) on the object:" 
        },
        {
          type: "code",
          filename: "class_objects.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nclass MyClass {       // The class\n  public:             // Access specifier\n    int myNum;        // Attribute (int variable)\n    string myString;  // Attribute (string variable)\n};\n\nint main() {\n  MyClass myObj;  // Create an object of MyClass\n\n  // Access attributes and set values\n  myObj.myNum = 15; \n  myObj.myString = "Some text";\n\n  // Print attribute values\n  cout << myObj.myNum << "\\n";\n  cout << myObj.myString << "\\n";\n  return 0;\n}`,
          result: "15\nSome text"
        }
      ]
    },
    {
      id: "cpp-class-methods",
      title: "Class Methods",
      category: "C++ OOP",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Class Methods" 
        },
        { 
          type: "paragraph", 
          text: "Methods are functions that belongs to the class. There are two ways to define functions that belongs to a class: Inside class definition, and Outside class definition." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Define a Method Inside the Class" 
        },
        { 
          type: "paragraph", 
          text: "In the following example, we define a function inside the class, and we name it \"myMethod\":" 
        },
        {
          type: "code",
          filename: "method_inside.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nclass MyClass {        // The class\n  public:              // Access specifier\n    void myMethod() {  // Method/function defined inside the class\n      cout << "Hello World!\\n";\n    }\n};\n\nint main() {\n  MyClass myObj;     // Create an object of MyClass\n  myObj.myMethod();  // Call the method\n  return 0;\n}`,
          result: "Hello World!"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Define a Method Outside the Class" 
        },
        { 
          type: "paragraph", 
          text: "Sometimes it is better to declare the method in the class and define it later (especially in large programs). This is done by specifying the name of the class, followed by the scope resolution :: operator, followed by the name of the function:" 
        },
        {
          type: "code",
          filename: "method_outside.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nclass MyClass {        // The class\n  public:              // Access specifier\n    void myMethod();   // Method/function declaration\n};\n\n// Method/function definition outside the class\nvoid MyClass::myMethod() {\n  cout << "Hello World!\\n";\n}\n\nint main() {\n  MyClass myObj;     // Create an object of MyClass\n  myObj.myMethod();  // Call the method\n  return 0;\n}`,
          result: "Hello World!"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Parameters" 
        },
        { 
          type: "paragraph", 
          text: "You can also pass values to methods just like regular functions:" 
        },
        {
          type: "code",
          filename: "method_parameters.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nclass Car {\n  public:\n    int speed(int maxSpeed);\n};\n\nint Car::speed(int maxSpeed) {\n  return maxSpeed;\n}\n\nint main() {\n  Car myObj; // Create an object of Car\n  cout << myObj.speed(200) << "\\n"; // Call the method with an argument\n  return 0;\n}`,
          result: "200"
        }
      ]
    },
    {
      id: "cpp-class-constructors",
      title: "Constructors & Overloading",
      category: "C++ OOP",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Constructors" 
        },
        { 
          type: "paragraph", 
          text: "A constructor is a special method that is automatically called when an object of a class is created." 
        },
        { 
          type: "paragraph", 
          text: "To create a constructor, use the same name as the class, followed by parentheses ():" 
        },
        {
          type: "code",
          filename: "constructor_basic.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nclass MyClass {     // The class\n  public:           // Access specifier\n    MyClass() {     // Constructor\n      cout << "Hello World!\\n";\n    }\n};\n\nint main() {\n  MyClass myObj;    // Create an object of MyClass (this will call the constructor)\n  return 0;\n}`,
          result: "Hello World!"
        },
        { 
          type: "heading", 
          level: 3, 
          text: "Constructor Rules" 
        },
        {
          type: "list",
          items: [
            "The constructor has the same name as the class.",
            "It has no return type (not even void).",
            "It is usually declared public.",
            "It is automatically called when an object is created."
          ]
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Constructor with Parameters" 
        },
        { 
          type: "paragraph", 
          text: "Constructors can also take parameters (just like regular functions), which can be useful for setting initial values for attributes." 
        },
        {
          type: "code",
          filename: "constructor_params.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Car {        // The class\n  public:          // Access specifier\n    string brand;  // Attribute\n    string model;  // Attribute\n    int year;      // Attribute\n    Car(string x, string y, int z) { // Constructor with parameters\n      brand = x;\n      model = y;\n      year = z;\n    }\n};\n\nint main() {\n  // Create Car objects and call the constructor with different values\n  Car carObj1("BMW", "X5", 1999);\n  Car carObj2("Ford", "Mustang", 1969);\n\n  // Print values\n  cout << carObj1.brand << " " << carObj1.model << " " << carObj1.year << "\\n";\n  cout << carObj2.brand << " " << carObj2.model << " " << carObj2.year << "\\n";\n  return 0;\n}`,
          result: "BMW X5 1999\nFord Mustang 1969"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Constructor Overloading" 
        },
        { 
          type: "paragraph", 
          text: "In C++, you can have more than one constructor in the same class. This is called constructor overloading. Each constructor must have a different number or type of parameters, so the compiler knows which one to use when you create an object." 
        },
        { 
          type: "heading", 
          level: 3, 
          text: "Why Use Constructor Overloading?" 
        },
        {
          type: "list",
          items: [
            "To give flexibility when creating objects",
            "To set default or custom values",
            "To reduce repetitive code"
          ]
        },
        { 
          type: "paragraph", 
          text: "This class has two constructors: one without parameters, and one with parameters:" 
        },
        {
          type: "code",
          filename: "constructor_overloading.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Car {\n  public:\n    string brand;\n    string model;\n\n    Car() {\n      brand = "Unknown";\n      model = "Unknown";\n    }\n\n    Car(string b, string m) {\n      brand = b;\n      model = m;\n    }\n};\n\nint main() {\n  Car car1;\n  Car car2("BMW", "X5");\n  Car car3("Ford", "Mustang");\n\n  cout << "Car1: " << car1.brand << " " << car1.model << "\\n";\n  cout << "Car2: " << car2.brand << " " << car2.model << "\\n";\n  cout << "Car3: " << car3.brand << " " << car3.model << "\\n";\n  return 0;\n}`,
          result: "Car1: Unknown Unknown\nCar2: BMW X5\nCar3: Ford Mustang"
        }
      ]
    },
    {
      id: "cpp-access-specifiers",
      title: "Access Specifiers",
      category: "C++ OOP",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Access Specifiers" 
        },
        { 
          type: "paragraph", 
          text: "Access specifiers control how the members (attributes and methods) of a class can be accessed. They help protect data and organize code so that only the right parts can be seen or changed." 
        },
        { 
          type: "paragraph", 
          text: "In C++, there are three access specifiers:" 
        },
        {
          type: "list",
          items: [
            "public - members are accessible from outside the class",
            "private - members cannot be accessed (or viewed) from outside the class",
            "protected - members cannot be accessed from outside the class, however, they can be accessed in inherited classes."
          ]
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Private Members" 
        },
        { 
          type: "paragraph", 
          text: "Members declared as private cannot be accessed from outside the class:" 
        },
        {
          type: "code",
          filename: "private_specifier.cpp",
          code: `class MyClass {\n  public:    // Public access specifier\n    int x;   // Public attribute\n  private:   // Private access specifier\n    int y;   // Private attribute\n};\n\nint main() {\n  MyClass myObj;\n  myObj.x = 25;  // Allowed (public)\n  // myObj.y = 50;  // Not allowed (private) - triggers compiler error!\n  return 0;\n}`
        },
        { 
          type: "note", 
          text: "Note: By default, all members of a class are private if you don't specify any access specifier." 
        },
        {
          type: "code",
          filename: "default_private.cpp",
          code: `class MyClass {\n  int x;   // Private attribute by default\n  int y;   // Private attribute by default\n};`
        }
      ]
    },
    {
      id: "cpp-encapsulation",
      title: "Encapsulation",
      category: "C++ OOP",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Encapsulation" 
        },
        { 
          type: "paragraph", 
          text: "The meaning of Encapsulation is to make sure that \"sensitive\" data is hidden from users. To achieve this, you must declare class variables/attributes as private (cannot be accessed from outside the class). If you want others to read or modify the value of a private member, you can provide public get and set methods." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Real-Life Example" 
        },
        { 
          type: "paragraph", 
          text: "Think of an employee's salary:" 
        },
        {
          type: "list",
          items: [
            "The salary is private - the employee can't change it directly",
            "Only their manager can update it or share it when appropriate"
          ]
        },
        { 
          type: "paragraph", 
          text: "Encapsulation works the same way. The data is hidden, and only trusted methods can access or modify it." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Access Private Members" 
        },
        { 
          type: "paragraph", 
          text: "To access a private attribute, use public \"get\" and \"set\" methods:" 
        },
        {
          type: "code",
          filename: "encapsulation_example.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nclass Employee {\n  private:\n    // Private attribute\n    int salary;\n\n  public:\n    // Setter\n    void setSalary(int s) {\n      salary = s;\n    }\n    // Getter\n    int getSalary() {\n      return salary;\n    }\n};\n\nint main() {\n  Employee myObj;\n  myObj.setSalary(50000);\n  cout << myObj.getSalary() << "\\n";\n  return 0;\n}`,
          result: "50000"
        },
        { 
          type: "heading", 
          level: 3, 
          text: "Example explained" 
        },
        {
          type: "list",
          items: [
            "salary is private - it cannot be accessed directly",
            "setSalary() sets the value",
            "getSalary() returns the value",
            "We use myObj.setSalary(50000) to assign a value, and myObj.getSalary() to print it."
          ]
        }
      ]
    },
    {
      id: "cpp-friend-functions",
      title: "Friend Functions",
      category: "C++ OOP",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ Friend Functions" 
        },
        { 
          type: "paragraph", 
          text: "Normally, private members of a class can only be accessed using public methods like getters and setters. But in some cases, you can use a special function called a friend function to access them directly." 
        },
        { 
          type: "paragraph", 
          text: "A friend function is not a member of the class, but it is allowed to access the class's private data:" 
        },
        {
          type: "code",
          filename: "friend_function.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nclass Employee {\n  private:\n    int salary;\n\n  public:\n    Employee(int s) {\n      salary = s;\n    }\n\n    // Declare friend function\n    friend void displaySalary(Employee emp);\n};\n\n// Definition of the friend function (not part of the class)\nvoid displaySalary(Employee emp) {\n  cout << "Salary: " << emp.salary << "\\n";\n}\n\nint main() {\n  Employee myEmp(50000);\n  displaySalary(myEmp); // Access private salary attribute directly!\n  return 0;\n}`,
          result: "Salary: 50000"
        }
      ]
    },
    {
      id: "cpp-inheritance",
      title: "Inheritance",
      category: "C++ OOP",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Inheritance" 
        },
        { 
          type: "paragraph", 
          text: "Inheritance allows one class to reuse attributes and methods from another class. It helps you write cleaner, more efficient code by avoiding duplication." 
        },
        { 
          type: "paragraph", 
          text: "We group the \"inheritance concept\" into two categories:" 
        },
        {
          type: "list",
          items: [
            "derived class (child) - the class that inherits from another class",
            "base class (parent) - the class being inherited from"
          ]
        },
        { 
          type: "paragraph", 
          text: "To inherit from a class, use the : symbol. In the example below, the Car class (child) inherits the attributes and methods from the Vehicle class (parent):" 
        },
        {
          type: "code",
          filename: "inheritance_basic.cpp",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\n// Base class\nclass Vehicle {\n  public:\n    string brand = "Ford";\n    void honk() {\n      cout << "Tuut, tuut! \\n" ;\n    }\n};\n\n// Derived class\nclass Car: public Vehicle {\n  public:\n    string model = "Mustang";\n};\n\nint main() {\n  Car myCar;\n  myCar.honk();\n  cout << myCar.brand + " " + myCar.model << "\\n";\n  return 0;\n}`,
          result: "Tuut, tuut! \nFord Mustang"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Multilevel Inheritance" 
        },
        { 
          type: "paragraph", 
          text: "A class can also be derived from one class, which is already derived from another class. In the following example, MyGrandChild is derived from class MyChild (which is derived from MyClass):" 
        },
        {
          type: "code",
          filename: "multilevel_inheritance.cpp",
          code: `#include <iostream>\nusing namespace std;\n\n// Base class (parent)\nclass MyClass {\n  public:\n    void myFunction() {\n      cout << "Some content in parent class.\\n" ;\n    }\n};\n\n// Derived class (child)\nclass MyChild: public MyClass {\n};\n\n// Derived class (grandchild)\nclass MyGrandChild: public MyChild {\n};\n\nint main() {\n  MyGrandChild myObj;\n  myObj.myFunction();\n  return 0;\n}`,
          result: "Some content in parent class."
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Multiple Inheritance" 
        },
        { 
          type: "paragraph", 
          text: "A class can also be derived from more than one base class, using a comma-separated list:" 
        },
        {
          type: "code",
          filename: "multiple_inheritance.cpp",
          code: `#include <iostream>\nusing namespace std;\n\n// Base class\nclass MyClass {\n  public:\n    void myFunction() {\n      cout << "Some content in parent class.\\n" ;\n    }\n};\n\n// Another base class\nclass MyOtherClass {\n  public:\n    void myOtherFunction() {\n      cout << "Some content in another class.\\n" ;\n    }\n};\n\n// Derived class\nclass MyChildClass: public MyClass, public MyOtherClass {\n};\n\nint main() {\n  MyChildClass myObj;\n  myObj.myFunction();\n  myObj.myOtherFunction();\n  return 0;\n}`,
          result: "Some content in parent class.\nSome content in another class."
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Protected Access Specifier" 
        },
        { 
          type: "paragraph", 
          text: "You learned from the Access Specifiers chapter that there are three specifiers. Until now, we have only used public and private. The third specifier, protected, is similar to private, but it can also be accessed inside any inherited/child class:" 
        },
        {
          type: "code",
          filename: "protected_inheritance.cpp",
          code: `#include <iostream>\nusing namespace std;\n\n// Base class\nclass Employee {\n  protected: // Protected access specifier\n    int salary;\n};\n\n// Derived class\nclass Programmer: public Employee {\n  public:\n    int bonus;\n    void setSalary(int s) {\n      salary = s; // Allowed inside inherited class!\n    }\n    int getSalary() {\n      return salary;\n    }\n};\n\nint main() {\n  Programmer myObj;\n  myObj.setSalary(50000);\n  myObj.bonus = 15000;\n  cout << "Salary: " << myObj.getSalary() << "\\n";\n  cout << "Bonus: " << myObj.bonus << "\\n";\n  return 0;\n}`,
          result: "Salary: 50000\nBonus: 15000"
        }
      ]
    },
    {
      id: "cpp-polymorphism",
      title: "Polymorphism",
      category: "C++ OOP",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "Polymorphism" 
        },
        { 
          type: "paragraph", 
          text: "Polymorphism means \"many forms\", and it occurs when we have many classes that are related to each other by inheritance. Polymorphism uses base-class inherited methods to perform different tasks. This allows us to perform a single action in different ways." 
        },
        { 
          type: "paragraph", 
          text: "For example, imagine a base class Animal with a method called animalSound(). Derived classes of Animals could be Pigs, Cats, Dogs, Birds, etc. Every animal can \"make a sound\", but each one sounds different: Pig says wee wee, Dog says bow wow, etc." 
        },
        {
          type: "code",
          filename: "polymorphism_animals.cpp",
          code: `#include <iostream>\nusing namespace std;\n\n// Base class\nclass Animal {\n  public:\n    void animalSound() {\n      cout << "The animal makes a sound \\n";\n    }\n};\n\n// Derived class\nclass Pig : public Animal {\n  public:\n    void animalSound() {\n      cout << "The pig says: wee wee \\n";\n    }\n};\n\n// Derived class\nclass Dog : public Animal {\n  public:\n    void animalSound() {\n      cout << "The dog says: bow wow \\n";\n    }\n};\n\nint main() {\n  Animal myAnimal;\n  Pig myPig;\n  Dog myDog;\n\n  myAnimal.animalSound();\n  myPig.animalSound();\n  myDog.animalSound();\n  return 0;\n}`,
          result: "The animal makes a sound \nThe pig says: wee wee \nThe dog says: bow wow "
        }
      ]
    },
    {
      id: "cpp-virtual-functions",
      title: "Virtual Functions",
      category: "C++ OOP",
      content: [
        { 
          type: "heading", 
          level: 1, 
          text: "C++ Virtual Functions" 
        },
        { 
          type: "paragraph", 
          text: "A virtual function is a member function in the base class that can be overridden in derived classes. Virtual functions are a key part of polymorphism in C++. They let different objects respond differently to the same function call." 
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Why Use Virtual Functions?" 
        },
        { 
          type: "paragraph", 
          text: "Without virtual, C++ decides which function to call based on the pointer type, not the actual object type. With virtual, it checks the actual object type the pointer is pointing to. Or to put it simply:" 
        },
        {
          type: "list",
          items: [
            "Without virtual: the base function runs, even if the pointer references a child class object.",
            "With virtual: the child's version runs, resolving polymorphic behavior at runtime."
          ]
        },
        { 
          type: "heading", 
          level: 2, 
          text: "Without Virtual Function" 
        },
        { 
          type: "paragraph", 
          text: "Observe how without the virtual keyword, Animal::sound() gets called instead of Dog::sound() even though the pointer references a Dog object:" 
        },
        {
          type: "code",
          filename: "without_virtual.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nclass Animal {\n  public:\n    void sound() {\n      cout << "Animal sound\\n";\n    }\n};\n\nclass Dog : public Animal {\n  public:\n    void sound() {\n      cout << "Dog barks\\n";\n    }\n};\n\nint main() {\n  Animal* a;  // Declare a pointer to the base class (Animal)\n  Dog d;      // Create an object of the derived class (Dog)\n  a = &d;     // Point the base class pointer to the Dog object\n  a->sound(); // Call the sound() function using pointer. Calls Animal's version!\n  return 0;\n}`,
          result: "Animal sound"
        },
        { 
          type: "heading", 
          level: 2, 
          text: "With Virtual Function" 
        },
        { 
          type: "paragraph", 
          text: "Now with the virtual keyword in the base class and override specifier in the child class, runtime resolution works properly:" 
        },
        {
          type: "code",
          filename: "with_virtual.cpp",
          code: `#include <iostream>\nusing namespace std;\n\nclass Animal {\n  public:\n    virtual void sound() {\n      cout << "Animal sound\\n";\n    }\n};\n\nclass Dog : public Animal {\n  public:\n    void sound() override {\n      cout << "Dog barks\\n";\n    }\n};\n\nint main() {\n  Animal* a;\n  Dog d;\n  a = &d;\n  a->sound(); // Outputs: Dog barks\n  return 0;\n}`,
          result: "Dog barks"
        }
      ]
    }
  ]
};
