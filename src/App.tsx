import { useState } from "react";
import reactLogo from "./assets/react.svg";
import "./App.css";
import Message from "./Message";
import ListGroup from "./components/ListGroup";
import MyComponent from "./components/MyComponent";
import ReRenderExample from "./components/ReRenderMessage";
import ParentWithProps from "./components/ParentWithPros";
import TodoApp from "./components/TODOList";
import ProductList from "./components/ProductList";
import CounterEffect from "./components/MyComponent";
import CounterEffect2 from "./components/CounterEffect";
import AppSyncFunction from "./components/AppSyncFunction";
import AppAysncFunction from "./components/AppAysncFunction";
import ReactWithBackend from "./components/ReactWithBackend";
import ReactWithBackendUpdate from "./components/ReactWithBackendUpdate";
import CountEffectComponent from "./components/CountEffectComponent";

function App() {
  return (
    <div>
      <CountEffectComponent />
      {/* <AppSyncFunction />
      <ReactWithBackendUpdate /> */}
    </div>
  );
}

export default App;
