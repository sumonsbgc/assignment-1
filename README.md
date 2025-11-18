# Blog Assignment

## ১. টাইপস্ক্রিপ্টে ইন্টারফেস ও টাইপ্সের মধ্যে বেশ কি্ছু পার্থক্যঃ

> পার্থক্য তুলে ধরার আগে, প্রথমত আমি ইন্টারফেস ও টাইপ সম্পর্কে বলতে চাই। টাইপস্ক্রিপ্টের ডিফল্ট টাইপের বাইরে যদি আমাদের অবজেক্ট বা কাস্টম টাইপের ডাটা স্ট্রাকচারের প্রয়োজন পরে তাহলে আমাদের এই দুইটার মাধ্যমে করতে পারি। সুতরাং টাইপের ক্ষেত্রে, এদের মধ্য তেমন পার্থক্য না থাকলেও কার্য পরিধিতে এদের অনেক পার্থক্য রয়েছে নিম্নে তার মধ্যে কিছু পার্থক্য তুলে ধরা হলো।

যেমনঃ ডিক্লেয়ার করার সময় আমরা নিম্নের ন্যায় করে থাকি,

টাইপ দিয়ে ডিক্লেয়ার করার সময় টাইপের নামের পরে = সাইন দিতে হই কিন্তু ইন্টারফেস এর পরে দরকার নাই

```ts
interface User {
	name: string;
	email: string;
}

type User = {
	name: string;
	email: string;
};
```

> যদি দুইটা একই নামের ইন্টারফেস ডিক্লেয়ার করি তাহলে ইন্টারফেস ১ টা ইন্টারফেস এ মার্জ করে ফেলে। কিন্তু টাইপ দিয়ে যদি আমরা দুইটা একই নামে ডিক্লেয়ার করি তাহলে এরর ডিবে। নিচে তা কোড এর মাধ্যমে তুলে ধরা হলো।

```ts
/* ইন্টারফেস মার্জ */
interface IUser {
	name: string;
	email: string;
}

interface IUser {
	age: number;
	profile: string;
}
// কোন রুপ ভূল নেই
const user: IUser = {
	name: "Mohammad Sumon",
	email: "sumon@gmail.com",
	age: 30,
	profile: "Software Developer",
};
```

```ts
/* টাইপ মার্জ */

/*
** এইখানে আমরা দুইটাতে দেখব এররঃ Duplicate identifier 'IUser'.
*/
type IUser {
	name: string;
	email: string;
}

type IUser {
	age: number;
	profile: string;
}
```

> এক্সটেনশনঃ ইন্টারফেস এবং টাইপ এর ক্ষেত্রে এক্সটেনশন এ অনেক পার্থক্য রয়েছে, যেমনঃ extends কিওয়ার্ড দিয়ে ইন্টারফেস এবং & (ইন্টারসেকশন) সাইন দিয়ে টাইপ এক্সটেন্ড করে। এছাড়াও ইন্টারফেস দিয়ে আমরা প্রপার্টি এবং মেথড এর সিগনেচার দিয়ে কন্ট্রাক্টস তৈরি করে ক্লাস এর স্ট্রাকচার পূর্বে তৈরি করতে পারি, যা টাইপ এলিয়াস দিয়ে সম্ভব নই। নিম্নে তার এক্সাম্পল দেয়া হলোঃ

```ts
// ইন্টারফেস এক্সটেন্সন
interface IUserProfile {
	profile: string;
	dob: string;
	age: number;
}

interface IUserLog {
	id: string;
	loginAt: string;
}

interface IUser extends IUserProfile, IUserLog {
	name: string;
	email: string;
}

const user: IUser = {
	name: "Mohammad Sumon",
	email: "sumon@gmail.com",
	age: 30,
	profile: "Software Developer",
	dob: "12/12/2025",
	loginAt: "1314121413131",
};
```

```ts
// টাইপ এক্সটেন্সন অথবা ইন্টারসেকশন (কম্বাইন করে একের অধিক টাইপ এলিয়াস কে)
type IUserProfile = {
	profile: string;
	dob: string;
	age: number;
};

type IUserInfo = {
	name: string;
	email: string;
};

type IUserLog = {
	id: string;
	loginAt: string;
};

type IUser = IUserInfo & IUserProfile & IUserLog;

const user: IUser = {
	name: "Mohammad Sumon",
	email: "sumon@gmail.com",
	age: 30,
	profile: "Software Developer",
	dob: "12/12/2025",
	loginAt: "1314121413131",
};
```

```ts
// ইন্টারফেস ইমপ্ললিমেন্টেশন যা টাইপ এলিয়াস এ সম্ভব নয়।

interface IUserProfile {
	profile: string;
	dob: string;
	age: number;
}

interface IUserLog {
	id: string;
	loginAt: string;
}

interface IUser extends IUserProfile, IUserLog {
	name: string;
	email: string;
	getProfile(): string;
}

class User implements IUser {
	name: string;
	email: string;
	profile: string;
	dob: string;
	age: number;
	id: string;
	loginAt: string;

	constructor(
		name: string,
		email: string,
		profile: string,
		dob: string,
		age: number,
		id: string,
		loginAt: string
	) {
		this.name = name;
		this.email = email;
		this.profile = profile;
		this.dob = dob;
		this.age = age;
		this.id = id;
		this.loginAt = loginAt;
	}

	getProfile(): string {
		return `Name: ${this.name}, Email: ${this.email}, Profile: ${this.profile}, DOB: ${this.dob}, Age: ${this.age}, ID: ${this.id}, Login At: ${this.loginAt}`;
	}
}
```

> এছাড়াও আরো কিছু পার্থক্য রয়েছে, যেমনঃ টাইপ এলিয়াস দিয়ে আমরা প্রিমিটিভ ডাটার সাহায্য নতুন আরেকটি টাইপ তৈরি করা যায়, যেমনঃ স্টেটাস, রোল ইত্যাদি। নিম্নে তা কোড এর মাধ্যমে তুলে ধরা হলো।
> এই ধরনের এলিয়াস ইন্টারফেস এর মাধ্যমে সম্ভব নয়।

```ts
// টাইপ ইউনিয়নের মাধ্যমে আমরা প্রিমিটিভ ডাটা টাইপের সাহায্যে দুটি কাস্টম টাইপ ক্রিয়েট করলাম
type IRole = "Admin" | "Editor" | "Subscriber";
type IStatus = "Verified" | "Pending" | "Unverfied";

type IUserProfile = {
	profile: string;
	dob: string;
	age: number;
	role: IRole;
	status: IStatus;
};

type IUserInfo = {
	name: string;
	email: string;
};

type IUserLog = {
	id: string;
	loginAt: string;
};

type IUser = IUserInfo & IUserProfile & IUserLog;

const user: IUser = {
	name: "Mohammad Sumon",
	email: "sumon@gmail.com",
	age: 30,
	profile: "Software Developer",
	dob: "12/12/2025",
	loginAt: "1314121413131",
	status: "Verified",
	role: "Admin",
};
```

## ২. টাইপ্সক্রিপ্টের কিওফ কিওয়ার্ড এর ব্যবহার

কিওফঃ এটি এমন একটি অপারেটর যার সাহায্যে আমরা অবজেক্ট এর প্রপ্স এর কি গুলোকে টাইপ এলিয়াস এর ইউনিয়ন হিসেবে রিটার্ন করে। যেমনঃ

```ts
type User = {
	name: string;
	email: string;
};

type UserKeys = keyof User; // এইখানে ইউজার অবজেক্ট এর উভয় প্রপ্সের কি name | email eivabe thakbe.
```

এই অপারেটর আমরা অনেক ক্ষেত্রে ব্যবহার করতে পারি, যেমনঃ

১। কোন অবজেক্ট এর কি গুলোকে ডাইনামিকভাবে ব্যবহার করতে চাই।
২। অবজেক্ট এর কি গুলোকে ইটারেট করতে চাইলে
৩। জেনেরিক এর সাহায্যে কন্সট্রেইন্ট তৈরি করতে
আরো অনেক ক্ষেত্রে এই অপারেটর এর ব্যবহার করা যায়,
নিম্নে এর একটি উদাহারণ দেয়া হলঃ

```ts
type User = {
	name: string;
	email: string;
};

const getUserValues = <T, K extends keyof T>(user: T, key: K) => {
	return user[key];
};

const user: User = {
	name: "Mohammad Sumon",
	email: "sumon@gmail.com",
};

console.log(getUserValues(user, "name")); // eikhane output asbe: Mohammad Sumon
```
