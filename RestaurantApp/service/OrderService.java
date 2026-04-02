package service;

import model.Dish;
import model.Order;
import datastructure.OrderQueue;

import java.util.HashMap;

public class OrderService {

    private OrderQueue orderQueue;

    public OrderService(OrderQueue orderQueue) {
        this.orderQueue = orderQueue;
    }

    public Order placeOrder(HashMap<Dish, Integer> cart) {

        Order order = new Order();

        for (Dish dish : cart.keySet()) {
            int quantity = cart.get(dish);

            for (int i = 0; i < quantity; i++) {
                order.addItem(dish);
            }
        }

        order.orderStatus.push("Order Placed");
        orderQueue.addOrder(order);

        return order;
    }

    public void showOrder(Order order) {
        System.out.println("\nOrder Details:");
        for (Dish dish : order.items) {
            System.out.println("- " + dish.name + " ₹" + dish.price);
        }
        System.out.println("Current Status: " + order.orderStatus.peek());
    }
}
