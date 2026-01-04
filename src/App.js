import React, { Component } from "react";

class FirstSplitComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      items: ["Item 1", "Item 2", "Item 3"],
      selectedItems: [],
    };
  }

  handleItemClick = (item) => {
    const { items, selectedItems } = this.state;
    const updatedItems = items.filter((i) => i !== item);
    const updatedSelectedItems = [...selectedItems, item];
    this.setState({
      items: updatedItems,
      selectedItems: updatedSelectedItems,
    });
  };

  render() {
    const { items, selectedItems } = this.state;
    return (
      <div>
        <h2>ECRAN 1</h2>
        <ul>
          {items.map((item) => (
            <li key={item} onClick={() => this.handleItemClick(item)}>
              {item}
            </li>
          ))}
        </ul>
        <h3>ECRAN 2</h3>
        <ul>
          {selectedItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    );
  }
}

export default FirstSplitComponent;