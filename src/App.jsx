  import { useState } from 'react'
  import reactLogo from './assets/react.svg'
  import viteLogo from '/vite.svg'
  import './App.css'


    const stories=[
    {

    objectID:1,
    title:"React 19  What is New?",
    url:"https://react.dev",
    author:"pearson",
    points:31,
    num_comments:23
     
    },

    {
 
    objectID:2,
    title:"Understanding JavaScript Closures",
    url:"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures",
    author:"Fisher",
    points:42,
    num_comments:33
     
    },
    
    {
 
    objectID:3,
    title:"Understanding JavaScript Closures",
    url:"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures",
    author:"Louay",
    points:123,
    num_comments:23
     
    }


    ];





  function App() {
 
  
  
  return(
     <>
     {stories.map((story)=>(
      
    <div key={story.objectID}>
        <a href={story.url}>Title:{story.title}</a>
        <h3>Author: {story.author}</h3>
        <p>Points: {story.points}</p>
        <span>Comments: {story.num_comments}</span>




    </div>               
       


     ))}
     
     
     
     
     
     
     
     
     
     
     
     
     
     </>






  )
  

    
  
  
}

export default App



/*


Content type:

Tech / startup / programming articles

Blog posts

Research papers

Product launches

Ask/Show discussions

Typical fields:

Title (clickable)

Source link

Author

Points

Number of comments

Time since posting


title
url
author
objectID
points
num_comments


Which property should be the React key?

 objectID

Because it is:

unique

stable

tied to the data itself

Why is this realistic for an API?

Because real APIs:

return structured JSON objects

include unique IDs

include metadata (points, comments, author)


Why define it outside?

Because:

It does not change

It should not reset on every render

It simulates external data


What does map return?

An array of JSX elements

That’s why React can render it.


Why not forEach?

Because:

method	returns	usable in JSX
map	array	 YES
forEach	undefined	 NO

React needs the returned array.


What if url is missing?

Your link becomes broken.

So in real apps you:

conditionally render the <a>
or

provide a fallback


Open in new tab?

For external content → Yes:


Why not use index?

Because when the list changes:

[ A, B, C ]


insert new at top:

[ X, A, B, C ]


Indexes shift → React thinks:

A changed into X
B changed into A
C changed into B

➡ unnecessary re-renders
➡ UI bugs
➡ state mismatch


What problem do keys solve?

They let React:

track element identity across renders

This enables efficient reconciliation



hy is map essential?

Because it:

transforms data → JSX

returns an array React can render

enables declarative UI

Why is objectID the correct key?

Because it is:

unique

stable

data-driven

Not positional.

What changes with real API?

You will add:

useState

useEffect

async fetch

loading & error handling

But your rendering logic stays the same.


*/






