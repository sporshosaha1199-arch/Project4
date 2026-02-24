### 2. How do you create and insert a new element into the DOM?
Steps:
Create element
add content
insert into DOM
### 3. What is Event Bubbling? And how does it work?
Event Bubbling means:
when an event happens on a child element, it first runs on that element,
than it move upward to its parent,
then to grandparent,
until it reaches document.
### 4. What is Event Delegation in JavaScript? Why is it useful?
Event Delegation means instea of adding event listeners to many child elements,
Add one listener to their parent and use bubbling.
Why useful?
Better performance
works for dynamically added element.
### 5. What is the difference between preventDefault() and stopPropagation() methods?
preventDefault()-----Stops default browser behavior
 stopPropagation()-------Stops event bubbling
 ### 1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?
 method----------------------------------Selects--------------------------------Returns----------------------------------Important Notes
  getElementById("id")--------------Element by **ID**--------------------Single element------------------------Fastest, ID must be unique
   getElementsByClassName("class")---------Element by **Class**-----------HTMLCollection--------------Live collection (auto updates)
   querySelector("selector") ------------First matching CSS selector-----------------Single element-----------Uses CSS selectors
    querySelectorAll("selector")--------All matching css selector------------NodeList--------------Not live (static list)
    






