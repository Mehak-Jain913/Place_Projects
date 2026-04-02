package datastructure;

public class MenuTree {

    static class Node {
        String name;
        Node left, right;

        Node(String name) {
            this.name = name;
        }
    }

    public void display(Node node) {
        if (node == null) return;

        System.out.println(node.name);
        display(node.left);
        display(node.right);
    }
}
