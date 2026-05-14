

const books = [
    { title: "1984", author: "Джордж Орвелл", year: 1949, isRead: true },
    { title: "Майстер і Маргарита", author: "Михайло Булгаков", year: 1967, isRead: true },
    { title: "Гаррі Поттер і філософський камінь", author: "Дж. К. Роулінг", year: 1997, isRead: false },
    { title: "Кобзар", author: "Тарас Шевченко", year: 1840, isRead: true },
    { title: "Дюна", author: "Френк Герберт", year: 1965, isRead: false }
];

//  ЗАВДАННЯ 3 
function getBookMessages(booksArray) {
    const messages = [];
    for (const book of booksArray) {
        if (book.isRead) {
            messages.push(`Вже прочитано: '${book.title}' автора ${book.author} (${book.year})`);
        } else {
            messages.push(`Слід прочитати: '${book.title}' автора ${book.author} (${book.year})`);
        }
    }
    return messages;
}

// ЗАВДАННЯ 9 
const toCamelCase = (text) => {
    const words = text.toLowerCase().split(/[\s_-]+/).filter(word => word.length > 0);
    return words.map((word, index) => 
        index === 0 ? word : word[0].toUpperCase() + word.slice(1)
    ).join("");
};

// ЗАВДАННЯ 12 
function caesarCipher(str, shift, decrypt = false) {
    const direction = decrypt ? -1 : 1;
    const normalizedShift = ((shift % 26) + 26) % 26;
    let result = "";

    for (const char of str) {
        if (/[a-z]/.test(char)) {
            const base = 97;
            result += String.fromCharCode(((char.charCodeAt(0) - base + direction * normalizedShift + 26) % 26) + base);
        } else if (/[A-Z]/.test(char)) {
            const base = 65;
            result += String.fromCharCode(((char.charCodeAt(0) - base + direction * normalizedShift + 26) % 26) + base);
        } else {
            result += char;
        }
    }
    return result;
};


function runAllTasks() {
    const output = [];

    output.push("=== ЛАБОРАТОРНА РОБОТА №11 ===");
    output.push("Варіант №3\n");

    // Завдання 3
    output.push("=== Завдання 3. Трекер прочитаних книг ===");
    const bookMessages = getBookMessages(books);
    bookMessages.forEach(msg => output.push(msg));
    output.push("");

    // Завдання 9
    output.push("=== Завдання 9. Форматування тексту в camelCase ===");
    const camelTests = ["hello world", "user-first_name", "background-color", "JavaScript basics lab"];
    camelTests.forEach(test => {
        output.push(`"${test}" → ${toCamelCase(test)}`);
    });
    output.push("");

    // Завдання 12
    output.push("=== Завдання 12. Шифратор Цезаря ===");
    const originalText = "Hello, JavaScript World!";
    const shift = 5;
    const encrypted = caesarCipher(originalText, shift);
    const decrypted = caesarCipher(encrypted, shift, true);

    output.push(`Оригінал: ${originalText}`);
    output.push(`Зсув: ${shift}`);
    output.push(`Зашифровано: ${encrypted}`);
    output.push(`Розшифровано: ${decrypted}`);

    output.push("\n=== Перевірка завершена ===");

    // Вивід у консоль
    console.clear();
    output.forEach(line => console.log(line));

    // Вивід на сторінку
    document.getElementById("output").textContent = output.join("\n");
}


document.getElementById("runButton").addEventListener("click", runAllTasks);
runAllTasks(); // автозапуск при завантаженні