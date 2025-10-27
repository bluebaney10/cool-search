import dompurify from "dompurify";

const allSearch = document.querySelectorAll(".cool-search");

const bringSearchToLife = (el) => {
	el.querySelector("input").addEventListener("input", async (el) => {
		const value = encodeURIComponent(el.target.value);
		const resultPromise = await fetch(`/wp-json/wp/v2/posts?search=${value}`);
		const results = await resultPromise.json();

		const parent = el.target.closest(".cool-search");

		if (results.length > 0) {
			parent.querySelector(".results").innerHTML = generateHTML(results);
		} else {
			parent.querySelector(".results").innerHTML = "";
		}
	});
};

const generateHTML = (results) => {
	let html = "";
	results.forEach((item) => {
		html += `<div>
			<h2><a href="${item.link}">${item.title.rendered}</a></h2>
		</div>`;
	});
	return dompurify.sanitize(html);
};

allSearch.forEach((el) => bringSearchToLife(el));
