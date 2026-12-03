function tentukanPi(jariJari){
    if(jariJari % 7 === 0){
        return 22/ 7
    } else {
        return 3.14
    }
}

function hitungLuas(luas) {
    const pi = tentukanPi(luas)
    return pi * luas * luas
}

function hitungKeliling(keliling){
    const pi = tentukanPi(keliling)
    return 2 * pi * keliling
}

function tampilkanHasilLingkaran(hasil){
    const luas = hitungLuas(hasil)
    const keliling = hitungKeliling(hasil)
    console.log(luas,keliling)
}

const r = 12
tampilkanHasilLingkaran(r)