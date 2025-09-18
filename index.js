function getValue(){
    const a = parseFloat(document.getElementById('angka1').value);
    const b = parseFloat(document.getElementById('angka2').value);
    return { a, b };
};

function showValue(text){
    document.getElementById('hasil').textContent = text;
}

function jumlah(){
    const { a, b } = getValue();
    showValue( `Hasilnya adalah ${ a + b }`);
};

function kurang(){
    const { a, b } = getValue();
    showValue( `Hasilnya adalah ${ a - b }`);
};

function kali(){
    const { a, b } = getValue();
    showValue( `Hasilnya adalah ${ a * b }`);
};

function bagi(){
    const { a, b } = getValue();
    showValue( `Hasilnya adalah ${ a / b }`);
};