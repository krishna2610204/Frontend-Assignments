## 1. What are React hooks? How do useState() and useEffect() hooks work in functional components?

React Hooks are special functions in React that let you use state and lifecycle features inside functional components.

Before hooks → state & lifecycle only in class components.
After hooks → functional components can do everything

Common hooks:

useState() → manage data/state
useEffect() → handle side effects
useContext(), useRef(), etc.

# 1️. useState() Hook
Purpose:

Used to store and update data (state) in a functional component.

# Syntax:
const [state, setState] = useState(initialValue);
How it works:
state → current value
setState → function to update value
When state updates → component re-renders automatically

# Example:
import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0); // initial value = 0

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}


# 2️. useEffect() Hook

Purpose:

Used to handle side effects in components.

What is a Side Effect?

Anything that happens outside rendering UI:

API calls
Fetching data
Timers
DOM manipulation
Event listeners
Syntax:
useEffect(() => {
   // side effect code
}, [dependencies]);
## 3 Ways useEffect Works

# 1️. Run on Every Render
useEffect(() => {
  console.log("Component rendered");
});

Runs after every render.

# 2️. Run Only Once (Like componentDidMount)
useEffect(() => {
  console.log("Component mounted");
}, []);

Empty dependency array → runs only once when component loads.

Example API call:

useEffect(() => {
  fetch("https://api.example.com/users")
    .then(res => res.json())
    .then(data => console.log(data));
}, []);
# 3️. Run When Specific State Changes
useEffect(() => {
  console.log("Count changed:", count);
}, [count]);

Runs only when count changes.

Cleanup Function

Used to stop timers, remove listeners etc.

useEffect(() => {
  const timer = setInterval(() => {
    console.log("Running...");
  }, 1000);

  return () => {
    clearInterval(timer); // cleanup
  };
}, []);



## Question 2: What problems did hooks solve in React development? Why are hooks considered an important addition to React?

Hooks were introduced in React 16.8 to fix major issues developers faced with class components.

# 1️. Complex Class Components

Before Hooks, state and lifecycle features were only available in class components.

Problems:

Confusing this keyword
Too much boilerplate code
Lifecycle methods spread logic across many places

Example of scattered logic:

componentDidMount()
componentDidUpdate()
componentWillUnmount()

Hooks allow the same work in simple functional components.

# 2️. Difficult Logic Reusability

Earlier, sharing logic required:

Higher Order Components (HOC)
Render Props

These patterns made code:

Hard to read
Hard to debug
Deeply nested

Hooks introduced Custom Hooks, which make logic reuse easy.

# 3️. Large Components Were Hard to Maintain

In class components, related logic was split across lifecycle methods.
Hooks let you keep related code together using useEffect().

Result:

Cleaner code
Better readability
Easier maintenance

# 4️. Functional Components Were Limited

Before Hooks, functional components:

Could not use state
Could not use lifecycle methods

Hooks gave them full power, making class components mostly unnecessary.




## Question 3: What is useReducer ? How we use in react app?

React provides the useReducer() hook to manage complex state logic in functional components.

It is an alternative to useState() when:

i.  State is complex
ii. Multiple state updates are needed
iii.State depends on previous state
iv. Logic becomes hard to manage

useState is good for simple state (like counters, inputs).
But when state has multiple actions and logic, useReducer is better.

# Example situations:

Shopping cart,Login form with validation,Todo app,Complex forms

# Syntax
    const [state, dispatch] = useReducer(reducer, initialState);

# How useReducer Works

1️. User triggers an action
2️. dispatch() sends the action
3️. reducer() decides how state changes
4️. React updates UI



## Question 4: What is the purpose of useCallback & useMemo Hooks?

# useCallback Hook

In React, these hooks are used for performance optimization.
They help prevent unnecessary re-renders and expensive calculations.

# Purpose

useCallback is used to memoize functions (save a function and reuse it instead of recreating it).

# Syntax
    const memoizedFunction = useCallback(() => {
    // function code
    }, [dependencies]);

# Why We Need It

If a function is passed to a child component as a prop, the child re-renders whenever the function reference changes.

# useMemo Hook

# Purpose

useMemo is used to memoize calculated values.

It prevents expensive calculations from running on every render.

# Syntax
    const memoizedValue = useMemo(() => {
    return expensiveCalculation();
    }, [dependencies]);

# When Should You Use Them?

Use useCallback when:

Passing functions to child components
Preventing unnecessary re-renders

Use useMemo when:

Heavy calculations
Filtering/sorting large data
Performance optimization




## Question 5: What’s the Difference between the useCallback & useMemo Hooks?

# Purpose
    useCallback memoizes a function.

    useMemo memoizes a computed value.
# What they return
    
    useCallback returns a stable function reference.
    
    useMemo returns a cached result/value.
# Main use
    useCallback is used to prevent re-creation of functions on every render.

    useMemo is used to prevent expensive recalculations on every render.
# When they run again
    
    Both run again only when dependencies change.

# Main benefit
    
    useCallback helps prevent unnecessary re-rendering of child components.

    useMemo helps improve performance during heavy calculations.

# Common use cases
    useCallback: Passing event handlers or functions to child components.

    useMemo: Sorting, filtering, and complex data processing.

# Output type
    useCallback → Function
    
    useMemo → Any value (number, object, array, etc.)

# Focus
    useCallback focuses on function reference stability.

    useMemo focuses on caching computation results.



## Question 6 : What is useRef ? How to work in react app?

useRef is a hook in React used to store a mutable value that does not cause re-render when it changes.

It is mainly used for:

Accessing DOM elements
Storing values between renders
Managing timers or previous values

# Syntax

    const refName = useRef(initialValue);

# Why useRef is special?

Value persists between renders
Updating it does NOT re-render the component
Works like a storage box inside the component

# 1️. Using useRef to Access DOM Elements

This is the most common use.

# Example: Focus input automatically
import { useRef, useEffect } from "react";

function InputFocus() {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus(); // access DOM element
  }, []);

  return <input ref={inputRef} placeholder="Type here..." />;
}

# 2️. Storing Values Without Re-rendering

# Example: Count renders

import { useRef, useEffect, useState } from "react";

function RenderCounter() {
  const [count, setCount] = useState(0);
  const renderCount = useRef(0);

  useEffect(() => {
    renderCount.current += 1;
  });

  return (
    <div>
      <p>Count: {count}</p>
      <p>Renders: {renderCount.current}</p>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}

# 3️.Storing Previous Value
function PreviousValue() {
  const [value, setValue] = useState("");
  const prevValue = useRef("");

  useEffect(() => {
    prevValue.current = value;
  }, [value]);

  return (
    <div>
      <input onChange={e => setValue(e.target.value)} />
      <p>Current: {value}</p>
      <p>Previous: {prevValue.current}</p>
    </div>
     );