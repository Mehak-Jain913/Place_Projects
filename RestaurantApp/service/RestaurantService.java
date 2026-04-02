package service;

import model.Restaurant;

public class RestaurantService {

    public Restaurant[] restaurants;

    public RestaurantService() {
        restaurants = new Restaurant[2];
        restaurants[0] = new Restaurant("Food Plaza", "Delhi");
        restaurants[1] = new Restaurant("Spice Hub", "Mumbai");
    }

    public void showRestaurants() {
        System.out.println("\nAvailable Restaurants:");
        for (int i = 0; i < restaurants.length; i++) {
            System.out.println((i + 1) + ". " + restaurants[i].name);
        }
    }
}
