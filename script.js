const books = {
    0: {
        title: 'Wings of Fire',
        img: 'images/a.png',
        sub: 'An Autobiography of Abdul Kalam',
        aut: 'by Arun Tiwari'
    },
    1: {
        title: 'Harry Potter',
        img: 'images/c.png',
        sub: 'Harry Potter',
        aut: 'by J.K.Rowling'
    },
    2: {
        title: 'The 3 mistakes of my life',
        img: 'images/b.png',
        sub: 'Indian author',
        aut: 'by chetan Bhagat'
    },
};
const popular = document.getElementById('dummy-head');
popular.innerHTML = `
    <img src="${books[0].img}" alt="${books[0].title}" loading="lazy">
    <div>
        <h3>${books[0].title}</h3>
        <h4>${books[0].sub}</h4>
        <h5>${books[0].aut}</h5>
        <button onclick="readBook(0)">Read Now</button>
    </div>`;
document.getElementById('dummy-cont').innerHTML = Object.entries(books).map(([id, book]) => `
    <div>
        <img src="${book.img}" alt="${book.title}" loading="lazy">
        <div>
            <h4>${book.title}</h4>
            <div>
                <h5>${book.sub}</h5>
                <h5>${book.aut}</h5>
            </div>
            <button onclick="readBook('${id}')">Read Now</button>
        </div>
    </div>
`).join('');
function readBook(bookId) {
    window.location.href = `book/index.html?id=${bookId}`;
}