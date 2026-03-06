const h1 = React.createElement(
  "h1",
  { id: "heading" },
  "hello world this is my first react h1 heading",
);
let root = ReactDOM.createRoot(document.getElementById("root"));
console.log(root);
root.render(h1);
