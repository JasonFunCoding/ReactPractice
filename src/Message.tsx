function Message(){
    const name = "jason";

if (name) {
  return <div>Hello, {name}!</div>; 
}
else {
  return <div>Hello, World!</div>;
}
}
export default Message;


// This component checks if the name variable is empty.
// If it is, it displays "Hello, {name}!".