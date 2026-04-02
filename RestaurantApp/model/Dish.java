package model;

public class Dish {

    public int id;
    public String name;
    public double price;

    public Dish(int id, String name, double price) {
        this.id = id;
        this.name = name;
        this.price = price;
    }

    // Required for HashMap key
    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;
        if (!(obj instanceof Dish)) return false;
        Dish dish = (Dish) obj;
        return this.id == dish.id;
    }

    @Override
    public int hashCode() {
        return id;
    }
}
