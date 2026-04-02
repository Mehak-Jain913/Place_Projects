package datastructure;

import java.util.LinkedList;
import java.util.Queue;
import model.Order;

public class OrderQueue {

    public Queue<Order> orders = new LinkedList<>();

    public void addOrder(Order order) {
        orders.add(order);
    }
}
