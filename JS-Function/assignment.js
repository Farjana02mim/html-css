//set-1
//problem 1(basic-math)
// তোমাকে cubeNumber() নামে একটা function দেওয়া হয়েছে। functionটা একটা positive input নাম্বার নিবে। 
// Task:
// input নাম্বারটাকে cube করে result টা রিটার্ন করবে ফাংশন থেকে।
// Bonus: ইনপুট হিসেবে number টাইপ এর পরিবর্তে অন্য কিছু দিলে তুমি একটা মিনিংফুল মেসেজ রিটার্ন করে দিবে ফাংশন থেকে। 

// Sample Input
// 3
// 4
// Sample Output
// 27
// 64

function cubeNumber(number){
    if(typeof number !== 'number' || number <= 0){
        return 'invalid input';
    }
    // return number*number*number;
       return number**3;
    // return Math.pow(number,3);
}
console.log(cubeNumber(5));

//problem 2
// তোমাকে একটা function দেওয়া হবে called “matchFinder()” যা ইনপুট হিসেবে দুইটা string নিবে। 

// Task:
// যদি প্রথম স্ট্রিংটির কোনো একটি অংশের সাথে দ্বিতীয় স্ট্রিংটির পুরোপুরি মিল খুজে পাও সেক্ষেত্রে তুমি true রিটার্ন করবে। 
// আর যদি পুরোপুরি মিল খুজে না পাও সেক্ষেত্রে তুমি false রিটার্ন করবে।  
// Bonus: দুটি ইনপুট স্ট্রিং দেওয়া হলো কিনা সেটা validate করবে। যদিদুইটি বা যেকোনো একটি ইনপুট স্ট্রিং না হয় সেক্ষেত্রে তুমি একটা মিনিংফুল মেসেজ রিটার্ন করে দিবে। 

// function matchFinder(string1, string2) {
// 	if (string1.includes(string2)) {
// 		return true
// 	} else {
// 		return false
// 	}
// }
// console.log(matchFinder('Jo Doe', 'ohn'))


// Problem - 3
// তোমাকে একটা ফাংশন লিখতে হবে যার নাম হবে sortMaker()। এই ফাংশনের parameter হবে একটি array এবং এই array তে সবসময় দুইটি উপাদান থাকবে।
// Task:
// যদি অ্যারের দুইটি উপাদান পজিটিভ সংখ্যা হয় সেক্ষেত্রে তুমি অ্যারেটিকে বড়ো থেকে ছোট ক্রমে সাজিয়ে রিটার্ন করবে।
// যদি দুইটি উপাদান একই হয় সেক্ষেত্রে তুমি এই স্ট্রিং রিটার্ন করবেঃ “equal”
//  Bonus: যদি অ্যারের যেকোনো একটি উপাদান নেগেটিভ সংখ্যা হয় সেক্ষেত্রে তুমি  রিটার্ন  করবে “Invalid Input”


function sortMaker(arr) {
	// if the values one is greater then value 2
	if (arr[0] < 0 || arr[1] < 0) {
		return 'Invalid Input'
	} else if (arr[0] === arr[1]) {
		return 'Equal'
	} else if (arr[0] < arr[1]) {
		arr.sort(function (a, b) {
			return b - a
		})
	} else {
		return arr
	}

	return arr
}

// console.log(sortMaker([3, 2]))
// console.log(sortMaker([2, 2]))
// console.log(sortMaker([2, -2]))


// Problem - 4

// তোমাকে একটা function দেওয়া হবে called “findAddress()” যা ইনপুট হিসেবে একটা object  নিবে। Object এর তিনটি property থাকবে।

// Task: 
// তোমাকে ১ম sample output এর format এ output return করতে হবে।
// Bonus: যদি object এর কোনো property missing থাকে সেক্ষেত্রে সেই অংশটুকু double underscore দিয়ে replace হবে। (২য় output এর format এ )

function findAddress(obj) {
	// 10,15A, Earth Perfect
	let streetRes = ''
	if (obj.street) {
		streetRes = obj.street
	} else {
		streetRes = '__'
	}

	let houseRes = ''
	if (obj.house) {
		houseRes = obj.house
	} else {
		houseRes = '__'
	}
	let societyRes = ''
	if (obj.house) {
		societyRes = obj.society
	} else {
		societyRes = '__'
	}
	return `${streetRes},${houseRes}, ${societyRes}`
}
// console.log(findAddress({ street: 10, house: '15A', society: 'Earth Perfect' }))
// console.log(findAddress({ street: 10, society: 'Earth Perfect' }))


// Problem - 5

// তুমি দোকানে একটা চিপ্স কিনতে গেলা কিছু খুচরা টাকার নোট নিয়ে। একটা canPay() নামে function বানাও যেটা ২টা ইনপুট নেইঃ একটা array, এবং আরেকটা number।

// Array এর প্রত্যেক টা element তোমার খুচরা টাকা বুঝাই 
// 1 taka
// 2 taka
// 5 taka

// second input টা বুঝাই চিপ্স এর দাম।
// Task:
// যদি খুচরা টাকা গুলো যোগ করে চিপ্স এর দাম বা তার বেশি হয় তাহলে true রিটার্ন করবে 
// আর যদি নোটগুলোর যোগফল চিপ্স এর দামের চেয়ে কম হয় সেক্ষেত্রে  false রিটার্ন করবে।
// Bonus: ইনপুট এর প্রথম উপাদান empty অ্যারে কিনা চেক করবে। empty  অ্যারে হলে মিনিংফুল মেসেজ রিটার্ন করে দিবে। 

// function canPay(changeArray, totalDue) {
// 	if (changeArray.length === 0) {
// 		return 'No change found'
// 	}
// 	let total = 0
// 	for (const single of changeArray) {
// 		total += single
// 	}

// 	if (total >= totalDue) {
// 		return true
// 	} else {
// 		return false
// 	}
// }

// console.log(canPay([], 10))