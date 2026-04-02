package service;

import model.Dish;
import java.util.HashMap;

public class CartService {

    public HashMap<Dish, Integer> cart;

    public CartService() {
        cart = new HashMap<>();
    }

    public void addToCart(Dish dish) {
        cart.put(dish, cart.getOrDefault(dish, 0) + 1);
    }

    public double calculateTotal() {
        double total = 0;
        for (Dish dish : cart.keySet()) {
            total += dish.price * cart.get(dish);
        }
        return total;
    }
}
