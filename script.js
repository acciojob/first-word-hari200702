function firstWord(s) {
  // your code here
	s=s.trim()
	let news=s.split(" ")

	return news.length>0 ? news[0]:""
	
}

// Do not change the code below

// const s = prompt("Enter String:");
// alert(firstWord(s));
