import React, { Component } from "react";
import TodoItems from "./components/TodoItems/TodoItems";
import AddItem from "./components/AddItem/AddItem";

class App extends Component {
  state = {
    items: [
      // { id: 1, name: "Omar", age: 20 },
      // { id: 2, name: "Ibrahim", age: 70 },
      // { id: 3, name: "Elsayed", age: 55 },
      // { id: 4, name: "Kholief", age: 000 },
    ],
  };

  deleteItem = (id) => {
    let items = this.state.items.filter((item) => {
      return item.id !== id;
    });
    this.setState({ items: items });
  };

  addItem = (item) => {
    item.id = Math.random();
    let items = this.state.items;
    items.push(item);
    this.setState({ items: items });
  };

  render() {
    return (
      <div className="App container">
        <h1 className="text-center">Todo App</h1>
        <TodoItems items={this.state.items} deleteItem={this.deleteItem} />
        <AddItem addItem={this.addItem} />
      </div>
    );
  }
}

export default App;
