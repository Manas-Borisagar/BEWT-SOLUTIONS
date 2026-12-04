const url=new URL("https://www.demo.com")

url.pathname="path/path1/path2"

url.searchParams.append("name", "");
url.searchParams.append("age", 21);
url.searchParams.append("city", "Rajkot");

console.log("URL: ", url.toString());
