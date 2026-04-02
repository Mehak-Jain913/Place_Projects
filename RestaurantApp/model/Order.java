package model;

import java.util.LinkedList;
import java.util.Stack;

public class Order {

    public LinkedList<Dish> items;
    public Stack<String> orderStatus;

    public Order() {
        items = new LinkedList<>();
        orderStatus = new Stack<>();
        orderStatus.push("Order Created");
    }

    public void addItem(Dish dish) {
        items.add(dish);
    }
}
