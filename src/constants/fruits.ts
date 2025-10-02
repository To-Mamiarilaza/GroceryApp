import images from "../assets/images";
import { Fruit } from "../types";

export const FRUITS: Fruit[] = [
    {
        id: 1,
        name: 'Amsterdam Orange',
        price: 12.30,
        color: '#fec156',
        image: images.orange,
        rate: 4,
        shortDescription: 'A juicy and sweet orange.',
        longDescription: 'Amsterdam Orange is known for its vibrant color and juicy sweetness. Perfect for fresh juices or a healthy snack.'
    },
    {
        id: 2,
        name: 'Green Apple',
        price: 10.30,
        color: '#77e578',
        image: images.apple,
        rate: 5,
        shortDescription: 'Crisp green apples.',
        longDescription: 'Green Apple has a crisp texture and a tangy taste that makes it ideal for snacking, baking, or adding to salads.'
    },
    {
        id: 3,
        name: 'Red Grapefruit',
        price: 30,
        color: '#ff9b74',
        image: images.redgrape,
        rate: 3,
        shortDescription: 'Sweet and slightly grapefruit.',
        longDescription: 'Red Grapefruit offers a refreshing balance of sweet and sour flavors. Rich in vitamins, it\'s perfect for morning juices or fruit salads.'
    },
    {
        id: 4,
        name: 'Snow Grapes',
        price: 40,
        color: '#c5a0e1',
        image: images.grape,
        rate: 3,
        shortDescription: 'Delicate and juicy grapes.',
        longDescription: 'Snow Grapes are small, sweet, and juicy with a delicate texture. Great for snacking or as a decorative addition to desserts.'
    }
];

