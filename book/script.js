const bookData = {
    0: {
        title: "Wings of Fire",
        author: "by Arun Tiwari",
        img: "../images/a.png",
        desc: "Every common man who by his sheer grit and hard work achieves success should share his story with the rest for they may find inspiration and strength to go on, in his story. The Wings of Fire' is one such autobiography by visionary scientist Dr. APJ Abdul Kalam, who from very humble beginnings rose to be the President of India. The book is full of insights, personal moments and life experiences of Dr. Kalam. It gives us an understanding on his journey of success."
    },
    1: {
        title: "Harry Potter",
        author: "by J.K. Rowling",
        img: "../images/c.png",
        desc: "Harry Potter's life is miserable. His parents are dead and he's stuck with his heartless relatives, who force him to live in a tiny closet under the stairs. But his fortune changes when he receives a letter that tells him the truth about himself: he's a wizard. A mysterious visitor rescues him from his relatives and takes him to his new home, Hogwarts School of Witchcraft and Wizardry. After a lifetime of bottling up his magical powers, Harry finally feels like a normal kid."
    },
    2: {
        title: "The 3 Mistakes of My Life",
        author: "by Chetan Bhagat",
        img: "../images/b.png",
        desc: "The 3 Mistakes of my life is the third novel written by eminent Indian Author Chetan Bhagat. Based on cricket, business and religion, the novel is set against the backdrop of beautiful city Ahmedabad. Revolving around three young Indian boys Omi, Ishaan and Govind, the book goes on to narrate how the three are trying their best to make ends meet in the city. Based on real events, the book starts with a dramatic twist, where Bhagat is reading an e-mail sent by some young person Govind."
    }
};
const params = new URLSearchParams(window.location.search);
const bookId = params.get('id'); 
const book = bookData[bookId];
const container = document.getElementById('book-detail-card');

if (book) {
    container.innerHTML = `
        <img src="${book.img}" alt="${book.title}" class="detail-img">
        <h1>${book.title}</h1>
        <h3>${book.author}</h3>
        <p class="description">
            ${book.desc}
        </p>
        <div class="btn-group">
            <button class="btn btn-back" onclick="goBack()">Back</button>
            <button class="btn btn-buy" onclick="prank()">Buy Now</button>
        </div>`;
} else {
    container.innerHTML = `<h1>Book not found 😕</h1><button class="btn btn-back" onclick="goBack()">Go Back</button>`;
}
function goBack() {
    window.location.href = "../index.html";
}
function prank(){
    alert('Sorry, not for sale. button is just as im reference 😁')
}