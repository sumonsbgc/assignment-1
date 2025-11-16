type InputType = string | number | boolean;

const formatValue = <T extends InputType>(input: T): InputType | undefined => {
  if (typeof input === "string" && input.length) return input.toUpperCase();
  if (typeof input === "number") return input * 10;
  if (typeof input === "boolean") return !input;
};

const getLength = <T extends string | any[]>(input: T): number => {
  if (typeof input === "string") return input.length;
  if (Array.isArray(input)) return input.length;

  return 0;
};

class Person {
  public name: string;
  public age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  getDetails(): string {
    return `'Name: ${this.name}, Age: ${this.age}'`;
  }
}

type RatingItem = {
  title: string;
  rating: number;
};

const filterByRating = (ratingItems: RatingItem[]): RatingItem[] => {
  return ratingItems?.filter((item) => item.rating >= 4);
};

type Users = {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
};

const filterActiveUsers = (users: Users[]): Users[] => {
  return users?.filter((user) => !!user.isActive);
};

interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}

const printBookDetails = (book: Book) => {
  const { title, author, isAvailable, publishedYear } = book;
  const availability: string = isAvailable ? "Yes" : "No";

  console.log(
    `Title: ${title}, Author: ${author}, Published: ${publishedYear}, Available: ${availability}`,
  );
};

type ArgType = string | number;

const getUniqueValues = <T extends ArgType>(args1: T[], args2: T[]): T[] => {
  const hashedValue: Record<string, T> = {};
  const uniqueValues: T[] = [];

  for (let i = 0; i < args1.length; i++) {
    hashedValue[String(args1[i])] = args1[i];
  }

  for (let i = 0; i < args2.length; i++) {
    hashedValue[String(args2[i])] = args2[i];
  }

  let index = 0;
  for (let key in hashedValue) {
    uniqueValues[index] = hashedValue[key];
    index++;
  }

  return uniqueValues;
};

type Product = {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
};

const calculateTotalPrice = (products: Array<Product>): number => {
  if (!products?.length) {
    return 0;
  }

  return products.reduce((total: number, product: Product) => {
    const productPrice: number = product.price * product.quantity;
    const discountAmount: number = product?.discount
      ? (productPrice * product?.discount) / 100
      : 0;

    const netProductPrice: number = productPrice - discountAmount;
    return total + netProductPrice;
  }, 0);
};
