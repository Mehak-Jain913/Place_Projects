package model;

import java.util.HashSet;

public class Customer {

    public String name;
    public HashSet<String> addresses;

    public Customer(String name) {
        this.name = name;
        this.addresses = new HashSet<>();
    }

    public void addAddress(String address) {
        addresses.add(address);
    }
}


//HashSet is used to store addresses to ensure that each address is unique and to allow for efficient look-up and insertion operations.