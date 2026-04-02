package app;

import model.*;
import service.*;
import datastructure.OrderQueue;

public class MainApp {

    public static void main(String[] args) {

        System.out.println("===== Welcome to Food Delivery App =====");

        Customer customer = new Customer("Mehak");
        customer.addAddress("Delhi");
        customer.addAddress("Noida");

        RestaurantService restaurantService = new RestaurantService();
        restaurantService.showRestaurants();

        Restaurant restaurant = restaurantService.restaurants[0];

        Dish d1 = new Dish(1, "Pizza", 250);
        Dish d2 = new Dish(2, "Burger", 150);
        Dish d3 = new Dish(3, "Pasta", 200);

        restaurant.addDish(d1);
        restaurant.addDish(d2);
        restaurant.addDish(d3);

        System.out.println("\nMenu:");
        for (Dish d : restaurant.menu) {
            System.out.println(d.id + ". " + d.name + " ₹" + d.price);
        }

        CartService cart = new CartService();
        cart.addToCart(d1);
        cart.addToCart(d2);
        cart.addToCart(d2);

        double total = cart.calculateTotal();
        System.out.println("\nTotal Bill: ₹" + total);

        OrderQueue queue = new OrderQueue();
        OrderService orderService = new OrderService(queue);

        Order order = orderService.placeOrder(cart.cart);
        orderService.showOrder(order);

        PaymentService payment = new PaymentService();
        payment.pay(total);

        System.out.println("\n===== Order Completed Successfully =====");
    }
}
