package model;

import java.util.ArrayList;

public class Restaurant {

    public String name;
    public String location;
    public ArrayList<Dish> menu;

    public Restaurant(String name, String location) {
        this.name = name;
        this.location = location;
        this.menu = new ArrayList<>();
    }

    public void addDish(Dish dish) {
        menu.add(dish);
    }
}
