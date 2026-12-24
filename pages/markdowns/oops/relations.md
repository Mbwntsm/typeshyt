
# Our OOPs Learning Roadmap

1. **Classes and Objects**
   - Create classes, constructors, fields and methods.
   - Start here.
2. **Relationships in OOPs**
   - Association, dependency, aggregation and composition.
3. **Inheritance**
   - Is-a relationship, extends, super and overriding.
4. **Encapsulation**
   - Private fields, getters, setters and data protection.
5. **Polymorphism**
   - Overloading, overriding and dynamic method dispatch.
6. **Abstraction**
   - Abstract classes and interfaces.
7. **Collections and Exception Handling**
   - ArrayList, HashMap and handling invalid operations.
8. **Banking CLI Project**
   - Combine everything into one working application.

---

# Lesson 1: Classes and Objects

Before understanding relationships, we need to know how to create objects.

Imagine a bank.

It has:

- Customers
- Bank accounts
- Employees
- Transactions

In Java, we represent these real-world entities using classes.

## 1\. Create Your First Class

A class is a blueprint for creating objects.

For example, let's create a `BankAccount` class.

java

```java
class BankAccount {

    String accountHolder;
    double balance;

    void deposit(double amount) {
        balance = balance + amount;
    }

    void displayBalance() {
        System.out.println(balance);
    }
}
```

What have we created?

- `accountHolder` → Data (field).
- `balance` → Data (field).
- `deposit()` → Behaviour (method).
- `displayBalance()` → Behaviour (method).

## 2\. Create an Object

A class alone doesn't represent an individual bank account. We create objects from it.

java

```java
public class Main {
    public static void main(String[] args) {

        BankAccount account1 = new BankAccount();

        account1.accountHolder = "Rahul";
        account1.balance = 1000;

        account1.deposit(500);

        account1.displayBalance();
    }
}
```

**Output:**

text

```text
1500.0
```

Notice something important:

`account1` is an object of the `BankAccount` class.

We can create multiple independent objects from the same class.

java

```java
BankAccount account1 = new BankAccount();
BankAccount account2 = new BankAccount();

account1.accountHolder = "Rahul";
account2.accountHolder = "Aman";

account1.balance = 1000;
account2.balance = 5000;
```

Both accounts have their own data.

---

# Lesson 2: How Do Two Classes Have a Relationship?

Now comes the interesting part.

Suppose we have two classes:

- `Customer`
- `BankAccount`

In real life, a customer owns a bank account.

How do we represent this relationship in Java?

By creating an object reference of one class inside another class.

## 1\. Association — One Class Is Connected to Another

Let's create two classes.

java

```java
class Customer {
    String name;

    Customer(String name) {
        this.name = name;
    }
}

class BankAccount {
    int accountNumber;
    double balance;

    Customer customer;

    BankAccount(int accountNumber, double balance,
                Customer customer) {
        this.accountNumber = accountNumber;
        this.balance = balance;
        this.customer = customer;
    }

    void displayDetails() {
        System.out.println("Account: " + accountNumber);
        System.out.println("Balance: " + balance);
        System.out.println("Customer: " + customer.name);
    }
}

public class Main {
    public static void main(String[] args) {

        Customer c1 = new Customer("Rahul");

        BankAccount a1 =
            new BankAccount(101, 5000, c1);

        a1.displayDetails();
    }
}
```

**Output:**

text

```text
Account: 101
Balance: 5000.0
Customer: Rahul
```

### Understand What's Happening

Look at this line:

java

```java
Customer customer;
```

This is the most important line.

We are saying:

"Our BankAccount object will maintain a reference to a Customer object."

Then:

java

```java
Customer c1 = new Customer("Rahul");
```

We create a Customer object.

And:

java

```java
BankAccount a1 = new BankAccount(101, 5000, c1);
```

We pass that Customer object into the BankAccount object.

**Reference:** [An Introduction to Data Models and UML Class Diagrams](<https://architectingusability.com/2012/06/22/data-models-and-uml-class-diagrams-for-user-interface-designers/>)

This is Association.

Two independent classes are connected through their objects.

Notice that the `Customer` object can exist without a `BankAccount`, and a `BankAccount` can be designed to exist without a `Customer`.

## 2\. Aggregation — Weak Has-a Relationship

Now imagine a bank.

A bank has multiple customers.

But if the bank closes, do the customers stop existing?

Obviously not\!

That's the idea behind aggregation.

Let's write it.

java

```java
import java.util.ArrayList;
import java.util.List;

class Customer {
    String name;

    Customer(String name) {
        this.name = name;
    }
}

class Bank {
    String bankName;

    List<Customer> customers;

    Bank(String bankName) {
        this.bankName = bankName;
        customers = new ArrayList<>();
    }

    void addCustomer(Customer customer) {
        customers.add(customer);
    }

    void displayCustomers() {
        for (Customer c : customers) {
            System.out.println(c.name);
        }
    }
}

public class Main {
    public static void main(String[] args) {

        Customer c1 = new Customer("Rahul");
        Customer c2 = new Customer("Aman");

        Bank bank = new Bank("SBI");

        bank.addCustomer(c1);
        bank.addCustomer(c2);

        bank.displayCustomers();
    }
}
```

**Output:**

text

```text
Rahul
Aman
```

Here:

- Bank has Customers.
- Bank maintains references to Customer objects.
- Customers are created independently of the Bank.

**Reference:** [More About Class Diagrams — Relationships](<https://bth-csharp.github.io/website/laromaterial/kmom03/relationerklassdiagram/>)

The hollow diamond represents aggregation in UML.

**Important:** In Java, aggregation isn't a special keyword. We express it through object references and the intended ownership/lifecycle design.

## 3\. Composition — Strong Has-a Relationship

Now imagine a bank account and its account details.

Suppose an `Account` object owns an `AccountProfile` object, and the profile is conceptually created as part of that account.

Let's implement it.

java

```java
class AccountProfile {
    String accountType;

    AccountProfile(String accountType) {
        this.accountType = accountType;
    }
}

class BankAccount {
    int accountNumber;
    AccountProfile profile;

    BankAccount(int accountNumber, String accountType) {
        this.accountNumber = accountNumber;

        // Creating the dependent object internally
        this.profile = new AccountProfile(accountType);
    }

    void display() {
        System.out.println(accountNumber);
        System.out.println(profile.accountType);
    }
}

public class Main {
    public static void main(String[] args) {

        BankAccount account =
            new BankAccount(101, "Savings");

        account.display();
    }
}
```

Here, `BankAccount` creates and owns its `AccountProfile`.

**Reference:** [Object-Oriented Design and UML Diagrams](<https://porolog.tistory.com/23>)

The filled diamond represents composition.

Remember: Java doesn't automatically destroy the child object when the parent object is destroyed. Composition is a design relationship expressing strong ownership and dependent lifecycle.

## 4\. Understand All Three Together
```
| Concept | Example | Meaning |
| --- | --- | --- |
| Association | Customer — Account | Objects are connected |
| Aggregation | Bank — Customer | Weak ownership |
| Composition | Account — Profile | Strong ownership |
```
And one more:

## 5\. Inheritance — Is-a Relationship

Imagine:

- SavingsAccount is a BankAccount.
- CurrentAccount is a BankAccount.

Instead of writing all the common properties again, we use inheritance.

java

```java
class BankAccount {
    double balance;

    void deposit(double amount) {
        balance += amount;
    }
}

class SavingsAccount extends BankAccount {

    double interestRate = 4.0;

}

class CurrentAccount extends BankAccount {

    double overdraftLimit = 10000;
}
```

Here:

java

```java
class SavingsAccount extends BankAccount
```

Means SavingsAccount inherits from BankAccount.

SavingsAccount is a BankAccount.

This is inheritance.

---


```text
========= MY BANK =========

1. Create Customer
2. Create Bank Account
3. Deposit Money
4. Withdraw Money
5. Transfer Money
6. Check Balance
7. Transaction History
8. Exit

Enter your choice:
```

We'll design the classes properly rather than putting everything inside `Main`.

**Next Lesson:** We'll build the actual class structure of our banking system and understand how `Customer`, `BankAccount`, and `Transaction` classes interact with each other. We'll use the relationships you've just learned.

Take your time with the code. The goal is to understand why an object reference is created inside another class, not just memorise the definitions.


Excellent\! This is exactly the distinction we need to understand before building our Banking CLI.

Let's go deeper into your three examples, especially what actually changes in Java code.

The biggest thing to understand is:

Association, Aggregation and Composition are not Java keywords. They are ways of designing relationships between objects.

## 1. Association — Just a connection

java

```java
class Teacher {
    String name;
}

class Student {
    String name;
    Teacher teacher;
}
```

Here:

java

```java
Teacher teacher;
```

Student has a reference to Teacher.

Let's create objects:

java

```java
Teacher t1 = new Teacher();
t1.name = "Rahul";

Student s1 = new Student();
s1.name = "Aman";
s1.teacher = t1;
```

What's happening?

Teacher object

name = Rahul

Student.teacher references Teacher

Student object

name = Aman

Both objects are independent.

Important: Association doesn't require both classes to store references to each other. A one-way reference is enough.

## 2. Aggregation — A collection of independent objects

java

```java
import java.util.List;

class Professor {
    String name;
}

class Department {
    List<Professor> professors;

    Department(List<Professor> professors) {
        this.professors = professors;
    }
}
```

Now let's create the objects:

java

```java
Professor p1 = new Professor();
p1.name = "John";

Professor p2 = new Professor();
p2.name = "David";

List<Professor> professors = List.of(p1, p2);

Department d1 = new Department(professors);
```

Notice something important:

We created Professors outside the Department.

Then we passed their references into the Department.

This represents weak ownership.

If the Department object becomes unreachable, the Professor objects can still be referenced elsewhere.

## 3. Composition — The owner creates its components

java

```java
class Room {
    String roomName;

    Room(String roomName) {
        this.roomName = roomName;
    }
}

class House {

    private Room bedroom;
    private Room kitchen;

    House() {
        bedroom = new Room("Bedroom");
        kitchen = new Room("Kitchen");
    }
}
```

Now:

java

```java
House h1 = new House();
```

The House creates its own Room objects.

We aren't passing existing Room objects from outside.

That's how we express strong ownership in this example.

## 4. The real difference in code

This is the part I want you to remember:
```
| Feature | Association | Aggregation | Composition |
| --- | --- | --- | --- |
| Reference to another object | Yes | Yes | Yes |
| Object created independently | Usually | Yes | Usually no |
| Ownership | None implied | Weak | Strong |
| Independent lifecycle | Yes | Yes | Conceptually dependent |
| Java keyword | None | None | None |
```
## 5. Let's connect this to our Banking CLI

Imagine our banking system has these classes:

Bank

Has customers → Aggregation

Customer

Has bank accounts → Association or aggregation, depending on ownership design

BankAccount

Has transaction records → Composition (if account owns their lifecycle)

Transaction

These are design choices, not fixed rules. For example, a real banking system may preserve transactions independently for auditing even after an account closes.

## 6. Your turn: One important question

Consider this code:

java

```java
class Engine {
    void start() {
        System.out.println("Engine started");
    }
}

class Car {
    Engine engine;

    Car(Engine engine) {
        this.engine = engine;
    }
}
```

And:

java

```java
Engine e1 = new Engine();
Car c1 = new Car(e1);
```


**Association is about interaction. Aggregation and Composition are about ownership.**

Let's compare your three Python examples.

## 1. Association — Objects interact

```python
class Student:
    def __init__(self, name):
        self.name = name


class Teacher:
    def __init__(self, name):
        self.name = name

    def teach(self, student):
        print(self.name, "teaches", student.name)


s1 = Student("Rahul")
t1 = Teacher("Amit")

t1.teach(s1)
````

Here, notice:

- Teacher doesn't store Student as its own attribute.
- Student doesn't store Teacher either.
- They interact through a method.

This is association.

Think: I know you, and we interact, but I don't own you.

## 2. Aggregation — Objects are grouped

python

```python
class Customer:
    def __init__(self, name):
        self.name = name


class Bank:
    def __init__(self, customer):
        self.customer = customer


c1 = Customer("Rahul")
b1 = Bank(c1)
```

Here:

- Customer is created independently.
- Bank receives an existing Customer object.
- Both have independent lifecycles.

Think: You are part of my group, but you can exist without my group.

## 3. Composition — Objects are owned

python

```python
class Account:
    def __init__(self, balance):
        self.balance = balance


class Customer:
    def __init__(self, name, balance):
        self.name = name
        self.account = Account(balance)


c1 = Customer("Rahul", 5000)
```

Here:

- Customer creates Account.
- Customer owns the Account in this design.
- Account's lifecycle is conceptually dependent on Customer.

Think: You are a component of me.

## The most important comparison

### ASSOCIATION — Interaction

Teacher ↔ Student

Objects communicate with each other.

### AGGREGATION — Weak ownership

Bank ◇ Customer

Objects are grouped, but can survive independently.

### COMPOSITION — Strong ownership

Customer ◆ Account

One object owns another object's lifecycle.

One technical correction: In Java and Python, garbage collection doesn't automatically destroy an object just because its parent disappears. Lifecycle dependency is a design concept, not an automatic language rule.

