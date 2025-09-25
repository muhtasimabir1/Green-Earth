## WELCOME TO ( সহজ সরল সিম্পল ) ASSIGNMENT-006

### 📅 Deadline For 60 marks: 9th September, 2025 (11:59 pm ⏱️)

### 📅 Deadline For 50 marks : 13th September , 2025 (6:00 pm⏱️)

### 📅 Deadline For 30 marks: Any time after 13the September , 2025 (6:01 pm⏱️).

---
# Green Earth


## Private Repository: https://classroom.github.com/a/nVZrg5R9 

## Alternative Private Repository: https://classroom.github.com/a/KCGI14ST 

## Alternative Private Repository: https://classroom.github.com/a/JMuIYqgK 


---
🌴 API Endpoints
---
1. Get 🌴All Plants
```bash
https://openapi.programming-hero.com/api/plants
```

2. Get 🌴All categories <br/>
```bash
https://openapi.programming-hero.com/api/categories
```


3. Get 🌴plants by categories <br/>
```bash
https://openapi.programming-hero.com/api/category/${id}
```

```bash
https://openapi.programming-hero.com/api/category/1
```

4. Get 🌴Plants Detail <br/>

```bash
https://openapi.programming-hero.com/api/plant/${id}
```

```bash
https://openapi.programming-hero.com/api/plant/1
```
---




## ✅ Main Requirements 

#### 1) Navbar

- Website **logo/name** on the **left**  
- **Menu items** in the **center** 
- **Plant a Tree button** on the **right** 

#### 2) Banner 
- A **background image**  
- A **title** and **subtitle**  
- A **centered button**  

#### 3) About Campaign
- **Section heading**  
- **Image on the left**, **text on the right**  

#### 4) Our Impact Section 
- Show **3 cards** with campaign **statistics**  

#### 5) Plant a Tree Today Section & Footer
- **Form**: Name, Email, Number of Trees  
- **Footer** with copyright info 

#### 6) Responsiveness 
- Website must be **mobile responsive**  

---
#### 7) Question's Answers:-

### 1) Difference between `var`, `let`, and `const`
- **`var`** → Function-scoped, hoisted with `undefined`, can be re-declared and reassigned.  
- **`let`** → Block-scoped, hoisted but in Temporal Dead Zone, cannot be re-declared in same scope, can be reassigned.  
- **`const`** → Block-scoped, hoisted but in Temporal Dead Zone, cannot be re-declared or reassigned.  

---

### 2) Difference between `map()`, `forEach()`, and `filter()`
- **`map()`** → Transforms each element, returns a new array of the same length.  
- **`forEach()`** → Iterates for side effects (e.g., logging), returns `undefined`.  
- **`filter()`** → Selects elements based on condition, returns a new array (subset).  

**Example:**
```js
const nums = [1, 2, 3, 4];

const doubled = nums.map(n => n * 2);     // [2, 4, 6, 8]
nums.forEach(n => console.log(n));        // logs 1,2,3,4
const evens = nums.filter(n => n % 2===0);// [2, 4]
```

---

### 3) Arrow Functions in ES6
- Shorter syntax for functions.  
- Lexically bind `this` (no own `this`).  
- Cannot be used as constructors.  

**Example:**
```js
const add = (a, b) => a + b;
```

---

### 4) Destructuring Assignment in ES6
- Extracts values from arrays/objects into variables.  

**Array:**
```js
const arr = [10, 20, 30];
const [a, b] = arr; // a=10, b=20
```

**Object:**
```js
const user = { name: "Maliha", age: 25 };
const { name, age } = user; // name="Maliha", age=25
```

---

### 5) Template Literals in ES6
- Use backticks (`` ` ``).  
- Allow interpolation with `${}`.  
- Support multi-line strings.  

**Example:**
```js
const name = "Muhtasim";
const age = 22;

const str = `My name is ${name} and I am ${age} years old.`;
```

**Difference from concatenation:** Cleaner syntax, supports expressions, and handles multi-line strings naturally.

---

## ⚙️ Functionalities 

1) Category Loading 
Load Tree Categories dynamically on the left side.

2) Category Click → Tree Data 
On clicking a category: load trees of that category.

Display in a 3-column card layout.

3) Card Contents 
 Each card includes:

        - Image

        -  Name

        - Short description

        - Category

        - Price

        - Add to Cart button

4) Modal on Card Click 
Clicking a tree name on a card opens a modal with full tree details.


##  🧪 Challenges 


    1) Add to Cart 
    Clicking Add to Cart: - Adds the tree to Cart List
                          - Shows tree name 

    2) Total Calculation 
    Calculate total price of trees in cart.

    3) Remove from Cart 
    Clicking ❌ removes tree and deducts price from total.

    4) Loading Spinner
    Show spinner while data is loading.

    5) Active Button State 
    Highlight active category button when selected.



🧰 Technology Stack:
        
        HTML

        CSS (Vanilla / Tailwind / DaisyUI)

        JavaScript (Vanilla only, no frameworks)

📌 Rules
✅ At least 5 meaningful commits

❌ No dummy text or Lorem Ipsum — must use relevant content





## 🔗 Submission
- **Live Link :** YOUR_DEPLOYED_URL_HERE  
- **GitHub Private Repository:** YOUR_REPO_URL_HERE  

---