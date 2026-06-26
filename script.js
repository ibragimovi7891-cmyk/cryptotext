function processText(isEncrypt) {
    const text = document.getElementById("inputText").value;
    let shift = parseInt(document.getElementById("shiftKey").value);
    
    if (!text) {
        alert("Iltimos, matn kiriting!");
        return;
    }

    // Agar dekodlash bo'lsa, siljishni teskari qilamiz
    if (!isEncrypt) {
        shift = (26 - shift) % 26;
    }

    let result = "";

    for (let i = 0; i < text.length; i++) {
        let char = text[i];
        
        // Katta harflar uchun
        if (char.match(/[A-Z]/)) {
            let code = ((char.charCodeAt(0) - 65 + shift) % 26) + 65;
            result += String.fromCharCode(code);
        }
        // Kichik harflar uchun
        else if (char.match(/[a-z]/)) {
            let code = ((char.charCodeAt(0) - 97 + shift) % 26) + 97;
            result += String.fromCharCode(code);
        }
        // Boshqa belgilar va raqamlar o'zgarmasdan qoladi
        else {
            result += char;
        }
    }

    document.getElementById("outputText").value = result;
}

function copyToClipboard() {
    const outputText = document.getElementById("outputText");
    if (!outputText.value) return;
    
    outputText.select();
    document.execCommand("copy");
    
    const copyBtn = document.getElementById("copyBtn");
    copyBtn.innerText = "✅ Nusxalandi!";
    setTimeout(() => {
        copyBtn.innerText = "📋 Nusxalash";
    }, 2000);
}