[
	{
		color: "js",
		label: `addEventListener`,
		code: `document.querySelector("#").addEventListener("click", (e) => {
	console.log(e.target.id + " is clicked")
});`
	}, {
		color: "js",
		label: `querySelector`,
		code: `document.querySelector("#");`
	}, {
		color: "js",
		label: `createElement`,
		code: `document.createElement("#");`
	}, {
		color: "js",
		label: `deleteElement`,
		code: `document.querySelector("#").remove();`
	}, {
		color: "js",
		label: `showElement`,
		code: `document.querySelector("#").style.display = "block";`
	}, {
		color: "js",
		label: `hideElement`,
		code: `document.querySelector("#").style.display = "none";`
	}, {
		color: "js",
		label: `Document`,
		code: `document`
	}, {
		color: "js",
		label: `Write`,
		code: `document.write("Hello world");`
	}, {
		color: "js",
		label: `consoleLog`,
		code: `console.log("Hello world");`
	}, {
		color: "js",
		label: `consoleError`,
		code: `console.error("Hello world");`
	},
	{
		color: "js",
		label: `consoleWarn`,
		code: `console.warn("Hello world");`
	},

	{
		color: "js",
		label: `consoleClear`,
		code: `console.clear("Hello world");`
	},

	{
		color: "js",
		label: `consoleTime`,
		code: `console.time("Hello world");`
	},

	{
		color: "js",
		label: `consoleTimeEnd`,
		code: `console.timeEnd("Hello world");`
	},

	{
		color: "js",
		label: `consoleTable`,
		code: `console.table("Hello world");`
	}, ,

	{
		color: "js",
		label: `consoleCount`,
		code: `console.count("Hello world");`
	},

	{
		color: "js",
		label: `consoleGroup`,
		code: `console.group("Hello world");`
	},

	{
		color: "js",
		label: `consoleGroupEnd`,
		code: `console.groupEnd("Hello world");`
	},

	{
		color: "js",
		label: `openUrl`,
		code: `window.location.assign("https://example.com");`
	},

	{
		color: "js",
		label: `getStorage`,
		code: `localstorage.getItem("key");`
	},

	{
		color: "js",
		label: `setStorage`,
		code: `localstorage.setItem("key", "value");`
	},

	{
		color: "js",
		label: `parseJson`,
		code: `JSON.parse("{}"); //takes string returns object`
	},

	{
		color: "js",
		label: `stringifyJson`,
		code: `JSON.stringify({}); //takes object returns string`
	},

	{
		color: "js",
		label: `forLoop`,
		code: `for(i = 0; i < object.length; i++){
	console.log(object[i])
}`
	},

	{
		color: "js",
		label: `forInLoop`,
		code: `for (let i in object) {
    console.log(object[i]);
}`
	},

	{
		color: "js",
		label: `forOfLoop`,
		code: `for (let i of object) {
    console.log(object[i]);
}`
	},

	{
		color: "js",
		label: `forAwaitOfLoop`,
		code: `for await (let i of object) {
    console.log(object[i]);
}`
	},

	{
		color: "js",
		label: `forEach`,
		code: `object.forEach((element, index, array) => {
	console.log(element)
})`
	},

	{
		color: "js",
		label: `While`,
		code: `while(true){
	console.log("in while loop")
}`
	},

	{
		color: "js",
		label: `doWhile`,
		code: `do {
	console.log("in do while loop")
}
while (true);`
	},

	{
		color: "js",
		label: `if`,
		code: `if(true){
	console.log("statement is true")
}`
	},

	{
		color: "js",
		label: `ifElse`,
		code: `if(true == false){
	console.log("statement 1 is true")
}
else{
	console.log("none of statement is true")
}`
	},

	{
		color: "js",
		label: `elseIf`,
		code: `if(true == false){
	console.log("statement 1 is true")
}
else if(false == false){
	console.log("statement 2 is true")
}
else{
	console.log("none of statement is true")
}`
	},

	{
		color: "js",
		label: `date`,
		code: `new Date()`
	},

	{
		color: "js",
		label: `setTimeout`,
		code: `setTimeout(() => {
	console.log("this log is printed after 1 second")
}, 1000)`
	},

	{
		color: "js",
		label: `clearTimeout`,
		code: `clearTimeout(varname) // only work if setTimeout is defined in a variable`
	},

	{
		color: "js",
		label: `setInterval`,
		code: `setInterval(() => {
	console.log("this log will be printed after every 1 second")
}, 1000)`
	},

	{
		color: "js",
		label: `clearInterval`,
		code: `clearInterval(varname) // only work if setInterval is defined in a variable`
	},

	{
		color: "js",
		label: `var`,
		code: `var x = "x";`
	},

	{
		color: "js",
		label: `let`,
		code: `let x = "x";`
	},

	{
		color: "js",
		label: `const`,
		code: `const x = "x";`
	},

	{
		color: "js",
		label: `prompt`,
		code: `prompt("this is a prompt");`
	},

	{
		color: "js",
		label: `alert`,
		code: `alert("this is an alert");`
	},

	{
		color: "js",
		label: `confirm`,
		code: `confirm("this is a confirm");`
	},

	{
		color: "js",
		label: `charAt`,
		code: `charAt()`
	},

	{
		color: "js",
		label: `charCodeAt`,
		code: `charCodeAt()`
	},

	{
		color: "js",
		label: `concat`,
		code: `concat()`
	},

	{
		color: "js",
		label: `endsWith`,
		code: `endsWith()`
	},

	{
		color: "js",
		label: `fromCharCode`,
		code: `fromCharCode()`
	},

	{
		color: "js",
		label: `includes`,
		code: `includes()`
	},

	{
		color: "js",
		label: `indexOf`,
		code: `indexOf()`
	},

	{
		color: "js",
		label: `lastIndexOf`,
		code: `lastIndexOf()`
	},

	{
		color: "js",
		label: `localeCompare`,
		code: `localeCompare()`
	},

	{
		color: "js",
		label: `match`,
		code: `match()`
	},

	{
		color: "js",
		label: `repeat`,
		code: `repeat()`
	},

	{
		color: "js",
		label: `replace`,
		code: `replace()`
	},

	{
		color: "js",
		label: `search`,
		code: `search()`
	},

	{
		color: "js",
		label: `slice`,
		code: `slice()`
	},

	{
		color: "js",
		label: `split`,
		code: `split()`
	},

	{
		color: "js",
		label: `startsWith`,
		code: `startsWith()`
	},

	{
		color: "js",
		label: `substr`,
		code: `substr()`
	},

	{
		color: "js",
		label: `substring`,
		code: `substring()`
	},

	{
		color: "js",
		label: `toLocaleLowerCase`,
		code: `toLocaleLowerCase()`
	},

	{
		color: "js",
		label: `toLocaleUpperCase`,
		code: `toLocaleUpperCase()`
	},

	{
		color: "js",
		label: `toLowerCase`,
		code: `toLowerCase()`
	},

	{
		color: "js",
		label: `toString`,
		code: `toString()`
	},

	{
		color: "js",
		label: `toUpperCase`,
		code: `toUpperCase()`
	},

	{
		color: "js",
		label: `trim`,
		code: `trim()`
	},

	{
		color: "js",
		label: `valueOf`,
		code: `valueOf()`
	},

	{
		color: "js",
		label: `array`,
		code: `[1,2,3]`
	},

	{
		color: "js",
		label: `object`,
		code: `{
	one: 1,
	two: 2,
	three: 3
}`
	},

	{
		color: "js",
		label: `length`,
		code: `.length`
	},

	{
		color: "js",
		label: `join`,
		code: `.join(seperator)`
	},

	{
		color: "js",
		label: `+`,
		code: `+`
	},

	{
		color: "js",
		label: `-`,
		code: `-`
	},

	{
		color: "js",
		label: `*`,
		code: `*`
	},

	{
		color: "js",
		label: `/`,
		code: `/`
	},

	{
		color: "js",
		label: `%`,
		code: `%`
	},

	{
		color: "js",
		label: `==`,
		code: `==`
	},

	{
		color: "js",
		label: `===`,
		code: `===`
	},

	{
		color: "js",
		label: `!=`,
		code: `!=`
	},

	{
		color: "js",
		label: `!==`,
		code: `!==`
	},

	{
		color: "js",
		label: `>`,
		code: `>`
	},

	{
		color: "js",
		label: `>=`,
		code: `>=`
	},

	{
		color: "js",
		label: `<`,
		code: `<`
	},

	{
		color: "js",
		label: `<=`,
		code: `<=`
	},

	{
		color: "js",
		label: `&&`,
		code: `&&`
	},

	{
		color: "js",
		label: `||`,
		code: `||`
	},

	{
		color: "js",
		label: `!`,
		code: `!`
	},

	{
		color: "js",
		label: `randomNumber`,
		code: `Math.floor((Math.random() * (max - min + 1)) + min)`
	},

	{
		color: "js",
		label: `absNum`,
		code: `Math.abs();`
	},

	{
		color: "js",
		label: `acosNum`,
		code: `Math.acos();`
	},

	{
		color: "js",
		label: `acoshNum`,
		code: `Math.acosh();`
	},

	{
		color: "js",
		label: `asinNum`,
		code: `Math.asin();`
	},

	{
		color: "js",
		label: `asinhNum`,
		code: `Math.asinh();`
	},

	{
		color: "js",
		label: `atanNum`,
		code: `Math.atan();`
	},

	{
		color: "js",
		label: `atan2Num`,
		code: `Math.atan2();`
	},

	{
		color: "js",
		label: `atanhNum`,
		code: `Math.atanh();`
	},

	{
		color: "js",
		label: `cbrtNum`,
		code: `Math.cbrt();`
	},

	{
		color: "js",
		label: `ceilNum`,
		code: `Math.ceil();`
	},

	{
		color: "js",
		label: `cosNum`,
		code: `Math.cos();`
	},

	{
		color: "js",
		label: `coshNum`,
		code: `Math.cosh();`
	},

	{
		color: "js",
		label: `expNum`,
		code: `Math.exp();`
	},

	{
		color: "js",
		label: `floorNum`,
		code: `Math.floor();`
	},

	{
		color: "js",
		label: `logNum`,
		code: `Math.log();`
	},

	{
		color: "js",
		label: `maxNum`,
		code: `Math.max();`
	},

	{
		color: "js",
		label: `minNum`,
		code: `Math.min();`
	},

	{
		color: "js",
		label: `powNum`,
		code: `Math.pow();`
	},

	{
		color: "js",
		label: `randomNum`,
		code: `Math.random();`
	},

	{
		color: "js",
		label: `roundNum`,
		code: `Math.round();`
	},

	{
		color: "js",
		label: `signNum`,
		code: `Math.sign();`
	},

	{
		color: "js",
		label: `sinNum`,
		code: `Math.sin();`
	},

	{
		color: "js",
		label: `sinhNum`,
		code: `Math.sinh();`
	},

	{
		color: "js",
		label: `sqrtNum`,
		code: `Math.sqrt();`
	},

	{
		color: "js",
		label: `tanNum`,
		code: `Math.tan();`
	},

	{
		color: "js",
		label: `tanhNum`,
		code: `Math.tanh();`
	},

	{
		color: "js",
		label: `truncNum`,
		code: `Math.trunc();`
	},

	{
		color: "js",
		label: `switchCase`,
		code: `switch (key) {
	case value:
		
		break;

	default:
		break;
}`
	},

	{
		color: "js",
		label: `break`,
		code: `break;`
	},

	{
		color: "js",
		label: `continue`,
		code: `continue;`
	},

	{
		color: "js",
		label: `typeOf`,
		code: `typeof();`
	},

	{
		color: "js",
		label: `Number`,
		code: `Number();`
	},

	{
		color: "js",
		label: `parseFloat`,
		code: `parseFloat();`
	},

	{
		color: "js",
		label: `parseInt`,
		code: `parseInt();`
	},

	{
		color: "js",
		label: `tryCatch`,
		code: `try {
	
}
catch (err) {
	
}`
	},

	{
		color: "js",
		label: `tryCatchFinally`,
		code: `try {
	
}
catch (err) {
	
}
finally {

}`
	},

	{
		color: "js",
		label: `throw`,
		code: `throw "value";`
	},

	{
		color: "js",
		label: `useStrict`,
		code: `"use strict";`
	},

	{
		color: "js",
		label: `noUseStrict`,
		code: `"no use strict";`
	},

	{
		color: "js",
		label: `this`,
		code: `this`
	},

	{
		color: "js",
		label: `arrowFunction`,
		code: `let name = () => {
	
}`
	},

	{
		color: "js",
		label: `function`,
		code: `function name(params) {
	
}`
	},

	{
		color: "js",
		label: `debugger`,
		code: `debugger;`
	},

	{
		color: "js",
		label: `promise`,
		code: `new Promise(function(resolve, reject){
	
}).then(() => {

}).catch(() => {

});`
	},

	{
		color: "js",
		label: `fetchApi`,
		code: `fetch('http://example.com/movies.json')
.then(response => {
	response.json()
})
.then(data => {
	console.log(data)
});`
	},

	{
		color: "js",
		label: `callFunction`,
		code: `name(params);`
	},
	{
		color: "js",
		label: `comment`,
		code: `// Comment`
	},

	{
		color: "js",
		label: `multiLineComment`,
		code: `/*
Multiline comment
*/`
	}
]